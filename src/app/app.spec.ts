import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<App>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(App);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('pobiera i wyświetla repozytoria wpisanego użytkownika', () => {
    const input = fixture.nativeElement.querySelector('#owner') as HTMLInputElement;
    input.value = 'octocat';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.nativeElement.querySelector('form').dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );

    const request = http.expectOne((req) =>
      req.url === 'https://api.github.com/users/octocat/repos' && req.params.get('per_page') === '100',
    );
    expect(request.request.method).toBe('GET');
    request.flush([
      {
        id: 1,
        name: 'hello-world',
        description: 'Przykładowe repozytorium',
        html_url: 'https://github.com/octocat/hello-world',
        stargazers_count: 3,
        language: 'TypeScript',
      },
    ]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Repozytoria: octocat');
    expect(fixture.nativeElement.textContent).toContain('hello-world');
  });

  it('pokazuje walidację i nie wysyła requestu dla pustej nazwy', () => {
    fixture.nativeElement.querySelector('form').dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Wpisz poprawną nazwę');
    http.expectNone(() => true);
  });
});

