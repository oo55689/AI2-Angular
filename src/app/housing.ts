import { Injectable } from '@angular/core';
import { HousingLocationInfo } from './housinglocation';

@Injectable({
  providedIn: 'root'
})
export class Housing {
  url = 'http://localhost:54689/locations';

  async getAllHousingLocations(): Promise<HousingLocationInfo[]> {
    const response = await fetch(this.url);

    if (!response.ok) {
      throw new Error('Failed to fetch housing locations');
    }

    return await response.json();
  }

  async getHousingLocationById(
    id: number
  ): Promise<HousingLocationInfo | undefined> {
    const response = await fetch(`${this.url}/${id}`);

    if (response.status === 404) {
      return undefined;
    }

    if (!response.ok) {
      throw new Error('Failed to fetch housing location');
    }

    return await response.json();
  }
}
