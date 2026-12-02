# ANCORA – e-shop s oblečením a botami

Semestrální projekt do předmětu **Responzivní webové stránky (7REWB)**.
Responzivní web malého e-shopu s dámským a pánským oblečením a botami, postavený na Bootstrapu 5.

🔗 **Živá ukázka:** https://dostalovaa.github.io/REWB/

## Stránky

| Stránka | Soubor | Obsah |
| --- | --- | --- |
| Domů | `index.html` | carousel, kategorie, novinky, sekce O nás, výhody a modální okno s informacemi o dopravě |
| Ženy | `zeny.html` | dámské produkty |
| Muži | `muzi.html` | pánské produkty |
| Boty | `boty.html` | obuv |
| Katalog | `produkty.html` | tabulka všech 60 produktů (DataTables) |
| O nás | `o-nas.html` | informace o obchodu a 3 záložky (Náš příběh, Materiály, Tým) |
| Kontakt | `kontakt.html` | kontaktní formulář |
| Košík | `kosik.html` | obsah košíku, změna počtu kusů, shrnutí objednávky |

## Splnění zadání

- **Logo** – v hlavičce i v patičce (`img/logo.png`, `img/logo-bila.png`)
- **Menu** – 7 položek, každá vede na vlastní stránku
- **Carousel** – pod menu na úvodní stránce (3 slidy)
- **Drobečková navigace** – na všech stránkách
- **Formulář** – stránka Kontakt: 14 polí (text, e-mail, telefon, select, radio, checkbox, textarea), input groups a tlačítko Uložit
- **DataTable** – stránka Katalog: 60 záznamů, stránkování, řazení a vyhledávání
- **Tlačítka** – různé styly (plná, obrysová, malá) s ikonami Bootstrap Icons
- **Modální okno** – košík na všech stránkách a „Více o dopravě a platbě“ na úvodní stránce
- **Záložky** – stránka O nás, 3 záložky
- **Wireframe** – mobilní wireframe úvodní stránky + popis (`popis-wireframu.txt`)

## Použité technologie

- HTML5, CSS3
- [Bootstrap 5.3.8](https://getbootstrap.com/)
- [Bootstrap Icons 1.13.1](https://icons.getbootstrap.com/)
- [DataTables 2.3.5](https://datatables.net/) + jQuery 3.7.1
- JavaScript – košík (`js/kosik.js`): přidávání produktů, změna počtu kusů, odebírání a výpočet ceny; obsah košíku se ukládá do `localStorage`, takže zůstane i po přechodu na jinou stránku
- Písmo Poppins (Google Fonts)

## Struktura projektu

```
├── index.html, zeny.html, muzi.html, boty.html,
│   produkty.html, o-nas.html, kontakt.html, kosik.html
├── css/style.css          – vlastní styly
├── js/kosik.js            – logika košíku
├── img/                   – logo a fotky produktů
├── bootstrap-5.3.8-dist/  – Bootstrap
├── bootstrap-icons-1.13.1/ – ikony
└── datatables/            – DataTables a jQuery
```

## Spuštění

Stačí otevřít `index.html` v prohlížeči, nebo navštívit živou verzi na GitHub Pages.

## Autorka

Aneta Dostálová, 2026
