import {Component, ViewEncapsulation, ChangeDetectionStrategy} from '@angular/core';
import {AppComponent} from "../app.component";
import {RingData} from "../app.ringdata";
import {environment} from "../../environments/environment";
import {iProfile} from "../app.interfaces";

@Component({
    selector: 'x-config-profile',
    templateUrl: './config-profile.component.html',
    styleUrls: ['./config-profile.component.scss'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ConfigProfileComponent
{
  app: AppComponent = AppComponent.app;
  ringData: RingData[] = RingData.list;
  env = environment;

  setProfile(profileName: string)
  {
    if (this.app.isMemoireRingEditorOpen()) {
      if (!this.app.isMemoireRingProfile(profileName)) return;
      this.ringData[3].profileName = profileName;
      this.app.applyMemoireRingRules();
      return;
    }

    if (this.app.state.configMode >= 0 && this.app.state.configMode < this.ringData.length && this.app.state.configMode !== 2)
      this.ringData[this.app.state.configMode].profileName = profileName;
    else if (this.app.state.configMode == 2 && this.app.isRingEditorOpen())
      this.ringData[2].profileName = profileName;
    else if (this.app.state.configMode == 3)
      this.ringData[3].profileName = profileName;
    else
    {
      this.ringData[0].profileName = profileName;
      this.ringData[1].profileName = profileName;
    }
  }

  isProfileSelected(profileName: string, ringIndex: number | undefined = undefined): boolean
  {
    let result = false;

    let list = [];
    if (ringIndex != undefined && RingData.list.length > ringIndex)
    {
      if (this.app.state.configMode == 0 && ringIndex != 0)
        return false;
      if (this.app.state.configMode == 1 && ringIndex != 1)
        return false;
      if (this.app.state.configMode == 2 && this.app.isRingEditorOpen() && ringIndex != 2)
        return false;
      if (this.app.state.configMode == 3 && ringIndex != 3)
        return false;

      list.push(RingData.list[ringIndex]);
    }
    else
    {
      if (this.app.state.configMode == 0)
        list.push(RingData.list[0]);
      else if (this.app.state.configMode == 1)
        list.push(RingData.list[1]);
      else if (this.app.state.configMode == 2 && this.app.isRingEditorOpen())
        list.push(RingData.list[2]);
      else if (this.app.state.configMode == 3)
        list.push(RingData.list[3]);
      else list.push(RingData.list[0], RingData.list[1]);
    }
    for (let i = 0; i < this.app.data.profile.length; i++)
    {
      for (let j = 0; j < list.length; j++)
      {
        if (list[j].profileName == profileName)
          result = true;

        if (result)
          break;
      }

      if (result)
        break;
    }

    return result;
  }

  getProfiles(): iProfile[] {
    if (!this.app.isMemoireRingEditorOpen()) return this.app.data.profile;
    const allowedProfiles = this.app.getMemoireRingProfileNames();
    return this.app.data.profile.filter(profile => allowedProfiles.includes(profile.name as any));
  }

  trackByFn(index:number, item:any) {
    return index;
  }
}
