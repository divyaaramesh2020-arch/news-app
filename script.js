async function getNews() {
    const query = document.getElementById("searchInput").value.trim();
    const container = document.getElementById("newsContainer");
    const status = document.getElementById("status");

    if (!query) {
        status.innerHTML = "⚠️ Please enter a topic";
        return;
    }

    container.innerHTML = "";
    status.innerHTML = "⏳ Loading...";

    try {
        const res = await fetch(`/news?q=${query}`);
        const data = await res.json();

        if (!data.articles || data.articles.length === 0) {
            status.innerHTML = "❌ No news found";
            return;
        }

        status.innerHTML = "";

        data.articles.forEach(article => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${article.urlToImage || 'https://via.placeholder.com/300'}">
                <h3>${article.title}</h3>
                <p>${article.description || ''}</p>
                <a href="${article.url}" target="_blank">Read more →</a>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        status.innerHTML = "⚠️ Error fetching news";
    }
}

document.getElementById("searchInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        getNews();
    }
});