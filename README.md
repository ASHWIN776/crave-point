# Crave Point 🍽️

**Natural language restaurant search powered by AI and semantic understanding**

Crave Point transforms how people discover restaurants by understanding natural language queries and using semantic search to find exactly what you're looking for.

## ✨ Features

- 🤖 **AI-Powered Filter Extraction** - Uses Google Gemini to understand natural language queries
- 🔍 **Semantic Search** - pgvector-based similarity search for relevant results
- 📍 **Location-Aware** - PostGIS integration for proximity-based search
- 🎯 **Intelligent Ranking** - Combines semantic similarity, ratings, and popularity
- ⚡ **Fast & Efficient** - Optimized with specialized embeddings and indexes

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and pnpm
- Supabase account
- Google AI API key (for Gemini)
- OpenAI API key (for embeddings)

### Installation

1. **Clone and install dependencies**
   ```bash
   pnpm install
   ```

2. **Set up environment variables**
   
   Create `.env.local`:
   ```bash
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   
   # Google AI (Gemini)
   GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_key
   
   # OpenAI (Embeddings)
   OPENAI_API_KEY=your_openai_key
   ```

3. **Run database migration**
   
   Go to Supabase Dashboard → SQL Editor, then run:
   ```sql
   -- Copy and paste contents from:
   -- supabase/migrations/20250122_initial_schema.sql
   ```

4. **Start development server**
   ```bash
   pnpm dev
   ```

5. **Test the API**
   ```bash
   curl "http://localhost:3000/api/search?query=quiet%20italian%20restaurant"
   ```

## 📖 Documentation

- **[Quick Start Guide](./docs/quick-start.md)** - Get up and running in 5 minutes
- **[Database Setup](./docs/database-setup.md)** - Detailed database configuration
- **[API Usage](./docs/api-usage.md)** - API endpoints and examples
- **[Environment Setup](./docs/env-setup.md)** - How to get API keys
- **[Project Pitch](./docs/pitch.md)** - Vision and goals

## 🏗️ Architecture

### The 3-Step Search Flow

```
User Query
    ↓
1. LLM Filter Extraction (Gemini)
   "quiet Italian restaurant with vegetarian options"
   → { cuisineTypes: ["italian"], noiseLevel: "quiet", ... }
    ↓
2. SQL Filtering (Supabase)
   Apply structured filters to narrow candidates
    ↓
3. Semantic Search (pgvector)
   Rank by semantic similarity using embeddings
    ↓
Ranked Results
```

### Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Database**: Supabase (PostgreSQL + pgvector + PostGIS)
- **AI**: Google Gemini (filter extraction), OpenAI (embeddings)
- **Search**: pgvector for semantic similarity
- **Styling**: Tailwind CSS

## 🗂️ Project Structure

```
crave-point/
├── app/
│   ├── api/search/          # Search API endpoint
│   └── page.tsx             # Main page
├── lib/
│   ├── ai/                  # AI SDK integration
│   │   ├── client.ts        # Gemini & OpenAI setup
│   │   ├── embeddings.ts    # Embedding generation
│   │   └── filter-extraction.ts  # LLM filter extraction
│   ├── search/
│   │   └── search-engine.ts # Main search orchestration
│   └── supabase/
│       ├── database.ts      # Database queries
│       ├── types.ts         # TypeScript types
│       └── server.ts        # Supabase client
├── supabase/
│   └── migrations/          # Database schema
└── docs/                    # Documentation
```

## 🎯 Example Queries

The system understands natural language queries like:

- "quiet Italian restaurant with vegetarian options"
- "coffee shop where I can work on my laptop"
- "romantic dinner spot, not too expensive"
- "spicy Thai food with outdoor seating"
- "family-friendly restaurant with parking"

## 🔧 API Endpoints

### POST /api/search

```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "quiet cafe with wifi",
    "location": {
      "latitude": 37.7749,
      "longitude": -122.4194
    },
    "limit": 20
  }'
```

### GET /api/search

```bash
curl "http://localhost:3000/api/search?query=pizza&lat=37.7749&lon=-122.4194"
```

See [API Usage Guide](./docs/api-usage.md) for detailed documentation.

## 🧪 Development

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

## 📊 Database Schema

The database uses 4 specialized embeddings per restaurant:

- **Overview** - General restaurant information
- **Menu** - Food items and dishes
- **Experience** - Reviews, ambiance, service
- **Dietary** - Dietary options and restrictions

This allows the LLM to choose the most appropriate embedding based on query focus.

## 🤝 Contributing

This is a project in active development. Contributions are welcome!

## 📝 License

MIT

## 🔗 Links

- [Supabase Documentation](https://supabase.com/docs)
- [AI SDK Documentation](https://sdk.vercel.ai/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [pgvector Documentation](https://github.com/pgvector/pgvector)

---

Built with ❤️ using Next.js, Supabase, and AI
