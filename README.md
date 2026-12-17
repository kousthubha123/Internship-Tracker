# Internship Tracker
Students apply to many companies and lose track of deadlines and progress. This MERN app keeps them in one place.

## Features
- Add an application with company, role, deadline and notes
- Update status: Applied, Assessment, Interview, Offer, Rejected
- Filter by status with counts
- Search by company name
- Edit and delete applications
- Validation and error messages

## Technologies
MongoDB, Mongoose, Express 5, Node.js, React 18, Vite, node:test, Supertest, Git

## Architecture
React -> /api (Vite proxy) -> Express routes -> Mongoose model -> MongoDB

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/applications | List |
| POST | /api/applications | Create |
| PATCH | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup and run
Requires Node.js 22.9 or later and MongoDB (local or Atlas).

Backend:

    cd server
    npm install
    cp .env.example .env
    npm start

Frontend (second terminal):

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Testing
Run `npm test` inside the `server` folder. MongoDB must be running.

## Screenshots
![Home](screenshots/home.png)
![Edit](screenshots/edit.png)
![Tests](screenshots/tests.png)

## Demo
[Watch the demo video](https://drive.google.com/file/d/1r3KDn7fqOvDI3xkCPpwwwNOrVJpwaUPz/view?usp=sharing)

## AI development experience (Code0)
| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| Edit feature | Confirmed edit, save and cancel logic in App.jsx | Edited a company name, saved and refreshed | Change persisted |
| Company search | Planned a case-insensitive search with the status filter | Searched by company name in the browser | Search works |
| API testing | Confirmed the 404 update test | Ran npm test, found only 1 test, restored the other 2 | 3 of 3 pass |

## Known limitations
No login (everyone shares one list), no pagination, no deadline reminders, no frontend tests.