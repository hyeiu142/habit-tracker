# Personal Habit Tracker

A simple full-stack application to track your daily habits, built with Node.js/Express on the backend and React (Vite) with Tailwind CSS on the frontend.

## Features

- Add and delete daily habits
- Check off habits for the current day
- View a streak count for each habit
- Clean, responsive dashboard UI

## Project Structure

```
habit-tracker/
├── LICENSE
├── README.md
├── backend/          # Node.js + Express API
│   ├── package.json
│   └── server.js
└── frontend/         # React + Vite + Tailwind CSS
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        └── components/
            └── HabitCard.jsx
```

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Backend

```bash
cd backend
npm install
npm start
```

The API will run on `http://localhost:5000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint                        | Description              |
|--------|---------------------------------|--------------------------|
| GET    | /api/habits                     | Get all habits           |
| POST   | /api/habits                     | Add a new habit          |
| DELETE | /api/habits/:id                 | Delete a habit           |
| PATCH  | /api/habits/:id/toggle          | Toggle today's check-off |

## Open Source Inventory

| Package       | License |
|---------------|---------|
| Express       | MIT     |
| cors          | MIT     |
| body-parser   | MIT     |
| React         | MIT     |
| Vite          | MIT     |
| Tailwind CSS  | MIT     |
| lucide-react  | ISC     |
| axios         | MIT     |

## License

This project is licensed under the [Apache License 2.0](./LICENSE).
