# Last.fm Vercel App

Aplicação Next.js com integração Last.fm API.

## Deploy Rápido

### 1. GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/SEU_USUARIO/lastfm.git
git push -u origin main
```

### 2. Vercel
1. Acesse: https://vercel.com/new
2. Importar repositório
3. Adicionar variável de ambiente:
   - Nome: `LASTFM_API_KEY`
   - Valor: `e42c65c051e1167c65abc9f351da4b7f`
4. Deploy!

## Desenvolvimento Local

```bash
npm install
npm run dev
```

Abra: http://localhost:3000

## Testar API

```
http://localhost:3000/api/lastfm?query=Queen - Bohemian Rhapsody
```

## API Key

Obtenha em: https://www.last.fm/api/account/create

Configure em `.env.local` (local) ou Vercel Dashboard (produção)
