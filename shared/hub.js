async function loadHub() {
    const container = document.getElementById("game-list");
    try {
        const res = await fetch("./data/games.json");
        const games = await res.json();

        container.innerHTML = games.map((g) => `
      <article class="card">
        <span class="badge">${g.tag || "Game"}</span>
        <h2>${g.title}</h2>
        <div class="meta">${[g.level, g.subtitle].filter(Boolean).join(" • ")}</div>
        <a class="btn" href="${g.path}">Play</a>
      </article>
    `).join("");
    } catch (err) {
        container.innerHTML = "<p>Failed to load games. Serve over HTTP.</p>";
    }
}
loadHub();