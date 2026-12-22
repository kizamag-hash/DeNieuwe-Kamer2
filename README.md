# De Nieuwe Kamer — Ghost-thema v1.2.0

Maatwerk **Ghost 5/6-thema** voor [De Nieuwe Kamer](https://denieuwekamer.nl), gebouwd volgens Brand Guide v1.2. De ontwerprichtlijn staat in [`docs/DNK_ONTWERPRICHTLIJN_V1.2.md`](docs/DNK_ONTWERPRICHTLIJN_V1.2.md).

Pay-off: **Ruimte voor een gedeelde toekomst**

De themabestanden (`package.json`, `*.hbs`, `partials/`, `assets/`) staan in de root van deze repository, zodat het project direct bruikbaar is met Antigravity, Ghost CLI en de officiële GitHub Action [`TryGhost/action-deploy-theme`](https://github.com/TryGhost/action-deploy-theme).

## Belangrijkste templates en functies

| Bestand | Rol |
| :--- | :--- |
| `home.hbs` | Voorpagina met masthead, uitgelicht stuk, Kamervraag, Field notes, Frictielab, essays, Podcast & Beeld en De Brief. Achter de themaschakelaar `@custom.toon_congo_dossier` verschijnt een tweekoloms preview van het dossier *Congo als Spiegel* met vijf stukken. |
| `custom-dossier.hbs` | Eigen dossierpagina voor `/congo-als-spiegel/`, met manifest, archief en filtertabs (*Alles*, *In De Nieuwe Kamer*, *Elders gepubliceerd*). |
| `post.hbs` | Artikelpagina. Stukken met interne tag `#elders` tonen een Sky Blue-bronkader plus een Coral-knop naar het origineel (`canonical_url`). |
| `partials/outlet-label.hbs` | Vertaalt outlet-tags (`#nrc`, `#volkskrant`, `#trouw`, …) naar de leesbare naam van het medium. |

Overige templates: `default.hbs`, `index.hbs`, `page.hbs`, `tag.hbs`, `author.hbs`, `error.hbs`, `custom-brief.hbs`, `custom-frictielab.hbs`.

## Ghost Admin-bestanden (`ghost-config/`)

| Bestand | Doel |
| :--- | :--- |
| [`ghost-config/routes.yaml`](ghost-config/routes.yaml) | Schone URL’s voor Essays, Field notes, Frictielab, Podcast & Beeld, Brieven en Archief. Upload via **Settings → Labs → Routes**. |
| [`ghost-config/snippets/`](ghost-config/snippets/) | Herbruikbare HTML-snippets: Spanningsveld, Voortschrijdend inzicht, Andere stem, Open vraag, Over-pijlers. |
| [`ghost-config/ghost_overdrachtsgids.md`](ghost-config/ghost_overdrachtsgids.md) | Overdrachtsgids: thema uploaden, tags aanmaken, pagina’s `/brief/` en `/over/`, thema-instellingen en publicatieflow. |

Maak de vijf rubriek-tags (`essays`, `field-notes`, `frictielab`, `podcast-beeld`, `brief`) aan **vóór** je `routes.yaml` uploadt.

## Valideren met gscan

```bash
npx gscan .
```

Het thema hoort zonder fouten en zonder waarschuwingen door de controle te komen.

## Inpakken en uitrollen naar Ghost

**Handmatig (zip-upload)**

1. Pak alleen de themabestanden in (geen `node_modules/`, geen zip in de zip):

   ```bash
   zip -r de-nieuwe-kamer.zip \
     package.json *.hbs partials assets \
     -x "*.DS_Store"
   ```

2. Upload `de-nieuwe-kamer.zip` in Ghost Admin: **Settings → Design & branding → Change theme → Upload theme**, daarna **Activate**.
3. Upload daarna `ghost-config/routes.yaml` via **Settings → Labs → Routes**.

**Automatisch (GitHub Action)**

Gebruik [`TryGhost/action-deploy-theme`](https://github.com/TryGhost/action-deploy-theme) met de repository-root als themamap. Zet in de workflow de Ghost Admin API-URL en de Admin API-key als secrets. Voorbeeld:

```yaml
name: Deploy Ghost theme
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: TryGhost/action-deploy-theme@v2
        with:
          api-url: ${{ secrets.GHOST_ADMIN_API_URL }}
          api-key: ${{ secrets.GHOST_ADMIN_API_KEY }}
```

Zet onder **Settings → Design & branding → Brand** de accentkleur op `#FF5A39` (Coral Orange). Laat heading- en bodyfont op *Theme default* staan, zodat de lokaal gebundelde lettertypen (Comfortaa, EB Garamond, Cascadia Code, DM Sans) worden gebruikt.

## Licentie

MIT — zie `package.json`.
