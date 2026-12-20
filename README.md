# Campus Lost and Found API

A backend-only REST API built with Node.js and Express. It stores reports in an in-memory array, so data resets when the server restarts.

## Requirements

- Node.js 18 or newer
- npm

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and configure it:

   ```env
   PORT=3000
   DEMO_ROLE=admin
   ```

   `DEMO_ROLE=admin` enables the demonstration DELETE endpoint. This is a demo-only guard, not real authentication.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Or start normally:

   ```bash
   npm start
   ```

The API runs at `http://localhost:3000`.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/items` | Get all reports; optional `?type=lost` or `?status=open` filters |
| GET | `/api/items/:id` | Get one report |
| POST | `/api/items` | Create a report |
| PATCH | `/api/items/:id` | Update report details |
| PATCH | `/api/items/:id/claim` | Mark an open report as claimed |
| DELETE | `/api/items/:id` | Delete a report (requires `DEMO_ROLE=admin`) |

### Create report example

Send JSON to `POST /api/items`:

```json
{
  "name": "Blue Water Bottle",
  "description": "A blue bottle with a black cap",
  "location": "Main Library",
  "type": "lost"
}
```

Allowed `type` values are `lost` and `found`. New reports start with status `open`; the API sets the report date automatically.

## Notes

- The sample data is stored in memory and is not permanent.
- A report cannot be claimed more than once.
- Set `DEMO_ROLE=student` to block DELETE requests, or `DEMO_ROLE=admin` to allow them.
