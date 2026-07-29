import {
  applyMemoireRingDimensions,
  getMemoireRingCountOptions,
  getMemoireRingStoneSizeOptions,
  getMemoireStoneModeItems,
  isMemoireRingProfile,
  isMemoireRingStoneMode,
} from "./memoire-ring-rules";

describe("memoire ring rules", () => {
  const data: any = {
    ringWidth: {min: 1000, max: 8000, step: 100},
    ringHeight: {min: 1000, max: 4000, step: 100},
    profile: [
      {name: "P3", rw: {min: 1000, max: 8000, step: 100}, rh: {min: 1000, max: 4000, step: 100}},
      {name: "P4", rw: {min: 1000, max: 8000, step: 100}, rh: {min: 1000, max: 4000, step: 100}},
      {name: "P5", rw: {min: 1000, max: 8000, step: 100}, rh: {min: 1000, max: 4000, step: 100}},
    ],
    stoneMode: [
      {mode: 0, name: "Ohne", img: "", safeDistX: 0, safeDistY: 0},
      {mode: 20, name: "Verschnitt", img: "", safeDistX: 100, safeDistY: 100, stoneDistances: [{profile: ["P3", "P4"], stoneToStone_x: 80, stoneToStone_y: 120, stoneToGap_x: 300, stoneToBevel_x: 100}]},
      {mode: 30, name: "Kanal", img: "", safeDistX: 0, safeDistY: 0, stoneDistances: [{profile: ["P3", "P4"], stoneToStone_x: 0, stoneToStone_y: 50, stoneToGap_x: 100, stoneToBevel_x: 0.88}]},
      {name: "Seitlich", img: "", safeDistX: 0, safeDistY: 0, items: [
        {mode: 40, name: "Eingerieben links", img: "", safeDistX: 200, safeDistY: 200},
        {mode: 44, name: "Verschnitt links", img: "", safeDistX: 200, safeDistY: 200, stoneDistances: [{stoneToStone_x: 0, stoneToStone_y: 200, stoneToGap_x: 0, stoneToBevel_x: 150}]},
      ]},
    ],
    stoneType: [
      {
        id: 1,
        name: "Brillant",
        img: "",
        obj: "",
        allowedStoneMode: [20, 30, 44],
        sizeDepthFactor: 0.62,
        size: [
          {size: 1000, carat: 0.005, minRingWidth: 2000, minRingHeight: 1200, priceFactor: 1, surcharge: 0, price: []},
          {size: 1300, carat: 0.01, minRingWidth: 2200, minRingHeight: 1200, priceFactor: 1, surcharge: 0, price: []},
          {size: 1500, carat: 0.02, minRingWidth: 2300, minRingHeight: 1300, priceFactor: 1, surcharge: 0, price: []},
          {size: 1900, carat: 0.03, minRingWidth: 2500, minRingHeight: 1400, priceFactor: 1, surcharge: 0, price: []},
          {size: 2400, carat: 0.05, minRingWidth: 2800, minRingHeight: 1600, priceFactor: 1, surcharge: 0, price: []},
          {size: 3000, carat: 0.08, minRingWidth: 3200, minRingHeight: 1800, priceFactor: 1, surcharge: 0, price: []},
        ],
      },
    ],
  };

  it("limits Memoirering profiles and stone modes", () => {
    expect(isMemoireRingProfile("P3")).toBeTrue();
    expect(isMemoireRingProfile("P5")).toBeFalse();
    expect(isMemoireRingStoneMode(20)).toBeTrue();
    expect(isMemoireRingStoneMode(0)).toBeFalse();
  });

  it("filters the stone mode tree to the approved Memoirering modes", () => {
    const items = getMemoireStoneModeItems(data.stoneMode);

    expect(items.map(item => item.mode)).toEqual([20, 30, 44]);
    expect(items.map(item => item.name)).toEqual(["Verschnitt", "Kanal", "Krabben"]);
    expect(items[2].img).toBe("icon-stone-krabben.svg");
  });

  it("limits Memoirering stone sizes and count presets", () => {
    const sizes = data.stoneType[0].size;

    expect(getMemoireRingStoneSizeOptions(20, sizes).map((item: any) => item.carat)).toEqual([0.005, 0.01, 0.02, 0.03, 0.05]);
    expect(getMemoireRingStoneSizeOptions(44, sizes).map((item: any) => item.carat)).toEqual([0.01, 0.02, 0.03, 0.05, 0.08]);
    expect(getMemoireRingCountOptions()).toEqual([-50, -100]);
  });

  it("derives ring dimensions from stone size and setting distances", () => {
    const ring: any = {
      profileName: "P3",
      stone: [{mode: 20, rows: 2, type: 1, size: 1900, stoneCut: "brilliant"}],
      set ringWidth(value: number) { this._ringWidth = value; },
      get ringWidth() { return this._ringWidth; },
      set ringHeight(value: number) { this._ringHeight = value; },
      get ringHeight() { return this._ringHeight; },
    };

    const result = applyMemoireRingDimensions(ring, data);

    expect(result.valid).toBeTrue();
    expect(result.ringWidth).toBe(2500);
    expect(result.ringHeight).toBe(1428);
    expect(ring.ringWidth).toBe(2500);
    expect(ring.ringHeight).toBe(1428);
  });
});
