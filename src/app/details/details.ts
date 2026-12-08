import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Params, RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {
  private route = inject(ActivatedRoute);
  private personLsService = inject(PersonLs);

  personId: number = 0;
  person: Person | undefined;

  ngOnInit(): void {
    this.route.params.subscribe((params: Params) => {
      this.personId = Number(params['id']);
      this.person = this.personLsService.getPerson(this.personId);
    });
  }
}
