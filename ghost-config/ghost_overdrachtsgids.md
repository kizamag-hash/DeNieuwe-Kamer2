# Overdrachtsgids: De Nieuwe Kamer in Ghost

Het maatwerk Ghost-thema voor **De Nieuwe Kamer** is gebouwd, gebundeld met de lokale huisstijl-lettertypen (**DM Sans**, **EB Garamond**, **Cascadia Code** en **Comfortaa**), het officiële vectorlogo en het portret van Kiza Magendane — en **fout- én waarschuwingsvrij gevalideerd met `gscan` voor Ghost 5.x en Ghost 6.x**.

## Bestanden in je workspace

| Bestand | Doel |
| :--- | :--- |
| [de-nieuwe-kamer.zip](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/dist/de-nieuwe-kamer.zip) | **Kant-en-klaar Ghost-thema** (611 KB) om direct te uploaden in Ghost Admin |
| [routes.yaml](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/routes.yaml) | Schone URL-structuur (`/essays/`, `/field-notes/`, `/frictielab/`, `/podcast-beeld/`, `/brieven/`) |
| [01-frictielab-spanningsveld.html](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/snippets/01-frictielab-spanningsveld.html) | Ghost Snippet voor het 2-polige **Spanningsveld** |
| [02-voortschrijdend-inzicht.html](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/snippets/02-voortschrijdend-inzicht.html) | Ghost Snippet voor **Voortschrijdend inzicht** |
| [03-andere-stem.html](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/snippets/03-andere-stem.html) | Ghost Snippet voor een gecureerde **Andere stem / Tegenstem** |
| [04-open-vraag.html](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/snippets/04-open-vraag.html) | Ghost Snippet om per artikel een eigen reflectievraag in te stellen |
| [05-over-pijlers.html](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/snippets/05-over-pijlers.html) | Ghost Snippet voor het 4-pijlers raster op `/over/` |

---

## Installatie in 6 stappen (ca. 15 minuten)

### Stap 1 — Thema uploaden en activeren
1. Log in op **Ghost Admin** (*Magic Pages*, *Ghost(Pro) Publisher* of eigen installatie).
2. Ga naar **Settings → Design & branding → Change theme → Upload theme**.
3. Upload [de-nieuwe-kamer.zip](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/dist/de-nieuwe-kamer.zip) en klik op **Activate**.

> [!TIP]
> Zet onder **Settings → Design & branding → Brand** de **Accent color** op `#FF5A39` (Coral Orange) en laat onder **Typography** zowel *Heading font* als *Body font* op **Theme default** staan — dan gebruikt de site automatisch de lokaal gebundelde, AVG-vriendelijke lettertypen (**DM Sans** / **Comfortaa** + **EB Garamond** + **Cascadia Code**).

---

### Stap 2 — De 5 rubriek-tags aanmaken (vóór `routes.yaml`!)
Ga naar **Tags → New tag** en maak deze 5 publieke tags aan (let op de exacte **Slug**):

| Naam | Slug | Voorstel voor omschrijving (verschijnt bovenaan de rubriekpagina) |
| :--- | :--- | :--- |
| `Essays` | `essays` | Traag geschreven stukken over samenleven, publieke ruimte en het uithouden van onzekerheid — van Kiza Magendane en gaststemmen. |
| `Field notes` | `field-notes` | Korte aantekeningen, halve vragen en ingesproken waarnemingen onderweg. Bewust vroeg gedeeld om hardop te leren. |
| `Frictielab` | `frictielab` | Een onderzoekslab waarin twee waardevolle perspectieven tegenover elkaar staan zonder snelle uitweg. |
| `Podcast & Beeld` | `podcast-beeld` | Tafelgesprekken, ingesproken wandelingen en rustige video-essays om op je eigen tempo te volgen. |
| `Brief` | `brief` | Archief van de tweewekelijkse Brief uit De Nieuwe Kamer. |

Daarnaast herkent het thema automatisch deze **interne tags** (je hoeft ze alleen bij een stuk in te typen met een `#` ervoor):
- **Rijpheidsfase**: `#schets` (*Eerste schets*), `#onderzoek` (*In onderzoek*), `#uitgewerkt` (*Uitgewerkt*), `#herzien` (*Herzien*)
- **Medium** (standaard *Lezen*): `#audio`, `#podcast`, `#video`

---

### Stap 3 — `routes.yaml` uploaden
1. Ga in Ghost Admin naar **Settings → Labs → Routes**.
2. Klik op **Upload routes file** en kies [routes.yaml](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/routes.yaml).

Hiermee krijgen alle rubrieken direct schone Nederlandse URL's (`/essays/`, `/field-notes/`, `/frictielab/`, `/podcast-beeld/`, `/brieven/`) en wordt de voorpagina altijd via `home.hbs` getoond.

---

### Stap 4 — De pagina's `/brief/` en `/over/` aanmaken
1. **De Brief (`/brief/`)**:
   - Ga naar **Pages → New page**, geef als titel `De Brief uit De Nieuwe Kamer`.
   - Open rechts de **Page settings** → zet **Page URL** op `brief` → kies bij **Template** voor **Brief** (`custom-brief.hbs`).
   - Publiceer de pagina. Het Sky Blue-aanmeldblok én het automatische archief van alle brieven met tag `brief` verschijnen vanzelf.
2. **Over (`/over/`)**:
   - Ga naar **Pages → New page**, geef als titel `Ruimte voor een gedeelde toekomst` en zet **Page URL** op `over`.
   - Schrijf het manifest en plak optioneel de HTML uit [05-over-pijlers.html](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/snippets/05-over-pijlers.html) in een **HTML Card**.

---

### Stap 5 — Thema-instellingen, Nieuwsbrief & Reacties afstellen
1. **Thema-instellingen zonder code** (*Settings → Design & branding → Theme*):
   - **Kop lettertype**: kies live tussen **DM Sans** (standaard) en **Comfortaa**.
   - **Editie label**: bijv. `EDITIE 01 // DECEMBER 2026`.
   - **Kamervraag**: vul de tekst en optionele link voor het Sky Blue-kader op de voorpagina in.
   - **Gastheer**: naam, korte bio, eigen portretfoto (leeg = het meegeleverde portret van Kiza Magendane) en fotocredit.
   - **Andere stemmen**: plak een gratis [Formspree](https://formspree.io)- of Tally-URL in *Stemmen formulier url* voor directe inzendingen zonder inloggen, óf vul alleen *Stemmen email* in voor een directe vooringevulde e-mail-fallback.
2. **Reacties uitzetten (voor vertragende curatie)**:
   - Zet onder **Settings → Membership → Access → Commenting** op **Nobody** (zo blijft onze rustige *Open vraag + Andere stemmen*-sectie het enige reactiepunt, zonder likes of snelle draden).
3. **De Brief (Ghost Newsletter) in jullie stijl**:
   - Ga naar **Settings → Newsletters → Edit**:
     - **Sender name**: `De Nieuwe Kamer · Kiza Magendane`
     - **Reply-to**: jouw eigen redactie-adres (zodat lezers direct kunnen antwoorden op elke brief)
     - **Design**: upload [logo-black.svg](file:///home/antigravity/de-nieuwe-kamer-ghost-theme/assets/images/logo-black.svg) als header-icoon, kies **Serif** voor bodytekst, **Accent color** `#FF5A39`, en zet **Audience feedback (likes)** en **Comments** bewust **UIT**.

---

### Stap 6 — Dagelijkse publicatieflow & Ghost Snippets

#### Eenmalig: de 4 Snippets opslaan
Open een willekeurige kladpost in Ghost, voeg een **HTML Card** (`/html`) toe, plak de code uit een van de bestanden in `snippets/`, selecteer de kaart en klik op het **Snippet-icoon** (opslaan als bijv. `Spanningsveld`, `Voortschrijdend inzicht`, `Andere stem`, `Open vraag`). Voortaan roep je ze in elk artikel op door simpelweg `/spanningsveld` of `/inzicht` te typen.

#### Zo publiceer je elk type stuk
- **Uitgelicht hoofdartikel op de voorpagina**: zet bij één stuk in de zijbalk **Feature this post** aan (en voeg een rustige liggende foto toe).
- **Essays, Field notes, Podcast & Beeld**:
  1. Kies als **eerste tag** de rubriek (`essays`, `field-notes` of `podcast-beeld`).
  2. Voeg een interne fase-tag toe (`#schets`, `#onderzoek`, `#uitgewerkt` of `#herzien`) en bij audio/video `#audio`, `#podcast` of `#video`.
  3. Gebruik Ghost's eigen **Audio Card** (`/audio`), **Video Card** (`/video`) of een **Spotify/YouTube-link** — het thema geeft ze automatisch de strakke Grafit Black / Coral Orange huisstijl.
  4. Klik bij publiceren op **Publish on web only** (geen e-mail naar abonnees!).
- **Frictielab-stuk**:
  1. Kies als eerste tag `frictielab` (en optioneel bij *Template* voor **Frictielab** voor de Sky Blue-kopband).
  2. Schrijf in het veld **Excerpt** op regel 1 de twee polen met `<->` ertussen, bijv.:
     ```text
     Versnellen <-> Vertragen
     Hoe verhoudt urgentie zich tot de traagheid die nodig is om mensen mee te nemen?
     ```
     Het thema bouwt hiermee automatisch de tweekoloms-spanningskaart op de voorpagina en op `/frictielab/`.
  3. Voeg in het artikel zelf desgewenst de snippet **Spanningsveld** toe voor de uitgebreide toelichting per pool.
- **De Brief (eens per twee weken)**:
  1. Schrijf een nieuwe post met tag `brief` (persoonlijke openingsnoot + links/Bookmark Cards naar 2–3 recente stukken + één slotvraag).
  2. Kies bij publiceren voor **Publish and email** → abonnees ontvangen de brief in hun inbox én de brief verschijnt automatisch in het archief op `/brief/`.
