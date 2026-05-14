# homecare-superapp-microfrontend

This repository includes a Vite-powered React shell application using Module Federation.

## Shell App

- React Router v7 for route handling
- Tailwind CSS for styling
- Remote micro frontends:
  - `auth`
  - `booking`
  - `services`
  - `profile`

## Run

1. Install dependencies: `npm install`
2. Start the shell: `npm run dev`
3. Ensure each remote app is running on:
   - `http://localhost:3001/remoteEntry.js` for `auth`
   - `http://localhost:3002/remoteEntry.js` for `booking`
   - `http://localhost:3003/remoteEntry.js` for `services`
   - `http://localhost:3004/remoteEntry.js` for `profile`
