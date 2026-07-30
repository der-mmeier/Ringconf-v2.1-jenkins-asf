import {ElementRef} from "@angular/core";
import {AppComponent} from "../app.component";
import {RingData} from "../app.ringdata";
import {ConfigEngravingComponent, formatRemainingChars} from "./config-engraving.component";
import {cRing} from "../webgl/cRing";

describe("ConfigEngravingComponent engraving infotext", () => {
  beforeEach(() => {
    (AppComponent as unknown as {app: unknown}).app = {
      data: {
        engraving: {
          maxLength: 10,
          exterior: {
            maxTextLength: 12,
          },
        },
      },
    };
    (RingData as unknown as {list: unknown[]}).list = [
      {engraving: "", exteriorEngraving: {text: ""}, isDirty: false},
      {engraving: "", exteriorEngraving: {text: ""}, isDirty: false},
    ];
    (cRing as unknown as {list: unknown[]}).list = [];
  });

  afterEach(() => {
    (cRing as unknown as {list: unknown[]}).list = [];
  });

  it("formats remaining characters without a component callback", () => {
    expect(formatRemainingChars(6)).toBe("noch 6 Zeichen möglich");
    expect(formatRemainingChars(-2)).toBe("noch 0 Zeichen möglich");
  });

  it("returns a ready-to-render infotext string for female and male inner engraving", () => {
    const female = createComponent(0);
    const male = createComponent(1);

    female.setInnerEngravingDraft("Anna");
    male.setInnerEngravingDraft("Max");

    expect(female.getInnerEngravingInfoText()).toBe("noch 6 Zeichen möglich");
    expect(male.getInnerEngravingInfoText()).toBe("noch 7 Zeichen möglich");
  });

  it("handles empty and maximum-length inner engraving text", () => {
    const component = createComponent(0);

    component.setInnerEngravingDraft("");
    expect(component.getInnerEngravingInfoText()).toBe("noch 10 Zeichen möglich");

    component.setInnerEngravingDraft("1234567890");
    expect(component.getInnerEngravingInfoText()).toBe("noch 0 Zeichen möglich");

    component.setInnerEngravingDraft("12345678901");
    expect(component.getInnerEngravingDraft()).toBe("1234567890");
    expect(component.getInnerEngravingInfoText()).toBe("noch 0 Zeichen möglich");
  });

  it("survives repeated change-detection-style reads without a callback exception", () => {
    const component = createComponent(0);
    component.setInnerEngravingDraft("abc");

    expect(component.getInnerEngravingInfoText()).toBe("noch 7 Zeichen möglich");
    expect(component.getInnerEngravingInfoText()).toBe("noch 7 Zeichen möglich");
    expect(component.getInnerEngravingInfoText()).toBe("noch 7 Zeichen möglich");
  });

  it("keeps exterior engraving remaining-character calculation independent of inner textbox state", () => {
    const component = createComponent(0);
    component.exteriorTextDraft[0] = "Aussen";

    expect(component.getExteriorRemainingChars()).toBe(6);
  });

  it("updates inner engraving through material-only rendering without moving stones", () => {
    const female = createRingDataForEngravingRegression();
    (RingData as unknown as {list: unknown[]}).list = [female, createRingDataForEngravingRegression(1)];
    const requestMaterialOnlyUpdate = jasmine.createSpy("requestMaterialOnlyUpdate");
    (cRing as unknown as {list: unknown[]}).list = [{
      ringData: female,
      requestMaterialOnlyUpdate,
    }];
    const component = createComponent(0);
    const before = snapshotStoneGeometry(female);

    (component as unknown as {applyInnerEngravingPreview(value: string): void}).applyInnerEngravingPreview("A");

    expect(female.engraving).toBe("A");
    expect(snapshotStoneGeometry(female)).toEqual(before);
    expect(female.isDirty).toBeFalse();
    expect(requestMaterialOnlyUpdate).toHaveBeenCalledTimes(1);
  });

  it("updates engraving font through material-only rendering without moving stones", () => {
    const female = createRingDataForEngravingRegression();
    const male = createRingDataForEngravingRegression(1);
    (RingData as unknown as {list: unknown[]}).list = [female, male];
    const femaleMaterialUpdate = jasmine.createSpy("femaleMaterialUpdate");
    const maleMaterialUpdate = jasmine.createSpy("maleMaterialUpdate");
    (cRing as unknown as {list: unknown[]}).list = [
      {ringData: female, requestMaterialOnlyUpdate: femaleMaterialUpdate},
      {ringData: male, requestMaterialOnlyUpdate: maleMaterialUpdate},
    ];
    const component = createComponent(0);
    const beforeFemale = snapshotStoneGeometry(female);
    const beforeMale = snapshotStoneGeometry(male);

    component.setFont(2);

    expect(female.engravingFont).toBe(2);
    expect(male.engravingFont).toBe(2);
    expect(snapshotStoneGeometry(female)).toEqual(beforeFemale);
    expect(snapshotStoneGeometry(male)).toEqual(beforeMale);
    expect(female.isDirty).toBeFalse();
    expect(male.isDirty).toBeFalse();
    expect(femaleMaterialUpdate).toHaveBeenCalledTimes(1);
    expect(maleMaterialUpdate).toHaveBeenCalledTimes(1);
  });
});

function createComponent(ringId: number): ConfigEngravingComponent {
  const component = new ConfigEngravingComponent(new ElementRef(document.createElement("div")));
  component.ringId = ringId;
  return component;
}

function createRingDataForEngravingRegression(index = 0): RingData {
  let isDirty = false;
  const ring = {
    _engraving: "",
    _engravingFont: 0,
    index,
    ringWidth: 5000,
    ringHeight: 1600,
    stone: [{
      mode: index === 0 ? 10 : 0,
      size: 1900,
      positionDiv: [4700, 5300],
    }],
    exteriorEngraving: {text: ""},
    get engraving() {
      return this._engraving;
    },
    get engravingFont() {
      return this._engravingFont;
    },
    get isDirty() {
      return isDirty;
    },
    set isDirty(value: boolean) {
      isDirty = value;
    },
  };
  return ring as unknown as RingData;
}

function snapshotStoneGeometry(ring: RingData) {
  return {
    ringWidth: ring.ringWidth,
    ringHeight: ring.ringHeight,
    stoneSize: ring.stone[0].size,
    positionDiv: ring.stone[0].positionDiv.slice(),
  };
}
