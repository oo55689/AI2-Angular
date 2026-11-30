import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Housing } from '../housing';
import { HousingLocationInfo } from '../housinglocation';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details {
  route = inject(ActivatedRoute);
  housingService = inject(Housing);

  housingLocation: HousingLocationInfo | undefined;
  error = '';

  constructor() {
    const housingLocationId = Number(this.route.snapshot.params['id']);

    this.housingService
      .getHousingLocationById(housingLocationId)
      .then((housingLocation) => {
        this.housingLocation = housingLocation;

        if (!housingLocation) {
          this.error = 'Housing location not found.';
        }
      })
      .catch(() => {
        this.error = 'Failed to load housing location.';
      });
  }
}
