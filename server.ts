import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

// Common disposable/temporary email domains list to prevent burner account spam
const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "guerrillamail.com",
  "yopmail.com",
  "10minutemail.com",
  "sharklasers.com",
  "getairmail.com",
  "dispostable.com",
  "temp-mail.org",
  "throwawaymail.com",
  "maildrop.cc",
  "trashmail.com",
  "generator.email",
  "tempmailaddress.com",
  "fakeinbox.com",
  "boun.cr",
  "duck.com" // sometimes used to mask real accounts, we can flag or allow, let's include temp-like forwarding
]);

// Simple in-memory rate-limiter for IP/session addresses
interface RateLimitRecord {
  count: number;
  resetTime: number;
}
const ipRateLimits = new Map<string, RateLimitRecord>();

// Simple sanitization helper to strip HTML tags and prevent persistent cross-site scripting
function sanitizeInput(val: string): string {
  if (typeof val !== "string") return "";
  return val
    .replace(/<[^>]*>/g, "") // strip tags
    .replace(/[&<>"']/g, (m) => {
      switch (m) {
        case "&": return "&amp;";
        case "<": return "&lt;";
        case ">": return "&gt;";
        case "\"": return "&quot;";
        case "'": return "&#x27;";
        default: return m;
      }
    })
    .trim();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to support parsing JSON body payloads
  app.use(express.json());

  // API contact submission endpoint with secure validation
  app.post("/api/contact", (req, res) => {
    try {
      // 1. IP rate limit check
      const ip = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "unknown-ip";
      const now = Date.now();
      const currentLimit = ipRateLimits.get(ip);

      if (currentLimit && now < currentLimit.resetTime) {
        if (currentLimit.count >= 5) {
          res.status(429).json({
            success: false,
            message: "Too many submission attempts. Please wait 10 minutes."
          });
          return;
        }
        currentLimit.count += 1;
      } else {
        ipRateLimits.set(ip, {
          count: 1,
          resetTime: now + 10 * 60 * 1000 // lock for 10 minutes
        });
      }

      // Deconstruct fields from request body
      const { name, email, subject, message, honeypot } = req.body;

      // 2. Honeypot check (Bots fill this field auto-scanning the form, real users don't see it)
      if (honeypot && honeypot.length > 0) {
        console.warn(`[SPAM PREVENTION] Honeypot triggered by IP: ${ip}`);
        // To neutralize bots and prevent them from trying alternative avenues, we return a mock success!
        res.status(200).json({
          success: true,
          message: "Contact request submitted successfully!" // Fake success to throw off spam automation
        });
        return;
      }

      // Check fields missing entirely
      if (!name || !email || !subject || !message) {
        res.status(400).json({
          success: false,
          message: "All fields are required."
        });
        return;
      }

      // Sanitize input values
      const cleanName = sanitizeInput(name);
      const cleanEmail = email.trim();
      const cleanSubject = sanitizeInput(subject);
      const cleanMessage = sanitizeInput(message);

      const errors: { [key: string]: string } = {};

      // 3. Strict Email validation syntax check
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(cleanEmail)) {
        errors.email = "Please provide a valid, syntactically correct email address.";
      } else {
        // 4. Disposable Domain validation check
        const domain = cleanEmail.split("@")[1]?.toLowerCase();
        if (domain && DISPOSABLE_DOMAINS.has(domain)) {
          errors.email = "Temporary or anonymous burner email domains are not accepted.";
        }
      }

      // Validate name bounds
      if (cleanName.length < 2 || cleanName.length > 80) {
        errors.name = "Name must be between 2 and 80 characters.";
      }

      // Validate subject bounds
      if (cleanSubject.length < 3 || cleanSubject.length > 150) {
        errors.subject = "Subject must be between 3 and 150 characters.";
      }

      // Validate message bounds
      if (cleanMessage.length < 15 || cleanMessage.length > 2500) {
        errors.message = "Message content must be between 15 and 2500 characters.";
      }

      // 5. Bot keyword heuristics & extreme links analysis
      const linkCount = (cleanMessage.match(/https?:\/\//g) || []).length;
      if (linkCount > 3) {
        errors.message = "Message rejected. Spam prevention: Contains too many links.";
      }

      const spamKeywords = ["crypto profit", "casino bonus", "cash prize", "sexy single", "viagra", "seo promotion"];
      for (const keyword of spamKeywords) {
        if (cleanMessage.toLowerCase().includes(keyword)) {
          errors.message = "Message violates our content policies and triggers automated spam sensors.";
          break;
        }
      }

      // If validation errors accumulated, return failed validation block
      if (Object.keys(errors).length > 0) {
        res.status(400).json({
          success: false,
          message: "Validation failed. Please correct the highlighted credentials.",
          errors
        });
        return;
      }

      // In a real application, emails would be forwarded via SendGrid, Nodemailer, etc. 
      // We log the clean data safely server-side to fulfill a real operational structure.
      console.log("----------------------------------------");
      console.log(`[SECURE SUBMISSION] Form accepted from ${cleanEmail}`);
      console.log(`Sender: ${cleanName}`);
      console.log(`Subject: ${cleanSubject}`);
      console.log(`Message: ${cleanMessage}`);
      console.log("----------------------------------------");

      res.status(200).json({
        success: true,
        message: "Message dispatched with secure transit status verified!"
      });
    } catch (err: any) {
      console.error("[SERVER ERROR] Error in submit endpoint:", err);
      res.status(500).json({
        success: false,
        message: "Internal server validation engine faulted. Please try again."
      });
    }
  });

  // Serve static files in production OR boot Vite Dev server middleware in development
  if (process.env.NODE_ENV !== "production") {
    console.log("Integrating Vite server middleware is active...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched successfully at http://0.0.0.0:${PORT} in ${process.env.NODE_ENV === "production" ? "production" : "development"} mode.`);
  });
}

startServer();
