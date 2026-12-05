// server.ts
import express from "express";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
dotenv.config();
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var app = express();
var PORT = Number(process.env.PORT) || 3e3;
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
var UPLOADS_DIR = path.join(__dirname, "public", "uploads");
var DATA_DIR = path.join(__dirname, "data");
var CONTENT_FILE = path.join(DATA_DIR, "siteContent.json");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
app.use("/uploads", express.static(UPLOADS_DIR));
var apiKey = process.env.GEMINI_API_KEY;
var aiClient = null;
if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI client:", err);
  }
}
function getPersistedContent() {
  try {
    if (fs.existsSync(CONTENT_FILE)) {
      const data = fs.readFileSync(CONTENT_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Error reading siteContent.json", e);
  }
  return null;
}
function savePersistedContent(content) {
  try {
    fs.writeFileSync(CONTENT_FILE, JSON.stringify(content, null, 2), "utf-8");
    return true;
  } catch (e) {
    console.error("Error writing siteContent.json", e);
    return false;
  }
}
var ADMIN_PASSWORD = "huzaifa123";
app.post("/api/admin/login", (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    return res.json({
      success: true,
      token: "huzaifa-admin-token-" + Date.now(),
      message: "Welcome Admin Huzaifa!"
    });
  }
  return res.status(401).json({
    success: false,
    error: "Incorrect admin password. (Password is huzaifa123)"
  });
});
app.get("/api/admin/content", (_req, res) => {
  const content = getPersistedContent();
  if (content) {
    return res.json(content);
  }
  return res.json({ default: true });
});
app.post("/api/admin/content", (req, res) => {
  const newContent = req.body;
  if (!newContent || typeof newContent !== "object") {
    return res.status(400).json({ error: "Invalid content data" });
  }
  const success = savePersistedContent(newContent);
  if (success) {
    return res.json({ success: true, message: "Content saved successfully" });
  }
  return res.status(500).json({ error: "Failed to write content to storage" });
});
app.post("/api/admin/reset", (_req, res) => {
  try {
    if (fs.existsSync(CONTENT_FILE)) {
      fs.unlinkSync(CONTENT_FILE);
    }
    return res.json({ success: true, message: "Content reset to default" });
  } catch (e) {
    return res.status(500).json({ error: "Failed to reset content" });
  }
});
app.post("/api/admin/upload", (req, res) => {
  try {
    const { fileData, fileName } = req.body;
    if (!fileData) {
      return res.status(400).json({ error: "No file data received" });
    }
    const matches = fileData.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: "Invalid base64 image data" });
    }
    const mimeType = matches[1];
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, "base64");
    let ext = "jpg";
    if (mimeType.includes("png")) ext = "png";
    else if (mimeType.includes("webp")) ext = "webp";
    else if (mimeType.includes("gif")) ext = "gif";
    else if (mimeType.includes("svg")) ext = "svg";
    const cleanBaseName = (fileName || "upload").replace(/[^a-zA-Z0-9_-]/g, "_").substring(0, 30);
    const uniqueFileName = `${cleanBaseName}_${Date.now()}.${ext}`;
    const filePath = path.join(UPLOADS_DIR, uniqueFileName);
    fs.writeFileSync(filePath, buffer);
    const publicUrl = `/uploads/${uniqueFileName}`;
    return res.json({
      success: true,
      url: publicUrl,
      fileName: uniqueFileName
    });
  } catch (error) {
    console.error("Image upload error:", error);
    return res.status(500).json({ error: "Failed to upload image" });
  }
});
var BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");
var bookings = [];
try {
  if (fs.existsSync(BOOKINGS_FILE)) {
    bookings = JSON.parse(fs.readFileSync(BOOKINGS_FILE, "utf-8"));
  }
} catch {
  bookings = [];
}
function saveBookings() {
  try {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), "utf-8");
  } catch (e) {
    console.error("Error saving bookings", e);
  }
}
app.get("/api/admin/bookings", (_req, res) => {
  return res.json({ success: true, bookings });
});
app.post("/api/admin/bookings/status", (req, res) => {
  const { id, status } = req.body;
  const item = bookings.find((b) => b.id === id);
  if (item) {
    item.status = status;
    saveBookings();
    return res.json({ success: true });
  }
  return res.status(404).json({ error: "Booking not found" });
});
app.post("/api/book", (req, res) => {
  const { name, phone, email, service, therapist, date, time, message } = req.body;
  if (!name || !phone || !service || !date) {
    return res.status(400).json({ error: "Please provide name, phone, service, and date." });
  }
  const bookingId = "SMC-" + Math.floor(1e5 + Math.random() * 9e5);
  const newBooking = {
    id: bookingId,
    name,
    phone,
    email: email || "",
    service,
    therapist: therapist || "Any Available Specialist",
    date,
    time: time || "14:00",
    message: message || "",
    status: "Pending",
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  bookings.unshift(newBooking);
  saveBookings();
  const currentContent = getPersistedContent();
  const spaPhone = currentContent?.contact?.phone || "+92 322 2368393";
  const cleanPhone = spaPhone.replace(/[^0-9]/g, "");
  const whatsAppText = encodeURIComponent(
    `Hello Saba Massage Center! I booked an appointment via your website:
\u2022 Booking ID: ${bookingId}
\u2022 Name: ${name}
\u2022 Service: ${service}
\u2022 Therapist: ${newBooking.therapist}
\u2022 Date & Time: ${date} at ${newBooking.time}
\u2022 Phone: ${phone}
` + (message ? `\u2022 Note: ${message}
` : "") + `Please confirm my slot. Thank you!`
  );
  const whatsappUrl = `https://wa.me/${cleanPhone || "923222368393"}?text=${whatsAppText}`;
  return res.json({
    success: true,
    bookingId,
    booking: newBooking,
    whatsappUrl,
    message: "Your appointment request has been received. Our concierge will contact you shortly."
  });
});
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }
    const currentContent = getPersistedContent();
    const spaName = currentContent?.contact?.name || "Saba Massage Center Karachi";
    const spaPhone = currentContent?.contact?.displayPhone || "0322 2368393";
    const spaAddress = currentContent?.contact?.address || "DHA Badar Commercial, Phase 5, Karachi, Pakistan";
    const servicesSummary = (currentContent?.services || []).map((s) => `${s.title}: ${s.duration}, ${s.priceFormatted || `PKR ${s.price}`}`).join("\n");
    const dynamicKnowledge = `
You are the official AI Wellness Concierge for "${spaName}".
Location: ${spaAddress}
Phone / WhatsApp: ${spaPhone}
Operating Hours: 12:00 PM \u2013 11:00 PM daily.

Services & Rates:
${servicesSummary || "Swedish, Full Body, Thai, Deep Tissue, Hot Stone, and Couples Massage (PKR 6,000 - PKR 14,000)."}

Always answer politely, concisely, and warmly. Help the guest select the right therapy or book an appointment.
`;
    if (aiClient) {
      try {
        const response = await aiClient.models.generateContent({
          model: "gemini-3.8-flash",
          contents: message,
          config: {
            systemInstruction: dynamicKnowledge
          }
        });
        const reply = response.text || `Welcome to ${spaName}! Please call or WhatsApp us at ${spaPhone}.`;
        return res.json({ reply });
      } catch (geminiError) {
        console.error("Gemini API call error:", geminiError?.message || geminiError);
      }
    }
    const lower = message.toLowerCase();
    let fallbackReply = `Welcome to ${spaName}! We offer professional massage therapies in DHA Karachi. How can I assist you today?`;
    if (lower.includes("price") || lower.includes("cost") || lower.includes("rate") || lower.includes("pkr")) {
      fallbackReply = `Our treatments start from PKR 6,000 (Hot Stone) to PKR 7,000 (Swedish, Thai, Deep Tissue, Full Body) and PKR 14,000 for Couples Massage in our private suite.`;
    } else if (lower.includes("where") || lower.includes("location") || lower.includes("address") || lower.includes("dha")) {
      fallbackReply = `We are located at ${spaAddress}. Open daily from 12:00 PM to 11:00 PM.`;
    } else if (lower.includes("couple") || lower.includes("couples")) {
      fallbackReply = `Our Couples Massage is PKR 14,000 for 60-90 minutes with two dedicated therapists in our private serene suite.`;
    } else if (lower.includes("book") || lower.includes("appointment")) {
      fallbackReply = `You can book right here using the 'Book Your Massage' button, or contact us directly on WhatsApp at ${spaPhone}.`;
    }
    return res.json({ reply: fallbackReply });
  } catch (error) {
    console.error("Chat endpoint error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});
app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }
  return res.json({ success: true, message: "Thank you for subscribing to Saba Massage Center updates!" });
});
async function startServer() {
  const isDev = process.env.NODE_ENV !== "production";
  if (isDev) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Saba Massage Center server running at http://localhost:${PORT}`);
  });
}
startServer();
