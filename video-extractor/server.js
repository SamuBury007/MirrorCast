import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint principale: /extract?url=LINK
app.get("/extract", async (req, res) => {
  const pageUrl = req.query.url;
  if (!pageUrl) return res.json({ error: "Manca parametro ?url=" });

  try {
    // Scarico il contenuto della pagina
    const response = await fetch(pageUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
    });
    const html = await response.text();

    // Cerco possibili link video
    const regex = /(https?:\/\/[^\s"']+\.(m3u8|mp4))/g;
    const matches = html.match(regex);

    if (!matches) {
      return res.json({ error: "Nessun video trovato" });
    }

    res.json({
      originalUrl: pageUrl,
      videoLinks: [...new Set(matches)], // rimuovo duplicati
    });
  } catch (err) {
    res.json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server avviato su http://localhost:${PORT}`);
});
