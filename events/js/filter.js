const filtersContainer = document.getElementById("filters");
const searchInput = document.getElementById("event-search");
const resetFiltersBtn = document.getElementById("reset-filters");
const emptyResetBtn = document.getElementById("empty-reset");

let activeCategory = "all";
let searchQuery = "";

function renderFilterButtons() {
    if (!filtersContainer || typeof CATEGORIES === "undefined") return;

    filtersContainer.innerHTML = CATEGORIES.map(
        (cat) => `
        <button
            class="filter-btn ${cat.id === activeCategory ? "active is-active" : ""}"
            type="button"
            data-category="${cat.id}"
            aria-pressed="${cat.id === activeCategory}"
        >
            ${cat.label}
        </button>
    `
    ).join("");
}

function applyFilters() {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = eventsData.filter((event) => {
        const matchesCategory = activeCategory === "all" || event.category === activeCategory;
        const matchesSearch =
            !normalizedQuery ||
            event.title.toLowerCase().includes(normalizedQuery) ||
            event.venue.toLowerCase().includes(normalizedQuery) ||
            event.description.toLowerCase().includes(normalizedQuery);

        return matchesCategory && matchesSearch;
    });

    renderEvents(filtered);
}

function resetAllFilters() {
    activeCategory = "all";
    searchQuery = "";
    if (searchInput) searchInput.value = "";
    renderFilterButtons();
    applyFilters();
}

// Клик по категории
if (filtersContainer) {
    filtersContainer.addEventListener("click", (e) => {
        const button = e.target.closest("button[data-category]");
        if (!button) return;

        activeCategory = button.dataset.category;
        renderFilterButtons();
        applyFilters();
    });
}

// Живой поиск по вводу текста
if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        applyFilters();
    });
}

// Кнопки сброса фильтров
if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetAllFilters);
if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

// Инициализация кнопок фильтров
renderFilterButtons();
