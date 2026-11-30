# Recipe Recommender

A full-stack application with a React frontend and FastAPI backend.

## Requirements

- Python 3.9+
- Node 18+

## Project Structure

```text
recipe-recommender/
├── frontend/
└── backend/
```

## Backend Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip3 install -r requirements.txt
```

Start the backend:

```bash
uvicorn main:app --reload
```

Backend URL:

http://localhost:8000

API documentation:

http://localhost:8000/docs

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

## Supabase

Create a `.env` file in the frontend folder:

```dotenv
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-public-anon-or-publishable-key
SUPABASE_SECRET_KEY=your-secret-key
```

Use the project's public **anon key** or **publishable key**, never a secret or
service-role key. Vite reads this root file and exposes only these two Supabase
values to the frontend. Restart the frontend after changing them. The `.env`
file is ignored by Git.

## Google Gemini

Create a `.env` file in the backend folder:

```dotenv
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-3.1-flash-lite
```
Go to your Google AI Studio (create one if you don't have an account) and retrieve 
your API key. Paste it into GEMINI_API_KEY=. For the Gemini model, gemini-3.1-flash-lite
is stable, but if you have a better experience with a different model, set it to that model.

## Updating Your Profile

After logging in, select **Profile** in the navigation to update your display
name and email, or change your password using the separate password form.
Display names are stored in Supabase Auth user metadata as `display_name`; the
welcome message uses this name, falling back to your current Auth email.

## Finding Recipes by Ingredients

Select **Find Recipes** in the navigation to search by what you have:

- **Ingredients:** type ingredients (comma-separated is fine) and press **Add**,
  or, when logged in, select **Use my inventory** to add everything in your
  inventory. Matching ignores case and plurals, and matches whole words, so
  "chicken" matches "chicken thighs" but not derived products like
  "chicken stock" (type "chicken stock" to match it).
- **Dietary restrictions** (vegetarian, vegan, no shellfish, gluten-free, etc.)
  are strict filters: recipes that break any of them are hidden. They are
  checked against ingredient names and recipe categories, so always double-check
  labels for allergies.
- **Preferred cuisines** are soft preferences that boost matching recipes.

Results are ranked by the number of your ingredients a recipe uses plus one
point for a preferred cuisine; ties favour recipes that need fewer additional
ingredients. Your dietary and cuisine choices are remembered in this browser.

## Logging Out

While logged in, select **Log out** in the navigation to end the session in
this browser.

You are also logged out automatically after 30 minutes without any input
(mouse, keyboard, scroll, or touch). Activity is tracked client-side in
`localStorage`, so activity in any open tab keeps you signed in, and returning
after the browser was closed longer than the timeout logs you out. To change the
timeout, set `VITE_IDLE_TIMEOUT_MINUTES` in `frontend/.env` and restart the
frontend:

```dotenv
VITE_IDLE_TIMEOUT_MINUTES=15
```
No additional profile table or database migration is required.

Email changes follow your Supabase project's confirmation settings. When
confirmation is required, follow the links sent to the new email address (and
the current address if secure email change is enabled). Until confirmed, the
profile continues to show the current email. Password changes require matching
passwords of at least six characters and must also meet the project's Supabase
password policy.

## Running the Project

You need two terminals.

Backend:

```bash
cd backend
source .venv/scripts/activate
uvicorn main:app --reload
```

Frontend:

```bash
cd frontend
npm run dev
```
