// ================================
// Psychology Tips App — For Trizah
// ================================

// --- Data: Tips by category ---
const tips = {
  "💞 Relationships": [
    "Listen more than you speak — people value being heard.",
    "Respect is the foundation of every healthy relationship.",
    "Small gestures of kindness keep love alive.",
    "Healthy boundaries create stronger connections.",
    "Appreciation should be shown daily, not just on occasions.",
    "Compromise doesn’t mean losing, it means winning together.",
    "Honesty builds trust, trust builds love.",
    "Check in often — emotional presence matters.",
    "Celebrate each other’s wins, big or small.",
    "Never stop learning about your partner.",
    "Forgive quickly, but don’t ignore patterns.",
    "Arguments should aim for solutions, not victories.",
    "A hug can solve what words cannot.",
    "Love is a verb — show it daily.",
    "Support dreams even when they differ from yours.",
    "Patience prevents regretful words.",
    "Don’t compare your partner to anyone else.",
    "Be their safe place, not their battlefield.",
    "Shared laughter strengthens bonds.",
    "Respect differences; they make love unique."
  ],

  "🧠 Wisdom": [
    "Silence often teaches more than words.",
    "Wisdom grows when ego shrinks.",
    "Learn to pause — clarity lives in stillness.",
    "Knowledge is knowing, wisdom is applying.",
    "Failures carry seeds of wisdom if you reflect.",
    "Seek to understand before seeking to reply.",
    "Patience is the companion of wisdom.",
    "A wise person learns from everyone.",
    "Simplicity is the highest form of wisdom.",
    "Listening deeply is wiser than speaking much.",
    "You don’t need to have an opinion on everything.",
    "Time reveals what haste conceals.",
    "Accept what you cannot control.",
    "Wisdom is born in moments of humility.",
    "Never stop questioning — curiosity sharpens wisdom.",
    "Balance heart and mind for true insight.",
    "The past is a teacher, not a prison.",
    "Detach from noise to hear truth clearly.",
    "Observe more, react less.",
    "Wisdom is knowing what matters most."
  ],

  "🎯 Getting What You Want": [
    "Clarity of goals makes decision-making easier.",
    "Write your goals — it increases commitment.",
    "Consistency beats intensity over time.",
    "Visualize the result, then act on it daily.",
    "Ask boldly — opportunities often hide behind silence.",
    "Self-discipline is the bridge between want and achievement.",
    "Break goals into small, daily steps.",
    "Focus beats multitasking for real progress.",
    "Persistence outlasts resistance.",
    "Confidence attracts cooperation.",
    "Learn the art of timing — not all moments are equal.",
    "Remove distractions ruthlessly.",
    "Adapt strategy, but never abandon vision.",
    "Seek mentors who’ve done what you want to do.",
    "Celebrate progress, not just completion.",
    "Sacrifice now for freedom later.",
    "Be patient — success compounds slowly.",
    "Failure is data, not identity.",
    "Control your emotions; don’t let them control choices.",
    "Gratitude keeps ambition from becoming greed."
  ]
};

// --- State ---
let currentCategory = null;
let currentTip = null;
let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

// --- Elements ---
const categoriesEl = document.getElementById("categories");
const tipHeaderEl = document.getElementById("tipHeader");
const tipBodyEl = document.getElementById("tipBody");
const favoritesListEl = document.getElementById("favoritesList");
const searchInputEl = document.getElementById("searchInput");
const searchResultsEl = document.getElementById("searchResults");

// --- Helper Functions ---
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function renderCategories() {
  categoriesEl.innerHTML = "";
  Object.keys(tips).forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "category-btn";
    btn.textContent = cat;
    btn.addEventListener("click", () => showRandomTip(cat));
    categoriesEl.appendChild(btn);
  });
}

function showRandomTip(cat) {
  currentCategory = cat;
  currentTip = pickRandom(tips[cat]);
  tipHeaderEl.textContent = cat;
  tipBodyEl.textContent = currentTip;
  document.getElementById("dingSound").play();
}

function showAnotherTip() {
  if (currentCategory) {
    showRandomTip(currentCategory);
  }
}

function shuffleAllTips() {
  const allTips = Object.values(tips).flat();
  currentCategory = "🔀 Mixed";
  currentTip = pickRandom(allTips);
  tipHeaderEl.textContent = currentCategory;
  tipBodyEl.textContent = currentTip;
  document.getElementById("dingSound").play();
}

function renderFavorites() {
  if (favorites.length === 0) {
    favoritesListEl.textContent = "No favorites yet — save a tip ❤️";
    return;
  }
  favoritesListEl.innerHTML = "";
  favorites.forEach((tip, i) => {
    const div = document.createElement("div");
    div.className = "favorite-item";
    div.textContent = tip;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "🗑️";
    removeBtn.onclick = () => {
      favorites.splice(i, 1);
      saveFavorites();
    };
    div.appendChild(removeBtn);
    favoritesListEl.appendChild(div);
  });
}

function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
  renderFavorites();
}

// --- Search ---
function searchTips(query) {
  query = query.toLowerCase();
  const results = [];
  Object.entries(tips).forEach(([cat, list]) => {
    list.forEach(t => {
      if (t.toLowerCase().includes(query)) {
        results.push({ cat, tip: t });
      }
    });
  });

  searchResultsEl.innerHTML = "";
  results.forEach(r => {
    const div = document.createElement("div");
    div.className = "search-item";
    div.textContent = `${r.cat}: ${r.tip}`;
    div.onclick = () => {
      tipHeaderEl.textContent = r.cat;
      tipBodyEl.textContent = r.tip;
    };
    searchResultsEl.appendChild(div);
  });
}

// --- Daily Tip ---
function showDailyTip() {
  const allTips = Object.values(tips).flat();
  const todayIndex = new Date().getDate() % allTips.length;
  const dailyTip = allTips[todayIndex];
  document.getElementById("dailyTipText").textContent = dailyTip;
  document.getElementById("dailyModal").style.display = "flex";
}

// --- Event Listeners ---
document.getElementById("randomAgain").addEventListener("click", showAnotherTip);
document.getElementById("shuffleAll").addEventListener("click", shuffleAllTips);
document.getElementById("copyTip").addEventListener("click", () => {
  if (currentTip) {
    navigator.clipboard.writeText(currentTip);
    alert("Copied to clipboard!");
  }
});
document.getElementById("saveFav").addEventListener("click", () => {
  if (currentTip && !favorites.includes(currentTip)) {
    favorites.push(currentTip);
    saveFavorites();
    document.getElementById("saveSound").play();
  }
});
document.getElementById("searchInput").addEventListener("input", e => {
  searchTips(e.target.value);
});
document.getElementById("dailyOpen").addEventListener("click", showDailyTip);
document.getElementById("closeDaily").addEventListener("click", () => {
  document.getElementById("dailyModal").style.display = "none";
});

// --- Init ---
renderCategories();
renderFavorites();
