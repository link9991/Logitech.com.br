const PIX_KEY = "f49256fd-5638-44a9-a61c-ff941cc1d935";

const products = [
  {
    id: 1,
    name: "MX Mechanical",
    category: "teclado",
    categoryLabel: "Teclado premium",
    price: 899.90,
    tag: "Destaque",
    description: "Teclado mecânico sem fio, baixo perfil e iluminação inteligente.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=90"
  },
  {
    id: 2,
    name: "G915 LIGHTSPEED",
    category: "teclado",
    categoryLabel: "Teclado gamer",
    price: 1299.90,
    tag: "Pro",
    description: "Performance sem fio profissional com switches mecânicos de baixo perfil.",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=90"
  },
  {
    id: 3,
    name: "MX Keys S",
    category: "teclado",
    categoryLabel: "Teclado produtividade",
    price: 699.90,
    tag: "Office",
    description: "Teclas silenciosas, digitação confortável e conexão com múltiplos dispositivos.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=90"
  },
  {
    id: 4,
    name: "MX Master 3S",
    category: "mouse",
    categoryLabel: "Mouse produtividade",
    price: 599.90,
    tag: "Best seller",
    description: "Precisão avançada, rolagem ultrarrápida e conforto para longas jornadas.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=90"
  },
  {
    id: 5,
    name: "PRO X SUPERLIGHT 2",
    category: "mouse",
    categoryLabel: "Mouse gamer",
    price: 899.90,
    tag: "Competitivo",
    description: "Mouse ultraleve com sensor HERO 2 e resposta para jogos competitivos.",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=90"
  },
  {
    id: 6,
    name: "G502 X PLUS",
    category: "mouse",
    categoryLabel: "Mouse gamer",
    price: 949.90,
    tag: "RGB",
    description: "Design ergonômico, iluminação RGB e diversos botões programáveis.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=90"
  },
  {
    id: 7,
    name: "Yeti Blue",
    category: "microfone",
    categoryLabel: "Microfone USB",
    price: 749.90,
    tag: "Creator",
    description: "Áudio cristalino para streaming, podcasts, reuniões e criação de conteúdo.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=90"
  },
  {
    id: 8,
    name: "Yeti X",
    category: "microfone",
    categoryLabel: "Microfone profissional",
    price: 999.90,
    tag: "Studio",
    description: "Controle avançado de ganho e monitoramento para gravações profissionais.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=90"
  },
  {
    id: 9,
    name: "G435 LIGHTSPEED",
    category: "microfone",
    categoryLabel: "Headset gamer",
    price: 499.90,
    tag: "Wireless",
    description: "Headset leve com conexão sem fio, microfones integrados e som imersivo.",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=90"
  }
];

let cart = JSON.parse(localStorage.getItem("logitechCart") || "[]");
let orders = JSON.parse(localStorage.getItem("logitechOrders") || "[]");
let currentFilter = "todos";
let searchTerm = "";

const productsGrid = document.getElementById("productsGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutTotal = document.getElementById("checkoutTotal");
const pixTotal = document.getElementById("pixTotal");
const overlay = document.getElementById("overlay");
const checkoutModal = document.getElementById("checkoutModal");
const ordersModal = document.getElementById("ordersModal");
const toast = document.getElementById("toast");

function formatMoney(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function saveCart() {
  localStorage.setItem("logitechCart", JSON.stringify(cart));
}

function saveOrders() {
  localStorage.setItem("logitechOrders", JSON.stringify(orders));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function renderProducts() {
  const filteredProducts = products.filter(product => {
    const matchesFilter =
      currentFilter === "todos" ||
      product.category === currentFilter;

    const text =
      `${product.name} ${product.categoryLabel} ${product.description}`.toLowerCase();

    const matchesSearch = text.includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  if (!filteredProducts.length) {
    productsGrid.innerHTML = `
      <div class="empty-orders">
        Nenhum produto encontrado.
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <span class="product-tag">${product.tag}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>

      <div class="product-info">
        <div class="product-category">${product.categoryLabel}</div>
        <h3>${product.name}</h3>

        <p class="product-description">
          ${product.description}
        </p>

        <div class="product-bottom">
          <strong class="product-price">${formatMoney(product.price)}</strong>

          <button class="add-button" onclick="addToCart(${product.id})">
            Adicionar
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

function getCartQuantity() {
  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  const existingProduct = cart.find(item => item.id === productId);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  openCart();
  showToast(`${product.name} foi adicionado ao carrinho.`);
}

function decreaseQuantity(productId) {
  const item = cart.find(product => product.id === productId);

  if (!item) return;

  item.quantity--;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== productId);
  }

  saveCart();
  renderCart();
}

function increaseQuantity(productId) {
  const item = cart.find(product => product.id === productId);

  if (!item) return;

  item.quantity++;
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
  showToast("Produto removido do carrinho.");
}

function renderCart() {
  cartCount.textContent = getCartQuantity();
  cartTotal.textContent = formatMoney(getCartTotal());

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        Seu carrinho está vazio.<br>
        Adicione um produto para começar.
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">

      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${formatMoney(item.price * item.quantity)}</span>

        <div class="quantity-controls">
          <button onclick="decreaseQuantity(${item.id})">−</button>
          <span>${item.quantity}</span>
          <button onclick="increaseQuantity(${item.id})">+</button>
        </div>
      </div>

      <button class="remove-item" onclick="removeFromCart(${item.id})">
        Remover
      </button>
    </div>
  `).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
  document.body.classList.remove("no-scroll");
}

function openCheckout() {
  if (!cart.length) {
    showToast("Adicione pelo menos um produto ao carrinho.");
    return;
  }

  const total = getCartTotal();

  checkoutTotal.textContent = formatMoney(total);
  pixTotal.textContent = formatMoney(total);

  closeCart();
  checkoutModal.classList.add("show");
  document.body.classList.add("no-scroll");
}

function closeCheckoutModal() {
  checkoutModal.classList.remove("show");
  document.body.classList.remove("no-scroll");
}

function openOrders() {
  closeCart();
  renderOrders();
  ordersModal.classList.add("show");
  document.body.classList.add("no-scroll");
}

function closeOrders() {
  ordersModal.classList.remove("show");
  document.body.classList.remove("no-scroll");
}

function renderOrders() {
  const ordersList = document.getElementById("ordersList");

  if (!orders.length) {
    ordersList.innerHTML = `
      <div class="empty-orders">
        Você ainda não realizou nenhum pedido.
      </div>
    `;
    return;
  }

  ordersList.innerHTML = orders.map(order => `
    <article class="order-card">
      <div class="order-top">
        <span class="order-id">${order.id}</span>
        <span class="order-status">${order.status}</span>
      </div>

      <p>
        ${order.products.map(product => `
          ${product.name} × ${product.quantity}
        `).join("<br>")}
      </p>

      <p style="margin-top: 10px;">
        Pedido realizado em: ${order.date}<br>
        Comprovante: ${order.receiptName}<br>
        Entrega: ${order.deliveryStatus}
      </p>

      <strong class="order-total">
        ${formatMoney(order.total)}
      </strong>
    </article>
  `).join("");
}

function copyPixKey() {
  navigator.clipboard.writeText(PIX_KEY)
    .then(() => showToast("Chave PIX copiada."))
    .catch(() => showToast("Não foi possível copiar automaticamente."));
}

function handleReceipt(event) {
  const file = event.target.files[0];

  if (!file) return;

  const maxSize = 10 * 1024 * 1024;

  if (file.size > maxSize) {
    showToast("O comprovante deve ter no máximo 10 MB.");
    event.target.value = "";
    return;
  }

  document.getElementById("uploadTitle").textContent =
    "Comprovante selecionado";

  document.getElementById("uploadDescription").textContent =
    file.name;

  document.getElementById("receiptPreview").textContent =
    `✓ Arquivo pronto para envio: ${file.name}`;
}

function createOrder(event) {
  event.preventDefault();

  const receipt = document.getElementById("pixReceipt").files[0];

  if (!receipt) {
    showToast("Envie o comprovante PIX.");
    return;
  }

  const total = getCartTotal();

  const order = {
    id: "LG-" + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleString("pt-BR"),
    customer: {
      name: document.getElementById("customerName").value,
      email: document.getElementById("customerEmail").value,
      phone: document.getElementById("customerPhone").value,
      cpf: document.getElementById("customerCpf").value,
      address: document.getElementById("customerAddress").value
    },
    products: cart.map(item => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity
    })),
    total,
    receiptName: receipt.name,
    status: "Comprovante recebido",
    deliveryStatus: "Aguardando confirmação do pagamento"
  };

  orders.unshift(order);
  saveOrders();

  cart = [];
  saveCart();
  renderCart();

  closeCheckoutModal();
  document.getElementById("checkoutForm").reset();

  document.getElementById("uploadTitle").textContent =
    "Enviar comprovante PIX";

  document.getElementById("uploadDescription").textContent =
    "JPG, PNG ou PDF — tamanho máximo de 10 MB";

  document.getElementById("receiptPreview").textContent = "";

  showToast(`Pedido ${order.id} recebido para análise.`);

  setTimeout(() => {
    openOrders();
  }, 700);
}

function openMobileMenu() {
  document.getElementById("mobileMenu").classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeMobileMenu() {
  document.getElementById("mobileMenu").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);

document.getElementById("checkoutButton").addEventListener("click", openCheckout);
document.getElementById("closeCheckout").addEventListener("click", closeCheckoutModal);
document.getElementById("closeOrders").addEventListener("click", closeOrders);

document.getElementById("ordersButton").addEventListener("click", openOrders);
document.getElementById("mobileOrdersButton").addEventListener("click", () => {
  closeMobileMenu();
  openOrders();
});

document.getElementById("footerOrdersButton").addEventListener("click", event => {
  event.preventDefault();
  openOrders();
});

document.getElementById("copyPix").addEventListener("click", copyPixKey);
document.getElementById("pixReceipt").addEventListener("change", handleReceipt);
document.getElementById("checkoutForm").addEventListener("submit", createOrder);

document.getElementById("menuButton").addEventListener("click", openMobileMenu);
document.getElementById("closeMenu").addEventListener("click", closeMobileMenu);

document.querySelectorAll(".mobile-menu a").forEach(link => {
  link.addEventListener("click", closeMobileMenu);
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderProducts();
  });
});

document.getElementById("searchInput").addEventListener("input", event => {
  searchTerm = event.target.value;
  renderProducts();
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: .12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

renderProducts();
renderCart();
