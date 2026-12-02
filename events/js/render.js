const eventsContainer = document.getElementById("events-container");
const emptyState = document.getElementById("empty-state");
const eventsCount = document.getElementById("events-count");
const modal = document.getElementById("event-modal");
const modalBody = document.getElementById("modal-body");
const modalCloseBtn = document.getElementById("modal-close");

function getEventsWord(count) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return "событие";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return "события";
    return "событий";
}

function renderEvents(events) {
    if (!eventsContainer) return;

    if (eventsCount) {
        eventsCount.textContent =
            events.length === eventsData.length
                ? `Все события (${events.length})`
                : `Найдено: ${events.length} ${getEventsWord(events.length)}`;
    }

    if (events.length === 0) {
        eventsContainer.innerHTML = "";
        if (emptyState) emptyState.hidden = false;
        return;
    }

    if (emptyState) emptyState.hidden = true;

    eventsContainer.innerHTML = events
        .map(
            (event) => `
            <article class="event-card" data-id="${event.id}">
                <div class="event-card-media">
                    <img src="${event.poster}" alt="${event.title}" loading="lazy" onerror="this.style.display='none'">
                    <span class="event-badge">${event.categoryLabel}</span>
                </div>
                <div class="event-card-body">
                    <p class="event-date">${event.date}</p>
                    <h3 class="event-title">${event.title}</h3>
                    <p class="event-venue">${event.venue}</p>
                    <div class="event-card-footer">
                        <span class="event-price">${event.price}</span>
                        <button class="button button-secondary event-more-btn" type="button" data-id="${event.id}">
                            Подробнее
                        </button>
                    </div>
                </div>
            </article>
        `
        )
        .join("");
}

function openModal(eventId) {
    const event = eventsData.find((item) => item.id === Number(eventId));
    if (!event || !modal || !modalBody) return;

    modalBody.innerHTML = `
        <div class="modal-media">
            <img src="${event.poster}" alt="${event.title}" onerror="this.style.display='none'">
        </div>
        <div class="modal-info">
            <span class="event-badge">${event.categoryLabel}</span>
            <h2 id="modal-title">${event.title}</h2>
            <ul class="modal-meta-list">
                <li><strong>Дата и время:</strong> ${event.date}</li>
                <li><strong>Площадка:</strong> ${event.venue}</li>
                <li><strong>Стоимость:</strong> ${event.price}</li>
            </ul>
            <p class="modal-description">${event.description}</p>
        </div>
    `;

    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    if (!modal) return;
    modal.setAttribute("aria-hidden", "true");
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
}

// Открытие модального окна по клику на любую область карточки
if (eventsContainer) {
    eventsContainer.addEventListener("click", (e) => {
        const card = e.target.closest(".event-card");
        if (card) {
            openModal(card.dataset.id);
        }
    });
}

// Закрытие по кнопке, клику на backdrop ([data-modal-close]) и клавише Escape
if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target.hasAttribute("data-modal-close") || e.target.closest("#modal-close")) {
            closeModal();
        }
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.getAttribute("aria-hidden") === "false") {
        closeModal();
    }
});

// Начальный рендер при открытии страницы
renderEvents(eventsData);
