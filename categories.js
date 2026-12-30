const books = [
  {id:1,title:"ទុំទាវ",english:"Tum Teav",author:"ភិក្ខុ សោម",category:"novel",price:6.50,oldPrice:null,bestseller:true,newArrival:false,color:"#9b352c",badge:"BESTSELLER",image:"image1.png"},
  {id:2,title:"កុលាបប៉ៃលិន",english:"Kolab Pailin",author:"ញ៉ុក ថែម",category:"novel",price:7.00,oldPrice:null,bestseller:true,newArrival:true,color:"#8c3449",badge:"NEW",image:"image3.png"},
  {id:3,title:"ផ្កាស្រពោន",english:"Phka Srapoun",author:"នូ ហាច",category:"novel",price:5.50,oldPrice:7.00,bestseller:true,newArrival:false,color:"#9c6939",badge:"-21%",image:"image4.png"},
  {id:4,title:"សូផាត",english:"Sophat",author:"រីម គីន",category:"novel",price:6.00,oldPrice:null,bestseller:false,newArrival:true,color:"#315c4b",badge:"NEW",image:"image14.png"},
  {id:5,title:"ប្រជុំរឿងព្រេងខ្មែរ ភាគ ១",english:"Khmer Folktales Vol. 1",author:"ក្រុមអ្នកនិពន្ធ",category:"folktale",price:8.00,oldPrice:10.00,bestseller:true,newArrival:false,color:"#9a762d",badge:"-20%",image:"image2.png"},
  {id:6,title:"ប្រជុំរឿងព្រេងខ្មែរ ភាគ ២",english:"Khmer Folktales Vol. 2",author:"ក្រុមអ្នកនិពន្ធ",category:"folktale",price:8.00,oldPrice:null,bestseller:false,newArrival:true,color:"#426b59",badge:"NEW",image:"image12.png"},
  {id:7,title:"ប្រជុំរឿងព្រេងខ្មែរ ភាគ ៣",english:"Khmer Folktales Vol. 3",author:"ក្រុមអ្នកនិពន្ធ",category:"folktale",price:8.50,oldPrice:null,bestseller:false,newArrival:false,color:"#6a526d",badge:"POPULAR",image:"image13.png"},
  {id:8,title:"ធនញ្ជ័យ",english:"Thon Chey",author:"រឿងព្រេងប្រជាប្រិយ",category:"folktale",price:4.50,oldPrice:5.50,bestseller:true,newArrival:false,color:"#52724c",badge:"-18%",image:"image6.png"},
  {id:9,title:"រាមកេរ្តិ៍ខ្មែរ",english:"Reamker",author:"ក្រុមអ្នកប្រាជ្ញ",category:"folktale",price:9.50,oldPrice:null,bestseller:true,newArrival:true,color:"#9a4c2e",badge:"NEW",image:"image17.png"},
  {id:10,title:"រឿងកាកី",english:"Kakey",author:"អក្សរសិល្ប៍ខ្មែរ",category:"folktale",price:5.00,oldPrice:null,bestseller:false,newArrival:false,color:"#6d3f54",badge:"",image:"image22.png"},
  {id:11,title:"ចៅស្រទបចេក",english:"Chao Sratob Chek",author:"រឿងនិទានខ្មែរ",category:"folktale",price:4.00,oldPrice:5.00,bestseller:false,newArrival:false,color:"#3f6970",badge:"-20%",image:"image29.png"},
  {id:12,title:"ព្រះថោងនាងនាគ",english:"Preah Thong Neang Neak",author:"រឿងព្រេងខ្មែរ",category:"folktale",price:5.50,oldPrice:null,bestseller:false,newArrival:true,color:"#80603a",badge:"NEW",image:"image30.png"},
  {id:13,title:"ប្រវត្តិសាស្ត្រខ្មែរ សម័យអង្គរ",english:"Khmer History: Angkor",author:"ត្រឹង ងា",category:"history",price:9.50,oldPrice:null,bestseller:true,newArrival:false,color:"#a16b31",badge:"POPULAR",image:"image5.png"},
  {id:14,title:"ប្រវត្តិសាស្ត្រខ្មែរ",english:"History of Cambodia",author:"ត្រឹង ងា",category:"history",price:8.50,oldPrice:10.00,bestseller:false,newArrival:true,color:"#435b49",badge:"-15%",image:"image5.png"},
  {id:15,title:"អរិយធម៌អង្គរ",english:"Angkor Civilization",author:"អ្នកស្រាវជ្រាវ",category:"history",price:10.00,oldPrice:null,bestseller:false,newArrival:false,color:"#8a633c",badge:"",image:"image8.png"},
  {id:16,title:"ព្រះរាជាណាចក្រកម្ពុជា",english:"Kingdom of Cambodia",author:"ក្រុមអ្នកនិពន្ធ",category:"history",price:7.50,oldPrice:null,bestseller:false,newArrival:false,color:"#405d73",badge:"",image:"images/kingdom-cambodia.jpg"},
  {id:17,title:"ច្បាប់ក្រមង៉ុយ",english:"Chbab Krom Ngoy",author:"ក្រមង៉ុយ",category:"history",price:4.50,oldPrice:6.00,bestseller:true,newArrival:false,color:"#79513d",badge:"-25%",image:"image20.png"},
  {id:18,title:"ព្រះបាទជ័យវរ្ម័នទី៧",english:"King Jayavarman VII",author:"អ្នកស្រាវជ្រាវ",category:"history",price:8.00,oldPrice:null,bestseller:false,newArrival:true,color:"#516a5a",badge:"NEW",image:"imageC.png"},
  {id:19,title:"រឿងនិទានមុនចូលគេង",english:"Bedtime Stories",author:"ក្រុមអ្នកនិពន្ធ",category:"kids",price:4.50,oldPrice:null,bestseller:true,newArrival:true,color:"#557da0",badge:"NEW",image:"imageD.png"},
  {id:20,title:"ពិភពសត្វតូចៗ",english:"Little Animal World",author:"អ្នកនិពន្ធកុមារ",category:"kids",price:5.00,oldPrice:6.50,bestseller:false,newArrival:false,color:"#4d8a70",badge:"-23%",image:"images/animal-world.jpg"},
  {id:21,title:"រៀនអក្សរខ្មែរដំបូង",english:"My First Khmer Letters",author:"ក្រុមអប់រំ",category:"kids",price:3.50,oldPrice:null,bestseller:false,newArrival:true,color:"#c17b37",badge:"NEW",image:"images/khmer-letters.jpg"},
  {id:22,title:"គណិតវិទ្យាសប្បាយ",english:"Fun Mathematics",author:"ក្រុមអប់រំ",category:"kids",price:5.50,oldPrice:null,bestseller:false,newArrival:false,color:"#547c91",badge:"",image:"images/fun-math.jpg"},
  {id:23,title:"រឿងនិទានសីលធម៌",english:"Moral Stories for Kids",author:"ក្រុមអ្នកនិពន្ធ",category:"kids",price:4.00,oldPrice:5.00,bestseller:true,newArrival:false,color:"#98734a",badge:"-20%",image:"images/moral-stories.jpg"},
  {id:24,title:"សៀវភៅគំនូរពណ៌",english:"Coloring Book",author:"ក្រុមគំនូរ",category:"kids",price:3.00,oldPrice:null,bestseller:false,newArrival:true,color:"#a75b59",badge:"NEW",image:"images/coloring-book.jpg"},
  {id:25,title:"កំណាព្យខ្មែរ",english:"Khmer Poetry",author:"កវីខ្មែរ",category:"novel",price:5.00,oldPrice:null,bestseller:false,newArrival:false,color:"#64537e",badge:"",image:"images/khmer-poetry.jpg"},
  {id:26,title:"អក្សរសិល្ប៍ខ្មែរបុរាណ",english:"Classic Khmer Literature",author:"ក្រុមអ្នកនិពន្ធ",category:"novel",price:7.50,oldPrice:9.00,bestseller:true,newArrival:false,color:"#8a4938",badge:"-17%",image:"images/classic-lit.jpg"},
  {id:27,title:"ជីវិត និងក្តីស្រមៃ",english:"Life and Dreams",author:"អ្នកនិពន្ធខ្មែរ",category:"novel",price:6.50,oldPrice:null,bestseller:false,newArrival:true,color:"#426d69",badge:"NEW",image:"images/life-dreams.jpg"},
  {id:28,title:"ដំណើរផ្សងព្រេង",english:"The Adventure",author:"អ្នកនិពន្ធខ្មែរ",category:"novel",price:6.00,oldPrice:null,bestseller:false,newArrival:false,color:"#9a783d",badge:"",image:"images/the-adventure.jpg"},
  {id:29,title:"រឿងព្រេងអំពីនាគ",english:"Legends of the Naga",author:"រឿងនិទានខ្មែរ",category:"folktale",price:5.50,oldPrice:7.00,bestseller:false,newArrival:true,color:"#386b70",badge:"-21%",image:"images/naga-legends.jpg"},
  {id:30,title:"មរតកវប្បធម៌ខ្មែរ",english:"Khmer Cultural Heritage",author:"ក្រុមអ្នកស្រាវជ្រាវ",category:"history",price:8.50,oldPrice:null,bestseller:false,newArrival:false,color:"#8a613c",badge:"",image:"images/cultural-heritage.jpg"}
];

const categoryNames = {
  novel: "ប្រលោមលោក",
  folktale: "រឿងព្រេងខ្មែរ",
  history: "ប្រវត្តិសាស្ត្រ",
  kids: "កុមារ និងអប់រំ"
};

let selectedCategory = "all", cart = JSON.parse(localStorage.getItem("morakotCart") || "[]");
const $ = id => document.getElementById(id);
const money = n => "$" + n.toFixed(2);

function bookCard(book) {
  const badge = book.badge ? `<span class="book-badge ${book.oldPrice ? 'sale' : ''}">${book.badge}</span>` : "";
  
  // បង្ហាញរូបភាពបើមាន ហើយបើរករូបមិនឃើញ វានឹងបង្ហាញក្របពណ៌ដើមដោយស្វ័យប្រវត្តិ
  const cover = book.image 
    ? `<div class="book-cover" style="background:linear-gradient(145deg,${book.color},#172f28); padding:0; overflow:hidden;">
         <img src="${book.image}" alt="${book.title}" style="width:100%; height:100%; object-fit:cover; display:block;"
              onerror="this.parentElement.style.padding=''; this.parentElement.innerHTML='<span class=\\'cover-kicker\\'>MORAKOT BOOK SHOP</span><strong class=\\'cover-title\\'>${book.title}</strong><span class=\\'cover-author\\'>${book.author}</span>'">
       </div>`
    : `<div class="book-cover" style="background:linear-gradient(145deg,${book.color},#172f28)">
         <span class="cover-kicker">MORAKOT BOOK SHOP</span>
         <strong class="cover-title">${book.title}</strong>
         <span class="cover-author">${book.author}</span>
       </div>`;

  return `<article class="book-card">${badge}${cover}<div class="book-meta"><small>${categoryNames[book.category]}</small><h3>${book.title}</h3><p>${book.english} · ${book.author}</p><div class="book-bottom"><div><span class="price">${money(book.price)}</span>${book.oldPrice ? `<span class="old-price">${money(book.oldPrice)}</span>` : ""}</div><button class="add-btn" onclick="addToCart(${book.id})">＋ បន្ថែម</button></div></div></article>`;
}

function renderGrid(target, list) {
  $(target).innerHTML = list.map(bookCard).join("");
}

function renderAll() {
  let list = books.filter(b => (selectedCategory === "all" || b.category === selectedCategory));
  const q = $("searchInput").value.trim().toLowerCase();
  if (q) list = list.filter(b => (b.title + " " + b.english + " " + b.author).toLowerCase().includes(q));
  const sort = $("sortSelect").value;
  if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  if (sort === "title") list.sort((a, b) => a.english.localeCompare(b.english));
  renderGrid("allBooksGrid", list);
  $("emptyState").hidden = list.length > 0;
}

function selectCategory(cat) {
  selectedCategory = cat;
  document.querySelectorAll(".category-chip").forEach(btn => btn.classList.toggle("selected", btn.dataset.category === cat));
  renderAll();
  $("books").scrollIntoView({ behavior: "smooth" });
}

function addToCart(id) {
  const found = cart.find(x => x.id === id);
  if (found) found.qty++;
  else cart.push({ id, qty: 1 });
  saveCart();
  showToast("បានបន្ថែមសៀវភៅទៅក្នុងកន្ត្រក!");
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart();
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart();
}

function saveCart() {
  localStorage.setItem("morakotCart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  $("cartCount").textContent = cart.reduce((n, x) => n + x.qty, 0);
  $("cartItems").innerHTML = cart.length ? cart.map(item => {
    const b = books.find(x => x.id === item.id);
    const thumb = b.image 
      ? `<img src="${b.image}" alt="${b.title}" style="width:100%; height:100%; object-fit:cover; border-radius:inherit;" onerror="this.outerHTML='📖'">` 
      : `📖`;
    return `<div class="cart-line"><div class="cart-thumb" style="background:linear-gradient(145deg,${b.color},#17382b); overflow:hidden;">${thumb}</div><div><h4>${b.title}</h4><small>${money(b.price)}</small><div class="qty-controls"><button onclick="changeQty(${b.id},-1)">−</button><span>${item.qty}</span><button onclick="changeQty(${b.id},1)">+</button></div></div><button class="remove-item" onclick="removeItem(${b.id})" aria-label="Remove item">×</button></div>`;
  }).join("") : `<p class="cart-empty">កន្ត្រករបស់អ្នកនៅទទេ 📚</p>`;
  const total = cart.reduce((sum, item) => sum + books.find(b => b.id === item.id).price * item.qty, 0);
  $("cartTotal").textContent = money(total);
}

function openCart() {
  $("cartDrawer").classList.add("open");
  $("drawerOverlay").classList.add("show");
  $("cartDrawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("drawerOverlay").classList.remove("show");
  $("cartDrawer").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

let toastTimer;
function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2300);
}

document.querySelectorAll(".category-chip").forEach(btn => btn.addEventListener("click", () => selectCategory(btn.dataset.category)));
$("searchInput").addEventListener("input", renderAll);
$("sortSelect").addEventListener("change", renderAll);
$("cartOpen").addEventListener("click", openCart);
$("cartClose").addEventListener("click", closeCart);
$("drawerOverlay").addEventListener("click", closeCart);
$("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast("សូមបន្ថែមសៀវភៅជាមុនសិន។");
    return;
  }
  showToast("សូមអរគុណ! នេះជាគំរូបញ្ជាទិញ Front-end។");
});
$("menuToggle").addEventListener("click", () => $("navLinks").classList.toggle("show"));
document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => $("navLinks").classList.remove("show")));

renderGrid("newArrivalsGrid", books.filter(b => b.newArrival).slice(0, 4));
renderGrid("bestsellersGrid", books.filter(b => b.bestseller).slice(0, 5));
renderGrid("discountGrid", books.filter(b => b.oldPrice).slice(0, 5));
renderAll();
renderCart();
