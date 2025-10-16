# Generowanie dashboardu z pliku `llm-plan.json`

Projekt tworzy dynamiczny dashboard w oparciu o opis layoutu zapisany w pliku `llm-plan.json`.  
Wizualna warstwa korzysta z gotowych komponentów PrimeVue, a dane i logika pochodzą z modułów w katalogu `src/core` i `src/utils`.

## Uruchomienie projektu

### Instalacja zależności
```bash
npm install
```
### Uruchomienie aplikacji developerskiej
```bash
npm run dev
```
Po uruchomieniu projekt będzie dostępny pod adresem:
http://localhost:5173

## Struktura katalogów
```bash
/public
  llm-plan.json             # opis planu dashboardu (layout + widżety)

src/
  App.vue                   # główny layout aplikacji
  main.ts                   # inicjalizacja frameworków i design systemu

  core/
    widget-registry.ts      # definicje widgetów (props: literal / function / pinia)
    dataSystem.ts           # funkcje pomocnicze, źródła danych
    functionModule.ts       # łączy komponenty i funkcje w całość

  stores/
    security.ts             # Pinia store (przykładowe dane)
    assets.ts               # drugi Pinia store

  utils/
    useWidgetProps.ts       # hook: buduje propsy widgetu z registry, funkcji i store’ów
    dataPolicy.ts           # ogólne polityki danych (jeśli używane)

  components/
    widgets/                # gotowe widżety używane w dashboardzie
      StaticInfoWidget.vue
      DeviceComplianceChart.vue
      ReportTimestampCard.vue
    LayoutRenderer.vue      # generowanie dashboardu z pliku 

vite.config.ts              # konfiguracja środowiska
```
co trzeba zrozumieć ! 
src/core/widget-registry.ts	Deklaratywny opis wszystkich widżetów – definiuje, skąd każdy z nich pobiera dane (literal, function, pinia).
src/utils/useWidgetProps.ts	Buduje propsy widgetu na podstawie definicji z widget-registry.ts. Wywołuje funkcje, pobiera dane ze store’ów itd.
src/components/LayoutRenderer.vue	Odpowiada za interpretację pliku llm-plan.json i generowanie widżetów na ekranie.

## TO DO 
Zadaniem jest przygotowanie dwóch wersji dashboardu z różnymi design systemami:

Material Design (Vuetify 3)
Porsche Design System (PDS)

Oba systemy powinny zostać przetestowane w Vue.js.

Zakres testów
Wystarczy przygotować kilka prostych komponentów (3–4), które:
przyjmują dane statyczne,
wykorzystują funkcję bez parametrów,
wywołują funkcję z parametrami,
pobierają dane z Pinia store (sesji).

Dane wejściowe i typy można podejrzeć w pliku
src/core/widget-registry.ts.
Co należy zmienić / dostosować
main.ts i App.vue – podmienić konfigurację frameworka i design systemu (np. z PrimeVue na Vuetify lub PDS).
functionModule.ts, widget-registry.ts, dataSystem.ts – dostosować funkcje i powiązania, jeśli nowe komponenty mają inne wymagania.
stores – uzupełnić o dane wymagane przez testowe komponenty (np. security lub assets).

Ważne jest, aby po zmianach:
LayoutRenderer.vue wciąż poprawnie generował układ dashboardu,
useWidgetProps.ts działał poprawnie i nie powodował błędów przy wywołaniach funkcji lub pobieraniu danych.


## Cel

Zweryfikować, czy logika generowania dashboardu (LayoutRenderer.vue, useWidgetProps.ts, widget-registry.ts) pozostaje niezależna od użytego design systemu – tzn. czy można podmienić PrimeVue → Vuetify → PDS bez przepisywania kodu logiki.

### Z pobocznych rzeczy nie działają funkcje async  (przekazywanie do komponentu danych z funkcji async - NIE ROZWIĄZANE)