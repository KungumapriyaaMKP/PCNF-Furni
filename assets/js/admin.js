/* ==========================================================================
   PCNF Admin Panel Logic (Hybrid Production API + Local Storefront Sync)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_PRODUCTS = "pcn-admin-products";
  const STORAGE_SESSION = "pcn-admin-session";
  const STORAGE_ORDERS = "pcn-orders";
  const STORAGE_USERS = "pcn-users";

  const loginView = document.getElementById("loginView");
  const dashboardView = document.getElementById("dashboardView");
  const loginForm = document.getElementById("adminLoginForm");
  const loginError = document.getElementById("loginError");
  const demoAdminBtn = document.getElementById("demoAdminBtn");
  const demoHint = document.getElementById("demoHint");
  const modeBadge = document.getElementById("modeBadge");
  const logoutBtn = document.getElementById("logoutBtn");

  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const productGrid = document.getElementById("productGrid");
  const productCount = document.getElementById("productCount");
  const emptyState = document.getElementById("emptyState");

  const productModal = document.getElementById("productModal");
  const productForm = document.getElementById("productForm");
  const modalTitle = document.getElementById("modalTitle");
  const addProductBtn = document.getElementById("addProductBtn");
  const prodImageInput = document.getElementById("prodImage");
  const prodImagePreviewWrap = document.getElementById("prodImagePreviewWrap");
  const prodImagePreview = document.getElementById("prodImagePreview");

  const inventorySearch = document.getElementById("inventorySearch");
  const stockFilter = document.getElementById("stockFilter");
  const inventoryGrid = document.getElementById("inventoryGrid");
  const inventoryEmpty = document.getElementById("inventoryEmpty");

  const orderSearch = document.getElementById("orderSearch");
  const orderStatusFilter = document.getElementById("orderStatusFilter");
  const orderGrid = document.getElementById("orderGrid");
  const orderEmpty = document.getElementById("orderEmpty");

  const customerSearch = document.getElementById("customerSearch");
  const customerGrid = document.getElementById("customerGrid");
  const customerEmpty = document.getElementById("customerEmpty");

  const deleteModal = document.getElementById("deleteModal");
  const deleteProductName = document.getElementById("deleteProductName");
  const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
  const toastEl = document.getElementById("adminToast");

  let useApi = false;
  let products = [];
  let customers = [];
  let orders = [];
  let pendingDeleteId = null;
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3000);
  }

  async function api(url, options = {}) {
    const res = await fetch(url, {
      credentials: "include",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    const text = await res.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch (_) {}
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPrice(value) {
    const num = Number(value) || 0;
    return "\u20B9" + num.toLocaleString("en-IN");
  }

  function populateCategories() {
    const cats = Array.isArray(window.CATEGORIES) ? window.CATEGORIES : [];
    const prodCat = document.getElementById("prodCategory");
    cats.forEach((c) => {
      const opt1 = document.createElement("option");
      opt1.value = c.id;
      opt1.textContent = c.label;
      categoryFilter.appendChild(opt1);

      const opt2 = document.createElement("option");
      opt2.value = c.id;
      opt2.textContent = c.label;
      prodCat.appendChild(opt2);
    });
  }

  function getCategoryLabel(id) {
    const match = (window.CATEGORIES || []).find((c) => c.id === id);
    return match ? match.label : id;
  }

  function getStockStatus(qty) {
    if (qty <= 0) return { key: "out", label: "Out of Stock" };
    if (qty <= 5) return { key: "low", label: "Low Stock" };
    return { key: "in", label: "In Stock" };
  }

  function getOrderStatusKey(status) {
    const s = String(status || "").toLowerCase();
    if (s.includes("deliver") && !s.includes("out for") && !s.includes("pay on")) return "delivered";
    if (s.includes("cancel")) return "cancelled";
    if (s.includes("out for")) return "transit";
    if (s.includes("process")) return "processing";
    return "confirmed";
  }

  function loadLocalProducts() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_PRODUCTS) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {}
    return (window.PRODUCTS || []).map((p, idx) => ({
      ...p,
      stock: p.stock != null ? p.stock : (idx % 6 === 0 ? 4 : 12)
    }));
  }

  function saveLocalProducts() {
    try {
      localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
    } catch (_) {}
  }

  function loadLocalOrders() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_ORDERS) || "[]");
      if (Array.isArray(list) && list.length) return list.slice().reverse();
    } catch (_) {}
    return [{
      orderId: "PCN-194782",
      status: "Delivered",
      items: [
        { id: "ortho-pro-spring", size: "Queen", qty: 1 },
        { id: "contour-pillow", size: "Contour", qty: 2 }
      ],
      total: 20300,
      discount: 1500,
      coupon: "WELCOME1947",
      customer: {
        name: "Karthik Sundaram",
        phone: "+91 98421 47194",
        address: "42, Great Cotton Road, Shanmugapuram, Thoothukudi 628002",
        payment: "UPI (karthik@okicici)"
      },
      at: new Date(Date.now() - 86400000 * 3).toISOString()
    }];
  }

  function saveLocalOrders() {
    try {
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders.slice().reverse()));
    } catch (_) {}
  }

  function loadLocalCustomers() {
    let list = [];
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_USERS) || "[]");
      if (Array.isArray(stored)) list = stored;
    } catch (_) {}
    const activeUser = (() => {
      try { return JSON.parse(localStorage.getItem("pcn-user") || "null"); } catch (_) { return null; }
    })();
    if (activeUser && !list.some((u) => u.email === activeUser.email && u.phone === activeUser.phone)) {
      list = [activeUser, ...list];
    }
    if (!list.length) {
      list = [{
        id: 1,
        name: "Karthik Sundaram",
        email: "karthik@example.com",
        phone: "+91 98421 47194",
        created_at: new Date(Date.now() - 86400000 * 12).toISOString()
      }];
    }
    return list.map((c, idx) => ({
      id: c.id || idx + 1,
      name: c.name || "Showroom Patron",
      email: c.email || "-",
      phone: c.phone || "-",
      created_at: c.created_at || new Date().toISOString()
    }));
  }

  function updateKPIs() {
    const lowCount = products.filter((p) => Number(p.stock ?? 0) <= 5).length;
    const elP = document.getElementById("kpiProducts");
    const elL = document.getElementById("kpiLowStock");
    const elO = document.getElementById("kpiOrders");
    const elC = document.getElementById("kpiCustomers");
    if (elP) elP.textContent = products.length;
    if (elL) elL.textContent = lowCount;
    if (elO) elO.textContent = orders.length;
    if (elC) elC.textContent = customers.length;
  }

  function renderTable() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;

    const filtered = products.filter((p) => {
      const matchesCat = !cat || p.category === cat;
      const matchesQuery =
        !q ||
        (p.name || "").toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q) ||
        (p.id || "").toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    productCount.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
    emptyState.hidden = filtered.length > 0;

    productGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="admin-card">
        <div class="admin-card-media">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">
          ${p.badge ? `<span class="admin-card-badge">${esc(p.badge)}</span>` : ""}
          ${p.featured ? `<span class="admin-card-featured">#${esc(p.featured)}</span>` : ""}
        </div>
        <div class="admin-card-body">
          <div class="admin-card-meta">${esc(p.brand)} . ${esc(getCategoryLabel(p.category))}</div>
          <h3 class="admin-card-title">${esc(p.name)}</h3>
          <div class="admin-card-id">${esc(p.id)}</div>
          <div class="admin-card-price">${formatPrice(p.price)}</div>
        </div>
        <div class="admin-card-footer">
          <button type="button" class="admin-action-btn" data-edit="${esc(p.id)}">Edit</button>
          <button type="button" class="admin-action-btn danger" data-delete="${esc(p.id)}">Delete</button>
        </div>
      </article>`
      )
      .join("");
    updateKPIs();
  }

  function renderInventory() {
    const q = inventorySearch.value.trim().toLowerCase();
    const statusFilter = stockFilter.value;

    const filtered = products.filter((p) => {
      const qty = Number(p.stock ?? 0);
      const st = getStockStatus(qty).key;
      const matchesStatus = !statusFilter || st === statusFilter;
      const matchesQuery =
        !q ||
        (p.name || "").toLowerCase().includes(q) ||
        (p.id || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });

    inventoryEmpty.hidden = filtered.length > 0;
    inventoryGrid.innerHTML = filtered
      .map((p) => {
        const qty = Number(p.stock ?? 0);
        const st = getStockStatus(qty);
        return `
      <article class="admin-card">
        <div class="admin-card-body">
          <div class="admin-card-meta">${esc(p.brand)} . ${esc(getCategoryLabel(p.category))}</div>
          <h3 class="admin-card-title">${esc(p.name)}</h3>
          <div class="admin-card-id">${esc(p.id)}</div>
          <div style="margin-top:8px;">
            <span class="admin-stock-pill ${st.key}">${st.label}</span>
          </div>
        </div>
        <div class="admin-card-footer">
          <div class="admin-stock-controls">
            <span style="font-size:12px;color:var(--muted);">Stock</span>
            <div class="admin-qty-btns">
              <button type="button" class="admin-action-btn" data-stock-dec="${esc(p.id)}" aria-label="Decrease stock">&minus;</button>
              <span class="admin-qty-val">${qty}</span>
              <button type="button" class="admin-action-btn" data-stock-inc="${esc(p.id)}" aria-label="Increase stock">+</button>
            </div>
          </div>
        </div>
      </article>`;
      })
      .join("");
    updateKPIs();
  }

  function renderOrders() {
    const q = orderSearch.value.trim().toLowerCase();
    const statusVal = orderStatusFilter.value.toLowerCase();

    const filtered = orders.filter((o) => {
      const cust = o.customer || {};
      const matchesQuery =
        !q ||
        String(o.orderId || "").toLowerCase().includes(q) ||
        String(cust.name || "").toLowerCase().includes(q) ||
        String(cust.phone || "").toLowerCase().includes(q);
      const matchesStatus = !statusVal || String(o.status || "").toLowerCase().includes(statusVal);
      return matchesQuery && matchesStatus;
    });

    orderEmpty.hidden = filtered.length > 0;
    const statuses = ["Confirmed", "Processing", "Out for Delivery", "Delivered", "Cancelled"];

    orderGrid.innerHTML = filtered
      .map((o) => {
        const cust = o.customer || {};
        const stKey = getOrderStatusKey(o.status);
        const dateStr = o.at ? new Date(o.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "-";
        const itemLines = (o.items || [])
          .map((it) => {
            const p = products.find((x) => x.id === it.id) || (window.PRODUCTS || []).find((x) => x.id === it.id);
            return `<div>${esc(it.qty)} x ${esc(p ? p.name : it.id)} (${esc(it.size || "Std")})</div>`;
          })
          .join("");
        const currentSimple = statuses.find((s) => String(o.status || "").toLowerCase().includes(s.toLowerCase())) || "Confirmed";
        const opts = statuses
          .map((s) => `<option value="${s}"${s === currentSimple ? " selected" : ""}>${s}</option>`)
          .join("");

        return `
      <article class="admin-card">
        <div class="admin-card-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="admin-card-meta">Order #${esc(o.orderId)}</span>
            <span class="admin-stock-pill ${stKey}">${esc(o.status || "Confirmed")}</span>
          </div>
          <h3 class="admin-card-title">${esc(cust.name || "Showroom Customer")}</h3>
          <div class="admin-customer-row"><span>Phone</span><strong>${esc(cust.phone || "-")}</strong></div>
          <div class="admin-customer-row"><span>Date</span><strong>${esc(dateStr)}</strong></div>
          <div class="admin-customer-row"><span>Payment</span><strong>${esc(cust.payment || "Showroom")}</strong></div>
          <div class="admin-order-items">${itemLines}</div>
          <div class="admin-card-price">${formatPrice(o.total)}</div>
        </div>
        <div class="admin-card-footer">
          <select class="admin-status-select" data-order-status="${esc(o.orderId)}" aria-label="Update status for order ${esc(o.orderId)}">${opts}</select>
          <a class="admin-action-btn" href="checkout.html?order=${encodeURIComponent(o.orderId)}" style="flex:none">Receipt</a>
        </div>
      </article>`;
      })
      .join("");
    updateKPIs();
  }

  function renderCustomers() {
    const q = customerSearch.value.trim().toLowerCase();
    const filtered = customers.filter((c) => {
      return (
        !q ||
        (c.name || "").toLowerCase().includes(q) ||
        (c.email || "").toLowerCase().includes(q) ||
        (c.phone || "").toLowerCase().includes(q)
      );
    });

    customerEmpty.hidden = filtered.length > 0;
    customerGrid.innerHTML = filtered
      .map(
        (c) => `
      <article class="admin-card">
        <div class="admin-card-body">
          <div class="admin-card-meta">Customer #${esc(c.id)}</div>
          <h3 class="admin-card-title">${esc(c.name)}</h3>
          <div class="admin-card-id">${esc(c.email)}</div>
          <div class="admin-customer-row"><span>Phone</span><strong>${esc(c.phone || "-")}</strong></div>
          <div class="admin-customer-row"><span>Joined</span><strong>${new Date(c.created_at).toLocaleDateString("en-IN")}</strong></div>
        </div>
      </article>`
      )
      .join("");
    updateKPIs();
  }

  async function loadDashboardData() {
    if (useApi) {
      const [prodRes, custRes] = await Promise.all([
        api("/api/products"),
        api("/api/customers")
      ]);
      products = prodRes.products || [];
      customers = custRes.customers || [];
      orders = loadLocalOrders();
      modeBadge.textContent = "Live API";
      modeBadge.classList.remove("is-local");
      modeBadge.hidden = false;
    } else {
      products = loadLocalProducts();
      customers = loadLocalCustomers();
      orders = loadLocalOrders();
      modeBadge.textContent = "Storefront Sync";
      modeBadge.classList.add("is-local");
      modeBadge.hidden = false;
    }
    renderTable();
    renderInventory();
    renderOrders();
    renderCustomers();
  }

  function setLoggedIn(isLoggedIn) {
    dashboardView.hidden = !isLoggedIn;
    loginView.hidden = isLoggedIn;
  }

  function syncImagePreview(url) {
    if (url) {
      prodImagePreview.src = url;
      prodImagePreviewWrap.hidden = false;
    } else {
      prodImagePreviewWrap.hidden = true;
    }
  }

  function openProductModal(product = null) {
    productForm.reset();
    document.getElementById("editOriginalId").value = product ? product.id : "";
    document.getElementById("prodId").readOnly = Boolean(product);
    modalTitle.textContent = product ? "Edit Product" : "Add Product";

    if (product) {
      document.getElementById("prodName").value = product.name || "";
      document.getElementById("prodId").value = product.id || "";
      document.getElementById("prodBrand").value = product.brand || "";
      document.getElementById("prodCategory").value = product.category || "";
      document.getElementById("prodPrice").value = product.price != null ? product.price : "";
      prodImageInput.value = product.image || "";
      document.getElementById("prodBadge").value = product.badge || "";
      document.getElementById("prodFeatured").value = product.featured != null ? product.featured : "";
      document.getElementById("prodStock").value = product.stock != null ? product.stock : 10;
      document.getElementById("prodSizes").value = Array.isArray(product.sizes) ? product.sizes.join(", ") : "";
      document.getElementById("prodSummary").value = product.summary || "";
      syncImagePreview(product.image || "");
    } else {
      syncImagePreview("");
    }

    productModal.hidden = false;
  }

  function closeProductModal() {
    productModal.hidden = true;
  }

  function openDeleteModal(id) {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    pendingDeleteId = id;
    deleteProductName.textContent = product.name;
    deleteModal.hidden = false;
  }

  function closeDeleteModal() {
    pendingDeleteId = null;
    deleteModal.hidden = true;
  }

  function readFileAsCompressedDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const maxEdge = 800;
          const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  prodImageInput.addEventListener("input", () => syncImagePreview(prodImageInput.value.trim()));

  document.getElementById("prodImageFile").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const saveBtn = document.getElementById("saveProductBtn");
    saveBtn.disabled = true;
    saveBtn.textContent = "Processing image...";

    try {
      if (useApi) {
        const formData = new FormData();
        formData.append("image", file);
        const res = await fetch("/api/products/upload", {
          method: "POST",
          credentials: "include",
          body: formData
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        prodImageInput.value = data.url;
        syncImagePreview(data.url);
      } else {
        const dataUrl = await readFileAsCompressedDataUrl(file);
        prodImageInput.value = dataUrl;
        syncImagePreview(dataUrl);
      }
      showToast("Image ready");
    } catch (err) {
      showToast(err.message);
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = "Save Product";
    }
  });

  document.getElementById("prodName").addEventListener("input", (e) => {
    if (document.getElementById("editOriginalId").value) return;
    const slug = e.target.value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    document.getElementById("prodId").value = slug;
  });

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.hidden = true;
    const email = document.getElementById("adminEmail").value.trim().toLowerCase();
    const password = document.getElementById("adminPassword").value;

    if (useApi) {
      try {
        const { user } = await api("/api/auth/login", {
          method: "POST",
          body: JSON.stringify({ email, password })
        });
        if (!user || user.role !== "admin") {
          loginError.textContent = "This account does not have admin privileges.";
          loginError.hidden = false;
          return;
        }
        setLoggedIn(true);
        await loadDashboardData();
      } catch (err) {
        loginError.textContent = err.message;
        loginError.hidden = false;
      }
    } else {
      if ((email === "admin@pcnf.in" || email === "admin") && password === "admin123") {
        try { sessionStorage.setItem(STORAGE_SESSION, "1"); } catch (_) {}
        setLoggedIn(true);
        await loadDashboardData();
      } else {
        loginError.textContent = "Invalid demo credentials. Use admin@pcnf.in / admin123 or click Demo Admin.";
        loginError.hidden = false;
      }
    }
  });

  demoAdminBtn.addEventListener("click", async () => {
    try { sessionStorage.setItem(STORAGE_SESSION, "1"); } catch (_) {}
    setLoggedIn(true);
    await loadDashboardData();
    showToast("Signed in as Demo Admin");
  });

  logoutBtn.addEventListener("click", async () => {
    if (useApi) {
      await api("/api/auth/logout", { method: "POST" }).catch(() => {});
    }
    try { sessionStorage.removeItem(STORAGE_SESSION); } catch (_) {}
    window.location.href = "index.html";
  });

  searchInput.addEventListener("input", renderTable);
  categoryFilter.addEventListener("change", renderTable);
  addProductBtn.addEventListener("click", () => openProductModal());

  productGrid.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit]");
    const delBtn = e.target.closest("[data-delete]");
    if (editBtn) {
      const item = products.find((p) => p.id === editBtn.getAttribute("data-edit"));
      if (item) openProductModal(item);
    } else if (delBtn) {
      openDeleteModal(delBtn.getAttribute("data-delete"));
    }
  });

  productForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const originalId = document.getElementById("editOriginalId").value;
    const sizesRaw = document.getElementById("prodSizes").value;
    const featuredRaw = document.getElementById("prodFeatured").value;

    const payload = {
      id: document.getElementById("prodId").value.trim(),
      name: document.getElementById("prodName").value.trim(),
      brand: document.getElementById("prodBrand").value.trim(),
      category: document.getElementById("prodCategory").value,
      price: Number(document.getElementById("prodPrice").value) || 0,
      image: prodImageInput.value.trim(),
      badge: document.getElementById("prodBadge").value.trim() || null,
      featured: featuredRaw ? Number(featuredRaw) : null,
      stock: Number(document.getElementById("prodStock").value) || 0,
      sizes: sizesRaw ? sizesRaw.split(",").map((s) => s.trim()).filter(Boolean) : [],
      summary: document.getElementById("prodSummary").value.trim()
    };

    try {
      if (useApi) {
        if (originalId) {
          const { product } = await api(`/api/products/${encodeURIComponent(originalId)}`, {
            method: "PUT",
            body: JSON.stringify(payload)
          });
          const idx = products.findIndex((p) => p.id === originalId);
          if (idx !== -1) products[idx] = product;
        } else {
          const { product } = await api("/api/products", {
            method: "POST",
            body: JSON.stringify(payload)
          });
          products.unshift(product);
        }
      } else {
        if (originalId) {
          const idx = products.findIndex((p) => p.id === originalId);
          if (idx !== -1) products[idx] = { ...products[idx], ...payload };
        } else {
          if (products.some((p) => p.id === payload.id)) {
            throw new Error("A product with this ID already exists");
          }
          products.unshift(payload);
        }
        saveLocalProducts();
      }
      renderTable();
      renderInventory();
      closeProductModal();
      showToast(originalId ? "Product updated" : "Product added to storefront");
    } catch (err) {
      showToast(err.message);
    }
  });

  confirmDeleteBtn.addEventListener("click", async () => {
    if (!pendingDeleteId) return;
    try {
      if (useApi) {
        await api(`/api/products/${encodeURIComponent(pendingDeleteId)}`, { method: "DELETE" });
      }
      products = products.filter((p) => p.id !== pendingDeleteId);
      if (!useApi) saveLocalProducts();
      renderTable();
      renderInventory();
      closeDeleteModal();
      showToast("Product deleted");
    } catch (err) {
      showToast(err.message);
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeProductModal);
  });
  document.querySelectorAll("[data-close-delete]").forEach((el) => {
    el.addEventListener("click", closeDeleteModal);
  });

  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
      document.getElementById("tabProducts").hidden = target !== "products";
      document.getElementById("tabInventory").hidden = target !== "inventory";
      document.getElementById("tabOrders").hidden = target !== "orders";
      document.getElementById("tabCustomers").hidden = target !== "customers";
    });
  });

  inventorySearch.addEventListener("input", renderInventory);
  stockFilter.addEventListener("change", renderInventory);
  orderSearch.addEventListener("input", renderOrders);
  orderStatusFilter.addEventListener("change", renderOrders);
  customerSearch.addEventListener("input", renderCustomers);

  inventoryGrid.addEventListener("click", async (e) => {
    const incBtn = e.target.closest("[data-stock-inc]");
    const decBtn = e.target.closest("[data-stock-dec]");
    const id = incBtn ? incBtn.getAttribute("data-stock-inc") : decBtn ? decBtn.getAttribute("data-stock-dec") : null;
    if (!id) return;

    const item = products.find((p) => p.id === id);
    if (!item) return;
    const nextStock = incBtn ? Number(item.stock ?? 0) + 1 : Math.max(0, Number(item.stock ?? 0) - 1);

    try {
      if (useApi) {
        const { product } = await api(`/api/products/${encodeURIComponent(id)}/stock`, {
          method: "PATCH",
          body: JSON.stringify({ stock: nextStock })
        });
        item.stock = product.stock;
      } else {
        item.stock = nextStock;
        saveLocalProducts();
      }
      renderInventory();
    } catch (err) {
      showToast(err.message);
    }
  });

  orderGrid.addEventListener("change", (e) => {
    const sel = e.target.closest("[data-order-status]");
    if (!sel) return;
    const oid = sel.getAttribute("data-order-status");
    const order = orders.find((o) => String(o.orderId) === String(oid));
    if (!order) return;
    order.status = sel.value;
    saveLocalOrders();
    renderOrders();
    showToast(`Order #${oid} marked ${sel.value}`);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!productModal.hidden) closeProductModal();
      if (!deleteModal.hidden) closeDeleteModal();
    }
  });

  (async () => {
    populateCategories();
    try {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        useApi = true;
        if (res.ok) {
          const data = await res.json();
          if (data.user && data.user.role === "admin") {
            setLoggedIn(true);
            await loadDashboardData();
            return;
          }
          if (data.user && data.user.role === "customer") {
            window.location.href = "index.html";
            return;
          }
        }
        setLoggedIn(false);
        return;
      }
    } catch (_) {}

    // Static / Local Storefront Mode (Vercel, GitHub Pages, or local static server)
    useApi = false;
    demoAdminBtn.hidden = false;
    demoHint.hidden = false;
    let hasSession = false;
    try { hasSession = sessionStorage.getItem(STORAGE_SESSION) === "1"; } catch (_) {}
    if (hasSession) {
      setLoggedIn(true);
      await loadDashboardData();
    } else {
      setLoggedIn(false);
    }
  })();
})();
