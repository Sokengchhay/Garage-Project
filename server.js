const express = require("express");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:3000";
const JWT_SECRET = process.env.JWT_SECRET || "development-only-change-this-secret";
const DATA_DIR = path.join(__dirname, "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const REQUESTS_FILE = path.join(DATA_DIR, "requests.json");
const COOKIE_NAME = "garage_token";
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

app.use((req, res, next) => {
    const requestOrigin = req.headers.origin;
    const localOrigin = requestOrigin && /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/.test(requestOrigin);
    res.header("Access-Control-Allow-Origin", localOrigin ? requestOrigin : FRONTEND_ORIGIN);
    res.header("Access-Control-Allow-Headers", "Content-Type");
    res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
    res.header("Access-Control-Allow-Credentials", "true");
    if (req.method === "OPTIONS") return res.sendStatus(204);
    next();
});
app.use(express.json({ limit: "32kb" }));

function load(file) {
    try {
        return JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (error) {
        if (error.code !== "ENOENT") console.error(`Could not read ${file}:`, error);
        return [];
    }
}

function save(file, data) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");
}

let users = load(USERS_FILE);
let requests = load(REQUESTS_FILE);

function publicUser(user) {
    return { id: user.id, username: user.username, email: user.email, role: user.role, createdAt: user.createdAt };
}

function nextId(records) {
    return records.length ? Math.max(...records.map((record) => record.id)) + 1 : 1;
}

function issueSession(res, user) {
    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    res.cookie(COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: COOKIE_MAX_AGE,
    });
}

function cookieValue(req, name) {
    const cookies = (req.headers.cookie || "").split(";");
    const match = cookies.map((cookie) => cookie.trim().split("=")).find(([key]) => key === name);
    return match ? decodeURIComponent(match[1]) : null;
}

function currentUser(req) {
    const header = req.headers.authorization || "";
    const token = cookieValue(req, COOKIE_NAME) || (header.startsWith("Bearer ") ? header.slice(7) : null);
    if (!token) return null;
    try {
        const payload = jwt.verify(token, JWT_SECRET);
        return users.find((user) => user.id === payload.userId) || null;
    } catch {
        return null;
    }
}

function requireAuth(req, res, next) {
    const user = currentUser(req);
    if (!user) return res.status(401).json({ message: "Authentication is required" });
    req.user = user;
    next();
}

function requireAdmin(req, res, next) {
    requireAuth(req, res, () => {
        if (req.user.role !== "admin") return res.status(403).json({ message: "Admin access is required" });
        next();
    });
}

function text(value, max = 5000) {
    return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validateCredentials(body) {
    const username = text(body.username, 40);
    const email = text(body.email, 160).toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";
    if (!/^[a-zA-Z0-9_]{3,40}$/.test(username)) return { message: "Username must be 3-40 letters, numbers, or underscores" };
    if (!/^\S+@\S+\.\S+$/.test(email)) return { message: "A valid email is required" };
    if (password.length < 8 || password.length > 128) return { message: "Password must be 8-128 characters" };
    return { username, email, password };
}

function ensureAdmin() {
    const email = (process.env.ADMIN_EMAIL || "admin@goodby3.com").toLowerCase();
    if (users.some((user) => user.role === "admin")) return;
    const password = process.env.ADMIN_PASSWORD || "Admin123!";
    users.push({
        id: nextId(users),
        username: process.env.ADMIN_USERNAME || "admin",
        email,
        password: bcrypt.hashSync(password, 12),
        role: "admin",
        createdAt: new Date().toISOString(),
    });
    save(USERS_FILE, users);
    console.warn(`Created development admin account: ${email}`);
}

app.get("/", (req, res) => res.json({ message: "GooDBy3 Garage API is running" }));

app.post("/api/auth/register", (req, res) => {
    const result = validateCredentials(req.body || {});
    if (result.message) return res.status(400).json(result);
    if (users.some((user) => user.email === result.email || user.username.toLowerCase() === result.username.toLowerCase())) {
        return res.status(409).json({ message: "Username or email is already registered" });
    }
    const user = {
        id: nextId(users), username: result.username, email: result.email,
        password: bcrypt.hashSync(result.password, 12), role: "user", createdAt: new Date().toISOString(),
    };
    users.push(user);
    save(USERS_FILE, users);
    issueSession(res, user);
    res.status(201).json({ user: publicUser(user) });
});

app.post("/api/auth/login", (req, res) => {
    const identifier = text(req.body?.identifier || req.body?.email, 160).toLowerCase();
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    const user = users.find((candidate) => candidate.email === identifier || candidate.username.toLowerCase() === identifier);
    if (!user || !bcrypt.compareSync(password, user.password)) return res.status(401).json({ message: "Invalid login credentials" });
    issueSession(res, user);
    res.json({ user: publicUser(user) });
});

app.post("/api/auth/logout", (req, res) => {
    res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" });
    res.json({ message: "Logged out" });
});

app.get("/api/users/profile", requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

app.post("/api/requests", requireAuth, (req, res) => {
    const title = text(req.body?.title || req.body?.serviceNeeded || "Quotation request", 160);
    const message = text(req.body?.message, 5000);
    if (title.length < 3 || message.length < 10) return res.status(400).json({ message: "Title and a message of at least 10 characters are required" });
    const request = {
        id: nextId(requests), userId: req.user.id, username: req.user.username, title, message,
        fullName: text(req.body?.fullName, 120), phone: text(req.body?.phone, 40), email: text(req.body?.email, 160).toLowerCase(), productName: text(req.body?.productName, 160),
        carBrand: text(req.body?.carBrand, 80), carModel: text(req.body?.carModel, 80), vehicleYear: text(req.body?.vehicleYear, 4),
        serviceNeeded: text(req.body?.serviceNeeded, 120), budget: text(req.body?.budget, 80),
        status: "Pending", createdAt: new Date().toISOString(), adminReply: "",
    };
    requests.push(request);
    save(REQUESTS_FILE, requests);
    res.status(201).json({ request });
});

app.get("/api/admin/users", requireAdmin, (req, res) => res.json({ users: users.map(publicUser) }));

app.get("/api/admin/requests", requireAdmin, (req, res) => res.json({ requests: [...requests].sort((a, b) => b.id - a.id) }));

app.put("/api/admin/requests/:id", requireAdmin, (req, res) => {
    const request = requests.find((item) => item.id === Number(req.params.id));
    if (!request) return res.status(404).json({ message: "Request not found" });
    const status = text(req.body?.status, 20);
    if (status && !["Pending", "Processing", "Completed"].includes(status)) return res.status(400).json({ message: "Invalid request status" });
    if (status) request.status = status;
    if (req.body?.adminReply !== undefined) request.adminReply = text(req.body.adminReply, 5000);
    save(REQUESTS_FILE, requests);
    res.json({ request });
});

app.delete("/api/admin/users/:id", requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const user = users.find((candidate) => candidate.id === id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.role === "admin") return res.status(400).json({ message: "Admin accounts cannot be deleted here" });
    users = users.filter((candidate) => candidate.id !== id);
    requests = requests.filter((request) => request.userId !== id);
    save(USERS_FILE, users);
    save(REQUESTS_FILE, requests);
    res.status(204).send();
});

app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && error.status === 400 && "body" in error) return res.status(400).json({ message: "Invalid JSON body" });
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
});

ensureAdmin();
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
