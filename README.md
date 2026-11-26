# GitLupa

Aplikacja frontendowa do przeglądu publicznych repozytoriów GitHub. Wpisz login użytkownika lub organizacji, aby zobaczyć do 100 repozytoriów. Możesz też filtrować wyniki po nazwie, opisie lub języku.

## Uruchomienie

Wymagany Node.js `^20.19.0`, `^22.12.0` albo `^24.0.0` oraz npm.

```bash
npm install
npm start
```

Aplikacja będzie dostępna pod adresem `http://localhost:4200/`

## Technologie

- Angular 22 (standalone components, signals)
- TypeScript i Angular Reactive Forms
- Angular HttpClient oraz GitHub REST API
- CSS, responsywny układ i podstawy dostępności

## Zagadnienia z Frontend Academy

- Komponent aplikacji i kompozycja widoku z semantycznych elementów HTML
- Stan interfejsu oparty o signals: ładowanie, błąd, wyniki i filtrowanie
- Formularz wyszukiwania z walidacją nazwy użytkownika
- Komunikacja z publicznym REST API, obsługa błędów i stanów pustych
- Dostępność: etykiety, komunikaty dla czytników ekranu, widoczny fokus i ograniczenie animacji przy `prefers-reduced-motion`
- Responsywność oraz podstawowe praktyki bezpieczeństwa linków otwieranych w nowej karcie

## API

Repozytoria pobierane są z endpointu `GET https://api.github.com/users/{username}/repos`
