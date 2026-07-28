import {Component, ViewEncapsulation, ChangeDetectionStrategy} from '@angular/core';
import {RingData} from "../app.ringdata";
import {AppComponent, addToCart} from "../app.component";
import {environment} from "../../environments/environment";
import {RingPresetSlot} from "../preset-slots";

@Component({
    selector: 'x-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class FooterComponent {
  app = AppComponent.app;
  ringData = RingData.list;
  baseUrl = window.location.host;
  env = environment;
  constructor() {
  }

  addToCart() {
    addToCart();
  }

  isRingVisible(index: number): boolean {
    return index < 2 || this.ringData[index]?.cartActive;
  }

  toggleRing(index: number): void {
    if (index === RingPresetSlot.Engagement || index === RingPresetSlot.Memoire) {
      this.app.removeOptionalRing(index);
      return;
    }
    this.ringData[index].cartActive = !this.ringData[index].cartActive;
  }
}
