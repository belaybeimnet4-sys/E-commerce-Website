// Magi Ecommerce v2 Interactive Script

const PRODUCTS = {
  f1: { id: "f1", brand: "adidas", name: "Cartoon Astronaut T-Shirt", price: 78, img: "img/products/f1.jpg", category: "Home / T-Shirts", desc: "Crafted from 6.0 oz. 100% ring-spun cotton with a relaxed classic fit and vibrant astronaut motif." },
  f2: { id: "f2", brand: "zara", name: "Tropical Botanical Shirt", price: 64, img: "img/products/f2.jpg", category: "Home / Resort Shirts", desc: "Lightweight breathable viscose-cotton blend featuring sunlit tropical botanical prints for warm weather." },
  f3: { id: "f3", brand: "hm", name: "Vintage Floral Summer Shirt", price: 58, img: "img/products/f3.jpg", category: "Home / Summer Shirts", desc: "Soft-washed cotton poplin with retro floral artwork and natural mother-of-pearl buttons." },
  f4: { id: "f4", brand: "uniqlo", name: "Cherry Blossom Linen Shirt", price: 72, img: "img/products/f4.jpg", category: "Home / Linen", desc: "Airy French linen blend printed with delicate cherry blossoms for effortless weekend layering." },
  f5: { id: "f5", brand: "polo", name: "Midnight Rose Camp Shirt", price: 68, img: "img/products/f5.jpg", category: "Home / Camp Collars", desc: "Structured camp-collar silhouette in deep navy cotton with contrasting rose detailing." },
  f6: { id: "f6", brand: "levi's", name: "Colorblock Corduroy Overshirt", price: 89, img: "img/products/f6.jpg", category: "Home / Overshirts", desc: "Heavyweight brushed corduroy overshirt with dual chest pockets and two-tone colorblocking." },
  f7: { id: "f7", brand: "mango", name: "Embroidered Linen Trousers", price: 82, img: "img/products/f7.jpg", category: "Home / Bottoms", desc: "High-waisted wide-leg linen trousers finished with subtle tonal floral embroidery." },
  f8: { id: "f8", brand: "zara", name: "Relaxed Printed Tunic Top", price: 59, img: "img/products/f8.jpg", category: "Home / Tops", desc: "Draped relaxed tunic top in soft woven crepe with artistic brush-stroke motifs." },
  n1: { id: "n1", brand: "massimo", name: "Sky Blue Mandarin Shirt", price: 74, img: "img/products/n1.jpg", category: "Home / New Arrivals", desc: "Clean mandarin-collar cotton shirt tailored for crisp smart-casual styling." },
  n2: { id: "n2", brand: "ralph", name: "Micro-Check Oxford Shirt", price: 79, img: "img/products/n2.jpg", category: "Home / New Arrivals", desc: "Timeless fine-check Oxford weave built for office days and relaxed evenings alike." },
  n3: { id: "n3", brand: "uniqlo", name: "Crisp White Poplin Shirt", price: 69, img: "img/products/n3.jpg", category: "Home / New Arrivals", desc: "Essential crisp white long-sleeve poplin shirt with smooth wrinkle-resistant finish." },
  n4: { id: "n4", brand: "adidas", name: "Urban Utility Short-Sleeve", price: 65, img: "img/products/n4.jpg", category: "Home / New Arrivals", desc: "Textured boxy utility shirt in muted earth-camo tones with reinforced stitching." },
  n5: { id: "n5", brand: "levi's", name: "Classic Chambray Denim Shirt", price: 85, img: "img/products/n5.jpg", category: "Home / New Arrivals", desc: "Authentic indigo chambray workshirt pre-washed for broken-in softness from day one." },
  n6: { id: "n6", brand: "hm", name: "Tailored Chino Shorts", price: 54, img: "img/products/n6.jpg", category: "Home / New Arrivals", desc: "Mid-thigh stretch-cotton chino shorts with clean welt pockets and belt loops." },
  n7: { id: "n7", brand: "carhartt", name: "Camel Utility Workshirt", price: 88, img: "img/products/n7.jpg", category: "Home / New Arrivals", desc: "Durable cotton canvas overshirt in warm camel with dual utility flap pockets." },
  n8: { id: "n8", brand: "cos", name: "Charcoal Cuban Collar Shirt", price: 62, img: "img/products/n8.jpg", category: "Home / New Arrivals", desc: "Minimalist charcoal short-sleeve shirt with an open Cuban collar and clean drape." }
};

const CART_KEY = "magi_ecommerce_cart_v2";
const COUPONS = { SAVE10: 0.10, MAGI20: 0.20 };
let appliedCoupon = null;

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage errors
  }
}

function updateHeaderBagCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".bag-count").forEach((badge) => {
    badge.textContent = String(count);
  });
}

function showToast(message) {
  let toast = document.querySelector(".site-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "site-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function addToCart(productId, qty = 1, size = "Medium") {
  const product = PRODUCTS[productId];
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, size, qty });
  }
  saveCart(cart);
  updateHeaderBagCount();
  showToast(`Added "${product.name}" (${size}) to cart`);
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Drawer
  const bar = document.getElementById("bar");
  const closeBtn = document.getElementById("close");
  const nav = document.getElementById("navbar");

  if (bar && nav) {
    bar.addEventListener("click", () => nav.classList.add("active"));
    bar.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        nav.classList.add("active");
      }
    });
  }
  if (closeBtn && nav) {
    closeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      nav.classList.remove("active");
    });
  }

  updateHeaderBagCount();

  // 2. Product Card Navigation & Quick Add-to-Cart
  document.querySelectorAll(".pro[data-product-id]").forEach((card) => {
    const productId = card.dataset.productId;
    card.addEventListener("click", () => {
      window.location.href = `sproduct.html?id=${encodeURIComponent(productId)}`;
    });

    const cartBtn = card.querySelector(".add-cart-icon");
    if (cartBtn) {
      cartBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(productId, 1, "Medium");
      });
    }
  });

  // 3. Shop Page Search, Filter Chips & Pagination
  const shopGrid = document.getElementById("shopProductGrid");
  if (shopGrid) {
    const cards = Array.from(shopGrid.querySelectorAll(".pro"));
    const searchInput = document.getElementById("shopSearch");
    const filterChips = document.querySelectorAll(".filter-chip");
    const pageLinks = document.querySelectorAll("#pagination a[data-page]");
    let currentFilter = "all";
    let currentPage = "all";

    function applyShopFilters() {
      const q = (searchInput?.value || "").trim().toLowerCase();
      cards.forEach((card, index) => {
        const group = card.dataset.group || "";
        const text = card.textContent.toLowerCase();
        const matchesFilter = currentFilter === "all" || group === currentFilter;
        const matchesSearch = !q || text.includes(q);
        const matchesPage =
          currentPage === "all" ||
          (currentPage === "1" && index < 8) ||
          (currentPage === "2" && index >= 8);

        if (matchesFilter && matchesSearch && matchesPage) {
          card.removeAttribute("hidden");
        } else {
          card.setAttribute("hidden", "");
        }
      });
    }

    searchInput?.addEventListener("input", applyShopFilters);
    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        filterChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        currentFilter = chip.dataset.filter || "all";
        currentPage = "all";
        pageLinks.forEach((a) => a.classList.toggle("active", a.dataset.page === "all"));
        applyShopFilters();
      });
    });

    pageLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = link.dataset.page;
        if (target === "next") {
          currentPage = currentPage === "1" ? "2" : "1";
        } else {
          currentPage = target;
        }
        pageLinks.forEach((a) => a.classList.toggle("active", a.dataset.page === currentPage));
        applyShopFilters();
        shopGrid.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // 4. Single Product Page (sproduct.html)
  const mainImg = document.getElementById("MainImg");
  if (mainImg) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "f1";
    const product = PRODUCTS[id] || PRODUCTS.f1;

    mainImg.src = product.img;
    mainImg.alt = product.name;
    document.getElementById("detailBreadcrumb").textContent = product.category;
    document.getElementById("detailTitle").textContent = product.name;
    document.getElementById("detailPrice").textContent = `$${product.price.toFixed(2)}`;
    document.getElementById("detailDescription").textContent = product.desc;

    const smallImgs = document.querySelectorAll(".small-img");
    if (smallImgs.length > 0) {
      smallImgs[0].src = product.img;
      smallImgs.forEach((img) => {
        img.addEventListener("click", () => {
          mainImg.src = img.src;
        });
      });
    }

    document.getElementById("detailAddBtn")?.addEventListener("click", () => {
      const sizeSelect = document.getElementById("detailSize");
      const qtyInput = document.getElementById("detailQty");
      const size = sizeSelect?.value || "Medium";
      const qty = Math.max(1, parseInt(qtyInput?.value || "1", 10) || 1);
      addToCart(product.id, qty, size);
    });
  }

  // 5. Blog Read-More Toggles
  document.querySelectorAll(".read-more-toggle").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const extra = link.previousElementSibling;
      if (!extra || !extra.classList.contains("blog-extra")) return;
      const isHidden = extra.hasAttribute("hidden");
      if (isHidden) {
        extra.removeAttribute("hidden");
        link.textContent = "SHOW LESS";
      } else {
        extra.setAttribute("hidden", "");
        link.textContent = "CONTINUE READING";
      }
    });
  });

  // 6. Cart Page Rendering & Checkout (cart.html)
  const cartTableBody = document.getElementById("cartTableBody");
  if (cartTableBody) {
    const subtotalCell = document.getElementById("cartSubtotalCell");
    const discountCell = document.getElementById("cartDiscountCell");
    const totalCell = document.getElementById("cartTotalCell");
    const couponInput = document.getElementById("couponInput");
    const couponFeedback = document.getElementById("couponFeedback");
    const checkoutStatus = document.getElementById("checkoutStatus");

    function renderCartTable() {
      const cart = getCart();
      cartTableBody.innerHTML = "";

      if (cart.length === 0) {
        const emptyRow = document.createElement("tr");
        emptyRow.innerHTML = `
          <td colspan="6" style="padding: 36px 12px; text-align: center; color: #465b52;">
            Your cart is currently empty. <a href="shop.html" style="color: #088178; font-weight: 700;">Browse the Shop &rarr;</a>
          </td>`;
        cartTableBody.appendChild(emptyRow);
      } else {
        cart.forEach((item, index) => {
          const product = PRODUCTS[item.id];
          if (!product) return;
          const row = document.createElement("tr");
          const rowTotal = product.price * item.qty;

          row.innerHTML = `
            <td><button type="button" class="remove-cart-btn" aria-label="Remove ${product.name}"><i class="far fa-times-circle"></i></button></td>
            <td><img src="${product.img}" alt="${product.name}" /></td>
            <td>${product.name} (${item.size})</td>
            <td>$${product.price.toFixed(2)}</td>
            <td><input type="number" min="1" max="50" value="${item.qty}" aria-label="Quantity for ${product.name}" /></td>
            <td>$${rowTotal.toFixed(2)}</td>
          `;

          row.querySelector(".remove-cart-btn").addEventListener("click", () => {
            const next = getCart();
            next.splice(index, 1);
            saveCart(next);
            updateHeaderBagCount();
            renderCartTable();
          });

          row.querySelector("input[type='number']").addEventListener("change", (e) => {
            const nextQty = Math.max(1, parseInt(e.target.value, 10) || 1);
            const next = getCart();
            if (next[index]) {
              next[index].qty = nextQty;
              saveCart(next);
              updateHeaderBagCount();
              renderCartTable();
            }
          });

          cartTableBody.appendChild(row);
        });
      }

      const subtotal = getCart().reduce((sum, item) => {
        const product = PRODUCTS[item.id];
        return sum + (product ? product.price * item.qty : 0);
      }, 0);
      const discount = appliedCoupon ? subtotal * appliedCoupon.rate : 0;
      const total = Math.max(0, subtotal - discount);

      subtotalCell.textContent = `$${subtotal.toFixed(2)}`;
      discountCell.textContent = `-$${discount.toFixed(2)}`;
      totalCell.textContent = `$${total.toFixed(2)}`;
    }

    document.getElementById("applyCouponBtn")?.addEventListener("click", () => {
      const code = (couponInput?.value || "").trim().toUpperCase();
      if (COUPONS[code]) {
        appliedCoupon = { code, rate: COUPONS[code] };
        couponFeedback.className = "form-status ok";
        couponFeedback.textContent = `Coupon "${code}" applied (${Math.round(COUPONS[code] * 100)}% off).`;
      } else {
        appliedCoupon = null;
        couponFeedback.className = "form-status err";
        couponFeedback.textContent = `Invalid code. Try SAVE10 or MAGI20.`;
      }
      renderCartTable();
    });

    document.getElementById("proceedCheckoutBtn")?.addEventListener("click", () => {
      const cart = getCart();
      if (cart.length === 0) {
        checkoutStatus.className = "form-status err";
        checkoutStatus.textContent = "Please add items to your cart before checking out.";
        return;
      }
      const orderRef = Math.floor(10000 + Math.random() * 90000);
      checkoutStatus.className = "form-status ok";
      checkoutStatus.textContent = `Order #MG-${orderRef} confirmed! Thank you for shopping with Magi Ecommerce.`;
      saveCart([]);
      appliedCoupon = null;
      updateHeaderBagCount();
      renderCartTable();
    });

    renderCartTable();
  }

  // 7. Contact Form Validation (contact.html)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName")?.value.trim();
      const email = document.getElementById("contactEmail")?.value.trim();
      const subject = document.getElementById("contactSubject")?.value.trim();
      const message = document.getElementById("contactMessage")?.value.trim();
      const feedback = document.getElementById("contactFeedback");

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
        feedback.className = "form-status err";
        feedback.textContent = "Please fill in your name, a valid email, subject, and message.";
        return;
      }

      feedback.className = "form-status ok";
      feedback.textContent = `Thanks, ${name}! Your message has been received and our team will reply to ${email}.`;
      contactForm.reset();
    });
  }

  // 8. Newsletter Forms Across All Pages
  document.querySelectorAll(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      const email = (input?.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid email address.");
        return;
      }
      showToast(`Subscribed ${email} to Magi newsletters!`);
      form.reset();
    });
  });
});
