import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const DATA_DIR = path.join(__dirname, "data");
  const MENU_PATH = path.join(DATA_DIR, "menu.json");
  const SETTINGS_PATH = path.join(DATA_DIR, "settings.json");

  // Ensure data directory and files exist
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(MENU_PATH);
    } catch {
      await fs.writeFile(MENU_PATH, JSON.stringify({ 
        categories: ["Fried Rice", "Drinks"], 
        items: [
          {
            id: "rice_001",
            name: "Vegetable Fried Rice",
            category: "Fried Rice",
            price: 35,
            description: "Freshly tossed rice with garden-fresh vegetables and aromatic spices. Served with our signature chilly sauce.",
            image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800",
            tags: ["Popular", "Healthy"],
            featured: true,
            in_stock: true
          },
          {
            id: "rice_002",
            name: "Egg Fried Rice",
            category: "Fried Rice",
            price: 40,
            description: "Classic fried rice with scrambled eggs, spring onions, and a hint of soy. Served with our signature chilly sauce.",
            image: "https://images.unsplash.com/photo-1512058560366-cd2429555e54?auto=format&fit=crop&q=80&w=800",
            tags: ["Popular"],
            featured: true,
            in_stock: true
          }
        ] 
      }, null, 2));
    }
    try {
      await fs.access(SETTINGS_PATH);
    } catch {
      await fs.writeFile(SETTINGS_PATH, JSON.stringify({
        business: {
          name: "Milkana Kitchen",
          tagline: "The Ultimate Fried Rice Experience.",
          phone: "+233241234567",
          whatsapp: "+233241234567",
          address: "Adum, Kumasi, Ghana",
          maps_embed_url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.664835845!2d-1.6244!3d6.6885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDEnMTguNiJOIDHCsDM3JzI3LjgiVw!5e0!3m2!1sen!2sgh!4v1620000000000!5m2!1sen!2sgh",
          currency: "GH₵",
          delivery_fee: 5,
          estimated_delivery_minutes: 20
        },
        hours: [
          { day: "Monday", open: "10:00", close: "21:00", active: true },
          { day: "Tuesday", open: "10:00", close: "21:00", active: true },
          { day: "Wednesday", open: "10:00", close: "21:00", active: true },
          { day: "Thursday", open: "10:00", close: "21:00", active: true },
          { day: "Friday", open: "10:00", close: "22:00", active: true },
          { day: "Saturday", open: "11:00", close: "22:00", active: true },
          { day: "Sunday", open: "12:00", close: "20:00", active: true }
        ],
        deals: [
          {
            id: "deal_001",
            title: "Egg Rice Special",
            original_price: 45,
            deal_price: 40,
            image: "https://images.unsplash.com/photo-1512058560366-cd2429555e54?auto=format&fit=crop&q=80&w=800",
            expires: "2025-12-31T23:59:00"
          }
        ],
        reviews: [
          { name: "Ama R.", rating: 5, quote: "The chilly sauce is to die for! Best fried rice in Kumasi.", date: "2025-03-20" },
          { name: "Kwame B.", rating: 5, quote: "Simple menu, but the quality is unmatched. Highly recommend.", date: "2025-03-25" }
        ],
        admin: {
          username: "admin",
          password: "password123"
        }
      }, null, 2));
    }
  } catch (err) {
    console.error("Error initializing data:", err);
  }

  // API Routes
  app.get("/api/menu", async (req, res) => {
    try {
      const data = await fs.readFile(MENU_PATH, "utf-8");
      res.json(JSON.parse(data));
    } catch (err) {
      res.status(500).json({ error: "Failed to read menu" });
    }
  });

  app.post("/api/menu", async (req, res) => {
    try {
      await fs.writeFile(MENU_PATH, JSON.stringify(req.body, null, 2));
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: "Failed to save menu" });
    }
  });

  app.get("/api/settings", async (req, res) => {
    try {
      const data = await fs.readFile(SETTINGS_PATH, "utf-8");
      res.json(JSON.parse(data));
    } catch (err) {
      res.status(500).json({ error: "Failed to read settings" });
    }
  });

  app.post("/api/settings", async (req, res) => {
    try {
      await fs.writeFile(SETTINGS_PATH, JSON.stringify(req.body, null, 2));
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: "Failed to save settings" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
