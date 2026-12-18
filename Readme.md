# **Bitewise** <img src="frontend/assets/images/logo.svg" height="110" align="left"/>

**Designed and built with all the love and passion in the world by
<a class="link-danger" href="https://github.com/ayush-saklani"><b>ayush-saklani</b></a>**

### **( _Currently under frontend development._ )**

# **Languages, Frameworks and Tools**


# Bitewise

### Eat smarter. Track better.

**Bitewise** is an AI-assisted nutrition and food-tracking application designed to make daily food logging easier, more accurate, and more informative.

It combines traditional nutrition tracking with AI-powered food recognition through text, voice, barcode scanning, and nutrition-label extraction. Users can track calories and macronutrients, create custom recipes, monitor their progress, and understand their eating habits through data-driven insights.

> **Core principle:** AI interprets food information; the backend validates it and calculates nutrition. Users remain in control of what gets saved.

---

## Features

### Nutrition Tracking
- Daily calorie intake and target tracking.
- Macronutrient tracking: protein, carbohydrates and fats.
- Detailed nutritional information including fibre, sugar and sodium.
- Customizable daily nutrition goals.
- Daily and weekly nutrition summaries.

### Smart Food Logging
- Manual food entry with customizable quantities and serving sizes.
- AI-assisted natural-language food logging.
- Voice-based food logging using speech-to-text.
- Barcode scanning for packaged food products.
- AI-assisted nutrition-label extraction from uploaded images.
- Review and edit extracted information before saving.

### AI Recipe Generation
- Generate custom recipes using natural-language prompts.
- Add, remove and modify recipe ingredients.
- Adjust ingredient quantities and serving sizes.
- Calculate total and per-serving nutritional values.
- Save and reuse custom recipes.

### Progress Tracking
- Body weight tracking and historical trends.
- Daily nutrition adherence.
- Water intake tracking.
- Activity tracking (planned).
- Weekly progress insights.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | Node.js |
| Programming Language | TypeScript |
| Backend Framework | Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Validation | Zod |
| AI Integration | LLM API |
| Barcode Data | Open Food Facts (planned) |
| Nutrition Data | USDA FoodData Central / other nutrition sources |
| Testing | Vitest |
| Containerization | Docker |

---

## Architecture

Bitewise follows a modular monolithic architecture with a React frontend, a REST API backend, and PostgreSQL as its primary database.

```text
                 React Frontend
                       |
                       v
                Express REST API
                       |
          +------------+------------+
          |            |            |
          v            v            v
       Auth       Food Logging    AI Services
          |            |            |
          |            v            |
          |      Nutrition Engine   |
          |            |            |
          +------------+------------+
                       |
                       v
                  PostgreSQL
                       |
                  Prisma ORM
```

External integrations will provide food data, barcode information, OCR, AI processing and speech transcription.

---

## AI Processing Pipeline

All food logging methods eventually use the same validation and nutrition calculation pipeline.

```text
User Input
    |
    +--> Text
    +--> Voice
    +--> Barcode
    +--> Nutrition Label
    +--> Manual Entry
    |
    v
AI / Data Extraction
    |
    v
Structured Food Information
    |
    v
Food Database Lookup
    |
    v
Backend Nutrition Calculation
    |
    v
User Review & Confirmation
    |
    v
PostgreSQL
```

**Important design decisions:**

- AI does not directly execute database queries.
- AI-generated nutrition estimates are not blindly trusted.
- Nutrition values are calculated using validated food records.
- AI-generated entries require user confirmation.
- Historical food logs retain nutrition snapshots to prevent changes when food records are updated.
- Meal-photo portion estimation is intentionally excluded because it can produce unreliable results.

---

## Database Design

The application uses PostgreSQL because its data is naturally relational.

Core database entities include:

| Domain | Tables |
|---|---|
| User Management | `users`, `user_preferences`, `user_goals` |
| Food Database | `foods`, `food_nutrition`, `food_servings`, `food_products` |
| Meal Logging | `meal_logs`, `food_log_items` |
| Recipes | `recipes`, `recipe_ingredients`, `recipe_nutrition` |
| Progress | `weight_logs`, `water_logs`, `activity_logs` |
| AI Processing | `ai_requests`, `ai_drafts`, `label_scans` |

### Data Integrity

- UUID primary keys.
- Foreign-key relationships.
- Unique user email and barcode constraints.
- Numeric types for nutrition values.
- UTC timestamps with user-timezone-aware daily aggregation.
- Nutrition snapshots for historical food logs.
- Database transactions for meal creation and updates.

---

## Project Structure

```text
Bitewise/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── context/
│   │   ├── utils/
│   │   └── App.tsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── foods/
│   │   │   ├── food-logs/
│   │   │   ├── nutrition/
│   │   │   ├── recipes/
│   │   │   ├── dashboard/
│   │   │   └── ai/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   ├── tests/
│   └── package.json
│
├── docs/
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

Install the following before starting development:

- Node.js (LTS)
- npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd Bitewise
```

### 2. Backend setup

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and set the PostgreSQL connection string and a random `AUTH_SECRET` (at least 32 characters). The AI and food data keys are optional until those providers are integrated.

Generate the Prisma client and apply the checked-in database migration:

```bash
npm run db:generate --workspace backend
npm run db:migrate --workspace backend
```

Start the backend using the development script configured in `package.json`:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend and backend development URLs depend on their respective configurations.

---

## API Overview

Initial planned REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/foods/search` | Search foods |
| POST | `/api/food-logs` | Create food log |
| GET | `/api/food-logs` | Retrieve food logs |
| PATCH | `/api/food-logs/:id` | Update food log |
| DELETE | `/api/food-logs/:id` | Delete food log |
| GET | `/api/dashboard/daily` | Daily nutrition summary |
| GET | `/api/dashboard/weekly` | Weekly nutrition summary |
| POST | `/api/recipes` | Create recipe |
| POST | `/api/ai/parse-meal` | Parse natural-language food input |
| POST | `/api/ai/parse-label` | Extract nutrition-label information |

The API also supports `POST /api/foods` for adding manually verified food records and `GET /api/recipes` for listing the signed-in user's saved recipes. Registration and login return a bearer token; send it as `Authorization: Bearer <token>` for food logging, recipes, and dashboard endpoints. Food-log items store nutrition snapshots so later food edits do not change historical totals. Date aggregation currently uses UTC; user timezone preferences are stored but not yet applied to dashboard boundaries.

`/api/ai/parse-meal` and `/api/ai/parse-label` currently return reviewable drafts and do not call an AI provider. The provider keys are configuration placeholders; extraction needs provider integration before these endpoints can produce AI-derived data.

---

## Development Roadmap

| Phase | Scope | Status |
|---|---|---|
| 1 | Project setup and architecture | Planned |
| 2 | Database design and authentication | Planned |
| 3 | Food database and nutrition engine | Planned |
| 4 | Manual food logging | Planned |
| 5 | Daily dashboard and nutrition analytics | Planned |
| 6 | Barcode integration | Planned |
| 7 | AI text and voice logging | Planned |
| 8 | Nutrition-label extraction | Planned |
| 9 | AI recipe generation | Planned |
| 10 | Progress tracking and deployment | Planned |

---

## Design Philosophy

Bitewise is built around a few principles:

1. **Accuracy over estimation:** Prefer verified nutritional data over unsupported AI-generated numbers.
2. **Consistency over complexity:** Make daily food logging quick and reliable.
3. **User control:** AI-generated entries must be reviewable and editable.
4. **Data integrity:** Historical nutrition records should remain consistent.
5. **Scalability:** Build a modular foundation that supports future features without unnecessary architectural complexity.

---

## Future Enhancements

- Integration with Android Health Connect.
- Advanced nutrition recommendations.
- Personalized meal planning.
- More detailed nutrition analytics.
- Additional food database providers.
- Wearable activity and sleep integrations.
- Improved multilingual voice logging.

---

## Project Documentation

Detailed product requirements, backend architecture, database schema, API design, AI workflows and implementation roadmap are maintained in the project documentation.

---

**Bitewise**  
*Eat smarter. Track better.*
