# Marco Monaco · Filmmaker Portfolio

Portfolio realizzato in **Next.js (App Router)** + **Tailwind CSS** + **Sanity Studio** (`/studio`).

## Avvio in locale

```bash
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).
Senza configurare Sanity, il sito usa automaticamente i dati di fallback in `src/data/films.ts` e `src/data/site.ts`.

## Attivare il CMS per Marco (`/studio`)

1. Crea un progetto gratuito su [sanity.io/manage](https://www.sanity.io/manage) (dataset `production`).
2. Copia `.env.local.example` in `.env.local` e inserisci il tuo `NEXT_PUBLIC_SANITY_PROJECT_ID`:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=il_tuo_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
3. In **Sanity Manage → API → CORS origins**, aggiungi `http://localhost:3000` e il dominio Vercel/Netlify (spuntando **Allow credentials**).
4. *(Opzionale, una sola volta)* Per importare subito gli 8 film e i testi attuali in Sanity, crea un token Editor temporaneo in **API → Tokens**, mettilo in `SANITY_API_WRITE_TOKEN` dentro `.env.local` e lancia:
   ```bash
   npm run seed:sanity
   ```
5. Apri `/studio` (in locale o in produzione) e invita Marco come membro del progetto su Sanity.

## Aggiornamento istantaneo su Publish (Webhook)

Per far aggiornare il sito in ~2 secondi appena Marco clicca **Publish** su Sanity:
1. Imposta `SANITY_REVALIDATE_SECRET` nelle Environment Variables su Vercel/Netlify.
2. In **Sanity Manage → API → Webhooks**, crea un webhook `POST` verso:
   `https://tuo-dominio.com/api/revalidate?secret=IL_TUO_SECRET`
   (trigger su Create / Update / Delete).
