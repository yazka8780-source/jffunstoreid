const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/roblox/username", async (req, res) => {
  try {
    const username = String(req.body?.username || "").trim();
    if (!username || username.length > 20) {
      return res.status(400).json({ error: "Username tidak valid." });
    }

    const response = await fetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usernames: [username],
        excludeBannedUsers: false
      })
    });

    if (!response.ok) {
      return res.status(502).json({ error: "Layanan Roblox sedang tidak tersedia." });
    }

    const data = await response.json();
    const user = data.data?.[0] || null;
    return res.json({ found: Boolean(user), user: user ? {
      id: user.id,
      name: user.name,
      displayName: user.displayName
    } : null });
  } catch (error) {
    console.error("Roblox username check failed:", error);
    return res.status(500).json({ error: "Gagal memeriksa username." });
  }
});

app.get("/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log(`JFFUNSTORE berjalan pada port ${PORT}`));
