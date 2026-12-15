# Atlas — Implementovaný prototyp (3. odovzdávka UX)

Interaktívny webový prototyp aplikácie **Atlas** na vizuálnu analýzu obrázkov pomocou AI asistenta, implementovaný v **HTML, CSS a React + TypeScript (Vite)** na základe digitálneho prototypu z Figma Design.

---

## 1. Návod na inštaláciu a spustenie projektu

### Požiadavky
- **Node.js** verzie 20 alebo novšej (obsahuje `npm`)

### Inštalácia závislostí
```bash
npm install
```

### Spustenie vo vývojovom režime
```bash
npm run dev
```
Aplikácia sa spustí lokálne na adrese `http://localhost:5173/`.

### Produkčný build a náhľad
```bash
npm run build
npm run preview
```

### Prehľad implementovaných scenárov
- **Hlavný scenár (analýza obrázka):**
  1. V konverzácii *New shoot* (alebo v novom chate cez tlačidlo **+ New Chat**) kliknite na zónu **Drag your files here!** (prípadne na ňu pretiahnite lokálny obrázok).
  2. V modálnom okne **Select a file** zvoľte `apples.png` (alebo cez **Browse device...** vyberte vlastný súbor vo formáte `PNG`, `JPG`, `WEBP`).
  3. Do textového poľa zadajte prompt (napr. `How many apples there?`) a kliknite na **SEND** (alebo stlačte `Enter`).
  4. Zobrazí sa používateľská správa, stav spracovania (*Analyzing image...*) a následne odpoveď AI asistenta (*Detekcia úspešne vykonaná.*) spolu s aktualizáciou indikátora **Tokens left**.
- **Problémový / neštandardný scenár (nepodporovaný formát súboru a okrajové stavy):**
  1. V okne **Select a file** zvoľte `document.pdf` (alebo pretiahnite ľubovoľný nepodporovaný súbor, napr. `.pdf`, `.txt`, `.docx`).
  2. Aplikácia zabráni priloženiu súboru a zobrazí výrazný chybový banner **Invalid type of file!!!** s vysvetlením podporovaných formátov (`PNG, JPG, WEBP`) a tlačidlom na zatvorenie (`×`).
  3. Dodatočné ošetrenie neštandardných stavov: znemožnenie odoslania prázdnej správy, zrušenie rozpracovanej správy alebo prebiehajúceho odosielania tlačidlom **CANCEL**, validácia prázdneho názvu pri premenovaní chatu, bezpečné zmazanie posledného chatu s vytvorením prázdneho stavu (*Start a new chat*) a kontrola vyčerpania tokenov.
- **Správa konverzácií a galérie:**
  - Prepínanie medzi chatmi (*TODAY*, *YESTERDAY*), vytváranie nového chatu (**+ New Chat**), premenovanie chatu (kliknutím na názov v hornej lište alebo cez menu `···` → **Rename chat**), vymazanie chatu (`···` → **Delete chat**), zobrazenie **My images** a ukladanie/filtrovanie obľúbených obrázkov v **Favorites**.

### Štruktúra projektu
```text
src/
├── assets/                   # Lokálne SVG ikony a ilustrácie exportované z Figmy
├── components/
│   ├── AlertBanner/          # Chybový banner pre nevalidný súbor (role="alert")
│   ├── Composer/             # Zóna pre drag-and-drop / výber súboru a vstup promptu
│   ├── Conversation/         # Zoznam správ, náhľad obrázkov a stav odosielania
│   ├── Gallery/              # Zobrazenia My images a Favorites
│   ├── Modals/               # FileChooserModal, RenameChatModal, DeleteChatModal
│   ├── Sidebar/              # Bočná navigácia, história chatov, profil a stav tokenov
│   └── Topbar/               # Hlavička chatu, menu akcií a mobilný prepínač
├── data/initialChats.ts      # Simulované lokálne dáta konverzácií a ukážkových súborov
├── styles/
│   ├── tokens.css            # Dizajnový systém Atlas (farby, typografia, radiusy, tiene)
│   └── global.css            # Globálne štýly, prístupnosť, focus-visible, skip-link
├── types/chat.ts             # TypeScript dátové modely
├── utils/
│   ├── aiSimulator.ts        # Lokálna simulácia odpovedí AI asistenta
│   └── fileValidation.ts     # Validácia MIME typov a prípon nahrávaných súborov
├── App.tsx                   # Hlavná logika aplikácie a správa stavov
└── main.tsx                  # Vstupný bod React aplikácie
```

---

## 2. Videoprezentácia finálneho prototypu

> **Odkaz na video (YouTube – Unlisted, max. 3 minúty):**  
> `[DOPLNIŤ ODKAZ NA YOUTUBE UNLISTED VIDEO PRED ODOVZDANÍM DO MOODLE]`

*(Odporúčaná osnova videa do 3 minút: 1. úvodný prehľad rozhrania Atlas → 2. hlavný scenár nahratia `apples.png` a odoslania promptu → 3. problémový scenár nahratia `document.pdf` a zobrazenie chyby `Invalid type of file!!!` → 4. premenovanie/zmazanie chatu, `New Chat`, `My images` a `Favorites` → 5. ukážka responzivity na mobile a klávesnicovej prístupnosti.)*

---

## 3. Reflexia výsledku a najdôležitejších zmien oproti digitálnemu prototypu

### Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne
- **Pevné absolútne pozicovanie prvkov v desktopovom rozložení (`1280×800`):** V pôvodnom digitálnom prototype boli bočný panel, konverzácia aj spodný composer navrhnuté s pevnými súradnicami bez adaptácie na menšie obrazovky. Pri implementácii sa ukázalo, že na tabletoch a mobiloch by takýto layout spôsoboval prekrývanie obsahu a horizontálny scroll. Rozloženie bolo preto prepracované na flexibilný CSS Flexbox/Grid layout s vysúvacím mobilným menu (drawer) pod šírkou `768px`.
- **Nedostatočná spätná väzba pri stave odosielania a chybe:** V pôvodnom prototype stav *Sending* neobsahoval viditeľný indikátor priebehu analýzy a chybová hláška `Invalid type of file!!!` neuvádzala, ktorý súbor zlyhal ani aké formáty sú povolené. V implementácii bol pridaný animovaný stav *Analyzing image...* a doplnkový popis k chybovej hláške, pričom vizuálna identita pôvodného banneru zostala zachovaná.

### Ktorý problém zostal nevyriešený
- **Perzistencia dát a reálne spracovanie obrázkov na backende:** Prototyp funguje plne lokálne so simulovanými odpoveďami AI (`aiSimulator.ts`) a po obnovení stránky sa vráti do východiskového stavu. Skutočná detekcia objektov na ľubovoľnom používateľskom obrázku a trvalé ukladanie histórie chatov vyžadujú napojenie na backendové API a úložisko.
- **Obmedzená správa tokenov:** Počítadlo *Tokens left* začína na `16 %` (normálny stav) a pri každej odoslanej správe sa simulovane znižuje o `4 %`. Pri poklese na `15 %` a menej sa indikátor prepne do varovného stavu a pri dosiahnutí `0 %` aplikácia zablokuje ďalšie odosielanie a zobrazí upozornenie *No tokens remaining!* (obnovenie demo stavu prebieha obnovením stránky).

### Čo by som testoval alebo zmenil v ďalšej iterácii
- **Používateľské testovanie na reálnych zariadeniach (mobil + desktop):** Overil by som zrozumiteľnosť kombinovaného výberu súboru (predvolené ukážkové súbory vs. tlačidlo *Browse device...*) a ergonomiu spodného composeru na malých dotykových obrazovkách.
- **Podpora viacerých príloh naraz a náhľadu obrázka vo fullscreen lightboxe:** V ďalšej iterácii by som pridal možnosť priložiť viac obrázkov do jednej správy, zväčšiť priložený obrázok kliknutím a pridať `localStorage` perzistenciu s tlačidlom na reset demo stavu.

---

## 4. Deklarácia použitia generatívnej AI

- **Použitie AI:** Áno
- **Nástroje:** Antigravity (AI kódovací asistent s integráciou Figma MCP), Figma Design
- **Účely:** Analýza požiadaviek zadania a obrazoviek Figma prototypu, vygenerovanie štruktúry React + TypeScript projektu, návrh tokenov dizajnového systému, implementácia komponentov, responzivity a prístupnosti (ARIA atribúty, klávesnicová navigácia) a overenie funkčnosti v prehliadači.
- **Kritické posúdenie:** Priame absolútne pozicovanie a Tailwind triedy vygenerované z Figma MCP som nepoužil, pretože vytvárali krehký neinteraktívny kód bez responzivity a bez podpory prístupnosti. Namiesto toho som kód prepracoval do modulárnych React komponentov s vlastným CSS dizajnovým systémom (`tokens.css`), sémantickými HTML elementmi, živou validáciou súborov a mobilným drawerom.

---

## Nepovinné podklady

### Podrobný prehľad zmien oproti digitálnemu prototypu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Pevné desktopové rozloženie `1280×800` nefungovalo na mobilných obrazovkách | Implementovaný responzívny layout s mobilným vysúvacím sidebarom (`< 768px`) a prispôsobivým composerom | Požiadavka na responzivitu zadania + analýza implementácie | Overené v prehliadači (`1280×800` a `390×844`) |
| Stav *Sending* nemal jasný vizuálny indikátor, že systém spracováva obrázok | Pridaný stav *Analyzing image...* s animovanými bodkami a `aria-busy="true"`, plus možnosť prerušiť odosielanie cez **CANCEL** | Heuristika viditeľnosti stavu systému | Overené v prehliadači |
| Sekcie *My images* a *Favorites* v bočnom paneli nemali interaktívny obsah | Implementované funkčné galérie *My images* a *Favorites* s možnosťou označiť obrázok hviezdičkou a prejsť do pôvodného chatu | Konzistentnosť a kompletnosť navigácie | Overené v prehliadači |
| Chýbala podpora nahrávania vlastných súborov z počítača | Do okna *Select a file* pridané tlačidlo **Browse device...** a podpora drag-and-drop so živou validáciou MIME typov a prípon | Funkčnosť hlavného aj chybového scenára | Overené v prehliadači |
| Chýbali prístupnostné prvky pre klávesnicu a čítačky obrazovky | Doplnené `skip-link`, `role="dialog"`, `role="alert"`, `aria-live="polite"`, `role="progressbar"`, zatváranie cez `Escape` a `:focus-visible` štýly | Požiadavka na prístupnosť (WCAG 2.1 AA) | Overené pri implementácii a teste |

### Odkaz na projekt Figma Design
- [UX12_Markov_Maksym — Figma Design](https://www.figma.com/design/rD9PdCColsjOP23h9hPytw/UX12_Markov_Maksym?node-id=0-1&t=UPFNBRnUCreThGpB-1)
