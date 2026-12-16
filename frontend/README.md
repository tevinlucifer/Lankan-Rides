# Lankan Rides frontend

Multi-page frontend built with Nuxt 4, Vue 3, TypeScript, and Tailwind CSS 4. Booking requests are sent to the back-office API.

## Open and run

Start the back-office API on port 4000 in one PowerShell terminal:

```powershell
Set-Location 'D:\Projects\fast-travel-backoffice'
npm start
```

In a second terminal, start the Lankan Rides frontend:

```powershell
Set-Location 'D:\Projects\Lankan-Rides\frontend'
Copy-Item .env.example .env
npm install
npm run dev
```

Open `http://localhost:3000/booking`. Port 3000 is the frontend; it sends bookings to the back-office API at `http://localhost:4000/api/bookings`. The back-office server's default CORS allowlist already includes `http://localhost:3000`. If `ALLOWED_ORIGINS` is set in the back-office `.env`, make sure it also includes that origin.

The website repository also has a separate `backend` folder. Do not start that backend for this integration; it stores bookings separately from the back-office.

The website reads its pricing, brand/contact details, booking-field requirements, and enabled vehicle categories from the back-office's public `/api/public-config` endpoint. Disabled categories are hidden from both the homepage vehicle cards and booking form; the back-office's `KDH` category is displayed as a van. The flight number, nationality, and traveler-count controls appear in the booking form only when their matching back-office switches are enabled. An open website tab checks for updated settings every 10 seconds while visible, and refreshes immediately when it becomes visible or focused. For a deployed website, set `NUXT_PUBLIC_API_BASE` to the public back-office server URL (not `localhost`) and allow the website's origin in the back-office `ALLOWED_ORIGINS`.

## Pages

- `/` home
- `/services` services
- `/destinations` destinations
- `/fleet` fleet
- `/about` about
- `/booking` booking form

The shared navigation and footer are in `app/layouts/default.vue`. The back-office API base is configured in `.env` and used through `nuxt.config.ts` and `app/composables/useApi.ts`.
