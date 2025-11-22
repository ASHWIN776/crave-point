# Crave Point - Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Set Up Environment Variables

Add to `.env.local`:
```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google AI (Gemini)
GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_key

# OpenAI (Embeddings)
OPENAI_API_KEY=your_openai_key
```

### 3. Run Database Migration

**Option A: Supabase Dashboard**
1. Go to your Supabase project → SQL Editor
2. Copy contents of `supabase/migrations/20250122_initial_schema.sql`
3. Click "Run"

**Option B: Supabase CLI**
```bash
supabase link --project-ref your-project-ref
supabase db push
```

### 4. Start Development Server
```bash
pnpm dev
```

## 📚 Documentation

- **[Database Setup](./database-setup.md)** - Detailed database setup instructions
- **[Environment Setup](./env-setup.md)** - How to get API keys
- **[API Usage](./api-usage.md)** - API endpoints and examples
- **[Walkthrough](../.gemini/antigravity/brain/aca7f5c2-e45f-483f-9c8c-d70d1c556f71/walkthrough.md)** - Complete implementation details

## 🔍 Test the Search API

```bash
# Simple search
curl "http://localhost:3000/api/search?query=italian%20restaurant"

# With location
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "quiet cafe with wifi",
    "location": {
      "latitude": 37.7749,
      "longitude": -122.4194
    }
  }'
```

## 📁 Project Structure

```
lib/
├── ai/                    # AI SDK integration
│   ├── client.ts         # Gemini & OpenAI setup
│   ├── embeddings.ts     # Embedding generation
│   └── filter-extraction.ts  # LLM filter extraction
├── search/
│   └── search-engine.ts  # Main search orchestration
└── supabase/
    ├── database.ts       # Database queries
    └── types.ts          # TypeScript types

app/api/search/
└── route.ts              # Search API endpoint

supabase/migrations/
└── 20250122_initial_schema.sql  # Database schema
```

## 🎯 How It Works

1. **User Query** → "quiet Italian restaurant with vegetarian options"
2. **LLM Extraction** → Gemini extracts structured filters
3. **SQL Filtering** → Narrow down candidates
4. **Semantic Search** → pgvector finds most relevant results
5. **Ranked Results** → Combined scoring algorithm

## ⚡ Next Steps

1. ✅ Run database migration
2. ✅ Add API keys
3. 📝 Add restaurant data (manual or via API)
4. 🔄 Generate embeddings for restaurants
5. 🧪 Test search API
6. 🎨 Build frontend UI

## 🆘 Troubleshooting

**"Cannot find module './database.types'"**
- The types file exists, TypeScript should pick it up on next build

**"pgvector extension not found"**
- All Supabase projects have pgvector enabled by default
- If not, contact Supabase support

**"API returns empty results"**
- Make sure you have restaurant data in the database
- Check that embeddings are generated for restaurants

## 📖 Learn More

- [Pitch Document](./pitch.md) - Project vision and goals
- [Database Design](./db-design.md) - Original database design
- [Supabase Docs](https://supabase.com/docs)
- [AI SDK Docs](https://sdk.vercel.ai/docs)
