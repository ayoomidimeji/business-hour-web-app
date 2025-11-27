# Business Hours Web App

A simple web application built with Node.js and Express that restricts access to pages based on **business days and business hours**, using **Africa/Lagos timezone** for accurate time validation. The app uses **Pug** as the templating engine and serves static assets from a public directory.

---

## 🚀 Features

- ✅ Timezone-aware business hour validation (Africa/Lagos)
- ✅ Blocks access on weekends (Saturday & Sunday)
- ✅ Restricts access outside 9:00 AM – 5:00 PM
- ✅ Express middleware for reusable access control
- ✅ Pug templating engine support
- ✅ Static file serving using Express
- ✅ Clean and modular project structure

---

## 🛠️ Tech Stack

- **Runtime:** :contentReference[oaicite:0]{index=0}  
- **Framework:** :contentReference[oaicite:1]{index=1}  
- **Template Engine:** :contentReference[oaicite:2]{index=2}  
- **Timezone Handling:** JavaScript `Intl.DateTimeFormat` API

---

## 📁 Project Structure

project-root/
│
├── public/ # Static assets (CSS, images, JS)
├── views/ # Pug templates
│ ├── index.pug
│ └── service.pug
│
├── app.js # Main application file
├── package.json
└── README.md

🔐 Business Hours Logic

Working Days: Monday – Friday

Working Hours: 9:00 AM – 5:00 PM

Timezone: Africa/Lagos

Blocked Periods:

All weekends

Before 9 AM and after 5 PM on weekdays

If a user tries to access the app outside business hours, they receive a restriction message instead of the page.

🧠 How the Middleware Works

The app fetches the current hour and weekday using Intl.DateTimeFormat.

Timezone is explicitly set to Africa/Lagos.

The middleware runs before rendering any protected route.

If conditions fail:

Weekend → Access denied

Outside business hours → Access denied

Otherwise, request proceeds to the route.

🌍 Available Routes
Route	Description	Protected
/	Home Page	✅ Yes
/service	Services Page	✅ Yes
🧪 Example Restriction Messages

Weekend:

Sorry, Weekend is for enjoyment


Outside Business Hours:

Sorry, our business hours are from 9:00 AM to 5:00 PM (Africa/Lagos Time).

✅ Future Improvements (Optional Ideas)

Add a custom error page instead of plain text messages

Add authentication before business-hour checks

Deploy on Render, Railway, or Vercel

Add unit tests for middleware logic

Add admin panel to configure business hours dynamically

👨‍💻 Author

Developed by Ayodeji

📜 License

This project is licensed under the MIT License.