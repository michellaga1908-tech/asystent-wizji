# Asystent Wizji Terenowej — Audyt Szczecin (PWA 100% OFFLINE)

Mobilna aplikacja PWA przeznaczona do prowadzenia wizji lokalnych dostępności architektonicznej w terenie (zoptymalizowana pod obsługę jedną ręką na smartfonie Xiaomi 15T Pro, pełne słońce oraz tryb ciemny „Piwnica”). Działa w 100% offline bez zewnętrznych bibliotek i CDN.

## Zawartość paczki

- `index.html` — główna aplikacja SPA (Vanilla JS ES2022, CSS „Architectural Monograph”, `IndexedDB`).
- `checklist_61.js` — 61-punktowa lista kontrolna w 8 strefach obchodu (stan prawny: grudzień 2026 / 2027).
- `zip_writer.js` — bezbiblioteczny enkoder binarny `.zip` (CRC-32 + metoda `STORE` + flaga UTF-8 `0x0800`).
- `manifest.webmanifest` + `sw.js` + `icons/` — instalowalny pakiet PWA z cache offline (`Cache-First`).
- `build_singlefile.py` — generator awaryjnego pojedynczego pliku `dist/ASYS_WIZJA_STANDALONE.html`.

---

## Wdrożenie na telefon w 3 krokach

### Krok 1: Wrzuć katalog na statyczny HTTPS (np. Netlify Drop lub GitHub Pages)
1. Wejdź na komputerze na `app.netlify.com/drop` (lub opublikuj folder na GitHub Pages).
2. Przeciągnij cały folder `asystent_wizji_pwa` (zawierający `index.html`, `sw.js`, `manifest.webmanifest`, `checklist_61.js`, `zip_writer.js` oraz `icons/`).
3. Skopiuj wygenerowany adres `https://...` (HTTPS jest wymagane na Androidzie do instalacji PWA i działania mikrofonu `MediaRecorder`).

### Krok 2: Zainstaluj aplikację w Chrome na Androidzie
1. Otwórz wygenerowany adres `https://...` w przeglądarce **Google Chrome** na smartfonie.
2. Otwórz menu Chrome (`⋮` w prawym górnym rogu) i wybierz **„Zainstaluj aplikację”** / **„Dodaj do ekranu głównego”**.
3. Otwórz aplikację z ikony na ekranie głównym (uruchomi się w trybie `standalone` bez paska adresu).

### Krok 3: Test w trybie samolotowym przed wyjazdem na obiekt
1. Włącz na telefonie **Tryb samolotowy** (wyłączone Wi-Fi i transmisja danych).
2. Uruchom aplikację z ekranu głównego, utwórz testową wizję (`+ Nowa wizja`), dodaj pomiar, zdjęcie i notatkę.
3. Sprawdź zakładkę **Bramka** → kliknij **EKSPORTUJ PACZKĘ .ZIP (GOTOWE DO RAPORTU)** i zweryfikuj pobranie archiwum `.zip`.

---

## Wersja awaryjna (jednoplikowa, bez hostingu)

Jeśli potrzebujesz uruchomić narzędzie awaryjnie bez serwera HTTP:
```bash
python build_singlefile.py
```
Powstanie samowystarczalny plik `dist/ASYS_WIZJA_STANDALONE.html`, który zawiera całą logikę, listę 61 punktów, enkoder ZIP oraz ikony.

## Struktura eksportowanej paczki `.zip`

- `audit_data.json` — kompletna struktura danych wizji, metryki, warunków pomiaru, odpowiedzi, pomiarów, priorytetów, kosztów oraz ścieżek do mediów.
- `pomiary_tabela.csv` — tabela `UTF-8-SIG` (BOM) z separatorem `;` do otwarcia w polskim Excelu / Google Sheets.
- `podsumowanie_terenowe.txt` — czytelne zestawienie barier wg priorytetów `P1` / `P2` / `P3` oraz punktów z brakiem dostępu.
- `photos/` — skompresowane zdjęcia JPEG (max `1600 px`, jakość `0.82`, usunięte EXIF/GPS) nazwane wg wzoru `{NR_RAPORTU}_{KOD}{LITERA}_{SLUG}.jpg`.
- `audio/` — nagrania głosowe nazwane wg wzoru `{NR_RAPORTU}_{KOD}_notatka_{N}.{webm|m4a}`.
