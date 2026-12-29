# INSTALLER.md

This document explains how to install and run the **Esports Buddy Frontend** locally.

## Prerequisites

Make sure the following are installed:

- **Node.js**
- **npm**

You also need access to the matching Esports Buddy backend API.

## Installation Steps

### 1. Extract or clone the project

If you have the project as a zip file, extract it first.  
If you are using a Git repository, clone it and move into the frontend folder.

```bash
git clone <your-repo-url>
cd Frontend
```

### 2. Install dependencies

```bash
npm install
```

This will install packages such as:

- react
- react-dom
- vite
- react-router-dom
- axios
- tailwindcss
- react-hot-toast
- lucide-react

## Run the app in development mode

```bash
npm run dev
```

Vite will start the development server and show a local URL, usually:

```bash
http://localhost:5173
```

## Build for production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Preview the production build

```bash
npm run preview
```

## Backend Configuration

The frontend is configured to call the deployed backend API by default:

```js
https://esports-buddy-backend.onrender.com/api
```

If you want to use a local backend instead, update `src/services/api.js` and change the `baseURL` to your local backend address, for example:

```js
baseURL: 'http://localhost:5000/api'
```

## Important Integration Notes

- The app uses `withCredentials: true`, so the backend must allow credentialed CORS requests.
- Login sessions use cookies and local storage together.
- The frontend expects these backend routes to exist:
  - `/auth/*`
  - `/posts`
  - `/teams`
  - `/applications`
  - `/users/profile`
  - `/stats/visitors`

## Cloudinary Upload

When applying to a post, the frontend can upload a video file directly to Cloudinary before sending the application data to the backend.

If the upload fails, check:

- Cloudinary account settings
- Upload preset configuration
- Network access
- Browser console errors

## Troubleshooting

### 1. Blank page after starting the app
Check whether:
- dependencies are installed correctly
- the backend API is reachable
- the browser console shows a runtime error

### 2. Login or register is not working
Check whether:
- the backend is running
- the API base URL is correct
- CORS and cookies are enabled properly

### 3. Team or application data is not loading
Check whether:
- the backend database has records
- the logged-in user is valid
- the API endpoints are responding correctly

### 4. Video upload fails
Check whether:
- the file is a valid video format
- Cloudinary upload settings are correct
- the browser is allowing large file uploads

## Folder Reference

Main app entry points:

- `src/main.jsx`
- `src/App.jsx`

API configuration:

- `src/services/api.js`

Authentication state:

- `src/contexts/AuthContext.jsx`
