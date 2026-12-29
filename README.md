# Esports Buddy Frontend

The frontend for **Esports Buddy**, a gaming recruitment platform where players can find teams, create squads, publish recruitment posts, and apply for openings in different games.

## Features

- **Landing / Job Board**
  - Browse active recruitment posts
  - Filter posts by game
  - View squad requirements and role needs

- **Authentication**
  - Login
  - Register
  - Email verification with OTP
  - Forgot password / reset password flow

- **Player Profile**
  - Update username
  - Update game profile details
  - Delete account

- **Team / Squad Dashboard**
  - Create a squad
  - Rename squad
  - Remove members
  - Disband squad
  - View captain controls and roster status

- **Applications**
  - Apply to recruitment posts
  - Upload gameplay video for application
  - View sent applications and application status

- **Responsive UI**
  - Desktop and mobile navigation
  - Dark esports-style theme
  - Toast notifications for actions and errors

## Tech Stack

- **React 19**
- **Vite**
- **React Router**
- **Axios**
- **Tailwind CSS**
- **react-hot-toast**
- **lucide-react**

## Project Structure

```bash
src/
├── assets/
├── components/
├── config/
├── contexts/
├── pages/
├── services/
├── App.jsx
├── main.jsx
└── index.css
```

## Main Pages

- `/` — Find Teams / Job Board
- `/login` — Login page
- `/register` — Registration and OTP verification
- `/dashboard` — Squad dashboard
- `/my-applications` — Submitted applications
- `/profile` — Profile management
- `/forgot-password` — Reset password flow

## How It Works

### Authentication
The frontend stores authenticated user data in `localStorage` and uses an `AuthContext` to share login state across the app.

### API Communication
All backend requests go through `src/services/api.js`.

By default, the app is configured to call the deployed backend API:

```js
baseURL: 'https://esports-buddy-backend.onrender.com/api'
```

### File Upload
When a player applies for a team, the frontend can upload a gameplay video directly to Cloudinary and then send the returned video URL to the backend.

### Game Rules
The frontend uses a central game configuration file to show valid games, team sizes, and allowed roles for each game:

- BGMI
- VALORANT
- CODM
- Free Fire

## Scripts

From `package.json`:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Notes

- The frontend uses `withCredentials: true` for cookie-based authentication.
- If you want to test against a local backend, update the API base URL in `src/services/api.js`.
- The app is designed to work with the Esports Buddy backend and its routes for auth, posts, teams, applications, users, and stats.

## License

ISC
