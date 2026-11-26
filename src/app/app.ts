import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';

interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly http = inject(HttpClient);
  private requestNumber = 0;

  protected readonly owner = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });
  protected readonly filter = signal('');
  protected readonly repositories = signal<Repository[]>([]);
  protected readonly searchedOwner = signal('');
  protected readonly isLoading = signal(false);
  protected readonly error = signal('');
  protected readonly hasSearched = signal(false);
  protected readonly visibleRepositories = computed(() => {
    const query = this.filter().toLowerCase();
    return this.repositories().filter((repo) =>
      `${repo.name} ${repo.description ?? ''} ${repo.language ?? ''}`.toLowerCase().includes(query),
    );
  });

  protected submit(event: SubmitEvent): void {
    event.preventDefault();
    this.search();
  }

  protected search(): void {
    const username = this.owner.value.trim();
    if (!/^[a-zA-Z0-9-]+$/.test(username)) {
      this.owner.markAsTouched();
      this.error.set('Wpisz nazwę konta GitHub (litery, cyfry i łączniki).');
      return;
    }

    this.owner.setValue(username);
    const requestNumber = ++this.requestNumber;
    this.searchedOwner.set(username);
    this.isLoading.set(true);
    this.hasSearched.set(true);
    this.error.set('');
    this.filter.set('');

    this.http
      .get<Repository[]>(`https://api.github.com/users/${encodeURIComponent(username)}/repos`, {
        params: { sort: 'updated', per_page: '100' },
      })
      .pipe(finalize(() => {
        if (requestNumber === this.requestNumber) this.isLoading.set(false);
      }))
      .subscribe({
        next: (repos) => {
          if (requestNumber === this.requestNumber) this.repositories.set(repos);
        },
        error: (err: { status: number }) => {
          if (requestNumber !== this.requestNumber) return;
          this.repositories.set([]);
          this.error.set(err.status === 404
            ? `Nie znaleziono użytkownika „${username}”.`
            : err.status === 403
              ? 'GitHub ograniczył liczbę zapytań. Spróbuj ponownie za chwilę.'
              : 'Nie udało się pobrać danych z GitHuba. Sprawdź połączenie i spróbuj ponownie.');
        },
      });
  }
}
