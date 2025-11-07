🛍️ Vibe Commerce — Full Stack E-Commerce App

Vibe Commerce is a modern, full-stack demo e-commerce web application built with React (frontend) and Node.js + Express + SQLite (backend).
It allows users to browse products, add them to the cart, checkout, and receive an order confirmation via email.

The app also stores order details (name, price, quantity, total) locally in a SQLite database file — orders.sqlite

🚀 Features
🧩 Frontend (React):

=> Displays featured products from a backend API
=> “Quick Add to Cart” button on each product card
=> Product modal with details and image
=> Animated grid view with smooth fade-in
=> Shopping cart management (add, increase, decrease, remove items)
=> Checkout form with email receipt generation
=> Responsive and modern UI

⚙️ Backend (Node.js + Express):

=> Fetches products dynamically from FakeStoreAPI
=>Converts prices from USD → INR
=> Manages in-memory cart operations (add, view, delete)
=> Checkout endpoint that:
=> Sends email receipt using Nodemailer
=> Stores orders in a local SQLite database
=>Simple RESTful API with JSON responses

💾 Database (SQLite):

=>All orders are stored locally in orders.sqlite
=> Each record includes:
=> Customer name
=> Email
=> Cart items (as JSON containing name, price, quantity)
=> Total price
=> Timestamp

🧰 Tech Stack
Layer	             Technology
Frontend	         React + Tailwind CSS
Backend	             Node.js + Express
Database	         SQLite (via better-sqlite3)
Email Service	     Nodemailer (Gmail SMTP)
API Source	         FakeStoreAPI

📂 Folder Structure
vibe-commerce/
│
├── backend/
│   ├── server.js           # Main Express server
│   ├── orders.sqlite       # Local SQLite database file
│   ├── .env                # Email credentials
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── ProductGrid.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── ProductModal.jsx
│   │   │   └── CheckoutForm.jsx
│   │   ├── styles/
│   │   │   └── index.css
│   │   └── main.jsx
│   ├── package.json
│
├── README.md
└── package.json

⚡ Getting Started (From Scratch)
1️⃣ Clone the Repository
https://github.com/Prithviraj162003/Mock-E-Com-Cart.git
cd mock-e-com-cart

2️⃣ Backend Setup
cd backend
npm install express cors nodemailer dotenv node-fetch better-sqlite3


Create a .env file inside the backend/ folder:

PORT=4000
EMAIL_USER=youremail@gmail.com
EMAIL_PASS=yourapppassword


Run the backend:

node server.js


You should see:

✅ Server running on port 4000
✅ Connected to SQLite Database: orders.sqlite


Now your backend APIs are available at:

GET /api/products
POST /api/cart
GET /api/cart
DELETE /api/cart/:id
POST /api/checkout

3️⃣ Frontend Setup
cd ../frontend
npm install
npm run dev


The frontend will start on:
👉 http://localhost:5173
 (Vite default port)

Make sure your backend is running on port 4000.
🧾 Example Workflow
Browse products (fetched from FakeStoreAPI)
Add a few to the cart
Go to checkout, enter your name and email
Press “Confirm Order”
You’ll receive an email receipt
Order data (name, price, qty, total) is stored in orders.sqlite

🗃️ Viewing Your SQLite Orders

Open orders.sqlite using:
VS Code SQLite Viewer plugin
or DB Browser for SQLite

Each row looks like:

id	name	email	cartItems	total	createdAt
1	Prithvi Raj	prithvi@example.com
	[{"name":"T-Shirt","price":499,"qty":2},{"name":"Shoes","price":1499,"qty":1}]	2497	2025-11-07T11:24:00Z
📧 Example Email Receipt
Subject: 🧾 Vibe Commerce Receipt

Thank you for shopping with Vibe Commerce, Prithvi Raj!

Items:
• T-Shirt — ₹499 × 2
• Shoes — ₹1499 × 1

Total: ₹2497
Generated on: 07 Nov 2025, 11:24 AM

🔐 Environment Variables
Variable	   Description
PORT	       Backend server port
EMAIL_USER	   Your Gmail address
EMAIL_PASS	   App password for Nodemailer

💡 Use a Gmail App Password (not your regular password)
Go to https://myaccount.google.com/apppasswords

🧠 Future Improvements

✅ Integrate MongoDB for scalable storage
✅ Add authentication & user profiles
✅ Order tracking system
✅ Stripe/Paytm payment gateway
✅ Admin dashboard to manage orders and products

Feel free to use, modify, and distribute it with credit.

🧑‍💻 Author

👤 Prithvi Raj E M
Department of AI & DS — CMR Institute of Technology
📧 prithvi162003@gmail.com

🚀 Passionate about Full-Stack Development & AI