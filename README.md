# Prairie Table


## Features
- Menu with search, category, diet and price filters
- Register and log in
- Order for pickup or delivery, with live order tracking
- Book tables and events, with a menu choice for events
- Admin dashboard: edit the menu, watch orders, approve events
- Menu assistant chatbot (rule-based, reads the live menu)


Payment and delivery are simulated.


## How it works
React (port 5173) → Vite proxy `/api` → Express (port 5000) → MySQL

What is inside
| `src/api`                 | one `request()` function for every API call   |
| `src/context`             | logged-in user, cart, notifications           |
| `src/pages`               | one file per page                             |
| `server/src/routes`       | one router per resource                       |
| `server/src/middleware`   | login and role checks, error handling         |
| `server/db`                | tables and starting data                     |


## Setup
You need Node.js and MySQL.

1. Run `server/db/schema.sql` in MySQL Workbench. It resets the `prairie_table` database.
2. Copy `server/.env.example` to `server/.env` and fill in your MySQL password and a session secret.
3. Start the backend:
   ```
   cd server
   npm install
   npm run seed
   npm run dev
   ```
4. Start React in a second terminal, from the main folder:
   ```
   npm install
   npm run dev
   ```
5. Open http://localhost:5173



## Demo accounts
| Admin     | admin@prairietable.ca | admin123      |
| Customer  | customer@example.com  | customer123   |


## Security
- Passwords are hashed with bcrypt
- Sessions use an httpOnly cookie
- The backend checks roles: 401 if not logged in, 403 if not allowed
- SQL uses `?` placeholders to stop SQL injection
- Prices and booking rules are checked on the backend