# The Debounced Contact Search — Candidate Instructions

**Time limit: 45 minutes**

---

## Scenario

We are building a contact directory for our CRM. We need a search bar that filters through a list of contacts. Since the dataset will eventually be massive, the filtering must happen on the **backend**, and the frontend must **not** spam the API with a request for every single keystroke.

---

## Your Goal

Build an autocomplete search interface that fetches filtered contacts from the Next.js backend.

---

## Requirements

### Backend (Next.js API Route or Server Action)

1. The API route at **`/api/contacts`** already exists and accepts a **query string parameter** `q`. Implement the filtering and return logic inside it.
2. Filter the provided **mock JSON array** (see `src/app/api/contacts/route.ts`) based on whether the contact's **name** or **email** includes the search query (**case-insensitive**).
3. Return the filtered list, limited to the **top 5 or 10 results**.
4. Use the provided `delay()` helper in the endpoint to simulate network latency so the frontend must handle loading states.

### Frontend (React)

1. Build a **search input** field.
2. **Debounce** the user input. Wait for the user to stop typing for **300ms–500ms** before sending the request to the backend.
3. Display a **"Loading..."** indicator while the request is in flight.
4. Render the **list of returned contacts** below the input (e.g. name, email, role).

### Edge Cases

1. Display **"No results found"** when the backend returns an empty array.
2. If the user **clears the input entirely**, clear the results **without** calling the backend.

---

## What’s Already Provided

- Next.js app with a blank **Contact Directory** page at `src/app/page.tsx`.
- **Mock data**: an array of contacts (`id`, `name`, `email`, `role`) in `src/app/api/contacts/route.ts`.
- **Delay helper**: `delay(ms)` in the same file (e.g. `await delay(500)`) to simulate latency.

---

## How to Run the App

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Good luck.
