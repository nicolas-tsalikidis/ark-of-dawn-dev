import express, { Application, Request, Response, NextFunction } from "express";
import path from "path";
import dotenv from "dotenv";
import session from "express-session";
import Tokens from "csrf";
import flightsRouter from "./routes/flights";
import bookingsRouter from "./routes/bookings";
import dashboardRouter from "./routes/dashboard";
import apiRouter from "./routes/api";
import seatsRouter from "./routes/seats";
import decksRouter from "./routes/decks";

dotenv.config();

const app: Application = express();
const PORT: number = parseInt(<string>process.env.PORT, 10) || 3000;
const tokens = new Tokens();
const secret = process.env.CSRF_SECRET || 'fallback_geheim';

// EJS instellen
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Formulierdata lezen
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sessie middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'fallback_secret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

// CSRF middleware — zoals slide 21
app.use((req: Request, res: Response, next: NextFunction) => {
  res.locals.csrfToken = tokens.create(secret);
  next();
});

// Routes
app.use("/flights", flightsRouter);
app.use("/bookings", bookingsRouter);
app.use("/api", apiRouter);
app.use("/seats", seatsRouter);
app.use("/decks", decksRouter);
app.use("/", dashboardRouter);

app.listen(PORT, () => {
  console.log(`Server draait op http://localhost:${PORT}`);
});

export default app;