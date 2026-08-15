# Finance Tracker

A full-stack personal finance app for logging income and expenses, planning upcoming payments, and getting an AI-generated monthly spending review.

The project is split into two apps:

| Folder | Stack | Default port |
| --- | --- | --- |
| `backend/` | Node.js, Express 5, MySQL | `5000` |
| `finance_tracker/` | Next.js 15 (App Router), React 19, TypeScript | `3000` |

## Features

- **Email/password accounts** with a JWT access token plus a long-lived refresh token stored in an HTTP-only cookie, so returning users are logged back in automatically.
- **Email verification** — a 6-digit code is mailed on signup (Mailtrap) and can be re-sent from the verification screen. Unverified users are redirected to `/emailVerification` from every protected page.
- **Transaction log** (`/home`) — create, edit, delete, and search transactions. Each one has a cost, date, category, income/expense flag, and an optional note. Expenses are stored as negative amounts.
- **Upcoming transactions** (`/upcomingTransactions`) — a separate list of planned payments. Marking one as done moves it into the real transaction log.
- **Dashboard** (`/dashboard`) — current-month balance and total spending, a bar chart of spending per category, a line chart of spending per month (Recharts), and the AI review.
- **AI spending insights** — Google Gemini (`gemini-2.5-flash`) reads the user's transaction history and writes a short comparison of this month against previous months. One recommendation is stored per user per month.
- **Settings** (`/settings`) — update username, email, currency, and monthly spending goal, or delete the account.

Categories are fixed: Rent, Utilities, Groceries, Transportation, Income. Currency is a display preference chosen from a large currency list.

## Prerequisites

- Node.js 18+
- A MySQL server
- A [Google AI Studio](https://aistudio.google.com/) API key (for the AI insights)
- A [Mailtrap](https://mailtrap.io/) API token (for verification emails)

## Setup

### 1. Database

Run the schema in `backend/sql/schemas.sql` against your MySQL server:

```bash
mysql -u root -p < backend/sql/schemas.sql
```

It creates the `FinanceTrack` database with four tables:

- `User` — account details, `goal`, `currency`, `isVerified`, `verificationToken`, `refreshToken`
- `Transaction` — recorded transactions, `userID` foreign key
- `FutureTransaction` — planned transactions, `userID` foreign key
- `AI` — one stored recommendation per user per month

> Note: the schema file contains a typo (`UNIQE` instead of `UNIQUE` on `User.email`) and does not give `isVerified` / `verificationToken` defaults, while signup inserts a row without `isVerified`. If MySQL runs in strict mode you will need to fix the typo and add `DEFAULT` values or make those columns nullable.

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000

# MySQL connection
HOST=localhost
USER=root
PASSWORD=your_mysql_password
DATABASE=FinanceTrack

# JWT secrets — use two different random strings
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

# Google Gemini
GEMINI_API_KEY=your_gemini_api_key
```

Start it:

```bash
npm run dev     # nodemon src/server.mjs
```

The API listens on `http://localhost:5000` and allows CORS from `http://localhost:3000` with credentials.

### 3. Frontend

```bash
cd finance_tracker
npm install
npm run dev     # next dev --turbopack
```

Open http://localhost:3000. The API base URL is hardcoded in `src/app/utils/axios.ts`; change it there if the backend runs elsewhere.

Other scripts: `npm run build` (production build) and `npm run start` (serve the build).

### 4. Email sending

`backend/src/utils/mailtrap/emailConfig.mjs` holds the Mailtrap token and sender address, and `emails.mjs` currently sends every verification code to one hardcoded inbox. To use your own account, replace the token with your own (ideally read from `.env`) and change the `to` field in `sendVerificationEmail` to the `recipient` built from the signup email.

## API

All routes are prefixed with `/api`. Routes marked 🔒 require an `Authorization: Bearer <accessToken>` header.

### Auth — `/api/auth`

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/` | Auto-login from the `refreshToken` cookie; returns a fresh access token and the user |
| `POST` | `/` | Sign up (`username`, `email`, `password`, `goal`, `currency`); sends the verification email |
| `PUT` | `/` | Log in (`email`, `password`) |
| `GET` | `/logout` | Clear the refresh-token cookie |
| `DELETE` | `/:id` | Delete the account |
| `PATCH` | `/emailVerification` | Mark the user verified (`id`) |
| `PATCH` | `/resendCode` | Generate and re-send a verification code (`id`, `email`) |

### Users — `/api/user`

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` 🔒 | `/:id` | Fetch profile |
| `POST` 🔒 | `/` | Create a user record directly |
| `PUT` 🔒 | `/` | Update `username`, `email`, `goal`, `currency` |
| `DELETE` 🔒 | `/` | Delete a user (`id` in body) |

### Transactions — `/api/transactions`

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` 🔒 | `/:id` | All transactions for a user, newest first |
| `POST` 🔒 | `/` | Create (`cost`, `transactionDate`, `type`, `userID`, `income`, `note?`) |
| `PUT` 🔒 | `/` | Update (same fields plus `id`) |
| `DELETE` 🔒 | `/:id` | Delete by transaction id |
| `GET` | `/balance/:id` | Current-month net balance |
| `GET` | `/sum/:id` | Current-month expense total |
| `GET` | `/sum/:id/:category` | Current-month total for one category |
| `GET` | `/monthSum/:id/:month` | Expense total for a given month number |

### Upcoming transactions — `/api/FutureTransactions`

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` 🔒 | `/:id` | All planned transactions for a user |
| `POST` 🔒 | `/` | Create (`cost`, `transactionDate`, `type`, `userID`, `note?`) |
| `PUT` 🔒 | `/` | Update (`id`, `cost`, `transactionDate`, `type`, `note`) |
| `PATCH` 🔒 | `/` | Mark done (`id`, `userID`) — copies it into `Transaction` |
| `DELETE` 🔒 | `/:id` | Delete by id |

### AI — `/api/ai`

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` 🔒 | `/:id` | This month's stored recommendation (`204` if none yet) |
| `POST` 🔒 | `/` | Generate and store a recommendation (`id`, `recommendationDate`) |

## Project structure

```
backend/
  sql/schemas.sql            # database schema
  src/
    server.mjs               # express app, routes, MySQL connection
    routes/                  # one router per resource
    controllers/             # request handlers
    utils/
      query.mjs              # promise wrapper around the MySQL connection
      accessToken.mjs        # JWT access-token signing
      textFormatter.mjs      # escapes AI text before it is stored
      middlewares/
        authenticate.mjs     # Bearer-token guard
      mailtrap/              # client config, templates, send helpers

finance_tracker/
  src/
    app/
      page.tsx               # entry point: auto-login, then redirect
      signin/ signup/        # auth screens
      emailVerification/     # 6-digit code entry
      home/                  # transaction list
      upcomingTransactions/  # planned payments
      dashboard/             # charts + AI insights
      settings/              # profile, currency, goal, delete account
      utils/                 # axios instance, localStorage, date helpers, types
    components/
      navbar.tsx  transaction.tsx  loadingComponent.tsx  empty.tsx
      alerts/                # create/update/delete modals
      formComponents/        # inputs, buttons, category & currency pickers
```

The frontend keeps the signed-in user (including the access token) in `localStorage` via `src/app/utils/localStorage.ts`, and every protected page checks it on mount, redirecting to `/signin` when it is missing.

## Known limitations

This is a learning project, and a few things would need to change before it handled anyone's real data:

- **Passwords are stored and compared in plain text.** They should be hashed (e.g. bcrypt/argon2) at signup and verified on login.
- **SQL is built by string interpolation** throughout the controllers, which leaves the endpoints open to SQL injection. `mysql2` prepared statements (`connection.execute(sql, params)`) would fix this.
- **A Mailtrap API token is committed** in `backend/src/utils/mailtrap/emailConfig.mjs`. It should be rotated and moved into `.env`.
- **Ownership is not checked.** `authenticateToken` confirms a valid token but the handlers trust the `id` in the URL or body, so any signed-in user can read or modify another user's rows. Handlers should use `request.user.id` instead.
- **The verification code is never compared server-side** — `/api/auth/emailVerification` marks the user verified from the `id` alone.
- **The summary endpoints** (`/balance`, `/sum`, `/monthSum`) are registered without the auth middleware.
- **Deleting a user does not delete their transactions**, so the foreign keys will block the delete once rows exist; add `ON DELETE CASCADE` or delete children first.
- The API base URL, CORS origin, and refresh-cookie settings (`secure: true`, `sameSite: "none"`) are hardcoded for local development.
