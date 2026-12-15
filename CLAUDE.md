# Fotballskolen – Linje 5: Fra Stovner til toppen

Lettlest læringsløp for elever som drømmer om å bli fotballproff. Åtte stasjoner
på t-banens linje 5, med innlogging for elever og en egen lærerside.

- **Elevappen:** `/` (innlogging, kartet og stasjonene)
- **Lærersiden:** `/laerer` (gruppekode, delelenke, elevenes svar, nytt passord)

## Slik er den bygd

- Statiske sider (`index.html`, `laerer.html`, `data.js`, `media/`) + Vercel-funksjoner i `api/`.
- Postgres (Neon) for brukere, økter og fremdrift. Tabellene lages automatisk første gang.
- Ingen byggesteg på Vercel. `index.html` bygges lokalt fra `src/` med `python3 build.py`.

## Engangsoppsett på Vercel

1. vercel.com → **Add New → Project** → velg `krusegull/fotballskolen` → **Deploy**.
2. I prosjektet: **Storage → Create Database → Neon** (velg region **Frankfurt**) → koble til prosjektet.
   Da settes `DATABASE_URL` automatisk.
3. **Settings → Environment Variables:** legg til `LAERERKODE` (en hemmelig kode bare lærere vet).
4. **Deployments → … → Redeploy.**
5. Åpne siden, trykk **Ny bruker** og bruk lærerkoden. Da blir du lærer og får en gruppekode til elevene.

## Senere endringer

Hver `git push` til `main` publiserer automatisk. Innlogginger og svar ligger i databasen
og påvirkes ikke av nye versjoner av sidene.

## Regler for endringer (viktig)

- Databasen: bare tilleggsendringer (`CREATE ... IF NOT EXISTS`, `ADD COLUMN IF NOT EXISTS`). Aldri slett eller gi nytt navn til tabeller/kolonner.
- Hvert steg i `src/data.js` har en fast `k` (f.eks. `stovner-07`). Svarene lagres under denne nøkkelen.
  Ikke endre eller gjenbruk en `k`. Nye steg får en ny, unik `k`.
- Stasjons-ID-ene (`stovner`, `rommen` …) må ikke endres.
- Etter endring i `src/`: kjør `python3 build.py` og commit både `src/` og `index.html`/`data.js`.

## Lokal test

```bash
npm install
DATABASE_URL=postgresql://... LAERERKODE=TEST node dev-server.js
BASE=http://localhost:3000 LAERERKODE=TEST node test/api.test.js
```
