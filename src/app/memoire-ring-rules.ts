import {RingData} from "./app.ringdata";
import {iAppData, iPresetStone, iStoneCut, iStoneMode, iStoneSize} from "./app.interfaces";

export const MEMOIRE_RING_ALLOWED_PROFILES = ["P3", "P4"] as const;
export const MEMOIRE_RING_DEFAULT_PROFILE = "P3";
export const MEMOIRE_RING_ALLOWED_STONE_MODES = [20, 30, 44] as const;
export const MEMOIRE_RING_DEFAULT_STONE_MODE = 20;
export const MEMOIRE_RING_DEFAULT_COUNT = -50;
export const MEMOIRE_RING_ALLOWED_COUNTS = [-50, -100] as const;
export const MEMOIRE_RING_DEFAULT_STONE_CUT_LEGACY_ID = 1;
export const MEMOIRE_RING_DEFAULT_STONE_SIZE = 1900;

const MEMOIRE_RING_KRABBEN_MODE = 44;
const MEMOIRE_RING_MODE_VIEW: Record<number, Partial<iStoneMode>> = {
  [MEMOIRE_RING_KRABBEN_MODE]: {
    name: "Krabben",
    img: "icon-stone-krabben.svg",
  },
};
const MEMOIRE_RING_STONE_SIZE_CARATS: Record<number, readonly number[]> = {
  20: [0.005, 0.01, 0.02, 0.03, 0.05],
  30: [0.005, 0.01, 0.02, 0.03, 0.05],
  [MEMOIRE_RING_KRABBEN_MODE]: [0.01, 0.02, 0.03, 0.05, 0.08],
};

export interface MemoireDimensionResult {
  ringWidth: number;
  ringHeight: number;
  valid: boolean;
  reason: string | null;
}

export function isMemoireRingProfile(profileName: string): boolean {
  return MEMOIRE_RING_ALLOWED_PROFILES.includes(profileName as typeof MEMOIRE_RING_ALLOWED_PROFILES[number]);
}

export function isMemoireRingStoneMode(mode: number): boolean {
  return MEMOIRE_RING_ALLOWED_STONE_MODES.includes(mode as typeof MEMOIRE_RING_ALLOWED_STONE_MODES[number]);
}

export function getMemoireStoneModeItems(items: readonly iStoneMode[]): iStoneMode[] {
  const result: iStoneMode[] = [];
  items.forEach(item => {
    if (item.items) {
      result.push(...getMemoireStoneModeItems(item.items));
      return;
    }
    if (item.mode !== undefined && isMemoireRingStoneMode(item.mode)) {
      result.push({...item, ...MEMOIRE_RING_MODE_VIEW[item.mode]});
    }
  });
  return sortMemoireStoneModes(result);
}

export function getMemoireRingStoneCutOptions(options: readonly iStoneCut[]): iStoneCut[] {
  return options.filter(isMemoireRingStoneCut);
}

export function getMemoireRingStoneSizeOptions(mode: number, options: readonly iStoneSize[]): iStoneSize[] {
  return options.filter(item => isMemoireRingStoneSizeAllowed(mode, item));
}

export function isMemoireRingStoneSizeAllowed(mode: number, sizeItem: iStoneSize): boolean {
  const allowedCarats = MEMOIRE_RING_STONE_SIZE_CARATS[mode] ?? [];
  return allowedCarats.some(carat => Math.abs(Number(sizeItem.carat) - carat) < 0.00001);
}

export function getMemoireRingCountOptions(): number[] {
  return [...MEMOIRE_RING_ALLOWED_COUNTS];
}

export function applyMemoireRingDefaults(ring: RingData, data: iAppData): MemoireDimensionResult {
  if (!isMemoireRingProfile(ring.profileName)) {
    ring.profileName = MEMOIRE_RING_DEFAULT_PROFILE;
  }

  const stoneGroup = ring.stone[0];
  if (!isMemoireRingStoneMode(stoneGroup.mode)) {
    const defaultMode = findStoneMode(data, MEMOIRE_RING_DEFAULT_STONE_MODE);
    if (defaultMode) {
      RingData.setStoneMode(ring, 0, defaultMode);
    } else {
      stoneGroup.mode = MEMOIRE_RING_DEFAULT_STONE_MODE;
      ring.isDirty = true;
    }
  }

  normalizeMemoireStoneSelection(ring, data);

  if (!MEMOIRE_RING_ALLOWED_COUNTS.includes(stoneGroup.count as typeof MEMOIRE_RING_ALLOWED_COUNTS[number])) {
    stoneGroup.count = MEMOIRE_RING_DEFAULT_COUNT;
    ring.isDirty = true;
  }
  if (stoneGroup.rows !== 1) {
    stoneGroup.rows = 1;
    ring.isDirty = true;
  }
  if (ring.divPreset !== "-:1") {
    ring.divPreset = "-:1";
  }
  if (ring.hasExteriorEngraving) {
    RingData.setExteriorEngravingType(ring, "none");
  }
  stoneGroup.distribution = findStoneMode(data, stoneGroup.mode)?.distribution ?? stoneGroup.distribution ?? 0;

  return applyMemoireRingDimensions(ring, data);
}

export function applyMemoireRingDimensions(ring: RingData, data: iAppData): MemoireDimensionResult {
  normalizeMemoireStoneSelection(ring, data);
  const result = deriveMemoireRingDimensions(ring, data);
  if (result.valid) {
    ring.ringWidth = result.ringWidth;
    ring.ringHeight = result.ringHeight;
  }
  return result;
}

export function deriveMemoireRingDimensions(ring: RingData, data: iAppData): MemoireDimensionResult {
  const stoneGroup = ring.stone[0];
  const stoneMode = findStoneMode(data, stoneGroup.mode);
  const stoneCut = findStoneCutForGroup(data, stoneGroup);
  const stoneSize = findStoneSize(stoneCut, stoneGroup.size);

  if (!stoneMode || !stoneCut || !stoneSize) {
    return invalid("Memoirering-Steinbesatz konnte nicht abgeleitet werden.");
  }

  const distances = stoneMode.stoneDistances?.find(item => {
    if (item.profile) return item.profile.includes(ring.profileName);
    return true;
  });
  if (!distances) {
    return invalid("Memoirering-Abstaende fuer Profil " + ring.profileName + " fehlen.");
  }

  const rows = 1;
  const stoneToBevelX = normalizeDistance(distances.stoneToBevel_x, stoneSize.size);
  const rowWidth = stoneSize.size * rows
    + distances.stoneToStone_x * Math.max(0, rows - 1)
    + stoneToBevelX * 2;
  const width = Math.ceil(Math.max(stoneSize.minRingWidth, rowWidth, stoneMode.minRingWidth ?? 0));

  const settingReserve = getSettingReserve(stoneMode.mode ?? stoneGroup.mode);
  const depth = stoneSize.size * stoneCut.sizeDepthFactor;
  const height = Math.ceil(Math.max(stoneSize.minRingHeight, depth + stoneMode.safeDistY + settingReserve));

  const clampedWidth = clampToProfileDimension(width, data, ring.profileName, "ringWidth");
  const clampedHeight = clampToProfileDimension(height, data, ring.profileName, "ringHeight");
  const valid = clampedWidth === width && clampedHeight === height;

  return {
    ringWidth: clampedWidth,
    ringHeight: clampedHeight,
    valid,
    reason: valid ? null : "Memoirering-Mindestmass liegt ausserhalb der Profilgrenzen.",
  };
}

function invalid(reason: string): MemoireDimensionResult {
  return {
    ringWidth: 0,
    ringHeight: 0,
    valid: false,
    reason,
  };
}

function findStoneMode(data: iAppData, mode: number): iStoneMode | undefined {
  for (const item of data.stoneMode) {
    if (item.mode === mode) return item;
    const child = item.items?.find(childItem => childItem.mode === mode);
    if (child) return child;
  }
  return undefined;
}

function findStoneCutForGroup(data: iAppData, stoneGroup: iPresetStone): iStoneCut | undefined {
  const cuts = (data.stoneCut ?? data.stoneType) as iStoneCut[];
  return cuts.find(item => {
    const legacyId = item.legacyId ?? item.id;
    return item.allowedStoneMode?.includes(stoneGroup.mode)
      && (legacyId === stoneGroup.type || item.id === stoneGroup.stoneCut);
  });
}

function normalizeMemoireStoneSelection(ring: RingData, data: iAppData): void {
  const stoneGroup = ring.stone[0];
  const cuts = (data.stoneCut ?? data.stoneType) as iStoneCut[];
  const brilliant = cuts.find(isMemoireRingStoneCut);
  if (brilliant) {
    if (stoneGroup.type !== MEMOIRE_RING_DEFAULT_STONE_CUT_LEGACY_ID || stoneGroup.stoneCut !== brilliant.id) {
      RingData.setStoneCut(ring, 0, brilliant);
    }
  }

  const currentCut = findStoneCutForGroup(data, stoneGroup) ?? brilliant;
  if (!currentCut) return;

  if (!isMemoireRingStoneSizeAllowed(stoneGroup.mode, findStoneSize(currentCut, stoneGroup.size) ?? currentCut.size[0])) {
    const allowedSizes = getMemoireRingStoneSizeOptions(stoneGroup.mode, currentCut.size);
    const preferred = allowedSizes.find(item => item.size === MEMOIRE_RING_DEFAULT_STONE_SIZE) ?? allowedSizes[0];
    if (preferred) {
      RingData.setStoneSize(ring, 0, preferred);
    }
  }
}

function isMemoireRingStoneCut(item: iStoneCut): boolean {
  const legacyId = item.legacyId ?? item.id;
  return legacyId === MEMOIRE_RING_DEFAULT_STONE_CUT_LEGACY_ID;
}

function sortMemoireStoneModes(items: iStoneMode[]): iStoneMode[] {
  const order = new Map<number, number>(MEMOIRE_RING_ALLOWED_STONE_MODES.map((mode, index) => [mode, index]));
  return items.sort((a, b) => (order.get(a.mode ?? 9999) ?? 9999) - (order.get(b.mode ?? 9999) ?? 9999));
}

function findStoneSize(stoneCut: iStoneCut | undefined, size: number): iStoneSize | undefined {
  if (!stoneCut) return undefined;
  return stoneCut.size.find(item => item.size === size)
    ?? stoneCut.size.filter(item => item.size <= size).sort((a, b) => b.size - a.size)[0]
    ?? stoneCut.size[0];
}

function normalizeDistance(value: number, stoneSize: number): number {
  if (value > 0 && value < 2) return stoneSize * value;
  return value;
}

function getSettingReserve(mode: number): number {
  if (mode === 30 || mode === 42 || mode === 43) return 100;
  if (mode === 20 || mode === 44 || mode === 45) return 150;
  return 100;
}

function clampToProfileDimension(value: number, data: iAppData, profileName: string, key: "ringWidth" | "ringHeight"): number {
  const globalLimits = data[key];
  const profileLimits = data.profile.find(profile => profile.name === profileName)?.[key === "ringWidth" ? "rw" : "rh"];
  const limits = profileLimits ?? globalLimits;
  return Math.max(limits.min, Math.min(limits.max, value));
}
