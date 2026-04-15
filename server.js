const express = require("express");
const fetch = require("node-fetch");
const path = require("path");

const app = express();
const PORT = 3000;

const API_KEY = "e5d33aee4d394c42ad8e37899861d642";

app.use(express.static(path.join(__dirname, "public")));

app.get("/news", async (req, res) => {
    const query = req.query.q || "latest";

    try {
        const url = `https://newsapi.org/v2/everything?q=${query}&sortBy=relevancy&pageSize=20&language=en&apiKey=${API_KEY}`;        
        const response = await fetch(url);
        const data = await response.json();
        console.log(data); // 👈 ADD THIS

        const filtered = data.articles.filter(article => {
            const title = article.title?.toLowerCase() || "";
            const desc = article.description?.toLowerCase() || "";
            const q = query.toLowerCase();

            return title.includes(q) || desc.includes(q);
        });

        res.json({ articles: filtered.slice(0, 12) });

    } catch (error) {
        res.status(500).json({ error: "Error fetching news" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});