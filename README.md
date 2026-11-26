# GitLupa

Aplikacja frontendowa do przeglądu publicznych repozytoriów GitHub. Wpisz login użytkownika lub organizacji, aby zobaczyć do 100 repozytoriów. Wyniki można filtrować po nazwie, opisie lub języku.

## Demo

https://toudidel.github.io/gitlupa/

## Uruchomienie

Wymagany Node.js `^20.19.0`, `^22.12.0` albo `^24.0.0` oraz npm.

```bash
npm install
npm start
```

Aplikacja będzie dostępna pod adresem `http://localhost:4200/`.

## Testy

Uruchom testy poleceniem:

```bash
npm test -- --no-watch
```

Testy w [`src/app/app.spec.ts`](src/app/app.spec.ts) sprawdzają wysłanie zapytania i wyświetlenie repozytorium oraz walidację pustego pola bez requestu.

## Linter

Sprawdzenie kodu TypeScript i szablonów Angulara:

```bash
npm run lint
```

## Technologie

- Angular 22 — standalone component i signals
- TypeScript, Angular Reactive Forms i HttpClient
- Vitest i jsdom do testów
- ESLint z angular-eslint
- GitHub REST API
- CSS

## Zagadnienia z Frontend Academy

| Zagadnienie | Gdzie | Jak zostało wykorzystane |
| --- | --- | --- |
| Komponenty i kompozycja widoku | [`src/app/app.ts`](src/app/app.ts), [`src/app/app.html`](src/app/app.html) | Aplikacja ma jeden standalone komponent `App`, który składa widok z semantycznych elementów HTML (`main`, `form`, `section`, `article`). Szablon używa wbudowanych bloków Angulara `@if` i `@for`. Nie wydzielałem osobnych komponentów dla kafelka repozytorium. |
| Zarządzanie stanem | [`src/app/app.ts`](src/app/app.ts) | Signals `repositories`, `isLoading`, `error`, `searchedOwner`, `filter` i `hasSearched` przechowują stan widoku. `computed` wylicza `visibleRepositories` na podstawie listy i filtra. Numer zapytania sprawia, że odpowiedź ze starszego requestu nie nadpisze nowszych wyników. |
| Formularze i walidacja | [`src/app/app.ts`](src/app/app.ts), [`src/app/app.html`](src/app/app.html) | Login jest kontrolowany przez `FormControl` z `Validators.required`. Metoda `search()` usuwa skrajne spacje i sprawdza, czy nazwa zawiera tylko litery, cyfry lub łączniki. Formularz można wysłać przyciskiem lub klawiszem Enter; przykładowe przyciski ustawiają login i wywołują tę samą metodę. |
| Komunikacja z API | [`src/app/app.config.ts`](src/app/app.config.ts), [`src/app/app.ts`](src/app/app.ts) | `provideHttpClient()` udostępnia `HttpClient`. Metoda `search()` wywołuje `GET https://api.github.com/users/{login}/repos` z sortowaniem po aktualizacji i limitem 100 wyników. Widok pokazuje stan ładowania, obsługuje błędy 404 i 403, inne błędy połączenia oraz pustą listę. |
| Renderowanie po stronie klienta (CSR) | [`src/main.ts`](src/main.ts) | `bootstrapApplication()` uruchamia aplikację w przeglądarce. Projekt nie korzysta z SSR ani SSG. |
| Podstawy wydajności | [`src/app/app.ts`](src/app/app.ts), [`src/app/app.html`](src/app/app.html) | Filtrowana lista jest wyliczana przez `computed`, a `@for` śledzi elementy po unikalnym `repo.id`, co pozwala Angularowi ponownie używać elementów DOM. Aplikacja pobiera maksymalnie 100 repozytoriów na zapytanie. |
| Dostępność | [`src/app/app.html`](src/app/app.html), [`src/app/app.css`](src/app/app.css) | Pole formularza ma widoczną etykietę powiązaną przez `for` i `id`. Sekcja wyników ma `aria-live`, a stany ładowania i błędu używają `role="status"` i `role="alert"`. Linki do repozytoriów otwierane w nowej karcie mają `rel="noopener noreferrer"`; fokus klawiatury jest widoczny dzięki `:focus-visible`. |
| Responsywność | [`src/app/app.css`](src/app/app.css) | Kafelki repozytoriów są układane w dwóch kolumnach, a przy szerokości ekranu do 540 px przechodzą do jednej kolumny. Marginesy i nagłówek wyników również dostosowują się do wąskiego ekranu. |
| Testy | [`src/app/app.spec.ts`](src/app/app.spec.ts), [`angular.json`](angular.json) | Vitest i Angular `TestBed` sprawdzają poprawne żądanie HTTP wraz z wyświetleniem wyniku oraz brak requestu dla pustej nazwy. |
| Lintowanie | [`eslint.config.js`](eslint.config.js), [`package.json`](package.json) | `angular-eslint` sprawdza kod TypeScriptu i szablony HTML; uruchomienie: `npm run lint`. |

Projekt nie implementuje SSR/SSG.

## API

Repozytoria pobierane są z endpointu `GET https://api.github.com/users/{username}/repos`. Zapytanie publiczne nie wymaga tokena GitHub, ale podlega limitowi API dla niezalogowanych użytkowników.

