const express = require("express");
const session = require("express-session");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

// Koneksi database
require("./config/db");

// Import Routes
const visitorRoutes = require("./routes/visitor");
const adminRoutes = require("./routes/admin");

const app = express();

// Menggunakan EJS sebagai template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ===============================
// Middleware
// ===============================

// Membaca form HTML
app.use(express.urlencoded({ extended: true }));

// Membaca JSON
app.use(express.json());

// Session
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false
    })
);

// Folder public
app.use(express.static(path.join(__dirname, "public")));

// Folder upload
app.use("/upload", express.static(path.join(__dirname, "public/upload")));

// ===============================
// Routes
// ===============================

// Visitor
app.use("/", visitorRoutes);

// Admin
app.use("/admin", adminRoutes);

// ===============================
// Menjalankan server
// ===============================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});