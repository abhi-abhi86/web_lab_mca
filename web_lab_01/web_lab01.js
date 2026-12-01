/* ==========================================================================
   Lumina Books — Interactive Bookstore Logic
   Catalog, Live Search, Cart, Wishlist, Reviews, Checkout & Auth (Login/Register)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEYS = {
    USERS: "lumina_users_v1",
    SESSION: "lumina_session_v1",
    CART: "lumina_cart_v1",
    WISHLIST: "lumina_wishlist_v1",
    ORDERS: "lumina_orders_v1",
    REVIEWS: "lumina_reviews_v1",
  };

  const FREE_SHIPPING_THRESHOLD = 999;
  const SHIPPING_FEE = 79;

  const PROMO_CODES = {
    READ20: { percent: 20, label: "20% off reader offer" },
    WELCOME10: { percent: 10, label: "10% off welcome discount" },
  };

  const FORMAT_MULTIPLIER = {
    Paperback: 1,
    Hardcover: 1.35,
    eBook: 0.65,
  };

  // Curated catalog of 12 famous books with authentic metadata
  const BOOKS = [
    {
      id: "atomic-habits",
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self-Help",
      badge: "NYT #1 Bestseller",
      isbn: "9780735211292",
      publisher: "Avery / Penguin Random House",
      year: 2018,
      pages: 320,
      language: "English",
      rating: 4.9,
      reviewsCount: 1842,
      price: 549,
      originalPrice: 799,
      formats: ["Paperback", "Hardcover", "eBook"],
      palette: ["#1e3a5f", "#d4a359"],
      featured: true,
      synopsis:
        "An Easy & Proven Way to Build Good Habits & Break Bad Ones. Drawing on biology, psychology, and neuroscience, James Clear presents a practical framework for improving every day through tiny, compounding behavioral shifts.",
      reviews: [
        {
          author: "Meera Nair",
          rating: 5,
          date: "Nov 2026",
          text: "Practical from chapter one. The two-minute rule and habit stacking genuinely reshaped my daily study routine.",
        },
        {
          author: "Rohan Verma",
          rating: 5,
          date: "Oct 2026",
          text: "Zero fluff—every chapter ends with actionable summaries you can revisit anytime.",
        },
      ],
    },
    {
      id: "project-hail-mary",
      title: "Project Hail Mary",
      author: "Andy Weir",
      category: "Sci-Fi & Fantasy",
      badge: "Book of the Month",
      isbn: "9780593135204",
      publisher: "Ballantine Books",
      year: 2021,
      pages: 496,
      language: "English",
      rating: 4.9,
      reviewsCount: 1520,
      price: 599,
      originalPrice: 899,
      formats: ["Hardcover", "Paperback", "eBook"],
      palette: ["#1b2a41", "#e07a5f"],
      featured: true,
      spotlight: true,
      synopsis:
        "Ryland Grace is the sole survivor on a desperate, last-chance interstellar mission—and if he fails, humanity and the Earth itself will perish. Armed with science, wit, and an unexpected ally, he must solve an impossible cosmic mystery.",
      reviews: [
        {
          author: "Ananya Rao",
          rating: 5,
          date: "Nov 2026",
          text: "Hands down the most joyful, page-turning sci-fi novel I have read in years. Impossible to put down!",
        },
      ],
    },
    {
      id: "midnight-library",
      title: "The Midnight Library",
      author: "Matt Haig",
      category: "Fiction",
      badge: "Goodreads Winner",
      isbn: "9780525559474",
      publisher: "Viking / Canongate",
      year: 2020,
      pages: 304,
      language: "English",
      rating: 4.6,
      reviewsCount: 1290,
      price: 429,
      originalPrice: 599,
      formats: ["Paperback", "Hardcover", "eBook"],
      palette: ["#163832", "#7fb685"],
      featured: true,
      synopsis:
        "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived—leading Nora Seed to discover what makes life truly worth living.",
      reviews: [
        {
          author: "Priya Menon",
          rating: 5,
          date: "Oct 2026",
          text: "Warm, poignant, and deeply comforting. Felt like a conversation with an empathetic friend.",
        },
      ],
    },
    {
      id: "sapiens",
      title: "Sapiens: A Brief History of Humankind",
      author: "Yuval Noah Harari",
      category: "Non-Fiction",
      badge: "Global Phenomenon",
      isbn: "9780062316097",
      publisher: "Harper / Vintage",
      year: 2015,
      pages: 464,
      language: "English",
      rating: 4.8,
      reviewsCount: 2110,
      price: 579,
      originalPrice: 850,
      formats: ["Paperback", "Hardcover", "eBook"],
      palette: ["#5a2a27", "#e2b16b"],
      featured: true,
      synopsis:
        "From examining the role evolving humans have played in the global ecosystem to charting the rise of empires, Yuval Noah Harari integrates history and science to challenge everything we thought we knew about being human.",
      reviews: [
        {
          author: "Karthik S.",
          rating: 5,
          date: "Sep 2026",
          text: "Connects anthropology, economics, and history in a sweeping, unforgettable narrative.",
        },
      ],
    },
    {
      id: "dune",
      title: "Dune",
      author: "Frank Herbert",
      category: "Sci-Fi & Fantasy",
      badge: "Hugo Award Classic",
      isbn: "9780441172719",
      publisher: "Ace Books",
      year: 1965,
      pages: 688,
      language: "English",
      rating: 4.8,
      reviewsCount: 1945,
      price: 499,
      originalPrice: 749,
      formats: ["Paperback", "Hardcover", "eBook"],
      palette: ["#7c3e1d", "#e9b85b"],
      featured: true,
      synopsis:
        "Set on the desert planet Arrakis, Dune is the sweeping tale of young Paul Atreides, whose noble family accepts stewardship of the universe's most valuable—and perilous—resource: the spice melange.",
      reviews: [
        {
          author: "Devika Kapoor",
          rating: 5,
          date: "Nov 2026",
          text: "Unmatched world-building. Ecology, politics, and myth woven into science fiction's crown jewel.",
        },
      ],
    },
    {
      id: "clean-code",
      title: "Clean Code",
      author: "Robert C. Martin",
      category: "Technology",
      badge: "Developer Essential",
      isbn: "9780132350884",
      publisher: "Prentice Hall / Pearson",
      year: 2008,
      pages: 464,
      language: "English",
      rating: 4.7,
      reviewsCount: 980,
      price: 899,
      originalPrice: 1299,
      formats: ["Paperback", "eBook"],
      palette: ["#1f2d3d", "#4ea8de"],
      featured: true,
      synopsis:
        "A Handbook of Agile Software Craftsmanship. Packed with concrete case studies and refactoring blueprints, Clean Code teaches software engineers how to tell good code from bad and transform messy systems into maintainable craft.",
      reviews: [
        {
          author: "Siddharth Jain",
          rating: 5,
          date: "Oct 2026",
          text: "Every MCA and CS student should read the chapters on meaningful names and clean functions.",
        },
      ],
    },
    {
      id: "psychology-of-money",
      title: "The Psychology of Money",
      author: "Morgan Housel",
      category: "Self-Help",
      badge: "Bestseller",
      isbn: "9780857197689",
      publisher: "Harriman House",
      year: 2020,
      pages: 256,
      language: "English",
      rating: 4.8,
      reviewsCount: 1675,
      price: 399,
      originalPrice: 599,
      formats: ["Paperback", "Hardcover", "eBook"],
      palette: ["#2d4739", "#d6a74f"],
      featured: true,
      synopsis:
        "Timeless lessons on wealth, greed, and happiness. Through 19 engaging short stories, Morgan Housel explores the strange ways people think about money and teaches you how to make better sense of one of life's most important topics.",
      reviews: [
        {
          author: "Neha Kulkarni",
          rating: 5,
          date: "Nov 2026",
          text: "Accessible, humble, and insightful—financial wisdom written like great storytelling.",
        },
      ],
    },
    {
      id: "ddia",
      title: "Designing Data-Intensive Applications",
      author: "Martin Kleppmann",
      category: "Technology",
      badge: "Staff Pick",
      isbn: "9781449373320",
      publisher: "O'Reilly Media",
      year: 2017,
      pages: 616,
      language: "English",
      rating: 4.9,
      reviewsCount: 1120,
      price: 1299,
      originalPrice: 1750,
      formats: ["Paperback", "eBook"],
      palette: ["#4a1942", "#e86a92"],
      featured: true,
      synopsis:
        "The Big Ideas Behind Reliable, Scalable, and Maintainable Systems. An authoritative tour through storage engines, replication, partitioning, distributed consensus, and stream processing for modern engineers.",
      reviews: [
        {
          author: "Arjun Deshmukh",
          rating: 5,
          date: "Nov 2026",
          text: "The clearest explanation of distributed systems, LSM-trees, and consensus ever put on paper.",
        },
      ],
    },
    {
      id: "1984",
      title: "1984",
      author: "George Orwell",
      category: "Classics",
      badge: "Timeless Classic",
      isbn: "9780451524935",
      publisher: "Signet Classics / Penguin",
      year: 1949,
      pages: 328,
      language: "English",
      rating: 4.8,
      reviewsCount: 2430,
      price: 299,
      originalPrice: 450,
      formats: ["Paperback", "Hardcover", "eBook"],
      palette: ["#2b2d42", "#d90429"],
      featured: false,
      synopsis:
        "Among the seminal texts of the 20th century, George Orwell's chilling vision of Oceania, Big Brother, and Thoughtcrime remains a razor-sharp exploration of truth, surveillance, and individual freedom.",
      reviews: [
        {
          author: "Vikram Bose",
          rating: 5,
          date: "Aug 2026",
          text: "Every reread reveals something newly relevant. Essential literature.",
        },
      ],
    },
    {
      id: "the-alchemist",
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Fiction",
      badge: "150M+ Copies Sold",
      isbn: "9780062315007",
      publisher: "HarperOne",
      year: 1988,
      pages: 208,
      language: "English",
      rating: 4.7,
      reviewsCount: 2055,
      price: 349,
      originalPrice: 499,
      formats: ["Paperback", "Hardcover", "eBook"],
      palette: ["#9b4d16", "#f2c14e"],
      featured: false,
      synopsis:
        "Combining magic, mysticism, wisdom, and wonder into an inspiring tale of self-discovery, The Alchemist follows Santiago, an Andalusian shepherd boy who journeys to the Egyptian pyramids in search of his Personal Legend.",
      reviews: [
        {
          author: "Sanya Malhotra",
          rating: 5,
          date: "Oct 2026",
          text: "Short, poetic, and uplifting—a wonderful gift for anyone starting a new chapter.",
        },
      ],
    },
    {
      id: "great-gatsby",
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      category: "Classics",
      badge: "Collector's Edition",
      isbn: "9780743273565",
      publisher: "Scribner",
      year: 1925,
      pages: 180,
      language: "English",
      rating: 4.5,
      reviewsCount: 1640,
      price: 279,
      originalPrice: 399,
      formats: ["Paperback", "Hardcover", "eBook"],
      palette: ["#14213d", "#fca311"],
      featured: false,
      synopsis:
        "The quintessential Jazz Age novel of glittering Long Island soirées, longing, and illusion, chronicling the mysterious millionaire Jay Gatsby and his obsessive pursuit of Daisy Buchanan.",
      reviews: [
        {
          author: "Ishita Roy",
          rating: 4,
          date: "Sep 2026",
          text: "Fitzgerald's prose shimmers on every page. The closing passage is unforgettable.",
        },
      ],
    },
    {
      id: "thinking-fast-slow",
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      category: "Non-Fiction",
      badge: "Nobel Laureate",
      isbn: "9780374533557",
      publisher: "Farrar, Straus and Giroux",
      year: 2011,
      pages: 499,
      language: "English",
      rating: 4.7,
      reviewsCount: 1380,
      price: 529,
      originalPrice: 799,
      formats: ["Paperback", "Hardcover", "eBook"],
      palette: ["#264653", "#e9c46a"],
      featured: false,
      synopsis:
        "Nobel Prize–winning psychologist Daniel Kahneman takes us on a groundbreaking tour of the mind, illuminating the two systems that drive how we think—fast, intuitive System 1 and slower, deliberate System 2.",
      reviews: [
        {
          author: "Nikhil Joshi",
          rating: 5,
          date: "Oct 2026",
          text: "Dense in the best possible way. Permanently changed how I spot cognitive biases.",
        },
      ],
    },
  ];

  // Application State
  const state = {
    category: "All",
    format: "All",
    sort: "featured",
    search: "",
    promoCode: null,
    activeBookId: null,
    activeBookFormat: "Paperback",
    cart: loadJSON(STORAGE_KEYS.CART, []),
    wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
    users: loadJSON(STORAGE_KEYS.USERS, []),
    session: loadJSON(STORAGE_KEYS.SESSION, null),
    orders: loadJSON(STORAGE_KEYS.ORDERS, []),
    customReviews: loadJSON(STORAGE_KEYS.REVIEWS, {}),
  };

  // Seed a demo user if not present
  function ensureDemoUser() {
    const exists = state.users.some((u) => u.email.toLowerCase() === "reader@luminabooks.com");
    if (!exists) {
      state.users.push({
        name: "Aarav Reader",
        email: "reader@luminabooks.com",
        passwordHash: simpleHash("Reader@123"),
        genre: "Sci-Fi & Fantasy",
        joinedAt: "November 2026",
      });
      saveJSON(STORAGE_KEYS.USERS, state.users);
    }
  }

  // Utilities
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function simpleHash(str) {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 33) ^ str.charCodeAt(i);
    }
    return (hash >>> 0).toString(16);
  }

  function formatINR(amount) {
    return `₹${Math.round(amount).toLocaleString("en-IN")}`;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getFormatPrice(book, format) {
    const mult = FORMAT_MULTIPLIER[format] || 1;
    return Math.round(book.price * mult);
  }

  function getCoverUrl(book) {
    return `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`;
  }

  // High-craft inline SVG cover fallback so books always look great offline too
  function createFallbackCover(book) {
    const [bg, accent] = book.palette || ["#1b4332", "#d4a359"];
    const words = book.title.split(" ");
    const lines = [];
    let current = "";
    words.forEach((word) => {
      if ((current + " " + word).trim().length <= 16) {
        current = (current + " " + word).trim();
      } else {
        if (current) lines.push(current);
        current = word;
      }
    });
    if (current) lines.push(current);

    const titleSvg = lines
      .slice(0, 4)
      .map(
        (line, idx) =>
          `<text x="112" y="${108 + idx * 24}" text-anchor="middle" fill="#faf7f2" font-family="Georgia, serif" font-size="18" font-weight="700">${escapeHTML(line)}</text>`
      )
      .join("");

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="210" height="315" viewBox="0 0 210 315">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bg}"/>
            <stop offset="100%" stop-color="#11161b"/>
          </linearGradient>
        </defs>
        <rect width="210" height="315" rx="6" fill="url(#g)"/>
        <rect x="0" y="0" width="14" height="315" fill="rgba(0,0,0,0.28)"/>
        <rect x="24" y="22" width="166" height="271" rx="3" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5"/>
        <text x="112" y="54" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="9" letter-spacing="2" font-weight="700">${escapeHTML(book.category.toUpperCase())}</text>
        <line x1="62" y1="68" x2="162" y2="68" stroke="${accent}" stroke-width="1.5" stroke-opacity="0.7"/>
        ${titleSvg}
        <line x1="76" y1="226" x2="148" y2="226" stroke="${accent}" stroke-width="1" stroke-opacity="0.6"/>
        <text x="112" y="254" text-anchor="middle" fill="#e6dfd5" font-family="sans-serif" font-size="12" font-weight="600">${escapeHTML(book.author)}</text>
        <text x="112" y="276" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="8" letter-spacing="1.5">LUMINA EDITION</text>
      </svg>
    `.trim();

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function attachCoverFallbacks(root = document) {
    root.querySelectorAll("img[data-book-id]").forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = "1";
      img.addEventListener("error", () => {
        const book = BOOKS.find((b) => b.id === img.dataset.bookId);
        if (book && !img.dataset.usedFallback) {
          img.dataset.usedFallback = "1";
          img.src = createFallbackCover(book);
        }
      });
    });
  }

  function renderStars(rating) {
    const full = Math.round(rating);
    return "★".repeat(full) + "☆".repeat(Math.max(0, 5 - full));
  }

  function getBookReviews(book) {
    const extra = state.customReviews[book.id] || [];
    return [...extra, ...book.reviews];
  }

  // Toast Notifications
  function showToast(message, type = "info") {
    const stack = document.getElementById("toastStack");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    stack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 200ms ease, transform 200ms ease";
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  // =========================================================================
  // Hero Spotlight Rendering
  // =========================================================================
  function renderSpotlight() {
    const container = document.getElementById("heroSpotlight");
    const book = BOOKS.find((b) => b.spotlight) || BOOKS[0];
    const discountPct = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);

    container.innerHTML = `
      <div class="spotlight-cover-wrap">
        <img
          src="${getCoverUrl(book)}"
          data-book-id="${book.id}"
          alt="${escapeHTML(book.title)} cover"
          class="spotlight-cover"
        />
      </div>
      <div class="spotlight-info">
        <span class="spotlight-badge">★ Book of the Month</span>
        <h2>${escapeHTML(book.title)}</h2>
        <p class="spotlight-author">by ${escapeHTML(book.author)}</p>
        <div class="rating-row">
          <span class="stars">${renderStars(book.rating)}</span>
          <span class="rating-num">${book.rating.toFixed(1)}</span>
          <span class="rating-count">(${book.reviewsCount.toLocaleString()})</span>
        </div>
        <p class="spotlight-blurb">${escapeHTML(book.synopsis)}</p>
        <div class="spotlight-price-row">
          <span class="price-current">${formatINR(book.price)}</span>
          <span class="price-original">${formatINR(book.originalPrice)}</span>
          <span class="price-save">${discountPct}% OFF</span>
        </div>
        <div class="spotlight-actions">
          <button type="button" class="btn btn-primary btn-sm" data-add-cart="${book.id}">Add to Bag</button>
          <button type="button" class="btn btn-outline btn-sm" data-view-book="${book.id}">Read Details</button>
        </div>
      </div>
    `;
    attachCoverFallbacks(container);
  }

  // =========================================================================
  // Catalog Filtering, Sorting & Rendering
  // =========================================================================
  function getFilteredBooks() {
    const q = state.search.trim().toLowerCase();
    let list = BOOKS.filter((book) => {
      const catMatch = state.category === "All" || book.category === state.category;
      const fmtMatch = state.format === "All" || book.formats.includes(state.format);
      const queryMatch =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        book.isbn.includes(q);
      return catMatch && fmtMatch && queryMatch;
    });

    switch (state.sort) {
      case "rating":
        list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => b.year - a.year);
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured) || b.reviewsCount - a.reviewsCount);
    }

    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById("bookGrid");
    const emptyState = document.getElementById("emptyState");
    const resultMeta = document.getElementById("resultMeta");
    const heading = document.getElementById("catalogHeading");

    const filtered = getFilteredBooks();
    heading.textContent = state.category === "All" ? "Featured Collection" : state.category;
    resultMeta.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "book" : "books"}${
      state.search ? ` for “${state.search}”` : ""
    }`;

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filtered
      .map((book) => {
        const isWished = state.wishlist.includes(book.id);
        const savePct = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);
        return `
          <article class="book-card">
            <div class="book-cover-stage">
              <span class="book-badge">${escapeHTML(book.badge)}</span>
              <button
                type="button"
                class="wish-fab ${isWished ? "active" : ""}"
                data-toggle-wish="${book.id}"
                aria-label="${isWished ? "Remove from wishlist" : "Add to wishlist"}"
                title="${isWished ? "Saved in wishlist" : "Save to wishlist"}"
              >
                ${isWished ? "♥" : "♡"}
              </button>
              <img
                src="${getCoverUrl(book)}"
                data-book-id="${book.id}"
                alt="${escapeHTML(book.title)} cover"
                class="book-cover-img"
                loading="lazy"
                data-view-book="${book.id}"
              />
              <button type="button" class="quick-view-pill" data-view-book="${book.id}">Quick View</button>
            </div>
            <div class="book-body">
              <span class="book-genre">${escapeHTML(book.category)}</span>
              <h3 class="book-title" data-view-book="${book.id}">${escapeHTML(book.title)}</h3>
              <p class="book-author">by ${escapeHTML(book.author)}</p>
              <div class="rating-row">
                <span class="stars" aria-label="${book.rating} out of 5 stars">${renderStars(book.rating)}</span>
                <span class="rating-num">${book.rating.toFixed(1)}</span>
                <span class="rating-count">(${book.reviewsCount.toLocaleString()})</span>
              </div>
              <div class="book-footer">
                <div class="price-block">
                  <span class="price-current">${formatINR(book.price)}</span>
                  <span class="price-original">${formatINR(book.originalPrice)}</span>
                  <span class="price-save">-${savePct}%</span>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-add-cart="${book.id}">+ Bag</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    attachCoverFallbacks(grid);
  }

  function setCategory(cat) {
    state.category = cat;
    document.querySelectorAll("[data-category]").forEach((el) => {
      el.classList.toggle("active", el.dataset.category === cat);
    });
    renderCatalog();
  }

  // =========================================================================
  // Live Search Dropdown
  // =========================================================================
  function renderSearchDropdown(query) {
    const dropdown = document.getElementById("searchDropdown");
    const q = query.trim().toLowerCase();
    if (!q) {
      dropdown.hidden = true;
      dropdown.innerHTML = "";
      return;
    }

    const matches = BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.isbn.includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      dropdown.innerHTML = `<div class="search-empty">No books match “${escapeHTML(query)}”</div>`;
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = matches
      .map(
        (book) => `
          <button type="button" class="search-item" data-search-pick="${book.id}">
            <img src="${getCoverUrl(book)}" data-book-id="${book.id}" alt="" />
            <div class="search-item-info">
              <div class="search-item-title">${escapeHTML(book.title)}</div>
              <div class="search-item-meta">${escapeHTML(book.author)} • ${escapeHTML(book.category)}</div>
            </div>
            <span class="search-item-price">${formatINR(book.price)}</span>
          </button>
        `
      )
      .join("");
    dropdown.hidden = false;
    attachCoverFallbacks(dropdown);
  }

  // =========================================================================
  // Book Detail Modal & Reader Reviews
  // =========================================================================
  function openBookModal(bookId) {
    const book = BOOKS.find((b) => b.id === bookId);
    if (!book) return;
    state.activeBookId = book.id;
    state.activeBookFormat = book.formats[0] || "Paperback";
    renderBookModalContent(book);
    openModal("bookModal");
  }

  function renderBookModalContent(book) {
    const container = document.getElementById("bookDetailContent");
    const isWished = state.wishlist.includes(book.id);
    const activePrice = getFormatPrice(book, state.activeBookFormat);
    const reviews = getBookReviews(book);

    container.innerHTML = `
      <div class="detail-grid">
        <div class="detail-cover-box">
          <img src="${getCoverUrl(book)}" data-book-id="${book.id}" alt="${escapeHTML(book.title)} cover" />
        </div>
        <div class="detail-info">
          <span class="book-genre">${escapeHTML(book.category)} • ${escapeHTML(book.badge)}</span>
          <h2 id="bookModalTitle">${escapeHTML(book.title)}</h2>
          <p class="book-author">by <strong>${escapeHTML(book.author)}</strong></p>

          <div class="rating-row">
            <span class="stars">${renderStars(book.rating)}</span>
            <span class="rating-num">${book.rating.toFixed(1)}</span>
            <span class="rating-count">(${book.reviewsCount + (state.customReviews[book.id]?.length || 0)} reviews)</span>
          </div>

          <p class="detail-synopsis">${escapeHTML(book.synopsis)}</p>

          <div class="detail-meta-list">
            <div><strong>Publisher</strong>${escapeHTML(book.publisher)}</div>
            <div><strong>Published</strong>${book.year}</div>
            <div><strong>Pages</strong>${book.pages} pages</div>
            <div><strong>ISBN-13</strong>${book.isbn}</div>
          </div>

          <div class="format-picker" role="group" aria-label="Choose book format">
            ${book.formats
              .map((fmt) => {
                const price = getFormatPrice(book, fmt);
                return `
                  <button
                    type="button"
                    class="format-opt ${fmt === state.activeBookFormat ? "active" : ""}"
                    data-pick-format="${fmt}"
                  >
                    <strong>${fmt}</strong>
                    <small>${formatINR(price)}</small>
                  </button>
                `;
              })
              .join("")}
          </div>

          <div class="price-block">
            <span class="price-current" style="font-size:1.45rem">${formatINR(activePrice)}</span>
            <span class="price-original">${formatINR(Math.round(activePrice * 1.35))}</span>
          </div>

          <div class="detail-actions">
            <button type="button" class="btn btn-primary btn-lg" id="detailAddCartBtn">
              Add ${state.activeBookFormat} to Bag
            </button>
            <button type="button" class="btn btn-outline btn-lg" id="detailWishBtn">
              ${isWished ? "♥ Saved in Wishlist" : "♡ Save to Wishlist"}
            </button>
          </div>
        </div>
      </div>

      <div class="reviews-section">
        <h3>Reader Reviews (${reviews.length})</h3>
        <div>
          ${reviews
            .map(
              (r) => `
                <div class="review-card">
                  <div class="review-head">
                    <strong>${escapeHTML(r.author)}</strong>
                    <span><span class="stars">${renderStars(r.rating)}</span> • ${escapeHTML(r.date)}</span>
                  </div>
                  <p>${escapeHTML(r.text)}</p>
                </div>
              `
            )
            .join("")}
        </div>

        <form class="review-form" id="addReviewForm">
          <strong>Write a Reader Review</strong>
          <div class="form-row-between">
            <label for="reviewRatingSelect" style="font-size:0.84rem;">Your Rating</label>
            <select id="reviewRatingSelect" style="padding:0.35rem 0.6rem;border-radius:6px;border:1px solid var(--border-strong);">
              <option value="5">★★★★★ (5/5)</option>
              <option value="4">★★★★☆ (4/5)</option>
              <option value="3">★★★☆☆ (3/5)</option>
              <option value="2">★★☆☆☆ (2/5)</option>
              <option value="1">★☆☆☆☆ (1/5)</option>
            </select>
          </div>
          <textarea id="reviewTextInput" placeholder="${
            state.session
              ? `Share your thoughts as ${state.session.name}...`
              : "Sign in to post a verified reader review..."
          }" required></textarea>
          <div>
            <button type="submit" class="btn btn-outline btn-sm">
              ${state.session ? "Publish Review" : "Sign In to Review"}
            </button>
          </div>
        </form>
      </div>
    `;

    attachCoverFallbacks(container);

    container.querySelectorAll("[data-pick-format]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeBookFormat = btn.dataset.pickFormat;
        renderBookModalContent(book);
      });
    });

    container.querySelector("#detailAddCartBtn").addEventListener("click", () => {
      addToCart(book.id, state.activeBookFormat);
    });

    container.querySelector("#detailWishBtn").addEventListener("click", () => {
      toggleWishlist(book.id);
      renderBookModalContent(book);
    });

    container.querySelector("#addReviewForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.session) {
        closeAllOverlays();
        openAuthModal("signin");
        showToast("Please sign in to publish a review.", "info");
        return;
      }
      const text = container.querySelector("#reviewTextInput").value.trim();
      const rating = Number(container.querySelector("#reviewRatingSelect").value);
      if (text.length < 6) {
        showToast("Please write at least a short sentence for your review.", "error");
        return;
      }
      if (!state.customReviews[book.id]) state.customReviews[book.id] = [];
      state.customReviews[book.id].unshift({
        author: state.session.name,
        rating,
        date: "Just now",
        text,
      });
      saveJSON(STORAGE_KEYS.REVIEWS, state.customReviews);
      renderBookModalContent(book);
      showToast("Thanks! Your review has been published.", "success");
    });
  }

  // =========================================================================
  // Cart & Promo Code Logic
  // =========================================================================
  function addToCart(bookId, format = "Paperback") {
    const book = BOOKS.find((b) => b.id === bookId);
    if (!book) return;

    const chosenFormat = book.formats.includes(format) ? format : book.formats[0];
    const unitPrice = getFormatPrice(book, chosenFormat);
    const existing = state.cart.find((item) => item.id === bookId && item.format === chosenFormat);

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        id: book.id,
        format: chosenFormat,
        price: unitPrice,
        qty: 1,
      });
    }

    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
    showToast(`Added “${book.title}” (${chosenFormat}) to bag.`, "success");
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
    }
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function computeCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const promo = state.promoCode ? PROMO_CODES[state.promoCode] : null;
    const discount = promo ? Math.round((subtotal * promo.percent) / 100) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = afterDiscount + shipping;
    const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
    return { subtotal, discount, shipping, total, totalItems };
  }

  function renderCart() {
    const { subtotal, discount, shipping, total, totalItems } = computeCartTotals();
    document.getElementById("cartCount").textContent = totalItems;
    document.getElementById("cartDrawerCount").textContent = totalItems;

    const progressEl = document.getElementById("shippingProgress");
    const container = document.getElementById("cartItemsContainer");
    const footer = document.getElementById("cartFooter");

    if (state.cart.length === 0) {
      progressEl.hidden = true;
      footer.hidden = true;
      container.innerHTML = `
        <div class="drawer-empty">
          <h3>Your reading bag is empty</h3>
          <p>Explore our curated bestsellers and add your next favorite read.</p>
          <button type="button" class="btn btn-primary btn-sm" data-close-drawer="cartDrawer">Browse Books</button>
        </div>
      `;
      return;
    }

    progressEl.hidden = false;
    footer.hidden = false;

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));
    const pct = Math.min(100, Math.round(((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100));
    progressEl.innerHTML =
      remaining === 0
        ? `<strong>Unlocked!</strong> You qualify for <strong>Free Express Delivery</strong>.
           <div class="progress-track"><div class="progress-fill" style="width:100%"></div></div>`
        : `Add <strong>${formatINR(remaining)}</strong> more for <strong>Free Express Delivery</strong>.
           <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>`;

    container.innerHTML = state.cart
      .map((item, idx) => {
        const book = BOOKS.find((b) => b.id === item.id);
        if (!book) return "";
        return `
          <div class="cart-item">
            <img src="${getCoverUrl(book)}" data-book-id="${book.id}" alt="${escapeHTML(book.title)}" />
            <div>
              <div class="cart-item-head">
                <h4 class="cart-item-title">${escapeHTML(book.title)}</h4>
                <button type="button" class="remove-btn" data-remove-cart="${idx}">Remove</button>
              </div>
              <p class="cart-item-sub">${escapeHTML(book.author)} • ${escapeHTML(item.format)}</p>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button type="button" data-qty-idx="${idx}" data-qty-delta="-1" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-idx="${idx}" data-qty-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <strong>${formatINR(item.price * item.qty)}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    attachCoverFallbacks(container);

    document.getElementById("cartSubtotal").textContent = formatINR(subtotal);
    document.getElementById("cartShipping").textContent = shipping === 0 ? "Free" : formatINR(shipping);
    document.getElementById("cartTotal").textContent = formatINR(total);

    const discountRow = document.getElementById("discountRow");
    if (discount > 0 && state.promoCode) {
      discountRow.hidden = false;
      document.getElementById("discountCodeLabel").textContent = state.promoCode;
      document.getElementById("cartDiscount").textContent = `-${formatINR(discount)}`;
    } else {
      discountRow.hidden = true;
    }
  }

  // =========================================================================
  // Wishlist Logic
  // =========================================================================
  function toggleWishlist(bookId) {
    const book = BOOKS.find((b) => b.id === bookId);
    if (!book) return;

    const idx = state.wishlist.indexOf(bookId);
    if (idx === -1) {
      state.wishlist.push(bookId);
      showToast(`Saved “${book.title}” to your wishlist.`, "success");
    } else {
      state.wishlist.splice(idx, 1);
      showToast(`Removed “${book.title}” from wishlist.`, "info");
    }

    saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
    renderWishlist();
    renderCatalog();
  }

  function renderWishlist() {
    document.getElementById("wishlistCount").textContent = state.wishlist.length;
    document.getElementById("wishlistDrawerCount").textContent = state.wishlist.length;

    const container = document.getElementById("wishlistItemsContainer");
    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty">
          <h3>No saved books yet</h3>
          <p>Tap the heart icon on any book to build your personal reading list.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = state.wishlist
      .map((id) => {
        const book = BOOKS.find((b) => b.id === id);
        if (!book) return "";
        return `
          <div class="cart-item">
            <img src="${getCoverUrl(book)}" data-book-id="${book.id}" alt="${escapeHTML(book.title)}" />
            <div>
              <div class="cart-item-head">
                <h4 class="cart-item-title">${escapeHTML(book.title)}</h4>
                <button type="button" class="remove-btn" data-toggle-wish="${book.id}">Remove</button>
              </div>
              <p class="cart-item-sub">${escapeHTML(book.author)} • ${formatINR(book.price)}</p>
              <div class="cart-item-controls">
                <button type="button" class="btn btn-primary btn-sm" data-move-to-cart="${book.id}">Move to Bag</button>
                <button type="button" class="btn btn-outline btn-sm" data-view-book="${book.id}">Details</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    attachCoverFallbacks(container);
  }

  // =========================================================================
  // Authentication (Login, Sign Up, Password Strength & Account Dashboard)
  // =========================================================================
  function renderAuthSlot() {
    const slot = document.getElementById("authSlot");
    const heroBtn = document.getElementById("heroAuthBtn");
    const bannerBtn = document.getElementById("openAuthFromBanner");

    if (state.session) {
      const initials = state.session.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

      slot.innerHTML = `
        <button type="button" class="user-chip" id="openAccountBtn" aria-label="Open reader account">
          <span class="user-avatar">${escapeHTML(initials)}</span>
          <span>${escapeHTML(state.session.name.split(" ")[0])}</span>
        </button>
      `;
      slot.querySelector("#openAccountBtn").addEventListener("click", openAccountModal);
      heroBtn.textContent = "View My Account";
      bannerBtn.textContent = `Hi, ${state.session.name.split(" ")[0]} →`;
    } else {
      slot.innerHTML = `<button type="button" class="btn btn-primary btn-sm" id="loginOpenBtn">Sign In</button>`;
      slot.querySelector("#loginOpenBtn").addEventListener("click", () => openAuthModal("signin"));
      heroBtn.textContent = "Create Reader Account";
      bannerBtn.textContent = "Join Lumina Club →";
    }
  }

  function openAuthModal(tab = "signin") {
    switchAuthTab(tab);
    clearAuthErrors();
    openModal("authModal");
  }

  function switchAuthTab(tab) {
    const isSignIn = tab === "signin";
    document.getElementById("tabSignIn").classList.toggle("active", isSignIn);
    document.getElementById("tabSignUp").classList.toggle("active", !isSignIn);
    document.getElementById("tabSignIn").setAttribute("aria-selected", String(isSignIn));
    document.getElementById("tabSignUp").setAttribute("aria-selected", String(!isSignIn));

    document.getElementById("loginForm").hidden = !isSignIn;
    document.getElementById("registerForm").hidden = isSignIn;

    document.getElementById("authModalHeading").textContent = isSignIn ? "Welcome Back" : "Join Lumina Books";
    document.getElementById("authModalSubtext").textContent = isSignIn
      ? "Sign in to sync your cart, wishlist, and order history."
      : "Create a free account to track orders, save wishlists, and post reviews.";
  }

  function clearAuthErrors() {
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
    document.getElementById("loginAlert").hidden = true;
    document.getElementById("registerAlert").hidden = true;
  }

  function evaluatePasswordStrength(pw) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;

    const bar = document.getElementById("strengthBar");
    const label = document.getElementById("strengthLabel");
    const levels = [
      { width: "0%", color: "transparent", text: "Use 8+ characters with a mix of letters & numbers" },
      { width: "25%", color: "#c0392b", text: "Weak — add uppercase letters & numbers" },
      { width: "55%", color: "#e67e22", text: "Fair — add a symbol for stronger security" },
      { width: "80%", color: "#2e8b57", text: "Good — solid reader password" },
      { width: "100%", color: "#1b4332", text: "Strong — excellent password!" },
    ];
    const lvl = pw.length === 0 ? levels[0] : levels[Math.max(1, score)];
    bar.style.width = lvl.width;
    bar.style.background = lvl.color;
    label.textContent = lvl.text;
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    clearAuthErrors();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    let valid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("loginEmailError").textContent = "Enter a valid email address.";
      valid = false;
    }
    if (password.length < 6) {
      document.getElementById("loginPasswordError").textContent = "Password must be at least 6 characters.";
      valid = false;
    }
    if (!valid) return;

    const user = state.users.find(
      (u) => u.email.toLowerCase() === email && u.passwordHash === simpleHash(password)
    );

    if (!user) {
      const alertEl = document.getElementById("loginAlert");
      alertEl.textContent = "Invalid email or password. Try the demo account or create a new one.";
      alertEl.hidden = false;
      return;
    }

    state.session = {
      name: user.name,
      email: user.email,
      genre: user.genre,
      joinedAt: user.joinedAt,
    };
    saveJSON(STORAGE_KEYS.SESSION, state.session);
    renderAuthSlot();
    closeAllOverlays();
    showToast(`Welcome back, ${user.name}!`, "success");
  }

  function handleRegisterSubmit(e) {
    e.preventDefault();
    clearAuthErrors();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirm").value;
    const genre = document.getElementById("regGenre").value;

    let valid = true;
    if (name.length < 2) {
      document.getElementById("regNameError").textContent = "Please enter your full name.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("regEmailError").textContent = "Enter a valid email address.";
      valid = false;
    }
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      document.getElementById("regPasswordError").textContent =
        "Use at least 8 characters, including an uppercase letter and a number.";
      valid = false;
    }
    if (password !== confirm) {
      document.getElementById("regConfirmError").textContent = "Passwords do not match.";
      valid = false;
    }
    if (!valid) return;

    if (state.users.some((u) => u.email.toLowerCase() === email)) {
      const alertEl = document.getElementById("registerAlert");
      alertEl.textContent = "An account with this email already exists. Please sign in instead.";
      alertEl.hidden = false;
      return;
    }

    const newUser = {
      name,
      email,
      passwordHash: simpleHash(password),
      genre,
      joinedAt: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    };

    state.users.push(newUser);
    saveJSON(STORAGE_KEYS.USERS, state.users);

    state.session = {
      name: newUser.name,
      email: newUser.email,
      genre: newUser.genre,
      joinedAt: newUser.joinedAt,
    };
    saveJSON(STORAGE_KEYS.SESSION, state.session);

    document.getElementById("registerForm").reset();
    evaluatePasswordStrength("");
    renderAuthSlot();
    closeAllOverlays();
    showToast(`Account created! Welcome to Lumina Books, ${name}.`, "success");
  }

  function openAccountModal() {
    if (!state.session) {
      openAuthModal("signin");
      return;
    }

    const userOrders = state.orders.filter((o) => o.userEmail === state.session.email);
    const { totalItems } = computeCartTotals();
    const initials = state.session.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const container = document.getElementById("accountModalContent");
    container.innerHTML = `
      <div class="auth-header">
        <span class="eyebrow">Reader Profile</span>
        <h2 id="accountModalTitle">My Lumina Account</h2>
      </div>

      <div class="account-banner">
        <div class="account-avatar-lg">${escapeHTML(initials)}</div>
        <div>
          <strong style="font-size:1.05rem;display:block;">${escapeHTML(state.session.name)}</strong>
          <div style="font-size:0.84rem;color:var(--ink-muted);">${escapeHTML(state.session.email)}</div>
          <div style="font-size:0.78rem;color:var(--brand);margin-top:0.2rem;">
            Favorite Genre: ${escapeHTML(state.session.genre)} • Member since ${escapeHTML(state.session.joinedAt)}
          </div>
        </div>
      </div>

      <div class="account-stats">
        <div class="stat-tile"><strong>${userOrders.length}</strong><span>Orders Placed</span></div>
        <div class="stat-tile"><strong>${state.wishlist.length}</strong><span>Saved Books</span></div>
        <div class="stat-tile"><strong>${totalItems}</strong><span>In Bag</span></div>
      </div>

      <h3 style="font-family:var(--font-serif);margin:0 0 0.75rem;">Recent Orders</h3>
      <div style="margin-bottom:1.25rem;">
        ${
          userOrders.length === 0
            ? `<p style="color:var(--ink-muted);font-size:0.88rem;margin:0;">You haven't placed an order yet. Use code <strong>READ20</strong> for 20% off your first purchase!</p>`
            : userOrders
                .map(
                  (order) => `
                    <div class="order-card">
                      <div class="order-card-head">
                        <span>Order #${escapeHTML(order.id)}</span>
                        <span style="color:var(--brand);">${formatINR(order.total)}</span>
                      </div>
                      <div style="color:var(--ink-muted);font-size:0.78rem;margin-bottom:0.35rem;">
                        ${escapeHTML(order.date)} • ${escapeHTML(order.paymentMethod)} • Delivering to ${escapeHTML(order.city)}
                      </div>
                      <div>${order.items.map((i) => `${escapeHTML(i.title)} (×${i.qty})`).join(", ")}</div>
                    </div>
                  `
                )
                .join("")
        }
      </div>

      <div style="display:flex;gap:0.75rem;justify-content:flex-end;">
        <button type="button" class="btn btn-outline" id="logoutBtn">Sign Out</button>
        <button type="button" class="btn btn-primary" data-close-modal="accountModal">Continue Browsing</button>
      </div>
    `;

    container.querySelector("#logoutBtn").addEventListener("click", () => {
      state.session = null;
      saveJSON(STORAGE_KEYS.SESSION, null);
      renderAuthSlot();
      closeAllOverlays();
      showToast("You have been signed out.", "info");
    });

    openModal("accountModal");
  }

  // =========================================================================
  // Checkout Flow
  // =========================================================================
  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast("Your bag is empty.", "error");
      return;
    }

    if (!state.session) {
      closeAllOverlays();
      openAuthModal("signin");
      showToast("Please sign in or create an account to complete checkout.", "info");
      return;
    }

    closeDrawer("cartDrawer", false);
    const { subtotal, discount, shipping, total, totalItems } = computeCartTotals();

    document.getElementById("checkoutFormView").hidden = false;
    document.getElementById("checkoutSuccessView").hidden = true;
    document.getElementById("checkoutForm").reset();
    document.getElementById("shipName").value = state.session.name;
    document.getElementById("checkoutAlert").hidden = true;
    document.getElementById("checkoutSummary").innerHTML = `
      <div class="summary-row"><span>Items (${totalItems})</span><span>${formatINR(subtotal)}</span></div>
      ${
        discount > 0
          ? `<div class="summary-row discount-row"><span>Discount (${state.promoCode})</span><span>-${formatINR(discount)}</span></div>`
          : ""
      }
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? "Free" : formatINR(shipping)}</span></div>
      <div class="summary-row total-row"><strong>Amount Payable</strong><strong>${formatINR(total)}</strong></div>
    `;

    openModal("checkoutModal");
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const alertEl = document.getElementById("checkoutAlert");
    alertEl.hidden = true;

    const name = document.getElementById("shipName").value.trim();
    const phone = document.getElementById("shipPhone").value.trim();
    const address = document.getElementById("shipAddress").value.trim();
    const city = document.getElementById("shipCity").value.trim();
    const pin = document.getElementById("shipPin").value.trim();
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "UPI";

    if (!name || phone.length < 8 || address.length < 5 || !city || pin.length < 4) {
      alertEl.textContent = "Please complete all delivery details accurately.";
      alertEl.hidden = false;
      return;
    }

    const { total } = computeCartTotals();
    const orderId = `LUM-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      userEmail: state.session.email,
      recipient: name,
      city,
      paymentMethod,
      total,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      items: state.cart.map((item) => {
        const b = BOOKS.find((x) => x.id === item.id);
        return { title: b ? b.title : item.id, format: item.format, qty: item.qty, price: item.price };
      }),
    };

    state.orders.unshift(newOrder);
    saveJSON(STORAGE_KEYS.ORDERS, state.orders);

    state.cart = [];
    state.promoCode = null;
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();

    const successView = document.getElementById("checkoutSuccessView");
    document.getElementById("checkoutFormView").hidden = true;
    successView.hidden = false;
    successView.innerHTML = `
      <div class="order-success">
        <div class="success-check">✓</div>
        <span class="eyebrow">Order Confirmed</span>
        <h2 style="font-family:var(--font-serif);margin:0 0 0.5rem;">Thank you, ${escapeHTML(name)}!</h2>
        <p style="color:var(--ink-secondary);margin:0 0 1.25rem;">
          Your order <strong>#${orderId}</strong> (${formatINR(total)} via ${escapeHTML(paymentMethod)}) is being packed and will dispatch within 24 hours to <strong>${escapeHTML(city)}</strong>.
        </p>
        <div style="display:flex;gap:0.7rem;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline" id="viewOrdersAfterCheckout">View My Orders</button>
          <button type="button" class="btn btn-primary" id="doneCheckoutBtn">Continue Shopping</button>
        </div>
      </div>
    `;

    successView.querySelector("#doneCheckoutBtn").addEventListener("click", closeAllOverlays);
    successView.querySelector("#viewOrdersAfterCheckout").addEventListener("click", () => {
      closeAllOverlays();
      openAccountModal();
    });

    showToast(`Order #${orderId} placed successfully!`, "success");
  }

  // =========================================================================
  // Drawers & Modals Controller
  // =========================================================================
  function showOverlay() {
    document.getElementById("overlay").hidden = false;
    document.body.classList.add("no-scroll");
  }

  function hideOverlayIfNoneOpen() {
    const anyDrawer = document.querySelector(".drawer.open");
    const anyModal = Array.from(document.querySelectorAll(".modal")).some((m) => !m.hidden);
    if (!anyDrawer && !anyModal) {
      document.getElementById("overlay").hidden = true;
      document.body.classList.remove("no-scroll");
    }
  }

  function openDrawer(id) {
    closeAllOverlays();
    const drawer = document.getElementById(id);
    if (!drawer) return;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    showOverlay();
  }

  function closeDrawer(id, updateOverlay = true) {
    const drawer = document.getElementById(id);
    if (!drawer) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (updateOverlay) hideOverlayIfNoneOpen();
  }

  function openModal(id) {
    document.querySelectorAll(".drawer.open").forEach((d) => {
      d.classList.remove("open");
      d.setAttribute("aria-hidden", "true");
    });
    document.querySelectorAll(".modal").forEach((m) => {
      if (m.id !== id) m.hidden = true;
    });
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    showOverlay();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    hideOverlayIfNoneOpen();
  }

  function closeAllOverlays() {
    document.querySelectorAll(".drawer.open").forEach((d) => {
      d.classList.remove("open");
      d.setAttribute("aria-hidden", "true");
    });
    document.querySelectorAll(".modal").forEach((m) => {
      m.hidden = true;
    });
    document.getElementById("overlay").hidden = true;
    document.body.classList.remove("no-scroll");
  }

  // =========================================================================
  // Global Event Wiring
  // =========================================================================
  function bindEvents() {
    // Delegated clicks across catalog, drawers, spotlight, and modals
    document.addEventListener("click", (e) => {
      const viewBtn = e.target.closest("[data-view-book]");
      if (viewBtn) {
        openBookModal(viewBtn.dataset.viewBook);
        return;
      }

      const addCartBtn = e.target.closest("[data-add-cart]");
      if (addCartBtn) {
        addToCart(addCartBtn.dataset.addCart);
        return;
      }

      const wishBtn = e.target.closest("[data-toggle-wish]");
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }

      const moveCartBtn = e.target.closest("[data-move-to-cart]");
      if (moveCartBtn) {
        const id = moveCartBtn.dataset.moveToCart;
        addToCart(id);
        toggleWishlist(id);
        return;
      }

      const qtyBtn = e.target.closest("[data-qty-idx]");
      if (qtyBtn) {
        updateCartQty(Number(qtyBtn.dataset.qtyIdx), Number(qtyBtn.dataset.qtyDelta));
        return;
      }

      const removeBtn = e.target.closest("[data-remove-cart]");
      if (removeBtn) {
        removeCartItem(Number(removeBtn.dataset.removeCart));
        return;
      }

      const closeDrawerBtn = e.target.closest("[data-close-drawer]");
      if (closeDrawerBtn) {
        closeDrawer(closeDrawerBtn.dataset.closeDrawer);
        return;
      }

      const closeModalBtn = e.target.closest("[data-close-modal]");
      if (closeModalBtn) {
        closeModal(closeModalBtn.dataset.closeModal);
        return;
      }

      const searchPick = e.target.closest("[data-search-pick]");
      if (searchPick) {
        document.getElementById("searchDropdown").hidden = true;
        openBookModal(searchPick.dataset.searchPick);
        return;
      }

      const catBtn = e.target.closest("[data-category]");
      if (catBtn) {
        setCategory(catBtn.dataset.category);
        if (catBtn.classList.contains("sub-nav-link")) {
          document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      const footerCat = e.target.closest("[data-footer-cat]");
      if (footerCat) {
        setCategory(footerCat.dataset.footerCat);
        return;
      }

      // Close search dropdown when clicking outside
      if (!e.target.closest(".search-wrapper")) {
        document.getElementById("searchDropdown").hidden = true;
      }
    });

    // Overlay backdrop & Escape key
    document.getElementById("overlay").addEventListener("click", closeAllOverlays);
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal.id);
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllOverlays();
        document.getElementById("searchDropdown").hidden = true;
      }
    });

    // Header Drawers & Auth triggers
    document.getElementById("cartToggle").addEventListener("click", () => openDrawer("cartDrawer"));
    document.getElementById("wishlistToggle").addEventListener("click", () => openDrawer("wishlistDrawer"));
    document.getElementById("footerCartBtn").addEventListener("click", () => openDrawer("cartDrawer"));
    document.getElementById("footerWishlistBtn").addEventListener("click", () => openDrawer("wishlistDrawer"));

    document.getElementById("openAuthFromBanner").addEventListener("click", () => {
      state.session ? openAccountModal() : openAuthModal("signup");
    });
    document.getElementById("heroAuthBtn").addEventListener("click", () => {
      state.session ? openAccountModal() : openAuthModal("signup");
    });
    document.getElementById("footerLoginBtn").addEventListener("click", () => {
      state.session ? openAccountModal() : openAuthModal("signin");
    });

    // Search Input
    const searchInput = document.getElementById("searchInput");
    const searchClear = document.getElementById("searchClear");
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      searchClear.hidden = !state.search;
      renderSearchDropdown(state.search);
      renderCatalog();
    });
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      state.search = "";
      searchClear.hidden = true;
      document.getElementById("searchDropdown").hidden = true;
      renderCatalog();
    });

    // Format & Sort Selects
    document.getElementById("formatFilter").addEventListener("change", (e) => {
      state.format = e.target.value;
      renderCatalog();
    });
    document.getElementById("sortSelect").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });
    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
      state.category = "All";
      state.format = "All";
      state.sort = "featured";
      state.search = "";
      searchInput.value = "";
      searchClear.hidden = true;
      document.getElementById("formatFilter").value = "All";
      document.getElementById("sortSelect").value = "featured";
      setCategory("All");
    });

    // Promo Code Form
    document.getElementById("promoForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("promoInput");
      const status = document.getElementById("promoStatus");
      const code = input.value.trim().toUpperCase();

      if (PROMO_CODES[code]) {
        state.promoCode = code;
        status.textContent = `Applied ${code}: ${PROMO_CODES[code].label}`;
        status.className = "promo-status ok";
        status.hidden = false;
        renderCart();
        showToast(`Promo code ${code} applied!`, "success");
      } else {
        state.promoCode = null;
        status.textContent = "Invalid code. Try READ20 or WELCOME10.";
        status.className = "promo-status err";
        status.hidden = false;
        renderCart();
      }
    });

    // Auth Tabs, Demo Fill, Password Toggle & Forms
    document.getElementById("tabSignIn").addEventListener("click", () => switchAuthTab("signin"));
    document.getElementById("tabSignUp").addEventListener("click", () => switchAuthTab("signup"));

    document.getElementById("fillDemoBtn").addEventListener("click", () => {
      document.getElementById("loginEmail").value = "reader@luminabooks.com";
      document.getElementById("loginPassword").value = "Reader@123";
    });

    document.querySelectorAll(".toggle-pw").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        const hidden = input.type === "password";
        input.type = hidden ? "text" : "password";
        btn.textContent = hidden ? "Hide" : "Show";
      });
    });

    document.getElementById("regPassword").addEventListener("input", (e) => {
      evaluatePasswordStrength(e.target.value);
    });

    document.getElementById("loginForm").addEventListener("submit", handleLoginSubmit);
    document.getElementById("registerForm").addEventListener("submit", handleRegisterSubmit);

    // Checkout
    document.getElementById("checkoutOpenBtn").addEventListener("click", openCheckoutModal);
    document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);

    // Newsletter Form
    document.getElementById("newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("newsletterEmail");
      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid email address.", "error");
        return;
      }
      input.value = "";
      showToast("Subscribed! Use code WELCOME10 at checkout for 10% off.", "success");
    });
  }

  // Initialize App
  function init() {
    ensureDemoUser();
    renderAuthSlot();
    renderSpotlight();
    renderCatalog();
    renderCart();
    renderWishlist();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
