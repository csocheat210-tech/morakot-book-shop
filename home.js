/* ================================================================
   Morakot Book shop — Home.js
   ================================================================ */

// ==================== 0. SETTINGS (change these) ====================
const TELEGRAM_USER = "YOUR_USERNAME";   // your Telegram username, without @

const PAYMENT = {
    aba: {
        label: "ABA Bank",
        qr: "aba-qr.png",                 // save your ABA QR image next to Home.html
        accName: "MORAKOT BOOK SHOP",
        accNo: "000 123 456"
    },
    acleda: {
        label: "ACLEDA Bank",
        qr: "acleda-qr.png",              // save your ACLEDA QR image next to Home.html
        accName: "MORAKOT BOOK SHOP",
        accNo: "0000 1234 5678 9"
    }
};

// ==================== 1. BOOK DATA ====================
const HomesData = [
    { id: 1, title: "រឿង ទុំទាវ (Tum Teav)", author: "ភិក្ខុ សោម", category: "novel", categoryLabel: "ប្រលោមលោក", price: 6.50, image: "image1.png",
      description: "ស្នាដៃអក្សរសិល្ប៍បុរាណខ្មែរដ៏ល្បីល្បាញ បង្ហាញពីស្នេហាស្មោះស្ម័គ្រ និងប្រពៃណីទំនៀមទម្លាប់ខ្មែរ។" },
    { id: 2, title: "ប្រជុំរឿងព្រេងខ្មែរ ភាគ១", author: "ពុទ្ធសាសនបណ្ឌិត្យ", category: "folktale", categoryLabel: "រឿងព្រេងខ្មែរ", price: 7.00, image: "image2.png",
      description: "កម្រងរឿងព្រេងនិទានបុរាណខ្មែរ ដែលបង្កប់ដោយគតិអប់រំ និងប្រវត្តិនៃទីកន្លែងផ្សេងៗក្នុងប្រទេសកម្ពុជា។" },
    { id: 3, title: "រឿង កុលាបប៉ៃលិន", author: "ញ៉ុក ថែម", category: "novel", categoryLabel: "ប្រលោមលោក", price: 6.00, image: "image3.png",
      description: "ប្រលោមលោកមនោសញ្ចេតនា និងការតស៊ូព្យាយាមរបស់ ចៅ ចិត្ត ដើម្បីសម្រេចគោលដៅជីវិត។" },
    { id: 4, title: "រឿង ផ្កាស្រពោន", author: "នូ ហាច", category: "novel", categoryLabel: "ប្រលោមលោក", price: 5.50, image: "image4.png",
      description: "ស្នាដៃអក្សរសិល្ប៍ទំនើបដ៏មានតម្លៃ ឆ្លុះបញ្ចាំងពីជីវិតស្នេហា និងផ្នត់គំនិតសង្គមនាសម័យអាណានិគម។" },
    { id: 5, title: "ប្រវត្តិសាស្ត្រខ្មែរ សម័យអង្គរ", author: "ត្រឹង ងា", category: "history", categoryLabel: "ប្រវត្តិសាស្ត្រ", price: 9.50, image: "image5.png",
      description: "សិក្សាស្វែងយល់ពីភាពរុងរឿង ស្ថាបត្យកម្ម និងអរិយធម៌ដ៏អស្ចារ្យនៃចក្រភពអង្គរ។" },
    { id: 6, title: "រឿង ធនញ្ជ័យ", author: "អក្សរសិល្ប៍ប្រជាប្រិយ", category: "folktale", categoryLabel: "រឿងព្រេងខ្មែរ", price: 5.00, image: "image6.png",
      description: "រឿងរ៉ាវនៃភាពវៃឆ្លាត ប្រាជ្ញាឈ្លាសវៃ និងការដោះស្រាយបញ្ហារបស់តួអង្គ ធនញ្ជ័យ។" },
    { id: 7, title: "និទានអប់រំកុមារ៖ ទន្សាយ និងអណ្តើក", author: "ក្រុមអ្នកនិពន្ធ មរកត", category: "kids", categoryLabel: "អប់រំ & កុមារ", price: 4.50, image: "image7.png",
      description: "សៀវភៅរូបភាពពណ៌ស្រស់ស្អាត អប់រំកុមារឱ្យមានភាពឧស្សាហ៍ព្យាយាម និងមិនមើលងាយអ្នកដទៃ។" },
    { id: 8, title: "វប្បធម៌ និងអរិយធម៌ខ្មែរ", author: "សាស្ត្រាចារ្យអក្សរសាស្ត្រ", category: "history", categoryLabel: "ប្រវត្តិសាស្ត្រ", price: 8.50, image: "image8.png",
      description: "ស្វែងយល់ពីទំនៀមទម្លាប់ ពិធីបុណ្យប្រពៃណី សិល្បៈ និងមរតកវប្បធម៌ដូនតាខ្មែរ។" }
];

let currentCategory = "all";
let searchQuery = "";
let cart = [];
let pendingOrder = null;

// ==================== 2. RENDER BOOKS ====================
function renderBooks() {
    const grid = document.getElementById("books-grid");
    const noResults = document.getElementById("no-results");
    const countText = document.getElementById("books-count-text");
    const resetBtn = document.getElementById("reset-filter-btn");

    const filtered = HomesData.filter(book => {
        const matchCategory = currentCategory === "all" || book.category === currentCategory;
        const matchSearch = book.title.toLowerCase().includes(searchQuery) ||
                            book.author.toLowerCase().includes(searchQuery);
        return matchCategory && matchSearch;
    });

    resetBtn.classList.toggle("hidden", currentCategory === "all" && searchQuery === "");
    countText.textContent = `កំពុងបង្ហាញសៀវភៅចំនួន ${filtered.length} ក្បាល`;

    if (filtered.length === 0) {
        grid.innerHTML = "";
        noResults.classList.remove("hidden");
        return;
    }
    noResults.classList.add("hidden");

    grid.innerHTML = filtered.map(book => `
        <div class="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col justify-between group">
            <div>
                <div onclick="openBookModal(${book.id})" class="cursor-pointer p-6 bg-paperBg flex justify-center relative">
                    <span class="absolute top-3 left-3 z-10 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white text-emeraldMorakot shadow-sm">${book.categoryLabel}</span>
                    <div class="w-32 h-44 rounded-r-xl rounded-l-sm overflow-hidden book-cover-shadow border-l-4 border-goldAccent group-hover:scale-105 transition duration-300 bg-slate-100">
                        <img src="${book.image}" alt="${book.title}" loading="lazy" class="w-full h-full object-cover">
                    </div>
                </div>
                <div class="p-5 pb-3">
                    <h3 onclick="openBookModal(${book.id})" class="cursor-pointer font-bold text-base text-slate-800 hover:text-emeraldMorakot transition line-clamp-1">${book.title}</h3>
                    <p class="text-xs text-slate-500 mt-1">អ្នកនិពន្ធ៖ ${book.author}</p>
                    <p class="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">${book.description}</p>
                </div>
            </div>
            <div class="p-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span class="text-lg font-bold text-emeraldMorakot">$${book.price.toFixed(2)}</span>
                <div class="flex items-center gap-2">
                    <button onclick="openBookModal(${book.id})" title="មើលលម្អិត" class="p-2.5 rounded-xl bg-slate-100 hover:bg-goldLight text-slate-700 transition">
                        <i class="fa-solid fa-eye text-sm"></i>
                    </button>
                    <button onclick="addToCart(${book.id})" class="px-4 py-2 rounded-xl bg-emeraldMorakot hover:bg-emeraldDark text-white text-xs font-semibold transition flex items-center gap-1.5">
                        <i class="fa-solid fa-cart-plus"></i><span>ដាក់កន្ត្រក</span>
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// ==================== 3. FILTER & SEARCH ====================
function filterByCategory(category) {
    currentCategory = category;
    document.querySelectorAll(".cat-btn").forEach(btn => {
        const on = btn.dataset.cat === category;
        btn.classList.toggle("border-emeraldMorakot", on);
        btn.classList.toggle("bg-emeraldMorakot", on);
        btn.classList.toggle("text-white", on);
        btn.classList.toggle("border-slate-200", !on);
        btn.classList.toggle("bg-paperBg", !on);
        btn.classList.toggle("text-slate-700", !on);
    });
    renderBooks();
}

function handleSearch() {
    searchQuery = document.getElementById("search-input").value.trim().toLowerCase();
    renderBooks();
}

function resetFilters() {
    document.getElementById("search-input").value = "";
    searchQuery = "";
    filterByCategory("all");
}

// ==================== 4. BOOK DETAIL MODAL ====================
function openBookModal(bookId) {
    const book = HomesData.find(b => b.id === bookId);
    if (!book) return;

    document.getElementById("modal-content").innerHTML = `
        <div class="flex justify-between items-start mb-4">
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-emeraldLight text-emeraldMorakot">${book.categoryLabel}</span>
            <button onclick="closeBookModal()" class="p-2 rounded-lg hover:bg-slate-100 text-slate-500" aria-label="Close">
                <i class="fa-solid fa-xmark text-xl"></i>
            </button>
        </div>
        <div class="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <div class="w-36 h-48 rounded-r-xl rounded-l-sm overflow-hidden book-cover-shadow shrink-0 border-l-4 border-goldAccent bg-slate-100">
                <img src="${book.image}" alt="${book.title}" class="w-full h-full object-cover">
            </div>
            <div class="space-y-3 text-center sm:text-left">
                <h3 class="text-2xl font-bold text-slate-800">${book.title}</h3>
                <p class="text-sm font-medium text-amber-700">អ្នកនិពន្ធ៖ ${book.author}</p>
                <p class="text-sm text-slate-600 leading-relaxed">${book.description}</p>
                <div class="pt-3 flex items-center justify-center sm:justify-start gap-4">
                    <span class="text-2xl font-bold text-emeraldMorakot">$${book.price.toFixed(2)}</span>
                    <button onclick="addToCart(${book.id}); closeBookModal();" class="px-6 py-3 rounded-xl bg-emeraldMorakot hover:bg-emeraldDark text-white text-sm font-semibold transition flex items-center gap-2">
                        <i class="fa-solid fa-bag-shopping"></i><span>ដាក់ចូលកន្ត្រក</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    const modal = document.getElementById("book-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeBookModal() {
    const modal = document.getElementById("book-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

// ==================== 5. SHOPPING CART ====================
function toggleCart(open) {
    const drawer = document.getElementById("cart-drawer");
    if (open) {
        drawer.classList.remove("hidden");
        renderCart();
    } else {
        drawer.classList.add("hidden");
    }
}

function showToast(message) {
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.className = "fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] bg-emeraldDark text-white text-sm font-medium px-5 py-3 rounded-xl shadow-2xl transition-opacity duration-500";
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = "0"; }, 1800);
    setTimeout(() => { toast.remove(); }, 2400);
}

function addToCart(bookId) {
    const book = HomesData.find(b => b.id === bookId);
    if (!book) return;
    const existing = cart.find(item => item.id === bookId);
    if (existing) existing.qty += 1;
    else cart.push({ ...book, qty: 1 });

    updateCartBadge();
    renderCart();
    showToast(`បានដាក់ "${book.title}" ចូលក្នុងកន្ត្រករួចរាល់!`);
}

function updateQty(bookId, change) {
    const item = cart.find(i => i.id === bookId);
    if (!item) return;
    item.qty += change;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== bookId);
    updateCartBadge();
    renderCart();
}

function updateCartBadge() {
    document.getElementById("cart-badge").textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

function cartTotal() {
    return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function renderCart() {
    const container = document.getElementById("cart-items-container");
    const totalEl = document.getElementById("cart-total");
    const footer = document.getElementById("cart-footer");

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-16 text-slate-400">
                <i class="fa-solid fa-bag-shopping text-4xl mb-3"></i>
                <p class="font-medium text-slate-600">កន្ត្រករបស់អ្នកនៅទទេ</p>
                <p class="text-xs mt-1">សូមជ្រើសរើសសៀវភៅដែលអ្នកចូលចិត្ត!</p>
            </div>`;
        totalEl.textContent = "$0.00";
        footer.classList.add("hidden");
        return;
    }

    footer.classList.remove("hidden");
    container.innerHTML = cart.map(item => `
        <div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-paperBg border border-slate-200">
            <div class="flex-1">
                <h4 class="font-bold text-sm text-slate-800 line-clamp-1">${item.title}</h4>
                <p class="text-xs text-emeraldMorakot font-semibold mt-0.5">$${item.price.toFixed(2)} x ${item.qty}</p>
            </div>
            <div class="flex items-center gap-2">
                <button onclick="updateQty(${item.id}, -1)" class="w-7 h-7 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-100">-</button>
                <span class="text-sm font-bold w-5 text-center">${item.qty}</span>
                <button onclick="updateQty(${item.id}, 1)" class="w-7 h-7 rounded-lg bg-emeraldMorakot text-white font-bold hover:bg-emeraldDark">+</button>
            </div>
        </div>
    `).join("");
    totalEl.textContent = `$${cartTotal().toFixed(2)}`;
}

// ==================== 6. CHECKOUT & PAYMENT (ABA / ACLEDA / COD) ====================
function handleCheckout(event) {
    event.preventDefault();
    if (cart.length === 0) return showToast("កន្ត្រករបស់អ្នកនៅទទេ");

    pendingOrder = {
        id: "MRK" + Date.now().toString().slice(-8),
        name: document.getElementById("cust-name").value.trim(),
        phone: document.getElementById("cust-phone").value.trim(),
        address: document.getElementById("cust-address").value.trim(),
        method: document.querySelector('input[name="pay-method"]:checked').value,
        total: cartTotal(),
        items: cart.map(i => `${i.title} x${i.qty}`).join(", ")
    };

    if (pendingOrder.method === "cod") return finishOrder();
    openPayModal();
}

function openPayModal() {
    const o = pendingOrder, p = PAYMENT[o.method];
    document.getElementById("pay-title").textContent = `បង់ប្រាក់តាម ${p.label}`;
    document.getElementById("pay-qr").src = p.qr;
    document.getElementById("pay-acc-name").textContent = p.accName;
    document.getElementById("pay-acc-no").textContent = p.accNo;
    document.getElementById("pay-amount").textContent = `$${o.total.toFixed(2)}`;
    document.getElementById("pay-order-id").textContent = o.id;
    const m = document.getElementById("pay-modal");
    m.classList.remove("hidden");
    m.classList.add("flex");
}

function closePayModal() {
    const m = document.getElementById("pay-modal");
    m.classList.add("hidden");
    m.classList.remove("flex");
}

function confirmPaid() {
    closePayModal();
    finishOrder();
}

// Opens Telegram with the order already written, so you can verify the payment.
function finishOrder() {
    const o = pendingOrder;
    if (!o) return;
    const methodText = o.method === "cod" ? "បង់ពេលទទួលទំនិញ (COD)" : PAYMENT[o.method].label;
    const msg =
`🛒 ការបញ្ជាទិញថ្មី ${o.id}
ឈ្មោះ: ${o.name}
ទូរស័ព្ទ: ${o.phone}
ទីតាំង: ${o.address}
សៀវភៅ: ${o.items}
សរុប: $${o.total.toFixed(2)}
បង់ប្រាក់: ${methodText}`;

    window.open(`https://t.me/${TELEGRAM_USER}?text=${encodeURIComponent(msg)}`, "_blank");

    cart = [];
    pendingOrder = null;
    updateCartBadge();
    renderCart();
    document.getElementById("checkout-form").reset();
    toggleCart(false);
    showToast(`ការបញ្ជាទិញ ${o.id} ត្រូវបានផ្ញើ! សូមអរគុណ។`);
}

function handleContactSubmit(event) {
    event.preventDefault();
    const msg =
`💬 សារថ្មីពីគេហទំព័រ
ឈ្មោះ: ${document.getElementById("msg-name").value.trim()}
ទូរស័ព្ទ: ${document.getElementById("msg-phone").value.trim()}
សារ: ${document.getElementById("msg-text").value.trim()}`;
    window.open(`https://t.me/${TELEGRAM_USER}?text=${encodeURIComponent(msg)}`, "_blank");
    event.target.reset();
    showToast("សូមអរគុណដែលបានទំនាក់ទំនងមកកាន់ Morakot Book shop។");
}

// ==================== 7. MOBILE MENU ====================
const mobileMenu = document.getElementById("mobile-menu");
document.getElementById("mobile-menu-btn").addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
function closeMobileMenu() { mobileMenu.classList.add("hidden"); }

// ==================== 8. GLOBAL EVENTS ====================
// Click on dark background closes the modals
document.addEventListener("click", (e) => {
    if (e.target.id === "book-modal") closeBookModal();
    if (e.target.id === "pay-modal") closePayModal();
});
// Esc closes everything
document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeBookModal();
    closePayModal();
    toggleCart(false);
});

// ==================== 9. INIT + HERO BACKGROUND SLIDESHOW ====================
const HERO_BG_INTERVAL = 3000;   // milliseconds

document.addEventListener("DOMContentLoaded", () => {
    // Telegram links all use TELEGRAM_USER
    document.querySelectorAll("[data-telegram]").forEach(a => { a.href = `https://t.me/${TELEGRAM_USER}`; });
    document.querySelectorAll(".telegram-name").forEach(a => { a.textContent = `@${TELEGRAM_USER}`; });

    renderBooks();
    updateCartBadge();
    renderCart();

    const bg1 = document.getElementById("hero-bg-1");
    const bg2 = document.getElementById("hero-bg-2");
    if (bg1 && bg2) {
        let showFirst = true;
        setInterval(() => {
            showFirst = !showFirst;
            bg1.classList.toggle("active", showFirst);
            bg2.classList.toggle("active", !showFirst);
        }, HERO_BG_INTERVAL);
    }
});