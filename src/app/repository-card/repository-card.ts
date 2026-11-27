import { Component, Input } from '@angular/core';
import type { Repository } from '../repository';

@Component({
  selector: 'app-repository-card',
  templateUrl: './repository-card.html',
  styleUrl: './repository-card.css',
})
export class RepositoryCard {
  @Input({ required: true }) repository!: Repository;
}
