import {Component, DoCheck, Input, OnInit, ViewChild, ViewEncapsulation, ChangeDetectionStrategy} from '@angular/core';
import {AppComponent} from "../app.component";
import {RingData} from "../app.ringdata";
import {
  iFreeStone,
  iStoneCount, iStoneDistribution,
  iStoneMode, iStonePosition,
  iStoneQuality,
  iStoneSize,
  iStoneCut,
  iStoneType,
  iStoneColor
} from "../app.interfaces";
import {environment} from "../../environments/environment";
import {cRing} from "../webgl/cRing";
import {map} from "../app.helper";
import {DropdownComponent} from "../dropdown/dropdown.component";
import {StonexyComponent} from "../stonexy/stonexy.component";
import {stoneCalc_addFreeStone} from "../webgl/stoneCalc";
import {
  findStoneCut,
  findStoneCutByLegacyId,
  getAllowedStoneColors,
  getAllowedStoneCuts,
  getAllowedStoneQualities,
  getAllowedStoneSizes,
  getAllowedStoneTypes,
  getStoneCutId,
  getStoneCuts,
  getStoneSettingMode,
  getStoneTypes,
  normalizeStoneSelection
} from "../stone-taxonomy";
import {resolveStonePreviewAsset, stonePreviewAlt, usesFallbackStonePreview} from "../stone-preview-assets";
import {Log} from "../logger/logger.component";
import {
  getMemoireRingCountOptions,
  getMemoireRingStoneCutOptions,
  getMemoireRingStoneSizeOptions,
  getMemoireStoneModeItems,
  isMemoireRingStoneMode
} from "../memoire-ring-rules";

@Component({
    selector: 'x-config-stone',
    templateUrl: './config-stone.component.html',
    styleUrls: ['./config-stone.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})

export class ConfigStoneComponent implements OnInit, DoCheck {
  @Input() ringId: number = 0;
  app = AppComponent.app;
  ringData = RingData.list;
  env = environment;

  items = [] as iStoneMode[];
  curStoneMode: iStoneMode | null = null;

  stoneCount = [] as number[];
  stoneRows = [] as number[];
  stoneMaterialTypeOptions: iStoneType[] = [];
  stoneCutOptions: iStoneCut[] = [];
  stoneSizeOptions: iStoneSize[] = [];
  stoneQualityOptions: iStoneQuality[] = [];
  stoneColorOptions: iStoneColor[] = [];
  selectedStoneMaterialType: iStoneType | null = null;
  selectedStoneCut: iStoneCut | null = null;
  selectedStoneSize: iStoneSize | null = null;
  stoneQualityVisible = false;
  stoneColorVisible = false;
  private stoneOptionsSignature = "";
  private missingPreviewWarnings = new Set<string>();

  @ViewChild('stonexy') stonexy: StonexyComponent | undefined = undefined;
  @ViewChild('stoneSize_mode11') stoneSize_mode11: DropdownComponent | undefined = undefined;

  constructor() {
    this.closeStoneMode();
  }

  ngOnInit() {
    let that = this;

    // => stoneCount
    this.stoneCount = [] as number[];

    AppComponent.app.data.stoneCount.forEach(function (e: iStoneCount) {
      that.stoneCount.push(e.id);
    })
    for (let i = 1; i <= 100; i++) {
      this.stoneCount.push(i);
    }
    // <= stoneCount

    // => stoneRows
    this.stoneRows = [] as number[];
    let maxRows = AppComponent.app.data.stoneRowsMax;

    for (let i = 1; i <= maxRows; i++)
      this.stoneRows.push(i);
    // <= stoneRows

  }

  ngDoCheck() {
    this.refreshStoneOptions();
  }

  curStoneGroup() {
    return cRing.curStoneGroup;
  }

  isMemoireRingEditor(): boolean {
    return this.app.isMemoireRingEditorOpen(this.ringId);
  }

  // => Mode ===========================================================================================================
  isActive_stoneMode(item: iStoneMode) {
    let result = null;

    if (item.mode == this.ringData[this.ringId].stone[cRing.curStoneGroup].mode) {
      result = item;
    }

    if (!result && item.items) {
      let items = item.items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].mode == this.ringData[this.ringId].stone[cRing.curStoneGroup].mode) {
          result = items[i];
          break;
        }
      }
    }

    this.curStoneMode = result;
    return this.curStoneMode ? true : false;
  }

  getStoneModeItems(): iStoneMode[] {
    return this.isMemoireRingEditor()
      ? getMemoireStoneModeItems(this.items)
      : this.items;
  }

  isDisabled_stoneMode(item: iStoneMode) {
    if (item.mode == 0)
      return false;

    let ringData = this.ringData[this.ringId];

    let ring = cRing.list.find(e => {
      return e.ringData.index == ringData.index;
    })

    // if (ring && ring.calc.stoneMinMaxCurSize.length == 0)
    //   return true;

    let itemModes = [] as number[];
    if (item.mode)
      itemModes.push(item.mode);
    else if (item.items) {
      item.items.forEach(e => {
        if (e.mode)
          itemModes.push(e.mode)
      })
    }

    let profile = AppComponent.app.data.profile.find(e => {
      return e.name == ringData.profileName;
    })

    let result = false;

    if (profile) {
      let intersection = profile.stoneModes.filter(x => itemModes.includes(x));
      result = !intersection.length;
    }

    // if (ring && ring.calc.stoneMinMaxCurSize.length == 0 && item.mode != 31 && result) {
    //   result = false;
    // }

    if (item.minRingWidth && item.minRingWidth > ringData.ringWidth)
      result = true;

    return result;
  }

  selectStoneMode(item: iStoneMode) {
    if (item.items) {
      this.items = this.isMemoireRingEditor() ? getMemoireStoneModeItems(item.items) : item.items;
    } else if (item.mode != undefined) {
      if (this.isMemoireRingEditor() && !isMemoireRingStoneMode(item.mode)) return;
      if (item.mode !== 0 && this.ringData[this.ringId].hasExteriorEngraving) {
        const ok = window.confirm("Außengravur und Steinbesatz sind auf demselben Ring nicht kombinierbar. Außengravur entfernen und Steinbesatz wählen?");
        if (!ok) return;
        RingData.setExteriorEngravingType(this.ringData[this.ringId], "none");
      }

      if (item.defaultStoneSize != undefined && item.defaultStoneSize > 0)
        this.ringData[this.ringId].stone[cRing.curStoneGroup].size = item.defaultStoneSize;

      RingData.setStoneMode(this.ringData[this.ringId], cRing.curStoneGroup, item);
      this.applyMemoireRules();
      this.closeStoneMode();
    }
  }

  closeStoneMode() {
    this.items = this.isMemoireRingEditor()
      ? getMemoireStoneModeItems(this.app.data.stoneMode)
      : this.app.data.stoneMode;
  }

  // <= Mode

  // => Stone taxonomy ================================================================================================
  getStoneGroup() {
    const ringData = this.ringData[this.ringId];
    return ringData.stone[cRing.curStoneGroup];
  }

  getSelectionContext() {
    const stoneGroup = this.getStoneGroup();
    return {
      stoneMode: stoneGroup.mode,
      settingMode: getStoneSettingMode(stoneGroup.mode),
    };
  }

  normalizeCurrentStoneSelection() {
    return normalizeStoneSelection(this.getStoneGroup(), this.app.data, this.getSelectionContext());
  }

  refreshStoneOptions(force = false) {
    const stoneGroup = this.getStoneGroup();
    const taxonomySignature = [
      (this.app.data.stoneType ?? []).length,
      (this.app.data.stoneCut ?? []).length,
      (this.app.data.stoneQuality ?? []).length,
      (this.app.data.stoneColor ?? []).length,
      (this.app.data.stoneAvailabilityRules ?? []).length,
    ].join(":");
    const rawSignature = [
      this.ringId,
      cRing.curStoneGroup,
      stoneGroup.mode,
      stoneGroup.type,
      stoneGroup.stoneType,
      stoneGroup.stoneCut,
      stoneGroup.size,
      stoneGroup.stoneQuality,
      stoneGroup.stoneColor,
      taxonomySignature,
    ].join("|");

    if (!force && rawSignature === this.stoneOptionsSignature) {
      return;
    }

    const selection = this.normalizeCurrentStoneSelection();
    const normalizedSignature = [
      this.ringId,
      cRing.curStoneGroup,
      stoneGroup.mode,
      stoneGroup.type,
      selection.stoneType,
      selection.stoneCut,
      selection.stoneSize,
      selection.stoneQuality,
      selection.stoneColor,
      taxonomySignature,
    ].join("|");

    this.stoneOptionsSignature = normalizedSignature;
    const context = this.getSelectionContext();
    this.stoneMaterialTypeOptions = getAllowedStoneTypes(this.app.data, context);
    this.selectedStoneMaterialType = getStoneTypes(this.app.data).find(item => item.id === selection.stoneType) ?? null;
    this.stoneCutOptions = getAllowedStoneCuts(this.app.data, selection.stoneType, context);
    if (this.isMemoireRingEditor()) {
      this.stoneCutOptions = getMemoireRingStoneCutOptions(this.stoneCutOptions);
    }
    this.selectedStoneCut = this.stoneCutOptions.find(item => item.id === selection.stoneCut)
      ?? findStoneCut(this.app.data, selection.stoneCut)
      ?? this.stoneCutOptions[0]
      ?? null;

    const cut = this.selectedStoneCut;
    const allowedSizes = getAllowedStoneSizes(this.app.data, selection.stoneType, selection.stoneCut, context);
    this.stoneSizeOptions = cut
      ? cut.size.filter(size => !allowedSizes.length || allowedSizes.includes(size.size))
      : [];
    if (this.isMemoireRingEditor()) {
      this.stoneSizeOptions = getMemoireRingStoneSizeOptions(stoneGroup.mode, this.stoneSizeOptions);
    }
    this.selectedStoneSize = this.stoneSizeOptions.find(size => size.size === stoneGroup.size) ?? null;

    this.stoneQualityOptions = getAllowedStoneQualities(this.app.data, selection.stoneType, selection.stoneCut, selection.stoneSize, context);
    this.stoneColorOptions = getAllowedStoneColors(this.app.data, selection.stoneType, selection.stoneCut, selection.stoneSize, context);
    this.stoneQualityVisible = this.stoneQualityOptions.length > 0;
    const type = getStoneTypes(this.app.data).find(item => item.id === selection.stoneType);
    this.stoneColorVisible = type?.requiresColor === true;
  }

  getOptions_stoneMaterialType(): iStoneType[] {
    this.refreshStoneOptions();
    return this.stoneMaterialTypeOptions;
  }

  getValue_stoneMaterialType(): iStoneType | null {
    this.refreshStoneOptions();
    return this.selectedStoneMaterialType;
  }

  onValueFormat_stoneMaterialType(value: iStoneType) {
    return value?.name ?? null;
  }

  onSelect_stoneMaterialType(value: iStoneType) {
    RingData.setStoneType(this.ringData[this.ringId], cRing.curStoneGroup, value.id);
    this.refreshStoneOptions(true);
  }

  getValue_stoneCut(): iStoneCut | null {
    this.refreshStoneOptions();
    return this.selectedStoneCut;
  }

  getOptions_stoneCut(): iStoneCut[] {
    this.refreshStoneOptions();
    return this.stoneCutOptions;
  }

  onValueFormat_stoneCut(value: iStoneCut) {
    if (value)
      return "<img class='icon' src='" + environment.assetFolderLocation + "/assets/imgui/" + value.img + "'></img>" + value.name;
    return null;
  }

  onValueHidden_stoneCut(that: ConfigStoneComponent, value: iStoneCut) {
    let ringData = that.ringData[that.ringId];

    return (value.allowedStoneMode.indexOf(that.getStoneGroup().mode) == -1 ||
      value.size[0].minRingWidth >= ringData.ringWidth ||
      value.size[0].minRingHeight >= ringData.ringHeight);
  }

  onSelect_stoneCut(value: iStoneCut) {
    RingData.setStoneCut(this.ringData[this.ringId], cRing.curStoneGroup, value);
    this.applyMemoireRules();
    this.refreshStoneOptions(true);
  }

  // <= Stone taxonomy

  // => Size ===========================================================================================================
  getOptions_stoneSize() {
    this.refreshStoneOptions();
    return this.stoneSizeOptions;
  }

  getValue_stoneSize() {
    this.refreshStoneOptions();
    return this.selectedStoneSize;
  }

  onValueFormat_stoneSize(sizeItem: iStoneSize) {
    if (sizeItem)
      return (sizeItem.size / 1000).toFixed(1) + "mm / " + sizeItem.carat + "ct";
    return null;
  }

  onValueHidden_stoneSize(that: ConfigStoneComponent, sizeItem: iStoneSize) {
    let ringData = that.ringData[that.ringId];
    let minSize = 0;
    let maxSize = 9999;
    let ring = cRing.list.find(e => {
      return e.ringData.index == ringData.index;
    })
    if (ring) {
      let stoneCalcData = ring.stoneCalcData;
      if (stoneCalcData) {
        minSize = stoneCalcData.minSize;
        maxSize = stoneCalcData.maxSize;
      }
    }
    return !(ringData.ringWidth >= sizeItem.minRingWidth
      && ringData.ringHeight >= sizeItem.minRingHeight
      && minSize <= sizeItem.size
      && maxSize >= sizeItem.size
    );

    return false;
  }

  onSelect_stoneSize(value: iStoneSize) {
    RingData.setStoneSize(this.ringData[this.ringId], cRing.curStoneGroup, value);
    this.applyMemoireRules();
    this.refreshStoneOptions(true);
  }

  // <= Size

  // => Quality ========================================================================================================
  setValue_stoneQuality(item: iStoneQuality) {
    RingData.setStoneQuality(this.ringData[this.ringId], cRing.curStoneGroup, item);
    this.refreshStoneOptions(true);
  }

  getOptions_stoneQuality(): iStoneQuality[] {
    this.refreshStoneOptions();
    return this.stoneQualityOptions;
  }

  getOptions_stoneColor(): iStoneColor[] {
    this.refreshStoneOptions();
    return this.stoneColorOptions;
  }

  isVisible_stoneQuality(): boolean {
    this.refreshStoneOptions();
    return this.stoneQualityVisible;
  }

  isVisible_stoneColor(): boolean {
    this.refreshStoneOptions();
    return this.stoneColorVisible;
  }

  getStoneQualityLabel(item: iStoneQuality): string {
    return item.label ?? item.name ?? String(item.id);
  }

  getStoneQualityHelp(item: iStoneQuality): string | null {
    return item.description ?? item.helpText ?? null;
  }

  setValue_stoneColor(item: iStoneColor) {
    RingData.setStoneColor(this.ringData[this.ringId], cRing.curStoneGroup, item.id);
    this.refreshStoneOptions(true);
  }

  getStoneColorPreviewSrc(item: iStoneColor): string {
    if (usesFallbackStonePreview(item) && !this.missingPreviewWarnings.has(item.id)) {
      this.missingPreviewWarnings.add(item.id);
      Log("error", "Keine generierte Edelstein-Vorschau fuer Steinfarbe " + item.id + " vorhanden.");
    }
    return `${this.env.assetFolderLocation}/${resolveStonePreviewAsset(item)}`;
  }

  getStoneColorPreviewAlt(item: iStoneColor): string {
    return stonePreviewAlt(item);
  }

  // <=

  // => Distribution ===================================================================================================
  isVisible_distribution() {
    if (this.isMemoireRingEditor()) return false;
    let stoneGroup = this.ringData[this.ringId].stone[cRing.curStoneGroup];
    let notAllowedModes = [20, 31, 42,43,44, 45];
    return notAllowedModes.indexOf(stoneGroup.mode) == -1;
  }

  getValue_stoneDistribution() {
    let stoneGroup = this.ringData[this.ringId].stone[cRing.curStoneGroup];
    return this.app.data.stoneDistribution.find(function (e: iStoneDistribution) {
      return e.id == stoneGroup.distribution;
    })
  }

  onValueFormat_stoneDistribution(item: iStoneDistribution) {
    return item.name;
  }

  onSelect_stoneDistribution(item: iStoneDistribution) {
    RingData.setStoneDistribution(this.ringData[this.ringId], cRing.curStoneGroup, item);
  }

  // <= Distribution

  // => Count ==========================================================================================================
  isVisible_count() {
    let stoneMode = this.ringData[this.ringId].stone[cRing.curStoneGroup].mode;
    if (stoneMode == 35) return false;
    return true;
  }

  getTitle_stoneCount(): string {
    if (this.isMemoireRingEditor()) return "Anzahl pro Reihe";

    let result = this.hasRows() ? 'Anzahl pro Reihe' : 'Anzahl';

    let stoneGroup = this.ringData[this.ringId].stone[cRing.curStoneGroup];
    if (stoneGroup.count < 0)
      result += " (" + stoneGroup.countReal / stoneGroup.rows + ")";

    return result;
  }

  getValue_stoneCount() {
    return this.ringData[this.ringId].stone[cRing.curStoneGroup].count;
  }

  getOptions_stoneCount(): number[] {
    return this.isMemoireRingEditor() ? getMemoireRingCountOptions() : this.stoneCount;
  }

  onValueFormat_stoneCount(item: number) {
    if (item < 0) {
      let result = AppComponent.app.data.stoneCount.find(e => {
        return e.id == item;
      })

      if (result)
        return result.name;
    }

    return item;
  }

  onValueHidden_stoneCount(that: ConfigStoneComponent, value: number) {
    if (that.isMemoireRingEditor()) {
      return getMemoireRingCountOptions().indexOf(value) === -1;
    }

    let ringData = that.ringData[that.ringId];
    let stoneGroup = ringData.stone[cRing.curStoneGroup];

    let test = [31];
    if (value < 0 && test.indexOf(stoneGroup.mode) != -1) return true;

    // Verschnitt und Kanal seitlich nur "Voll" zulassen
    test = [42, 43, 44, 45];
    if (test.indexOf(stoneGroup.mode) != -1 && value < 0 && value > -100) return true;

    test = [20, 40, 41, 42, 43, 44, 45];
    if (value < 0 && that.isVisible_distribution() || test.indexOf(stoneGroup.mode) != -1 && stoneGroup.distribution < 33) return false;

    let ring = cRing.list.find(e => {
      return e.ringData.index == that.ringId;
    })

    if (ring) {
      let stoneCalcData = ring.stoneCalcData;
      let maxCount = stoneCalcData ? stoneCalcData.maxCount : 100;
      return value > maxCount;
    }

    return false;
  }

  onSelect_stoneCount(item: number) {
    RingData.setStoneCount(this.ringData[this.ringId], cRing.curStoneGroup, item);
    this.applyMemoireRules();
  }

  // <= Count

  // => Rows ===========================================================================================================
  getValue_stoneRows() {
    return this.ringData[this.ringId].stone[cRing.curStoneGroup].rows;
  }

  onValueHidden_stoneRows(that: ConfigStoneComponent, value: number) {
    let ringData = that.ringData[that.ringId];
    let stoneGroup = ringData.stone[cRing.curStoneGroup];

    let ring = cRing.list.find(e => {
      return e.ringData.index == ringData.index;
    })

    if (ring && ring.stoneCalcData) return value > ring.stoneCalcData.maxRows;

    return false;
  }

  onSelect_stoneRows(item: number) {
    if (this.isMemoireRingEditor()) item = 1;
    RingData.setStoneRows(this.ringData[this.ringId], cRing.curStoneGroup, item);
    this.applyMemoireRules();
  }

  hasRows(): boolean {
    if (this.isMemoireRingEditor()) return false;
    let stoneGroup = this.ringData[this.ringId].stone[cRing.curStoneGroup];
    return stoneGroup.mode === 20;
  }

  // <= Rows

  // => Position =======================================================================================================
  isVisible_stonePosition() {
    if (this.isMemoireRingEditor()) return false;
    let stoneMode = this.ringData[this.ringId].stone[cRing.curStoneGroup].mode;
    return stoneMode < 40 && stoneMode != 31 && stoneMode != 35 && stoneMode != 36;
  }

  setValue_stonePosition(item: iStonePosition) {
    let ringData = this.ringData[this.ringId];
    let odmSegments = ringData.stone[cRing.curStoneGroup].odm;

    let value = this.ringData[this.ringId].ringWidth / 2;

    if (item.id != 0 && odmSegments) {
      if (item.id == -1) value += (odmSegments[0].minXSafe != undefined) ? odmSegments[0].minXSafe : odmSegments[0].minX;
      else { // @ts-ignore
        value += (odmSegments[odmSegments.length - 1].maxXSafe != undefined) ? odmSegments[odmSegments.length - 1].maxXSafe : odmSegments[odmSegments.length - 1].maxX;
      }
    }

    RingData.setStonePositionValue(this.ringData[this.ringId], cRing.curStoneGroup, value);
  }

  // <= Position

  // => Free Stones ====================================================================================================
  onClick_addFreeStone() {
    if (this.stoneSize_mode11) {
      let that = this;
      let ring = cRing.list.find(e => {
        return e.ringData.index == that.ringId;
      })
      if (ring) {
        stoneCalc_addFreeStone(ring, this.stoneSize_mode11.value.size);
        ring.ringData.isDirty = true;
      }
    }
  }

  getValue_freeStoneX(xDiv: any) {
    let ringData = this.ringData[this.ringId];
    let x = map(xDiv, -5000, 5000, -ringData.ringWidth / 2, ringData.ringWidth / 2);
    return (x / 1000).toFixed(1);// + "mm";
  }

  getValue_freeStoneY(yRad: any) {
    let grad = map(yRad, Math.PI, -Math.PI, 180, -180);
    return (grad).toFixed(1) + "°";
  }

  getValue_freeStoneSize(size: number) {
    let ringData = this.ringData[this.ringId];
    let stoneGroup = ringData.stone[cRing.curStoneGroup];
    let stoneType = findStoneCutByLegacyId(this.app.data, stoneGroup.type);

    if (!stoneType) return "???";

    let stoneSizeItem = stoneType.size.find(function (e) {
      return e.size == size;//stoneGroup.size;
    })
    if (stoneSizeItem)
      return stoneSizeItem.carat + "ct./"+(size / 1000).toFixed(1) + "mm";

    return "???";
  }

  delete_freeStone(i: number) {
    let ringData = this.ringData[this.ringId];
    let freeStones = ringData.stone[cRing.curStoneGroup].freeStones;
    if (freeStones) {
      let newFreeStones = [] as iFreeStone[];
      freeStones.forEach(function (e, index) {
        if (index != i)
          newFreeStones.push(e);
      })
      ringData.stone[cRing.curStoneGroup].freeStones = newFreeStones;
      this.ringData[this.ringId].isDirty = true;
    }

  }

  // <= Free Stones

  trackByFn(index: number, item: any) {
    return index;
  }

  private applyMemoireRules(): void {
    if (this.isMemoireRingEditor()) {
      this.app.applyMemoireRingRules();
      this.refreshStoneOptions(true);
    }
  }
}
