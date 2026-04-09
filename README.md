# Desky PM OS

Dashboard de producto con Knowledge System y chat con contexto pre-cargado.

## Deploy en Vercel (5 minutos)

1. Subí este repo a GitHub (privado o público)
2. Entrá a vercel.com → "New Project" → importá el repo
3. En "Environment Variables" agregá:
   - `ANTHROPIC_API_KEY` → tu API key de Anthropic
4. Click en Deploy

## Desarrollo local

```bash
npm install
cp .env.example .env.local
# Editá .env.local y agregá tu ANTHROPIC_API_KEY
npm run dev
```

Abrí http://localhost:3000
