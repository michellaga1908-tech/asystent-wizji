/* Kompletna 61-punktowa lista kontrolna dostępności architektonicznej (stan prawny: grudzień 2026 / 2027) */
(function (global) {
  'use strict';

  const CHECKLIST_ZONES = [
    { id: 'Z1', name: 'Otoczenie, parking i dojście zewnętrzne', range: '01–07' },
    { id: 'Z2', name: 'Schody zewnętrzne i pochylnie wejściowe', range: '08–15' },
    { id: 'Z3', name: 'Strefa wejścia, drzwi główne i wiatrołap', range: '16–23' },
    { id: 'Z4', name: 'Hol wejściowy, recepcja i punkty obsługi', range: '24–30' },
    { id: 'Z5', name: 'Komunikacja pozioma — korytarze i drzwi wewnętrzne', range: '31–38' },
    { id: 'Z6', name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy', range: '39–47' },
    { id: 'Z7', name: 'Toalety dostosowane dla OzN i sanitariaty', range: '48–55' },
    { id: 'Z8', name: 'Oznakowanie, orientacja w przestrzeni i ewakuacja', range: '56–61' }
  ];

  const CHECKLIST_61 = [
    // ==================== STREFA 1 (01–07) ====================
    {
      code: '01',
      zone_id: 'Z1',
      zone_name: 'Otoczenie, parking i dojście zewnętrzne',
      slug: 'parking_miejsca_ozn',
      title: 'Miejsca postojowe dla OzN (wymiary min. 360×500 cm, liczba, odległość od wejścia)',
      critical_mode: true,
      requirement: 'Szerokość min. 360 cm (optymalnie z pasem dojścia 120 cm), długość min. 500 cm (równoległe min. 600 cm), odległość od wejścia ≤ 50 m',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'width_cm', label: 'Szerokość stanowiska', unit: 'cm', norm_min: 360 },
        { key: 'length_cm', label: 'Długość stanowiska', unit: 'cm', norm_min: 500 },
        { key: 'dist_m', label: 'Odległość do wejścia', unit: 'm', norm_max: 50 }
      ],
      default_cost_range: '1 500 – 4 500 zł netto (wyznaczenie i zmiana organizacji ruchu)'
    },
    {
      code: '02',
      zone_id: 'Z1',
      zone_name: 'Otoczenie, parking i dojście zewnętrzne',
      slug: 'parking_oznakowanie',
      title: 'Oznakowanie pionowe i poziome miejsc postojowych (koperta, słupek, kontrast)',
      critical_mode: false,
      requirement: 'Znak D-18a + T-29 na słupku (wys. krawędzi ≥ 220 cm nad chodnikiem), niebieskie tło P-24 lub wyraźna koperta z symbolem OzN o kontraście ΔLRV ≥ 30',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'sign_height_cm', label: 'Wysokość dolnej krawędzi znaku', unit: 'cm', norm_min: 220 }
      ],
      default_cost_range: '800 – 2 200 zł netto (malowanie P-24 + montaż słupka D-18a/T-29)'
    },
    {
      code: '03',
      zone_id: 'Z1',
      zone_name: 'Otoczenie, parking i dojście zewnętrzne',
      slug: 'przejscie_kraweznik',
      title: 'Przejście z parkingu na chodnik (obniżony krawężnik ≤ 2 cm, brak uskoków)',
      critical_mode: true,
      requirement: 'Uskok krawężnika ≤ 2 cm (optymalnie 0 cm wtopiony), szerokość obniżenia min. 120–150 cm, spadek najazdu ≤ 6% (wyjątkowo ≤ 8%)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'poziomica',
      measure_fields: [
        { key: 'curb_cm', label: 'Wysokość uskoku krawężnika', unit: 'cm', norm_max: 2 },
        { key: 'ramp_pct', label: 'Spadek najazdu', unit: '%', norm_max: 6, is_slope: true }
      ],
      default_cost_range: '2 000 – 5 500 zł netto (przebudowa fragmentu krawężnika i kostki)'
    },
    {
      code: '04',
      zone_id: 'Z1',
      zone_name: 'Otoczenie, parking i dojście zewnętrzne',
      slug: 'chodnik_szerokosc_spadek',
      title: 'Chodnik i dojście od granicy działki (szerokość min. 150 cm, spadek poprzeczny ≤ 2%)',
      critical_mode: true,
      requirement: 'Szerokość ciągu pieszego min. 150 cm (mijanka 180×180 cm co 25 m), spadek poprzeczny ≤ 2%, spadek podłużny ≤ 5%',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'width_cm', label: 'Szerokość użytkowa', unit: 'cm', norm_min: 150 },
        { key: 'cross_pct', label: 'Spadek poprzeczny', unit: '%', norm_max: 2, is_slope: true },
        { key: 'long_pct', label: 'Spadek podłużny', unit: '%', norm_max: 5, is_slope: true }
      ],
      default_cost_range: '3 500 – 15 000 zł netto (przełożenie nawierzchni chodnika)'
    },
    {
      code: '05',
      zone_id: 'Z1',
      zone_name: 'Otoczenie, parking i dojście zewnętrzne',
      slug: 'nawierzchnia_dojscia',
      title: 'Nawierzchnia dojścia (równa, twarda, antypoślizgowa, brak krat z otworami > 2 cm)',
      critical_mode: false,
      requirement: 'Nawierzchnia bezfazowa, stabilna i antypoślizgowa, szczeliny dylatacyjne i otwory krat ≤ 2 cm (optymalnie ≤ 1,3 cm prostopadle do kierunku ruchu)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'gap_cm', label: 'Maks. prześwit szczelin/krat', unit: 'cm', norm_max: 2 }
      ],
      default_cost_range: '1 200 – 8 000 zł netto (wymiana krat wpustowych / naprawa ubytków)'
    },
    {
      code: '06',
      zone_id: 'Z1',
      zone_name: 'Otoczenie, parking i dojście zewnętrzne',
      slug: 'przeszkody_trasa_zewn',
      title: 'Przeszkody na trasie dojścia (słupki, kosze, gałęzie, skrajnia wys. min. 220 cm)',
      critical_mode: false,
      requirement: 'Skrajnia wysokości min. 220 cm nad całą szerokością dojścia, słupki/elementy małej architektury poza pasem 150 cm i kontrastowe (ΔLRV ≥ 30)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'clearance_cm', label: 'Najniższa skrajnia pionowa', unit: 'cm', norm_min: 220 },
        { key: 'pass_cm', label: 'Prześwit obok przeszkody', unit: 'cm', norm_min: 150 }
      ],
      default_cost_range: '0 – 1 500 zł netto (przycięcie zieleni / przesunięcie koszy i słupków)'
    },
    {
      code: '07',
      zone_id: 'Z1',
      zone_name: 'Otoczenie, parking i dojście zewnętrzne',
      slug: 'oswietlenie_zewnetrzne',
      title: 'Oświetlenie zewnętrzne trasy dojścia i strefy wejściowej',
      critical_mode: false,
      requirement: 'Równomierne oświetlenie dojścia (min. 20 lx) i strefy drzwi wejściowych (min. 50–100 lx) bez efektu olśnienia i głębokich cieni',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'lux_entry', label: 'Natężenie przy wejściu (jeśli mierzono)', unit: 'lx', norm_min: 50 }
      ],
      default_cost_range: '1 200 – 4 000 zł netto (oprawa LED z czujnikiem zmierzchu/ruchu)'
    },

    // ==================== STREFA 2 (08–15) ====================
    {
      code: '08',
      zone_id: 'Z2',
      zone_name: 'Schody zewnętrzne i pochylnie wejściowe',
      slug: 'roznica_poziomow_wejscie',
      title: 'Występowanie różnicy poziomów przy wejściu głównym (liczba stopni, łączna wysokość H)',
      critical_mode: true,
      requirement: 'Brak niepokonanej różnicy poziomów > 2 cm (jeśli występują schody, musi istnieć pochylnia, platforma lub wejście z poziomu terenu)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'steps_count', label: 'Liczba stopni przy wejściu', unit: 'szt', norm_max: 0 },
        { key: 'total_h_cm', label: 'Łączna wysokość H', unit: 'cm', norm_max: 2 }
      ],
      default_cost_range: '12 000 – 45 000 zł netto (pochylnia systemowa lub podnośnik pionowy)'
    },
    {
      code: '09',
      zone_id: 'Z2',
      zone_name: 'Schody zewnętrzne i pochylnie wejściowe',
      slug: 'schody_zewn_geometria',
      title: 'Geometria schodów zewnętrznych (wysokość/głębokość stopni, brak podcięć)',
      critical_mode: false,
      requirement: 'Wysokość stopnia ≤ 15–17,5 cm (równa w całym biegu), głębokość stopnia ≥ 30–35 cm, pełne podstopnice, brak wystających nosków',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'riser_cm', label: 'Wysokość stopnia (h)', unit: 'cm', norm_max: 17.5 },
        { key: 'tread_cm', label: 'Głębokość stopnia (s)', unit: 'cm', norm_min: 30 }
      ],
      default_cost_range: '3 000 – 12 000 zł netto (wyrównanie geometrii i zamknięcie podstopnic)'
    },
    {
      code: '10',
      zone_id: 'Z2',
      zone_name: 'Schody zewnętrzne i pochylnie wejściowe',
      slug: 'schody_zewn_kontrast',
      title: 'Oznakowanie kontrastowe krawędzi schodów zewnętrznych (pierwszy i ostatni stopień, ΔLRV ≥ 30)',
      critical_mode: false,
      requirement: 'Kontrastowy pas antypoślizgowy (szer. 5–10 cm na stopnicy + opcjonalnie 5 cm na podstopnicy) min. na pierwszym i ostatnim stopniu, ΔLRV ≥ 30',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'strip_cm', label: 'Szerokość pasa kontrastowego', unit: 'cm', norm_min: 5 }
      ],
      default_cost_range: '450 – 1 600 zł netto (taśmy/listwy kontrastowe mrozoodporne)'
    },
    {
      code: '11',
      zone_id: 'Z2',
      zone_name: 'Schody zewnętrzne i pochylnie wejściowe',
      slug: 'schody_zewn_porecze',
      title: 'Poręcze przy schodach zewnętrznych (obustronne, wys. 75 i 90 cm, przedłużenie 30 cm)',
      critical_mode: false,
      requirement: 'Obustronne pochwyty ciągłe na wys. 75 cm i 90 cm, średnica 3,5–4,5 cm, przedłużone poziomo min. 30 cm przed pierwszym i za ostatnim stopniem',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'rail_high_cm', label: 'Wysokość poręczy górnej', unit: 'cm', norm_min: 85, norm_max: 95 },
        { key: 'ext_cm', label: 'Przedłużenie poziome', unit: 'cm', norm_min: 30 }
      ],
      default_cost_range: '2 800 – 7 500 zł netto (balustrada nierdzewna podwójna z przedłużeniem)'
    },
    {
      code: '12',
      zone_id: 'Z2',
      zone_name: 'Schody zewnętrzne i pochylnie wejściowe',
      slug: 'pochylnia_spadek',
      title: 'Pochylnia zewnętrzna — nachylenie podłużne (pomiar inklinometrem: ≤ 6% / ≤ 8% dla krótkich)',
      critical_mode: true,
      requirement: 'Nachylenie ≤ 6% (preferowane ≤ 5% bez poręczy; do 8% wyłącznie dla bardzo krótkich odcinków ≤ 1,5 m / H ≤ 15 cm wg WT 2026), długość jednego biegu ≤ 900 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'inklinometr',
      measure_fields: [
        { key: 'slope_pct', label: 'Nachylenie podłużne', unit: '%', norm_max: 6, is_slope: true },
        { key: 'run_cm', label: 'Długość pojedynczego biegu', unit: 'cm', norm_max: 900 }
      ],
      default_cost_range: '12 000 – 38 000 zł netto (przebudowa pochylni lub montaż modułowej)'
    },
    {
      code: '13',
      zone_id: 'Z2',
      zone_name: 'Schody zewnętrzne i pochylnie wejściowe',
      slug: 'pochylnia_szerokosc_kraweznik',
      title: 'Pochylnia zewnętrzna — szerokość użytkowa (min. 120 cm, krawężniki odbojowe min. 7 cm)',
      critical_mode: false,
      requirement: 'Szerokość użytkowa między poręczami min. 120 cm (optymalnie 150 cm), obustronne krawężniki odbojowe wys. min. 7 cm (bezpiecznie 10 cm)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'width_cm', label: 'Szerokość między poręczami', unit: 'cm', norm_min: 120 },
        { key: 'curb_cm', label: 'Wysokość krawężnika odbojowego', unit: 'cm', norm_min: 7 }
      ],
      default_cost_range: '1 800 – 9 000 zł netto (dołożenie odbojników / poszerzenie biegu)'
    },
    {
      code: '14',
      zone_id: 'Z2',
      zone_name: 'Schody zewnętrzne i pochylnie wejściowe',
      slug: 'pochylnia_spoczniki',
      title: 'Spoczniki pochylni i podest przed drzwiami (min. 150×150 cm, wolny od otwieranego skrzydła)',
      critical_mode: true,
      requirement: 'Spocznik pośredni, dolny i górny min. 150×150 cm w pełni wolny poza polem otwierania skrzydła drzwiowego; spadek na spoczniku ≤ 2%',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'plat_w_cm', label: 'Szerokość podestu', unit: 'cm', norm_min: 150 },
        { key: 'plat_l_cm', label: 'Długość wolna od drzwi', unit: 'cm', norm_min: 150 }
      ],
      default_cost_range: '4 000 – 12 000 zł netto (rozbudowa podestu przed wejściem)'
    },
    {
      code: '15',
      zone_id: 'Z2',
      zone_name: 'Schody zewnętrzne i pochylnie wejściowe',
      slug: 'pochylnia_porecze_nawierzchnia',
      title: 'Poręcze i nawierzchnia antypoślizgowa pochylni (podwójne poręcze, odwodnienie)',
      critical_mode: false,
      requirement: 'Obustronne poręcze na wys. 75 cm i 90 cm (przedłużone o 30 cm), nawierzchnia szorstka R11/R12, odwodnienie bez zastoin wody/lodu',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'poziomica',
      measure_fields: [
        { key: 'rail_low_cm', label: 'Poręcz dolna', unit: 'cm', norm_min: 70, norm_max: 80 },
        { key: 'rail_high_cm', label: 'Poręcz górna', unit: 'cm', norm_min: 85, norm_max: 95 }
      ],
      default_cost_range: '2 500 – 8 500 zł netto (poręcze dwupoziomowe + powłoka antypoślizgowa)'
    },

    // ==================== STREFA 3 (16–23) ====================
    {
      code: '16',
      zone_id: 'Z3',
      zone_name: 'Strefa wejścia, drzwi główne i wiatrołap',
      slug: 'wejscie_oznaczenie_widocznosc',
      title: 'Oznaczenie i widoczność wejścia głównego (kontrast drzwi/ościeżnicy, zadaszenie)',
      critical_mode: false,
      requirement: 'Wyraźne rozróżnienie wejścia z dystansu (zadaszenie chroniące przed opadami, kontrast ościeżnicy/skrzydła do ściany ΔLRV ≥ 30, czytelna nazwa obiektu)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'canopy_cm', label: 'Głębokość zadaszenia', unit: 'cm', norm_min: 100 }
      ],
      default_cost_range: '1 500 – 6 000 zł netto (oklejenie ościeżnicy / daszek nad wejściem)'
    },
    {
      code: '17',
      zone_id: 'Z3',
      zone_name: 'Strefa wejścia, drzwi główne i wiatrołap',
      slug: 'drzwi_glowne_prog',
      title: 'Próg w drzwiach wejściowych (wysokość zmierzona ≤ 2 cm, sfazowanie)',
      critical_mode: true,
      requirement: 'Wysokość progu ≤ 2 cm (optymalnie próg 0 cm / opadający); progi 0,5–2 cm muszą być sfazowane',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'thresh_cm', label: 'Zmierzona wysokość progu', unit: 'cm', norm_max: 2 }
      ],
      default_cost_range: '600 – 3 500 zł netto (listwa najazdowa lub wymiana progu na bezprogowy)'
    },
    {
      code: '18',
      zone_id: 'Z3',
      zone_name: 'Strefa wejścia, drzwi główne i wiatrołap',
      slug: 'drzwi_glowne_szerokosc',
      title: 'Szerokość w świetle ościeżnicy drzwi wejściowych (min. 90 cm przy otwarciu 90°!)',
      critical_mode: true,
      requirement: 'Światło czynnego skrzydła min. 90 cm mierzone przy kącie otwarcia 90° (uwzględniając grubość skrzydła i pochwyt!), wys. min. 200 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'clear_w_cm', label: 'Światło przejścia przy 90°', unit: 'cm', norm_min: 90 },
        { key: 'clear_h_cm', label: 'Wysokość w świetle', unit: 'cm', norm_min: 200 }
      ],
      default_cost_range: '5 000 – 16 000 zł netto (wymiana stolarki lub poszerzenie czynnego skrzydła)'
    },
    {
      code: '19',
      zone_id: 'Z3',
      zone_name: 'Strefa wejścia, drzwi główne i wiatrołap',
      slug: 'drzwi_glowne_sila_automatyka',
      title: 'Siła otwierania, samozamykacz lub automatyka drzwi (lekkość otwarcia, czas zamykania)',
      critical_mode: false,
      requirement: 'Siła nacisku otwarcia ≤ 25–30 N (optymalnie napęd automatyczny/przycisk na wys. 85–110 cm), czas zamykania ≥ 5 s',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'close_s', label: 'Czas zamykania drzwi', unit: 's', norm_min: 5 }
      ],
      default_cost_range: '0 – 9 500 zł netto (regulacja samozamykacza lub montaż automatu drzwiowego)'
    },
    {
      code: '20',
      zone_id: 'Z3',
      zone_name: 'Strefa wejścia, drzwi główne i wiatrołap',
      slug: 'drzwi_glowne_klamka',
      title: 'Klamka / pochwyt drzwi wejściowych (typ ergonomiczny, wys. 85–115 cm)',
      critical_mode: false,
      requirement: 'Klamka dźwigniowa lub długi pochwyt pionowy umożliwiający otwarcie bez chwytania palcami (brak gałek!), wys. 85–115 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'handle_cm', label: 'Wysokość klamki / środka pochwytu', unit: 'cm', norm_min: 85, norm_max: 115 }
      ],
      default_cost_range: '350 – 1 400 zł netto (wymiana gałki na ergonomiczny pochwyt/klamkę)'
    },
    {
      code: '21',
      zone_id: 'Z3',
      zone_name: 'Strefa wejścia, drzwi główne i wiatrołap',
      slug: 'przeszklenia_drzwi_pasy',
      title: 'Oznaczenie przeszkleń w drzwiach i witrynach (2 pasy kontrastowe 80–100 cm i 140–160 cm)',
      critical_mode: true,
      requirement: 'Dwa ciągłe pasy kontrastowe (szer. min. 5–10 cm, kontrastowe do tła wewnątrz i zewnątrz) na wys. 80–100 cm oraz 140–160 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'band_low_cm', label: 'Wysokość pasa dolnego', unit: 'cm', norm_min: 80, norm_max: 100 },
        { key: 'band_high_cm', label: 'Wysokość pasa górnego', unit: 'cm', norm_min: 140, norm_max: 160 }
      ],
      default_cost_range: '250 – 900 zł netto (okleina kontrastowa 2-pasowa na przeszklenia)'
    },
    {
      code: '22',
      zone_id: 'Z3',
      zone_name: 'Strefa wejścia, drzwi główne i wiatrołap',
      slug: 'wiatrolap_strefa_manewrowa',
      title: 'Wiatrołap / przedsionek — strefa manewrowa (min. 150×150 cm poza zakresem skrzydeł)',
      critical_mode: true,
      requirement: 'Swobodne koło/kwadrat manewrowy min. 150×150 cm całkowicie poza zakresem otwierania obu par drzwi',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'vest_w_cm', label: 'Szerokość wolna wiatrołapu', unit: 'cm', norm_min: 150 },
        { key: 'vest_l_cm', label: 'Głębokość wolna od skrzydeł', unit: 'cm', norm_min: 150 }
      ],
      default_cost_range: '0 – 14 000 zł netto (organizacja: blokada otwarcia / automatyka lub przebudowa)'
    },
    {
      code: '23',
      zone_id: 'Z3',
      zone_name: 'Strefa wejścia, drzwi główne i wiatrołap',
      slug: 'wycieraczka_zlicowana',
      title: 'Wycieraczka / mata wejściowa (zlicowana z posadzką, stabilna, bez haczenia kółek wózka)',
      critical_mode: false,
      requirement: 'Wycieraczka wpuszczona i zlicowana z posadzką (różnica poziomów ≤ 0,5 cm), sztywna, otwory ≤ 1,3 cm, brak luźnych dywaników',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'poziomica',
      measure_fields: [
        { key: 'mat_step_cm', label: 'Krawędź ponad posadzkę', unit: 'cm', norm_max: 0.5 }
      ],
      default_cost_range: '0 – 2 200 zł netto (usunięcie luźnej maty lub montaż wycieraczki systemowej)'
    },

    // ==================== STREFA 4 (24–30) ====================
    {
      code: '24',
      zone_id: 'Z4',
      zone_name: 'Hol wejściowy, recepcja i punkty obsługi',
      slug: 'hol_pole_manewrowe',
      title: 'Pole manewrowe w holu wejściowym i strefie oczekiwania (min. Ø 150 cm)',
      critical_mode: true,
      requirement: 'Swobodna przestrzeń manewrowa min. Ø 150 cm bezpośrednio po wejściu i przed stanowiskiem obsługi (bez stojaków, donic, ekspozytorów)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'circle_cm', label: 'Średnica wolnego pola', unit: 'cm', norm_min: 150 }
      ],
      default_cost_range: '0 – 500 zł netto (reorganizacja mebli i stojaków w holu)'
    },
    {
      code: '25',
      zone_id: 'Z4',
      zone_name: 'Hol wejściowy, recepcja i punkty obsługi',
      slug: 'lada_obslugi_wysokosc',
      title: 'Lada rejestracji / punktu obsługi — wysokość i obniżony blat (75–85 cm)',
      critical_mode: true,
      requirement: 'Co najmniej jeden odcinek lady obniżony do wysokości 75–85 cm (optymalnie 80 cm) na szerokości min. 90 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'desk_h_cm', label: 'Wysokość obniżonego blatu', unit: 'cm', norm_min: 75, norm_max: 85 },
        { key: 'desk_w_cm', label: 'Szerokość stanowiska', unit: 'cm', norm_min: 90 }
      ],
      default_cost_range: '1 800 – 5 500 zł netto (dostawka obniżonego blatu lub przebudowa lady)'
    },
    {
      code: '26',
      zone_id: 'Z4',
      zone_name: 'Hol wejściowy, recepcja i punkty obsługi',
      slug: 'lada_wneka_na_nogi',
      title: 'Wnęka na nogi pod obniżonym blatem (wys. min. 67–70 cm, głęb. min. 45 cm, szer. min. 80 cm)',
      critical_mode: false,
      requirement: 'Podjazd dla wózka pod blatem: wysokość wolna min. 67–70 cm, głębokość min. 45 cm (optymalnie 50 cm), szerokość min. 80 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'knee_h_cm', label: 'Wysokość wnęki pod blatem', unit: 'cm', norm_min: 67 },
        { key: 'knee_d_cm', label: 'Głębokość wnęki', unit: 'cm', norm_min: 45 },
        { key: 'knee_w_cm', label: 'Szerokość wnęki', unit: 'cm', norm_min: 80 }
      ],
      default_cost_range: '1 200 – 3 500 zł netto (wycięcie/modyfikacja cokołu lady)'
    },
    {
      code: '27',
      zone_id: 'Z4',
      zone_name: 'Hol wejściowy, recepcja i punkty obsługi',
      slug: 'petla_indukcyjna_obsluga',
      title: 'Pętla indukcyjna przy stanowisku obsługi (obecność, oznakowanie, dostępność dla aparatu)',
      critical_mode: false,
      requirement: 'Stanowiskowa pętla indukcyjna (lub przenośna w zasięgu ręki pracownika), wyraźny piktogram ucha z literą „T” widoczny dla interesanta',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'loop_count', label: 'Liczba sprawnych pętli', unit: 'szt', norm_min: 1 }
      ],
      default_cost_range: '1 100 – 2 400 zł netto (zakup i kalibracja pętli stanowiskowej + znak T)'
    },
    {
      code: '28',
      zone_id: 'Z4',
      zone_name: 'Hol wejściowy, recepcja i punkty obsługi',
      slug: 'punkt_obslugi_akustyka_swiatlo',
      title: 'Oświetlenie i akustyka punktu obsługi (brak olśnienia od okna za pracownikiem, przeszklenie)',
      critical_mode: false,
      requirement: 'Twarz pracownika dobrze oświetlona (łatwość czytania z ruchu warg), brak okna za plecami pracownika bez rolet, brak barierowej szyby bez interkomu',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'lux_desk', label: 'Natężenie na blacie (jeśli mierzono)', unit: 'lx', norm_min: 200 }
      ],
      default_cost_range: '0 – 2 500 zł netto (roleta antyolśnieniowa / lampa / interkom okienkowy)'
    },
    {
      code: '29',
      zone_id: 'Z4',
      zone_name: 'Hol wejściowy, recepcja i punkty obsługi',
      slug: 'poczekalnia_siedziska',
      title: 'Siedziska w poczekalni (stabilne, podłokietniki, miejsce obok dla osoby na wózku)',
      critical_mode: false,
      requirement: 'Wysokość siedziska 43–48 cm, oparcie i podłokietniki (min. część krzeseł), kontrast wobec podłogi oraz wydzielone miejsce 90×140 cm obok dla wózka',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'seat_h_cm', label: 'Wysokość siedziska', unit: 'cm', norm_min: 43, norm_max: 48 }
      ],
      default_cost_range: '600 – 2 800 zł netto (uzupełnienie krzeseł z podłokietnikami)'
    },
    {
      code: '30',
      zone_id: 'Z4',
      zone_name: 'Hol wejściowy, recepcja i punkty obsługi',
      slug: 'dzwonek_przywolawczy_domofon',
      title: 'Dzwonek przywoławczy / domofon (wys. 80–120 cm, kontrast, widoczność)',
      critical_mode: false,
      requirement: 'Przycisk przywoławczy / domofon na wys. 80–120 cm (optymalnie 90–110 cm), w odległości min. 40–50 cm od narożnika, kontrastowy i oznaczony dotykowo',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'bell_h_cm', label: 'Wysokość przycisku', unit: 'cm', norm_min: 80, norm_max: 120 },
        { key: 'corner_cm', label: 'Odstęp od narożnika/uskoku', unit: 'cm', norm_min: 40 }
      ],
      default_cost_range: '300 – 1 800 zł netto (przycisk przywoławczy radiowy + piktogram)'
    },

    // ==================== STREFA 5 (31–38) ====================
    {
      code: '31',
      zone_id: 'Z5',
      zone_name: 'Komunikacja pozioma — korytarze i drzwi wewnętrzne',
      slug: 'korytarze_szerokosc',
      title: 'Szerokość korytarzy głównych (min. 150 cm; mijanka min. 180 cm)',
      critical_mode: true,
      requirement: 'Szerokość użytkowa korytarza min. 150 cm (przewężenie lokalne dopuszczalne min. 120 cm na odcinku ≤ 150 cm), mijanki min. 180×180 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'corr_w_cm', label: 'Najwęższa szerokość korytarza', unit: 'cm', norm_min: 150 }
      ],
      default_cost_range: '0 – 3 000 zł netto (usunięcie szaf/ławek zwężających ciąg komunikacyjny)'
    },
    {
      code: '32',
      zone_id: 'Z5',
      zone_name: 'Komunikacja pozioma — korytarze i drzwi wewnętrzne',
      slug: 'korytarze_strefy_manewrowe',
      title: 'Strefy manewrowe na zakrętach i skrzyżowaniach korytarzy (Ø 150 cm)',
      critical_mode: false,
      requirement: 'Przestrzeń manewrowa min. Ø 150 cm na załamaniach trasy, końcach ślepych korytarzy i przed drzwiami do pomieszczeń',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'turn_cm', label: 'Średnica pola na zakręcie', unit: 'cm', norm_min: 150 }
      ],
      default_cost_range: '0 – 1 500 zł netto (przestawienie wyposażenia na załamaniach korytarzy)'
    },
    {
      code: '33',
      zone_id: 'Z5',
      zone_name: 'Komunikacja pozioma — korytarze i drzwi wewnętrzne',
      slug: 'podlogi_wewnetrzne_mat',
      title: 'Nawierzchnia podłóg wewnętrznych (antypoślizgowa, matowa — brak efektu lustra/olśnienia)',
      critical_mode: false,
      requirement: 'Posadzka równa, twarda, antypoślizgowa (R9/R10) i matowa (bez wysokiego połysku powodującego refleksy mylące osoby słabowidzące)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'step_diff_cm', label: 'Maks. nierówność/spoiny', unit: 'cm', norm_max: 0.5 }
      ],
      default_cost_range: '1 500 – 9 000 zł netto (zabezpieczenie antypoślizgowe / matowienie powłoki)'
    },
    {
      code: '34',
      zone_id: 'Z5',
      zone_name: 'Komunikacja pozioma — korytarze i drzwi wewnętrzne',
      slug: 'przeszkody_wystajace_sciany',
      title: 'Przeszkody wystające ze ścian w ciągach komunikacyjnych (gaśnice, grzejniki, gabloty > 10 cm)',
      critical_mode: false,
      requirement: 'Elementy na wys. 30–220 cm wystające > 10 cm ze ściany muszą mieć przedłużenie do posadzki (cokół/barierka wykrywalna białą laską)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'protrusion_cm', label: 'Wysięg przeszkody ze ściany', unit: 'cm', norm_max: 10 }
      ],
      default_cost_range: '300 – 1 800 zł netto (montaż odbojnic wykrywalnych laską / przeniesienie gaśnic)'
    },
    {
      code: '35',
      zone_id: 'Z5',
      zone_name: 'Komunikacja pozioma — korytarze i drzwi wewnętrzne',
      slug: 'drzwi_wewnetrzne_swiatlo',
      title: 'Drzwi wewnętrzne do sal/gabinetów/biur — światło przejścia (min. 90 cm)',
      critical_mode: true,
      requirement: 'Szerokość w świetle ościeżnicy min. 90 cm przy otwarciu skrzydła na 90° (skrzydło „90” po uwzględnieniu grubości lub „100”), wys. min. 200 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'door_w_cm', label: 'Najmniejsze zmierzone światło', unit: 'cm', norm_min: 90 }
      ],
      default_cost_range: '2 800 – 6 500 zł netto / szt. (wymiana ościeżnicy i skrzydła lub zawiasów)'
    },
    {
      code: '36',
      zone_id: 'Z5',
      zone_name: 'Komunikacja pozioma — korytarze i drzwi wewnętrzne',
      slug: 'progi_wewnetrzne_listwy',
      title: 'Progi wewnętrzne i listwy dylatacyjne (wysokość ≤ 2 cm, najlepiej 0 cm)',
      critical_mode: true,
      requirement: 'Brak progów w drzwiach wewnętrznych (0 cm); dopuszczalne listwy dylatacyjne płaskie ≤ 0,5 cm (wyjątkowo sfazowane ≤ 2 cm)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'int_thresh_cm', label: 'Maks. wysokość progu wewn.', unit: 'cm', norm_max: 2 }
      ],
      default_cost_range: '250 – 1 200 zł netto / próg (demontaż progu lub rampa progowa)'
    },
    {
      code: '37',
      zone_id: 'Z5',
      zone_name: 'Komunikacja pozioma — korytarze i drzwi wewnętrzne',
      slug: 'przestrzen_przy_drzwiach',
      title: 'Przestrzeń manewrowa przy drzwiach (min. 30–50 cm od strony klamki na podejście wózkiem)',
      critical_mode: false,
      requirement: 'Wolna ściana po stronie klamki: min. 50 cm przy otwieraniu do siebie (min. 30 cm od strony zawiasów/pchania) oraz przedpole min. 150×150 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'latch_side_cm', label: 'Wolne podejście od strony klamki', unit: 'cm', norm_min: 50 }
      ],
      default_cost_range: '0 – 4 000 zł netto (usunięcie szafek przy klamce / przełożenie zawiasów)'
    },
    {
      code: '38',
      zone_id: 'Z5',
      zone_name: 'Komunikacja pozioma — korytarze i drzwi wewnętrzne',
      slug: 'przeszklenia_wewnetrzne_pasy',
      title: 'Oznaczenie szklanych ścianek i drzwi wewnętrznych (2 pasy kontrastowe)',
      critical_mode: false,
      requirement: 'Dwa pasy kontrastowe (wys. 80–100 cm i 140–160 cm) na wszystkich szklanych ściankach działowych i skrzydłach przeszklonych do posadzki',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'glass_low_cm', label: 'Pas dolny', unit: 'cm', norm_min: 80, norm_max: 100 },
        { key: 'glass_high_cm', label: 'Pas górny', unit: 'cm', norm_min: 140, norm_max: 160 }
      ],
      default_cost_range: '300 – 1 500 zł netto (oklejenie witryn wewnętrznych pasami)'
    },

    // ==================== STREFA 6 (39–47) ====================
    {
      code: '39',
      zone_id: 'Z6',
      zone_name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy',
      slug: 'dostepnosc_kondygnacji',
      title: 'Dostępność wszystkich kondygnacji użytkowych (czy wyższe piętra są dostępne bez schodów?)',
      critical_mode: true,
      requirement: 'Wszystkie kondygnacje ze strefą obsługi/pracy dostępne dźwigiem osobowym lub podnośnikiem bez konieczności pokonywania schodów',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'inacc_floors', label: 'Liczba niedostępnych pięter', unit: 'szt', norm_max: 0 }
      ],
      default_cost_range: '35 000 – 180 000 zł netto (platforma pionowa lub szyb windowy; alternatywnie parter)'
    },
    {
      code: '40',
      zone_id: 'Z6',
      zone_name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy',
      slug: 'schody_wewn_kontrast',
      title: 'Schody wewnętrzne — kontrast krawędzi stopni (pierwszy i ostatni stopień każdego biegu)',
      critical_mode: false,
      requirement: 'Kontrastowy pas min. 5 cm na krawędzi pierwszego i ostatniego stopnia każdego biegu schodów (ΔLRV ≥ 30), brak śliskich listew',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'strip_w_cm', label: 'Szerokość pasa na stopniu', unit: 'cm', norm_min: 5 }
      ],
      default_cost_range: '400 – 2 200 zł netto (pasy kontrastowe na wszystkich biegach)'
    },
    {
      code: '41',
      zone_id: 'Z6',
      zone_name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy',
      slug: 'schody_wewn_porecze',
      title: 'Poręcze schodów wewnętrznych (obustronne, ciągłe, przedłużone o 30 cm, przekrój okrągły)',
      critical_mode: false,
      requirement: 'Obustronne pochwyty ciągłe także na spocznikach, wys. 75 cm i 90 cm (lub 85–95 cm), przedłużenie poziome ≥ 30 cm, przekrój 3,5–4,5 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'rail_cm', label: 'Wysokość poręczy', unit: 'cm', norm_min: 85, norm_max: 95 },
        { key: 'ext_cm', label: 'Przedłużenie na końcach biegu', unit: 'cm', norm_min: 30 }
      ],
      default_cost_range: '2 500 – 9 000 zł netto (dołożenie poręczy przyściennej i przedłużeń)'
    },
    {
      code: '42',
      zone_id: 'Z6',
      zone_name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy',
      slug: 'schody_wewn_pola_uwagi',
      title: 'Oznaczenia dotykowe / pola uwagi przed zejściem ze schodów (fakturowe ostrzeżenie)',
      critical_mode: false,
      requirement: 'Fakturowe pole uwagi (wypustki/guzki) o głębokości 40–60 cm w odległości ok. 30–50 cm przed pierwszym stopniem w dół',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'tactile_d_cm', label: 'Głębokość pasa uwagi', unit: 'cm', norm_min: 40 }
      ],
      default_cost_range: '600 – 2 800 zł netto (samoprzylepne pola uwagi z tworzywa/stali)'
    },
    {
      code: '43',
      zone_id: 'Z6',
      zone_name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy',
      slug: 'winda_kabina_drzwi',
      title: 'Dźwig osobowy (winda) — wymiary kabiny i szerokość drzwi (min. 110×140 cm, drzwi ≥ 90 cm)',
      critical_mode: true,
      requirement: 'Kabina min. 110×140 cm (optymalnie 140×140 cm dla obrotu lub z lustrem naprzeciw drzwi), światło drzwi automatycznych ≥ 90 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'cab_w_cm', label: 'Szerokość kabiny', unit: 'cm', norm_min: 110 },
        { key: 'cab_d_cm', label: 'Głębokość kabiny', unit: 'cm', norm_min: 140 },
        { key: 'lift_door_cm', label: 'Szerokość drzwi windy', unit: 'cm', norm_min: 90 }
      ],
      default_cost_range: '25 000 – 150 000 zł netto (modernizacja kabiny/drzwi lub budowa nowego dźwigu)'
    },
    {
      code: '44',
      zone_id: 'Z6',
      zone_name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy',
      slug: 'winda_przestrzen_przed',
      title: 'Przestrzeń manewrowa przed drzwiami windy na każdym piętrze (min. 150×150 cm)',
      critical_mode: false,
      requirement: 'Wolny podest manewrowy przed drzwiami dźwigu min. 150×150 cm na każdej obsługiwanej kondygnacji, brak progów (szczelina ≤ 2 cm)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'lobby_w_cm', label: 'Szerokość przed windą', unit: 'cm', norm_min: 150 },
        { key: 'lobby_d_cm', label: 'Głębokość przed windą', unit: 'cm', norm_min: 150 }
      ],
      default_cost_range: '0 – 4 000 zł netto (usunięcie przeszkód z holu windowego)'
    },
    {
      code: '45',
      zone_id: 'Z6',
      zone_name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy',
      slug: 'winda_panel_sterowania',
      title: 'Panel sterowania windy (wys. 80–120 cm, przyciski wypukłe + Braille, wyróżniony parter)',
      critical_mode: false,
      requirement: 'Przyciski przywoławcze i kaseta w kabinie na wys. 80–120 cm (40 cm od narożnika), wypukłe oznaczenia + Braille, wystający zielony przycisk parteru',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'panel_low_cm', label: 'Najniższy przycisk', unit: 'cm', norm_min: 80 },
        { key: 'panel_high_cm', label: 'Najwyższy przycisk', unit: 'cm', norm_max: 120 }
      ],
      default_cost_range: '2 200 – 6 500 zł netto (wymiana kasety wezwań i dyspozycji na PN-EN 81-70)'
    },
    {
      code: '46',
      zone_id: 'Z6',
      zone_name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy',
      slug: 'winda_glosowa_wizualna',
      title: 'Informacja głosowa i wizualna w windzie (zapowiedzi pięter, pętla, system alarmowy)',
      critical_mode: false,
      requirement: 'Syntezator mowy w języku polskim, wyświetlacz piętra i kierunku, pętla indukcyjna w kabinie, dwukierunkowy alarm z sygnalizacją wizualną połączenia',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'voice_ok', label: 'Zapowiedzi głosowe sprawne (1=Tak, 0=Nie)', unit: '0/1', norm_min: 1 }
      ],
      default_cost_range: '3 000 – 8 500 zł netto (moduł głosowy + pętla + łączność GSM w kabinie)'
    },
    {
      code: '47',
      zone_id: 'Z6',
      zone_name: 'Komunikacja pionowa — schody wewnętrzne, windy i platformy',
      slug: 'platforma_schodolaz',
      title: 'Platforma pionowa / przyschodowa lub schodołaz (stan, samodzielność obsługi, wymiary podestu)',
      critical_mode: false,
      requirement: 'Podest platformy min. 90×140 cm (optymalnie 110×140 cm), zasilanie stałe bez konieczności wzywania personelu kluczem (lub czytelny dzwonek), sprawny UDT',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'plat_w_cm', label: 'Szerokość podestu platformy', unit: 'cm', norm_min: 90 },
        { key: 'plat_l_cm', label: 'Długość podestu platformy', unit: 'cm', norm_min: 140 }
      ],
      default_cost_range: '1 500 – 38 000 zł netto (serwis/odblokowanie pilota lub montaż platformy)'
    },

    // ==================== STREFA 7 (48–55) ====================
    {
      code: '48',
      zone_id: 'Z7',
      zone_name: 'Toalety dostosowane dla OzN i sanitariaty',
      slug: 'wc_lokalizacja_dostep',
      title: 'Lokalizacja, oznaczenie i dostępność toalety dla OzN (otwarta czy na klucz? piktogram!)',
      critical_mode: true,
      requirement: 'Co najmniej 1 ogólnodostępna toaleta dla OzN na parterze (i dostępnej kondygnacji), otwarta bez pobierania klucza z recepcji, czytelny piktogram kontrastowy',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'wc_open', label: 'Otwarta bez klucza (1=Tak, 0=Nie)', unit: '0/1', norm_min: 1 }
      ],
      default_cost_range: '0 – 800 zł netto (zmiana procedury wydawania klucza + oznakowanie piktogramem)'
    },
    {
      code: '49',
      zone_id: 'Z7',
      zone_name: 'Toalety dostosowane dla OzN i sanitariaty',
      slug: 'wc_drzwi_zamek_pochwyt',
      title: 'Drzwi do toalety dostosowanej (światło ≥ 90 cm, otwierane na zewnątrz, zamek odblokowywany z zewnątrz, pochwyt do zamykania od wewnątrz)',
      critical_mode: true,
      requirement: 'Światło drzwi ≥ 90 cm, otwierane na zewnątrz (lub przesuwne), brak progu, zamek z blokadą awaryjną od zewnątrz, poziomy pochwyt od strony wewnętrznej',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'wc_door_cm', label: 'Światło drzwi toalety', unit: 'cm', norm_min: 90 },
        { key: 'wc_thresh_cm', label: 'Próg do toalety', unit: 'cm', norm_max: 0.5 }
      ],
      default_cost_range: '450 – 4 800 zł netto (pochwyt wewnętrzny/zamek awaryjny lub wymiana drzwi)'
    },
    {
      code: '50',
      zone_id: 'Z7',
      zone_name: 'Toalety dostosowane dla OzN i sanitariaty',
      slug: 'wc_pole_manewrowe',
      title: 'Pole manewrowe w toalecie dostosowanej (min. Ø 150 cm bez kolizji z wyposażeniem)',
      critical_mode: true,
      requirement: 'Swobodne koło manewrowe min. Ø 150 cm na posadzce (bez kolizji z umywalką, koszem, grzejnikiem czy otwieraniem drzwi)',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'wc_circle_cm', label: 'Średnica wolnego pola w WC', unit: 'cm', norm_min: 150 }
      ],
      default_cost_range: '0 – 18 000 zł netto (usunięcie zbędnych sprzętów lub przebudowa działówki)'
    },
    {
      code: '51',
      zone_id: 'Z7',
      zone_name: 'Toalety dostosowane dla OzN i sanitariaty',
      slug: 'wc_miska_transfer',
      title: 'Miska ustępowa (wys. siedziska 45–48 cm, przestrzeń transferowa z boku min. 90 cm, długość miski ≥ 70 cm)',
      critical_mode: true,
      requirement: 'Wysokość górnej krawędzi deski 45–48 cm, długość miski (od ściany) ≥ 70 cm, wolna przestrzeń transferowa z boku min. 90 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'seat_h_cm', label: 'Wysokość siedziska z deską', unit: 'cm', norm_min: 45, norm_max: 48 },
        { key: 'transfer_cm', label: 'Przestrzeń transferowa z boku', unit: 'cm', norm_min: 90 },
        { key: 'bowl_len_cm', label: 'Wysięg miski od ściany', unit: 'cm', norm_min: 70 }
      ],
      default_cost_range: '1 800 – 4 500 zł netto (wymiana miski na wydłużoną 70 cm / korekta stelaża)'
    },
    {
      code: '52',
      zone_id: 'Z7',
      zone_name: 'Toalety dostosowane dla OzN i sanitariaty',
      slug: 'wc_porecze',
      title: 'Poręcze przy misce WC (stała + uchylna po stronie transferowej, wys. 75–85 cm, rozstaw 60–70 cm)',
      critical_mode: false,
      requirement: 'Poręcz stała od strony ściany i poręcz uchylna (z blokadą w pionie) od strony przestrzeni transferowej; wys. 75–85 cm, rozstaw w osiach 60–70 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'rail_h_cm', label: 'Wysokość poręczy nad posadzką', unit: 'cm', norm_min: 75, norm_max: 85 },
        { key: 'rail_span_cm', label: 'Rozstaw między poręczami', unit: 'cm', norm_min: 60, norm_max: 70 }
      ],
      default_cost_range: '1 200 – 2 800 zł netto (komplet poręczy stalowych nierdzewnych)'
    },
    {
      code: '53',
      zone_id: 'Z7',
      zone_name: 'Toalety dostosowane dla OzN i sanitariaty',
      slug: 'wc_umywalka_bateria',
      title: 'Umywalka i bateria (wys. krawędzi 80–85 cm, podjazd pod syfon podtynkowy, bateria łokciowa/bezdotykowa)',
      critical_mode: false,
      requirement: 'Górna krawędź umywalki 80–85 cm, prześwit pod umywalką min. 67–70 cm (syfon podtynkowy/płaski), bateria z długą dźwignią lub bezdotykowa',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'sink_h_cm', label: 'Wysokość górnej krawędzi', unit: 'cm', norm_min: 80, norm_max: 85 },
        { key: 'under_sink_cm', label: 'Prześwit pod syfonem', unit: 'cm', norm_min: 67 }
      ],
      default_cost_range: '1 400 – 3 400 zł netto (umywalka bez barier + syfon podtynkowy + bateria)'
    },
    {
      code: '54',
      zone_id: 'Z7',
      zone_name: 'Toalety dostosowane dla OzN i sanitariaty',
      slug: 'wc_wyposazenie_lustro',
      title: 'Lustro, dozownik mydła, suszarka/ręczniki, wieszak (wys. montażu 80–110 cm, lustro pochylane lub od 90 cm)',
      critical_mode: false,
      requirement: 'Dolna krawędź lustra max 90–100 cm nad posadzką (lub uchylne), dozowniki, podajnik papieru i wieszak na wys. 80–110 cm w zasięgu siedzącej osoby',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'mirror_low_cm', label: 'Dolna krawędź lustra', unit: 'cm', norm_max: 100 },
        { key: 'disp_h_cm', label: 'Wysokość dozowników', unit: 'cm', norm_min: 80, norm_max: 110 }
      ],
      default_cost_range: '450 – 1 600 zł netto (przewieszenie akcesoriów + lustro uchylne)'
    },
    {
      code: '55',
      zone_id: 'Z7',
      zone_name: 'Toalety dostosowane dla OzN i sanitariaty',
      slug: 'wc_system_przyzywowy',
      title: 'System przyzywowy (alarmowy) w toalecie (linka do 10–30 cm nad podłogą + przycisk reset, sygnał poza WC)',
      critical_mode: false,
      requirement: 'Czerwona linka z dwoma uchwytami (dolny 10–30 cm nad posadzką, górny 80–110 cm) w zasięgu z miski i podłogi, przycisk kasowania wewnątrz, sygnalizator na zewnątrz i w portierni',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'cord_low_cm', label: 'Wysokość dolnego uchwytu linki', unit: 'cm', norm_min: 10, norm_max: 30 }
      ],
      default_cost_range: '1 600 – 3 800 zł netto (zestaw alarmowy WC z sygnalizatorem optyczno-akustycznym)'
    },

    // ==================== STREFA 8 (56–61) ====================
    {
      code: '56',
      zone_id: 'Z8',
      zone_name: 'Oznakowanie, orientacja w przestrzeni i ewakuacja',
      slug: 'tablica_informacyjna_hol',
      title: 'Tablica informacyjna / rozkład pomieszczeń przy wejściu (czytelność, wys. 120–160 cm, kontrast)',
      critical_mode: false,
      requirement: 'Czytelny spis działów i pokoi przy wejściu głównym na wys. 120–160 cm, matowe wykończenie, czcionka bezszeryfowa, kontrast ΔLRV ≥ 30',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'board_mid_cm', label: 'Wysokość środka tablicy', unit: 'cm', norm_min: 120, norm_max: 160 }
      ],
      default_cost_range: '900 – 3 200 zł netto (projekt i druk kontrastowej tablicy zbiorczej)'
    },
    {
      code: '57',
      zone_id: 'Z8',
      zone_name: 'Oznakowanie, orientacja w przestrzeni i ewakuacja',
      slug: 'plan_tyflograficzny',
      title: 'Plan tyflograficzny budynku (obecność, lokalizacja, czytelność dotykowa)',
      critical_mode: false,
      requirement: 'Wypukły plan dotykowy z napisami w Braillu i druku wypukłym (lub znacznik NFC/QR z audiodeskrypcją) w stałym miejscu na lewo/prawo od wejścia, wys. 90–120 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'tyflo_h_cm', label: 'Wysokość pulpitu planu', unit: 'cm', norm_min: 90, norm_max: 120 }
      ],
      default_cost_range: '3 500 – 8 500 zł netto (plan tyflograficzny z montażem na stelażu)'
    },
    {
      code: '58',
      zone_id: 'Z8',
      zone_name: 'Oznakowanie, orientacja w przestrzeni i ewakuacja',
      slug: 'tabliczki_kierunkowe_braille',
      title: 'Tabliczki kierunkowe i numery pokoi (pełne nazwy bez skrótów, kontrast ΔLRV ≥ 30, wys. montażu, Braille)',
      critical_mode: false,
      requirement: 'Tabliczki po stronie klamki na wys. 120–150 cm, pełne nazwy bez skrótów, wypukłe znaki + Braille, kontrast ΔLRV ≥ 30, strzałki kierunkowe na skrzyżowaniach',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'plaque_h_cm', label: 'Wysokość montażu tabliczek', unit: 'cm', norm_min: 120, norm_max: 150 }
      ],
      default_cost_range: '1 500 – 6 500 zł netto (komplet tabliczek przydrzwiowych i kierunkowskazów)'
    },
    {
      code: '59',
      zone_id: 'Z8',
      zone_name: 'Oznakowanie, orientacja w przestrzeni i ewakuacja',
      slug: 'drogi_wyjscia_ewakuacja',
      title: 'Drogi ewakuacyjne i wyjścia ewakuacyjne (drożność, szerokość, brak progów/schodów na wyjściu)',
      critical_mode: true,
      requirement: 'Drogi ewakuacyjne całkowicie drożne (bez składowanych mebli/kartonów), światło drzwi ewakuacyjnych ≥ 90 cm, klamki antypaniczne, wyjście na zewnątrz bez progów > 2 cm',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'dalmierz',
      measure_fields: [
        { key: 'evac_w_cm', label: 'Szerokość wyjścia ewakuacyjnego', unit: 'cm', norm_min: 90 },
        { key: 'evac_thresh_cm', label: 'Próg wyjścia ewakuacyjnego', unit: 'cm', norm_max: 2 }
      ],
      default_cost_range: '0 – 6 000 zł netto (udrożnienie dróg, montaż dźwigni antypanicznych lub rampy)'
    },
    {
      code: '60',
      zone_id: 'Z8',
      zone_name: 'Oznakowanie, orientacja w przestrzeni i ewakuacja',
      slug: 'alarm_wizualny_oswietlenie',
      title: 'Oświetlenie i sygnalizacja alarmowa (alarm wizualny błyskowy dla osób niesłyszących, np. w WC!)',
      critical_mode: false,
      requirement: 'Oświetlenie awaryjne na drogach ewakuacji oraz sygnalizatory optyczne (błyskowe) w toaletach OzN i strefach głośnych/odizolowanych',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'strobe_wc', label: 'Sygnalizator błyskowy w WC (1=Tak, 0=Nie)', unit: '0/1', norm_min: 1 }
      ],
      default_cost_range: '1 800 – 7 500 zł netto (doposażenie instalacji ppoż. o sygnalizatory optyczne)'
    },
    {
      code: '61',
      zone_id: 'Z8',
      zone_name: 'Oznakowanie, orientacja w przestrzeni i ewakuacja',
      slug: 'strefa_oczekiwania_ewakuacja',
      title: 'Strefa oczekiwania na ewakuację / procedury dostępu alternatywnego (wyznaczone miejsce, instrukcja personelu)',
      critical_mode: false,
      requirement: 'Wyznaczone i oznaczone strefy bezpiecznego oczekiwania (na piętrach bez bezpośredniego wyjścia) z interkomem ppoż. + spisana procedura ewakuacji i dostępu alternatywnego',
      basis: 'Standardy 2021–2027 · WT 2026 · PN-EN 17210',
      tool: 'wzrok/kontrast',
      measure_fields: [
        { key: 'proc_ok', label: 'Oznaczona strefa / procedura (1=Tak, 0=Nie)', unit: '0/1', norm_min: 1 }
      ],
      default_cost_range: '400 – 4 500 zł netto (opracowanie procedur + oznakowanie strefy / ewakuator)'
    }
  ];

  global.CHECKLIST_ZONES = CHECKLIST_ZONES;
  global.CHECKLIST_61 = CHECKLIST_61;
})(typeof window !== 'undefined' ? window : globalThis);
