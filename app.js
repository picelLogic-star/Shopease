function formatPKR(amount) {
  const num = Number(amount) || 0;
  return `PKR ${num.toLocaleString("en-PK")}`;
}

function createProductPlaceholder(title = "ShopEase", category = "Collection") {
  const safeTitle = String(title).replace(/[&<>'"]/g, "").slice(0, 28);
  const safeCat = String(category).replace(/[&<>'"]/g, "").toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f6f1eb"/>
          <stop offset="100%" stop-color="#e7dcd0"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#g)"/>
      <rect x="44" y="44" width="512" height="512" rx="24" fill="none" stroke="#b8926a" stroke-opacity="0.35" stroke-width="2"/>
      <text x="300" y="275" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="3" fill="#9e7a55">${safeCat}</text>
      <text x="300" y="318" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#1c1c1e">${safeTitle}</text>
      <text x="300" y="356" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#636366">ShopEase Pakistan</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function applySafeImage(imgEl, src, title = "ShopEase", category = "Collection") {
  imgEl.alt = title;
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = createProductPlaceholder(title, category);
  };
  imgEl.src = src || createProductPlaceholder(title, category);
}

function showToast(message) {
  let toast = document.getElementById("shopease-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "shopease-toast";
    toast.style.cssText = "position:fixed; bottom:24px; right:24px; background:#121212; color:#fff; padding:12px 20px; border-radius:10px; font-size:13px; font-weight:600; z-index:9999; box-shadow:0 8px 24px rgba(0,0,0,0.2); transition:opacity 0.25s;";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = "1";
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = "0";
  }, 2400);
}

function getCurrentUser() {
  try {
    const user = JSON.parse(localStorage.getItem("shopEaseUser"));
    return user && user.isLoggedIn ? user : null;
  } catch {
    return null;
  }
}

function getCart() {
  try {
    const raw = JSON.parse(localStorage.getItem("shopEaseCart"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("shopEaseCart", JSON.stringify(cart));
  syncCartBadge();
  renderDrawerCart();
}

function getWishlist() {
  try {
    const raw = JSON.parse(localStorage.getItem("shopEaseWishlist"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function toggleWishlist(productId) {
  const list = getWishlist();
  const idx = list.indexOf(productId);
  if (idx > -1) {
    list.splice(idx, 1);
    showToast("Removed from Wishlist");
  } else {
    list.push(productId);
    showToast("Saved to Wishlist ❤️");
  }
  localStorage.setItem("shopEaseWishlist", JSON.stringify(list));
  return list.includes(productId);
}

function getOrderHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem("shopEaseOrders"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveOrderRecord(order) {
  const orders = getOrderHistory();
  orders.unshift(order);
  localStorage.setItem("shopEaseOrders", JSON.stringify(orders));
}

function getCartItemCount(cart = getCart()) {
  return cart.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
}

function getCartSubtotal(cart = getCart()) {
  return cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1), 0);
}

function syncCartBadge() {
  const count = getCartItemCount();
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = String(count);
  });
}

function syncUserBadge() {
  const user = getCurrentUser();
  document.querySelectorAll("[data-user-label]").forEach((el) => {
    el.textContent = user ? `✓ ${user.name}` : "";
  });
}

function openAuthGuard() {
  const modal = document.getElementById("auth-guard-modal");
  const overlay = document.getElementById("site-overlay");
  if (modal) modal.classList.add("visible");
  if (overlay) overlay.classList.add("active");
}

function closeSiteOverlays() {
  const modal = document.getElementById("auth-guard-modal");
  const drawer = document.getElementById("cart-sidebar");
  const overlay = document.getElementById("site-overlay");
  if (modal) modal.classList.remove("visible");
  if (drawer) drawer.classList.remove("active");
  if (overlay) overlay.classList.remove("active");
}

function toggleCartDrawer(forceOpen = false) {
  const drawer = document.getElementById("cart-sidebar");
  const overlay = document.getElementById("site-overlay");
  if (!drawer) {
    window.location.href = "cart.html";
    return;
  }
  if (forceOpen) {
    drawer.classList.add("active");
    if (overlay) overlay.classList.add("active");
  } else {
    const isOpening = !drawer.classList.contains("active");
    drawer.classList.toggle("active");
    if (overlay) overlay.classList.toggle("active", isOpening);
  }
}

function addProductToCart(productId, qty = 1) {
  const user = getCurrentUser();
  if (!user) {
    openAuthGuard();
    return false;
  }

  const product = SHOP_CATALOG.find((p) => p.id === productId);
  if (!product) return false;

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty = (Number(existing.qty) || 1) + qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image,
      qty
    });
  }

  saveCart(cart);
  toggleCartDrawer(true);
  showToast(`Added "${product.name}" to Bag`);
  return true;
}

function removeDrawerItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function renderDrawerCart() {
  const listEl = document.getElementById("drawer-cart-items");
  const totalEl = document.getElementById("drawer-cart-total");
  if (!listEl) return;

  const cart = getCart();
  listEl.innerHTML = "";

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.style.cssText = "color:#636366; font-size:14px; text-align:center; padding:30px 0;";
    empty.textContent = "Your bag is currently empty.";
    listEl.appendChild(empty);
  } else {
    cart.forEach((item, index) => {
      const qty = Number(item.qty) || 1;
      const row = document.createElement("div");
      row.style.cssText = "display:flex; gap:12px; align-items:center; padding:12px 0; border-bottom:1px solid #e5e5ea;";

      const img = document.createElement("img");
      applySafeImage(img, item.image, item.name, item.category);
      img.style.cssText = "width:54px; height:54px; object-fit:cover; border-radius:8px; background:#f5f5f7;";

      const info = document.createElement("div");
      info.style.flexGrow = "1";

      const title = document.createElement("h4");
      title.style.cssText = "font-size:13px; font-weight:600; margin-bottom:2px;";
      title.textContent = `${item.name} × ${qty}`;

      const price = document.createElement("p");
      price.style.cssText = "font-size:13px; color:#b8926a; font-weight:600;";
      price.textContent = formatPKR(item.price * qty);

      info.append(title, price);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.textContent = "✕";
      removeBtn.style.cssText = "background:none; border:none; color:#c94a4a; cursor:pointer; font-size:14px; padding:4px;";
      removeBtn.addEventListener("click", () => removeDrawerItem(index));

      row.append(img, info, removeBtn);
      listEl.appendChild(row);
    });
  }

  if (totalEl) {
    totalEl.textContent = formatPKR(getCartSubtotal(cart));
  }
}

function goToProductDetails(productId) {
  localStorage.setItem("selectedProductId", String(productId));
  window.location.href = "product_details.html";
}

document.addEventListener("DOMContentLoaded", () => {
  syncCartBadge();
  syncUserBadge();
  renderDrawerCart();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSiteOverlays();
  }
});