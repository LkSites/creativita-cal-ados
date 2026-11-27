// Número oficial do WhatsApp da Creatività Calçados
const WHATSAPP_NUMBER = "5511999996666";

// Catálogo de Calçados Creatività
const products = [
  {
    id: 1,
    name: "Sandália Tiras Entrelaçadas Salto Bloco Café",
    category: "sandalias",
    tone: "Caramelo & Café",
    price: 219.9,
    badge: "Versátil",
    sizes: ["34", "35", "36", "37", "38", "39"],
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    description: "Sandália com tiras estruturadas em tom café e salto bloco estável. Ideal para compor looks do dia a dia ou produções com alfaiataria."
  },
  {
    id: 2,
    name: "Sandália Salto Bloco Detalhe Dourado Caramelo",
    category: "sandalias",
    tone: "Caramelo & Café",
    price: 239.9,
    badge: "Destaque",
    sizes: ["34", "35", "36", "37", "38", "39"],
    image: "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?auto=format&fit=crop&w=800&q=80",
    description: "Design elegante em tom caramelo com aplicação metálica dourada e palmilha macia para longas horas de uso."
  },
  {
    id: 3,
    name: "Tênis Casual Knit Areia & Solado Conforto",
    category: "tenis",
    tone: "Off-White & Bege",
    price: 199.9,
    badge: "Conforto",
    sizes: ["34", "35", "36", "37", "38", "39"],
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=800&q=80",
    description: "Calçado slip-on em malha respirável tom areia com solado leve e flexível, perfeito para a rotina corrida."
  },
  {
    id: 4,
    name: "Tênis Esportivo Casual Lilás, Creme & Caramelo",
    category: "tenis",
    tone: "Pastel & Dourado",
    price: 229.9,
    badge: "Novo",
    sizes: ["34", "35", "36", "37", "38", "39"],
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    description: "Tênis moderno com recortes suaves em tons pastel e bege, trazendo leveza e personalidade para looks casuais."
  },
  {
    id: 5,
    name: "Tênis Casual Preto Clássico Dia a Dia",
    category: "tenis",
    tone: "Preto & Neutros",
    price: 189.9,
    badge: "Essencial",
    sizes: ["34", "35", "36", "37", "38", "39"],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description: "Modelo versátil em tom preto para quem busca praticidade, estabilidade e um básico que combina com tudo."
  },
  {
    id: 6,
    name: "Loafer Clássico Caramelo Salto Baixo",
    category: "loafers",
    tone: "Caramelo & Café",
    price: 209.9,
    badge: "O Básico Rende",
    sizes: ["34", "35", "36", "37", "38", "39"],
    image: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=800&q=80",
    description: "Loafer atemporal com acabamento refinado e ajuste confortável para acompanhar diferentes ocasiões da semana."
  }
];

// Estado
let currentCategory = "todos";
let currentTone = "todos";
let searchQuery = "";
let selectedSizes = {};
let cart = [];

// Elementos DOM
const productsGrid = document.getElementById("productsGrid");
const categoryTabs = document.getElementById("categoryTabs");
const toneSelect = document.getElementById("toneSelect");
const searchInput = document.getElementById("searchInput");
const cartBadge = document.getElementById("cartBadge");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotalValue = document.getElementById("cartTotalValue");
const cartInstallmentText = document.getElementById("cartInstallmentText");

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function showToast(message) {
  const toast = document.getElementById("toastNotification");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

// Renderizar Vitrine
function renderProducts() {
  const filtered = products.filter((item) => {
    const matchCategory = currentCategory === "todos" || item.category === currentCategory;
    const matchTone = currentTone === "todos" || item.tone === currentTone;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.tone.toLowerCase().includes(searchQuery) ||
      item.description.toLowerCase().includes(searchQuery);

    return matchCategory && matchTone && matchSearch;
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px; color: var(--text-muted);">
        <p style="font-size: 1.05rem; margin-bottom: 14px;">Nenhum calçado encontrado com esses filtros.</p>
        <button class="btn btn-primary" onclick="resetFilters()">Limpar Filtros</button>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filtered
    .map((product) => {
      const installment = formatBRL(product.price / 6);
      const currentSize = selectedSizes[product.id] || "37";
      if (!selectedSizes[product.id]) selectedSizes[product.id] = currentSize;

      const sizesHTML = `
        <div class="size-selector">
          ${product.sizes
            .map(
              (size) => `
            <button
              type="button"
              class="size-chip ${currentSize === size ? "selected" : ""}"
              onclick="selectSize(${product.id}, '${size}')"
            >${size}</button>
          `
            )
            .join("")}
        </div>
      `;

      return `
        <article class="product-card">
          <div class="product-img-wrap" onclick="openProductModal(${product.id})">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
          </div>
          <div class="product-info">
            <span class="product-tone">${product.tone}</span>
            <h3 class="product-title" onclick="openProductModal(${product.id})">${product.name}</h3>
            <div class="product-price-row">
              <span class="product-price">${formatBRL(product.price)}</span>
              <span class="product-installments">ou 6x de ${installment} sem juros</span>
            </div>
            ${sizesHTML}
            <button type="button" class="add-to-cart-btn" onclick="addToCart(${product.id})">
              <i data-lucide="shopping-bag" style="width:16px;height:16px;"></i>
              Adicionar à Sacola
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  lucide.createIcons();
}

window.selectSize = function (productId, size) {
  selectedSizes[productId] = size;
  renderProducts();
};

window.resetFilters = function () {
  currentCategory = "todos";
  currentTone = "todos";
  searchQuery = "";
  toneSelect.value = "todos";
  searchInput.value = "";
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === "todos");
  });
  renderProducts();
};

// Sacola
window.addToCart = function (productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const size = selectedSizes[product.id] || "37";
  const existingIndex = cart.findIndex((item) => item.id === productId && item.size === size);

  if (existingIndex > -1) {
    cart[existingIndex].qty += 1;
  } else {
    cart.push({ ...product, size, qty: 1 });
  }

  updateCartUI();
  showToast(`"${product.name}" (Tam. ${size}) adicionado à sacola!`);
};

function updateCartUI() {
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  cartBadge.textContent = totalItems;
  cartTotalValue.textContent = formatBRL(totalPrice);
  cartInstallmentText.textContent =
    totalPrice > 0
      ? `ou até 6x de ${formatBRL(totalPrice / 6)} sem juros`
      : "ou até 6x sem juros no cartão";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <p>Sua sacola está vazia.</p>
        <p style="font-size:0.82rem; margin-top:6px;">Escolha suas sandálias, tênis ou loafers na loja!</p>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-meta">${item.tone} • Tam: <strong>${item.size}</strong></div>
          <div class="cart-item-actions">
            <div class="qty-controls">
              <button type="button" onclick="changeQty(${index}, -1)">-</button>
              <span>${item.qty}</span>
              <button type="button" onclick="changeQty(${index}, 1)">+</button>
            </div>
            <strong>${formatBRL(item.price * item.qty)}</strong>
            <button type="button" class="remove-item-btn" onclick="removeItem(${index})">Remover</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

window.changeQty = function (index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCartUI();
};

window.removeItem = function (index) {
  cart.splice(index, 1);
  updateCartUI();
};

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
}

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.getElementById("checkoutWhatsappBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Adicione pelo menos um calçado à sacola.");
    return;
  }

  let message = "Olá *Creatività Calçados*! Gostaria de fazer o seguinte pedido pelo site:\n\n";
  cart.forEach((item, i) => {
    message += `${i + 1}. *${item.name}*\n   • Numeração: ${item.size} | Qtd: ${item.qty} | Valor: ${formatBRL(item.price * item.qty)}\n`;
  });

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  message += `\n*Subtotal:* ${formatBRL(total)}\nPodem verificar a disponibilidade?`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

// Modal
const modalBackdrop = document.getElementById("productModalBackdrop");
const modalBodyContent = document.getElementById("modalBodyContent");

window.openProductModal = function (productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  modalBodyContent.innerHTML = `
    <div class="modal-img">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="modal-details">
      <span class="product-tone">${product.tone}</span>
      <h2 style="font-family: var(--font-serif); font-size: 1.9rem; margin: 6px 0 12px;">${product.name}</h2>
      <p style="font-size: 1.25rem; font-weight: 700; margin-bottom: 4px;">${formatBRL(product.price)}</p>
      <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 18px;">ou 6x de ${formatBRL(product.price / 6)} sem juros</p>
      <p style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 24px;">${product.description}</p>
      <button type="button" class="btn btn-primary full-width" onclick="addToCart(${product.id}); closeModal();">
        Adicionar à Sacola
      </button>
    </div>
  `;
  modalBackdrop.classList.add("open");
};

window.closeModal = function () {
  modalBackdrop.classList.remove("open");
};

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

// Filtros e Busca
categoryTabs.addEventListener("click", (e) => {
  if (!e.target.classList.contains("tab-btn")) return;
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  e.target.classList.add("active");
  currentCategory = e.target.dataset.category;
  renderProducts();
});

toneSelect.addEventListener("change", (e) => {
  currentTone = e.target.value;
  renderProducts();
});

document.getElementById("searchToggleBtn").addEventListener("click", () => {
  const wrapper = document.getElementById("searchBarWrapper");
  wrapper.classList.toggle("active");
  if (wrapper.classList.contains("active")) searchInput.focus();
});

document.getElementById("closeSearchBtn").addEventListener("click", () => {
  document.getElementById("searchBarWrapper").classList.remove("active");
  searchQuery = "";
  searchInput.value = "";
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderProducts();
});

document.querySelectorAll("[data-filter-link], [data-category-jump]").forEach((el) => {
  el.addEventListener("click", () => {
    const cat = el.dataset.filterLink || el.dataset.categoryJump;
    currentCategory = cat;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === cat);
    });
    renderProducts();
    document.getElementById("loja").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.getElementById("quickContactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const size = document.getElementById("clientSize").value;
  const msg = document.getElementById("clientMessage").value.trim();

  const text = `Olá *Creatività Calçados*! Meu nome é *${name}*.\nNumeração desejada: *${size}*.\n${msg ? `Mensagem: ${msg}` : ""}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

renderProducts();
updateCartUI();
lucide.createIcons();