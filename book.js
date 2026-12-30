const BOOKS_DATA = [
  { id: 1, title: "រឿង ទុំទាវ (Tum Teav)", author: "ភិក្ខុ សោម", category: "ប្រលោមលោក", price: 6.50, color: "#991b1b", icon: "💑", image: "image1.png", desc: "ស្នាដៃអក្សរសិល្ប៍បុរាណខ្មែរដ៏ល្បីល្បាញ បង្ហាញពីស្នេហាស្មោះស្ម័គ្រ និងប្រពៃណីទំនៀមទម្លាប់ខ្មែរ។" },
  { id: 2, title: "ប្រជុំរឿងព្រេងខ្មែរ ភាគ១", author: "ពុទ្ធសាសនបណ្ឌិត្យ", category: "រឿងព្រេងខ្មែរ", price: 7.00, color: "#15803d", icon: "🏯", image: "image2.png", desc: "កម្រងរឿងព្រេងនិទានបុរាណខ្មែរ ដែលបង្កប់ដោយគតិអប់រំ និងប្រវត្តិនៃទីកន្លែងផ្សេងៗក្នុងប្រទេសកម្ពុជា។" },
  { id: 3, title: "រឿង កុលាបប៉ៃលិន", author: "ញ៉ុក ថែម", category: "ប្រលោមលោក", price: 6.00, color: "#be123c", icon: "🌹", image: "image3.png", desc: "ប្រលោមលោកមនោសញ្ចេតនា និងការតស៊ូព្យាយាមរបស់ ចៅ ចិត្រ ដើម្បីសម្រេចគោលដៅជីវិត។" },
  { id: 4, title: "រឿង ផ្កាស្រពោន", author: "នូ ហាច", category: "ប្រលោមលោក", price: 5.50, color: "#1d4ed8", icon: "🌺", image: "image4.png", desc: "ស្នាដៃអក្សរសិល្ប៍ទំនើបមានតម្លៃ ឆ្លុះបញ្ចាំងពីជីវិតស្នេហា និងផ្នត់គំនិតសង្គមនាសម័យអាណានិគម។" },
  { id: 5, title: "ប្រវត្តិសាស្ត្រខ្មែរ សម័យអង្គរ", author: "ត្រឹង ងា", category: "ប្រវត្តិសាស្ត្រ", price: 9.50, color: "#65a30d", icon: "🏛️", image: "image5.png", desc: "សិក្សាស្វែងយល់ពីភាពរុងរឿង ស្ថាបត្យកម្ម និងអរិយធម៌ដ៏អស្ចារ្យនៃចក្រភពអង្គរ។" },
  { id: 6, title: "រឿង ធនញ្ជ័យ", author: "អក្សរសិល្ប៍ប្រជាប្រិយ", category: "រឿងព្រេងខ្មែរ", price: 5.00, color: "#047857", icon: "🧠", image: "image6.png", desc: "រឿងរ៉ាវនៃភាពឈ្លាសវៃ ប្រាជ្ញាឈ្នះអស់មារ និងការដោះស្រាយបញ្ហារបស់តួអង្គ ធនញ្ជ័យ។" },
  { id: 7, title: "និទានអប់រំកុមារ៖ ទន្សាយ និងអណ្តើក", author: "ក្រុមអ្នកនិពន្ធ មរតក", category: "អប់រំ & កុមារ", price: 4.50, color: "#0284c7", icon: "🐢", image: "image7.png", desc: "សៀវភៅរូបភាពពណ៌ស្រស់ស្អាត អប់រំកុមារឱ្យមានភាពឧស្សាហ៍ព្យាយាម និងមិនមើលងាយអ្នកដទៃ។" },
  { id: 8, title: "វប្បធម៌ និងអរិយធម៌ខ្មែរ", author: "សាស្ត្រាចារ្យអក្សរសាស្ត្រ", category: "ប្រវត្តិសាស្ត្រ", price: 8.50, color: "#b45309", icon: "⚱️", image: "image8.png", desc: "ស្វែងយល់ពីទំនៀមទម្លាប់ ពិធីបុណ្យប្រពៃណី សិល្បៈ និងមរតកវប្បធម៌ដូនតាខ្មែរ។" },
  { id: 9, title: "រឿង ព្រះអាទិត្យថ្មីរះលើផែនដីចាស់", author: "សួន សុរិន្ទ", category: "ប្រលោមលោក", price: 6.80, color: "#c2410c", icon: "🌅", image: "image9.png", desc: "ឆ្លុះបញ្ចាំងពីការតស៊ូរបស់ប្រជាជនសាមញ្ញក្នុងការស្វែងរកយុត្តិធម៌ និងពន្លឺជីវិតថ្មី។" },
  { id: 10, title: "រឿង មាលាដួងចិត្ត", author: "នូ ហាច", category: "ប្រលោមលោក", price: 6.20, color: "#7e22ce", icon: "💐", image: "image10.png", desc: "ប្រលោមលោកមនោសញ្ចេតនាដ៏ជ្រាលជ្រៅ អំពីក្តីស្រឡាញ់ និងភក្តីភាពចំពោះជាតិមាតុភូមិ។" },
  { id: 11, title: "រឿង ភូមិតិរច្ឆាន", author: "ឌឿក អំ និង ឌឹក គាម", category: "ប្រវត្តិសាស្ត្រ", price: 7.50, color: "#374151", icon: "📜", image: "image11.png", desc: "កំណត់ត្រាប្រវត្តិសាស្ត្រនៃការងើបបះបោរប្រឆាំងនឹងការជិះជាន់នាសម័យអាណានិគមបារាំង។" },
  { id: 12, title: "ប្រជុំរឿងព្រេងខ្មែរ ភាគ២", author: "ពុទ្ធសាសនបណ្ឌិត្យ", category: "រឿងព្រេងខ្មែរ", price: 7.00, color: "#166534", icon: "🐉", image: "image12.png", desc: "បន្តប្រមូលផ្តុំរឿងនិទានបុរាណស្តីពីភ្នំ ទន្លេ និងប្រពៃណីទំនៀមទម្លាប់ខ្មែរ។" },
  { id: 13, title: "ប្រជុំរឿងព្រេងខ្មែរ ភាគ៣", author: "ពុទ្ធសាសនបណ្ឌិត្យ", category: "រឿងព្រេងខ្មែរ", price: 7.00, color: "#0f766e", icon: "🪷", image: "image13.png", desc: "រឿងព្រេងទាក់ទងនឹងព្រះពុទ្ធសាសនា និងគតិបណ្ឌិតសម្រាប់អប់រំចិត្តគំនិត។" },
  { id: 14, title: "រឿង សុផាត", author: "រីម គីន", category: "ប្រលោមលោក", price: 5.80, color: "#9a3412", icon: "💍", image: "image14.png", desc: "ប្រលោមលោកទំនើបដំបូងគេបង្អស់របស់កម្ពុជា បង្ហាញពីដំណើរជីវិតរបស់យុវជន សុផាត។" },
  { id: 15, title: "រឿង តេជោយ៉ត", author: "ទី ជីហួត", category: "ប្រវត្តិសាស្ត្រ", price: 7.20, color: "#4338ca", icon: "⚔️", image: "image15.png", desc: "វីរភាពនៃមេទ័ពខ្មែរក្នុងការការពារទឹកដី និងភាពក្លាហានលើសមរភូមិ។" },
  { id: 16, title: "រឿង ព្រះវេស្សន្តរជាតក", author: "ពុទ្ធសាសនបណ្ឌិត្យ", category: "កំណាព្យ & អក្សរសិល្ប៍", price: 8.00, color: "#a16207", icon: "☸️", image: "image16.png", desc: "មហាជាតកដ៏ល្បីល្បាញបង្ហាញពីទានបារមី និងការលះបង់ដ៏ធំធេង។" },
  { id: 17, title: "រាមកេរ្តិ៍ខ្មែរ (សង្ខេប)", author: "ក្រុមអក្សរសាស្ត្រខ្មែរ", category: "កំណាព្យ & អក្សរសិល្ប៍", price: 9.00, color: "#b91c1c", icon: "🏹", image: "image17.png", desc: "វីរកថាបុរាណដ៏អស្ចារ្យអំពីព្រះរាម នាងសីតា និងហនុមាន ដែលជាគ្រឹះនៃសិល្បៈខ្មែរ។" },
  { id: 18, title: "រឿង ស័ង្ខសិល្ប៍ជ័យ", author: "ឧកញ៉ា វង្សាធិបតី អ៊ុក", category: "កំណាព្យ & អក្សរសិល្ប៍", price: 6.90, color: "#0369a1", icon: "🐚", image: "image18.png", desc: "ស្នាដៃកំណាព្យបុរាណដ៏ពិរោះរណ្តំ បង្ហាញពីយុត្តិធម៌ឈ្នះអយុត្តិធម៌។" },
  { id: 19, title: "រឿង ក្រុងសុភមិត្រ", author: "កវីបុរាណខ្មែរ", category: "កំណាព្យ & អក្សរសិល្ប៍", price: 6.40, color: "#6d28d9", icon: "👑", image: "image19.png", desc: "ដំណើរផ្សងព្រេង និងការតស៊ូអត់ធ្មត់របស់ព្រះបាទសុភមិត្រ និងមហេសី។" },
  { id: 20, title: "ច្បាប់ក្រមង៉ុយ", author: "ភិរម្យភាសា អ៊ូ (ង៉ុយ)", category: "កំណាព្យ & អក្សរសិល្ប៍", price: 4.80, color: "#15803d", icon: "📖", image: "image20.png", desc: "កម្រងកំណាព្យទូន្មានប្រៀនប្រដៅដ៏មានតម្លៃសម្រាប់ការរស់នៅ និងការប្រកបរបរចិញ្ចឹមជីវិត។" },
  { id: 21, title: "ច្បាប់ស្រី និងច្បាប់ប្រុស", author: "ម៉ឺន ភក្តីអក្សរ", category: "កំណាព្យ & អក្សរសិល្ប៍", price: 4.50, color: "#be185d", icon: "🏮", image: "image21.png", desc: "គតិអប់រំស្តីពីសុជីវធម៌ ការគោរពមាតាបិតា និងការគ្រប់គ្រងគ្រួសារតាមបែបប្រពៃណី។" },
  { id: 22, title: "រឿង កាកី", author: "ព្រះបាទអង្គឌួង", category: "កំណាព្យ & អក្សរសិល្ប៍", price: 6.00, color: "#86198f", icon: "🦚", image: "image22.png", desc: "ស្នាដៃព្រះរាជនិពន្ធដ៏ល្បីល្បាញ អប់រំអំពីសីលធម៌ និងផលវិបាកនៃការមិនស្មោះត្រង់។" },
  { id: 23, title: "និទានកុមារ៖ ក្អែកមួយជាក្អែកដប់", author: "គ្រឹះស្ថានបោះពុម្ពអប់រំ", category: "អប់រំ & កុមារ", price: 4.20, color: "#1e293b", icon: "🐦", image: "image23.png", desc: "រឿងនិទានខ្លីៗអប់រំកុមារឱ្យចេះពិចារណារកហេតុផល មុននឹងជឿពាក្យចចាមអារ៉ាម។" },
  { id: 24, title: "និទានកុមារ៖ សត្វតោ និងកណ្តុរ", author: "ក្រុមអ្នកនិពន្ធ មរតក", category: "អប់រំ & កុមារ", price: 4.00, color: "#d97706", icon: "🦁", image: "image24.png", desc: "បង្រៀនកុមារអំពីការចេះជួយយកអាសាគ្នាទៅវិញទៅមកដោយមិនប្រកាន់តូចធំ។" },
  { id: 25, title: "រឿង ថៅកែចិត្តចោរ", author: "ពៅ យូឡេង", category: "ប្រលោមលោក", price: 5.90, color: "#991b1b", icon: "⚖️", image: "image25.png", desc: "រឿងល្ខោននិយាយឆ្លុះបញ្ចាំងពីភាពលោភលន់ និងការតស៊ូទាមទារសិទ្ធិរបស់កម្មករ។" },
  { id: 26, title: "រឿង គូលីកំណែន", author: "អ៊ឹម ថុក", category: "ប្រវត្តិសាស្ត្រ", price: 6.70, color: "#4d7c0f", icon: "🛤️", image: "image26.png", desc: "បង្ហាញពីទុក្ខលំបាករបស់ប្រជាកសិករខ្មែរដែលត្រូវបានកេណ្ឌឱ្យធ្វើការងារធ្ងន់ធ្ងរ។" },
  { id: 27, title: "ប្រវត្តិសាស្ត្រខ្មែរ សម័យចតុមុខ", author: "បណ្ឌិតប្រវត្តិវិទ្យា", category: "ប្រវត្តិសាស្ត្រ", price: 8.80, color: "#1d4ed8", icon: "⛵", image: "image27.png", desc: "សិក្សាពីការផ្លាស់ប្តូររាជធានី ពាណិជ្ជកម្ម និងទំនាក់ទំនងការទូតនាសម័យចតុមុខ។" },
  { id: 28, title: "និទានកុមារ៖ ព្រះអាទិត្យ និងខ្យល់", author: "គ្រឹះស្ថានបោះពុម្ពអប់រំ", category: "អប់រំ & កុមារ", price: 4.30, color: "#ea580c", icon: "☀️", image: "image28.png", desc: "រឿងនិទានបង្រៀនកុមារថា ភាពទន់ភ្លន់ និងសន្តិវិធីមានឥទ្ធិពលជាងការប្រើហិង្សា។" }
];

let currentCategory = "all";
let searchQuery = "";
let cart = JSON.parse(localStorage.getItem("khmer_book_cart")) || [];

const booksGrid = document.getElementById("booksGrid");
const bookCount = document.getElementById("bookCount");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const cartCountEl = document.getElementById("cartCount");

// Check if URL has ?category=... from categories.html
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.has("category")) {
  currentCategory = urlParams.get("category");
  document.querySelectorAll(".pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === currentCategory);
  });
}

// Helper to render image cover with automatic fallback to gradient + icon
function getCoverHTML(book) {
  if (book.image) {
    return `
      <div class="book-cover-3d" style="padding: 0; overflow: hidden; background: linear-gradient(135deg, ${book.color}, #111827);">
        <img 
          src="${book.image}" 
          alt="${book.title}" 
          style="width: 100%; height: 100%; object-fit: cover; display: block;"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        />
        <div class="cover-fallback" style="display: none; flex-direction: column; justify-content: space-between; height: 100%; padding: 12px; width: 100%;">
          <div class="cover-title">${book.title}</div>
          <div class="cover-emblem">${book.icon}</div>
          <div class="cover-author">${book.author}</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="book-cover-3d" style="background: linear-gradient(135deg, ${book.color}, #111827);">
      <div class="cover-title">${book.title}</div>
      <div class="cover-emblem">${book.icon}</div>
      <div class="cover-author">${book.author}</div>
    </div>
  `;
}

function renderBooks() {
  const filtered = BOOKS_DATA.filter(book => {
    const matchCat = currentCategory === "all" || book.category === currentCategory;
    const matchSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  bookCount.textContent = filtered.length;
  booksGrid.innerHTML = filtered
    .map(
      book => `
      <article class="book-card">
        <div class="card-top">
          <span class="cat-badge">${book.category}</span>
          ${getCoverHTML(book)}
        </div>
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">អ្នកនិពន្ធ៖ ${book.author}</p>
        <p class="book-desc">${book.desc}</p>
        <div class="card-footer">
          <span class="book-price">$${book.price.toFixed(2)}</span>
          <div class="action-group">
            <button class="eye-btn" title="មើលលម្អិត" onclick="openQuickView(${book.id})">
           <i class="fa-solid fa-eye text-sm"></i>
            
            </button>
            <button class="add-cart-btn" onclick="addToCart(${book.id})">🛒 ដាក់កន្ត្រក</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Filter & Search Events
categoryFilters.addEventListener("click", e => {
  if (!e.target.classList.contains("pill")) return;
  document.querySelectorAll(".pill").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  currentCategory = e.target.dataset.cat;
  renderBooks();
});

searchInput.addEventListener("input", e => {
  searchQuery = e.target.value.trim();
  renderBooks();
});

// Quick View Modal
window.openQuickView = function (id) {
  const book = BOOKS_DATA.find(b => b.id === id);
  if (!book) return;
  document.getElementById("quickViewContent").innerHTML = `
    <div style="display:flex; gap:20px; align-items:flex-start; flex-wrap:wrap;">
      <div style="flex-shrink:0;">
        ${getCoverHTML(book)}
      </div>
      <div style="flex:1; min-width:220px;">
        <span class="cat-badge" style="position:static; display:inline-block; margin-bottom:8px;">${book.category}</span>
        <h2 style="font-size:1.25rem; margin-bottom:4px;">${book.title}</h2>
        <p style="color:#6b7280; font-size:0.9rem; margin-bottom:12px;">អ្នកនិពន្ធ៖ ${book.author}</p>
        <p style="font-size:0.92rem; margin-bottom:16px;">${book.desc}</p>
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <strong style="font-size:1.3rem; color:#1b4332;">$${book.price.toFixed(2)}</strong>
          <button class="add-cart-btn" onclick="addToCart(${book.id}); document.getElementById('quickViewModal').classList.remove('open');">
            🛒 ដាក់ចូលកន្ត្រក
          </button>
        </div>
      </div>
    </div>
  `;
  document.getElementById("quickViewModal").classList.add("open");
};

document.getElementById("closeQuickView").addEventListener("click", () => {
  document.getElementById("quickViewModal").classList.remove("open");
});

// Cart Functions
function saveCart() {
  localStorage.setItem("khmer_book_cart", JSON.stringify(cart));
  updateCartUI();
}

window.addToCart = function (id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const book = BOOKS_DATA.find(b => b.id === id);
    cart.push({ ...book, qty: 1 });
  }
  saveCart();
};

window.changeQty = function (id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
};

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartCountEl.textContent = totalQty;
  document.getElementById("cartTotal").textContent = `$${totalPrice.toFixed(2)}`;

  const container = document.getElementById("cartItemsContainer");
  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#6b7280; margin-top:40px;">មិនទាន់មានសៀវភៅក្នុងកន្ត្រកនៅឡើយទេ។</p>`;
    return;
  }

  container.innerHTML = cart
    .map(
      item => `
      <div class="cart-item">
        <div>
          <strong style="font-size:0.9rem;">${item.title}</strong>
          <div style="font-size:0.82rem; color:#6b7280;">$${item.price.toFixed(2)} × ${item.qty}</div>
        </div>
        <div class="qty-controls">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

document.getElementById("openCartBtn").addEventListener("click", () => {
  document.getElementById("cartDrawer").classList.add("open");
});
document.getElementById("closeCartBtn").addEventListener("click", () => {
  document.getElementById("cartDrawer").classList.remove("open");
});
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return alert("សូមជ្រើសរើសសៀវភៅជាមុនសិន!");
  alert("អរគុណ! ការបញ្ជាទិញរបស់អ្នកត្រូវបានទទួលជោគជ័យ។");
  cart = [];
  saveCart();
  document.getElementById("cartDrawer").classList.remove("open");
});

renderBooks();
updateCartUI();