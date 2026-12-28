// Marrja e elementeve
const menu = document.getElementById("menu-list");
const dishes = Array.from(menu.querySelectorAll("article"));

const filter = document.getElementById("menu-filter");
const sort = document.getElementById("menu-sort");
const size = document.getElementById("menu-size");

const prev = document.getElementById("menu-prev");
const next = document.getElementById("menu-next");
const pageInfo = document.getElementById("menu-status");

let page = 1;

// Marrja e cmimit
function getPrice(dish) {
    return Number(dish.querySelector(".money").textContent.replace("$", ""));
}

// Shfaqja e ushqimeve
function showMenu() {

    // 1. Filtrimi
    let results = dishes.filter(dish =>
        filter.value === "all" ||
        dish.dataset.category === filter.value
    );

    // 2. Sortimi
    if (sort.value === "price-asc") {
        results.sort((a, b) => getPrice(a) - getPrice(b));
    }
    else if (sort.value === "price-desc") {
        results.sort((a, b) => getPrice(b) - getPrice(a));
    }
    else if (sort.value === "name") {
        results.sort((a, b) =>
            a.querySelector("h3").textContent.localeCompare(
                b.querySelector("h3").textContent
            )
        );
    }

    // 3. Pagination
    let limit = Number(size.value);
    let totalPages = Math.max(1, Math.ceil(results.length / limit));

    let start = (page - 1) * limit;
    let end = start + limit;

    let visibleItems = results.slice(start, end);

    menu.replaceChildren(...visibleItems);

    pageInfo.textContent = "Page " + page + " of " + totalPages;

    prev.disabled = page === 1;
    next.disabled = page >= totalPages;
}

// Rikthimi ne faqen e pare
function resetPage() {
    page = 1;
    showMenu();
}

// Ndryshimi i filtrit, sortimit dhe numrit te ushqimeve
filter.addEventListener("change", resetPage);
sort.addEventListener("change", resetPage);
size.addEventListener("change", resetPage);

// Faqja e meparshme
prev.addEventListener("click", function () {
    if (page > 1) {
        page--;
        showMenu();
    }
});

// Faqja pasuese
next.addEventListener("click", function () {
    if (!next.disabled) {
        page++;
        showMenu();
    }
});

// Shfaqja fillestare
showMenu();