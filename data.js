window.HB = (() => {
  const CONFIG = {
    SUPABASE_URL: "https://kcxuaoqdhtuyblpmgioc.supabase.co",
    SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtjeHVhb3FkaHR1eWJscG1naW9jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI0MTIxMDgsImV4cCI6MjEwNzk4ODEwOH0.jnIRhe493d40DCSftPKW-aJgjPZR_b-cmr_wXDsrY7Q",
    ADMIN_USER: "",
    ADMIN_PASS: "",
    ADMIN_EMAIL_SUFFIX: "",
    WHATSAPP: "917902770041",
    BRAND: "Hola Brownie",
    CITY: "Mangaluru",
    INSTAGRAM: "https://www.instagram.com/holabrownie_mangalore/",
    EMAIL: "holabrowniemglr@gmail.com",
    CURRENCY: "₹",
    DELIVERY: 50,
    FREE_OVER: 999,
    BUNDLE_QTY: 6,
    BUNDLE_OFF: 15
  };

  const live = () =>
    Boolean(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY);

  const K = "hb3_";

  const read = (key, fallback) => {
    try {
      const value = JSON.parse(localStorage.getItem(K + key));
      return value ?? fallback;
    } catch {
      return fallback;
    }
  };

  const write = (key, value) => {
    try {
      localStorage.setItem(K + key, JSON.stringify(value));
    } catch (error) {
      console.error("Local storage write failed:", error);
    }
  };

  const IMG = {
    classic: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    nutella: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=900&q=85",
    biscoff: "https://images.unsplash.com/photo-1515037028865-0a2a82603f7c?auto=format&fit=crop&w=900&q=85",
    redvelvet: "https://images.unsplash.com/photo-1616541823729-00fe0dbc7a70?auto=format&fit=crop&w=900&q=85",
    oreo: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=900&q=85",
    triple: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    cups: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=900&q=85",
    hazel: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=900&q=85"
  };

  const SEED = {
    settings: {
      announcement:
        "Baked fresh every morning · Free delivery over " +
        CONFIG.CURRENCY + CONFIG.FREE_OVER,
      heroTitle: "Made to Make You Melt",
      heroSub:
        "Fudgy brownies, soft cakes and dessert cups — hand-made in tiny batches with premium cocoa, delivered warm to your door.",
      banner: "Fresh batches, made with love",
      hours: "9:00 – 21:00",
      deliveryAreas: "Mangaluru and nearby areas",
      deliveryFee: CONFIG.DELIVERY,
      freeDeliveryOver: CONFIG.FREE_OVER,
      whatsapp: CONFIG.WHATSAPP,
      minOrder: 0,
      preorderDays: 7
    },

    categories: [
      { id: "c1", name: "Brownies", sort: 1 },
      { id: "c2", name: "Cakes", sort: 2 },
      { id: "c3", name: "Dessert Cups", sort: 3 },
      { id: "c4", name: "Gifting", sort: 4 }
    ],

    products: [
      {
        id: "classic",
        name: "Classic Fudge",
        category: "Brownies",
        price: 180,
        tag: "Best seller",
        img: IMG.classic,
        desc: "Deeply chocolatey, soft-centred, properly fudgy.",
        ingredients: ["Dark chocolate", "Cocoa", "Butter"],
        allergens: ["Milk", "Gluten"],
        occasions: ["thankyou", "congrats"],
        sold_out: false,
        active: true,
        sort: 1
      },
      {
        id: "nutella",
        name: "Hazelnut Swirl",
        category: "Brownies",
        price: 220,
        tag: "Fan favourite",
        img: IMG.nutella,
        desc: "Rich brownie with a creamy hazelnut-chocolate swirl.",
        ingredients: ["Chocolate", "Hazelnut", "Cocoa"],
        allergens: ["Milk", "Gluten", "Nuts"],
        occasions: ["thankyou", "birthday"],
        sold_out: false,
        active: true,
        sort: 2
      },
      {
        id: "biscoff",
        name: "Lotus Biscoff",
        category: "Brownies",
        price: 200,
        tag: "Crowd pleaser",
        img: IMG.biscoff,
        desc: "Fudgy chocolate meets caramelised biscuit crunch.",
        ingredients: ["Chocolate", "Biscoff", "Butter"],
        allergens: ["Milk", "Gluten"],
        occasions: ["thankyou", "congrats"],
        sold_out: false,
        active: true,
        sort: 3
      },
      {
        id: "oreo",
        name: "Oreo Crunch",
        category: "Brownies",
        price: 190,
        tag: "Cookie crunch",
        img: IMG.oreo,
        desc: "Brownie loaded with crunchy cookie pieces.",
        ingredients: ["Chocolate", "Cookies", "Butter"],
        allergens: ["Milk", "Gluten"],
        occasions: ["thankyou", "congrats"],
        sold_out: false,
        active: true,
        sort: 4
      },
      {
        id: "triple",
        name: "Triple Chocolate",
        category: "Brownies",
        price: 200,
        tag: "Extra cocoa",
        img: IMG.triple,
        desc: "Three kinds of chocolate in one ridiculous square.",
        ingredients: ["Dark chocolate", "Milk chocolate", "Cocoa"],
        allergens: ["Milk", "Gluten"],
        occasions: ["thankyou", "congrats"],
        sold_out: false,
        active: true,
        sort: 5
      },
      {
        id: "redvelvet",
        name: "Red Velvet Slice",
        category: "Cakes",
        price: 180,
        tag: "A little fancy",
        img: IMG.redvelvet,
        desc: "Soft cocoa-kissed crumb with cream cheese finish.",
        ingredients: ["Cocoa", "Vanilla", "Cream cheese"],
        allergens: ["Milk", "Gluten", "Egg"],
        occasions: ["birthday", "thankyou"],
        sold_out: false,
        active: true,
        sort: 6
      },
      {
        id: "hazel",
        name: "Hazelnut Crunch Cake",
        category: "Cakes",
        price: 250,
        tag: "Premium",
        img: IMG.hazel,
        desc: "Nutty, chocolate-rich and seriously crunchy.",
        ingredients: ["Chocolate", "Hazelnut", "Cream"],
        allergens: ["Milk", "Gluten", "Nuts"],
        occasions: ["birthday", "thankyou"],
        sold_out: false,
        active: true,
        sort: 7
      },
      {
        id: "bites",
        name: "Brownie Bites Box",
        category: "Dessert Cups",
        price: 150,
        tag: "Shareable",
        img: IMG.cups,
        desc: "Bite-sized pieces made for sharing — or not.",
        ingredients: ["Chocolate", "Cocoa", "Butter"],
        allergens: ["Milk", "Gluten"],
        occasions: ["birthday", "congrats"],
        sold_out: false,
        active: true,
        sort: 8
      },
      {
        id: "cupnut",
        name: "Hazelnut Dessert Cup",
        category: "Dessert Cups",
        price: 170,
        tag: "Layered",
        img: IMG.cups,
        desc: "Brownie, whipped cream and hazelnut crumble layers.",
        ingredients: ["Brownie", "Cream", "Hazelnut"],
        allergens: ["Milk", "Gluten", "Nuts"],
        occasions: ["thankyou", "congrats"],
        sold_out: false,
        active: true,
        sort: 9
      },
      {
        id: "gift",
        name: "Build-a-Box (6)",
        category: "Gifting",
        price: 999,
        tag: "Free delivery",
        img: IMG.classic,
        desc: "Six favourites, boxed and ribboned for gifting.",
        ingredients: ["Your choice", "Ribbon", "Note card"],
        allergens: [],
        occasions: ["birthday", "thankyou"],
        sold_out: false,
        active: true,
        sort: 10
      }
    ],

    coupons: [],
    gallery: [
      { id: "g1", url: IMG.nutella, caption: "Hazelnut swirl, fresh tray" },
      { id: "g2", url: IMG.biscoff, caption: "Biscoff crunch" },
      { id: "g3", url: IMG.triple, caption: "Triple chocolate" },
      { id: "g4", url: IMG.cups, caption: "Dessert cups" }
    ],
    testimonials: [],
    orders: []
  };

  let token = read("token", null);
  let user = read("user", null);
  let refreshToken = read("refresh", null);
  let expiresAt = read("expires", 0);
  const listeners = new Set();

  function emit() {
    listeners.forEach(fn => {
      try {
        fn();
      } catch (error) {
        console.error("Listener error:", error);
      }
    });
  }

  function subscribe(fn) {
    listeners.add(fn);

    const storageHandler = event => {
      if (event.key && event.key.startsWith(K)) emit();
    };

    const visibilityHandler = () => {
      if (!document.hidden) fn();
    };

    window.addEventListener("storage", storageHandler);
    document.addEventListener("visibilitychange", visibilityHandler);

    const timer = setInterval(fn, 30000);

    return () => {
      listeners.delete(fn);
      window.removeEventListener("storage", storageHandler);
      document.removeEventListener("visibilitychange", visibilityHandler);
      clearInterval(timer);
    };
  }

  function localList(table) {
    return read("db_" + table, SEED[table] || []);
  }

  function localSave(table, rows) {
    write("db_" + table, rows);
    emit();
  }

  const AUTH = () => CONFIG.SUPABASE_URL.replace(/\/$/, "") + "/auth/v1";

  function clearSession() {
    token = null; user = null; refreshToken = null; expiresAt = 0;
    write("token", null); write("user", null); write("refresh", null); write("expires", 0);
  }

  function storeSession(data, fallbackEmail) {
    token = data.access_token;
    user = (data.user && data.user.email) || fallbackEmail || user;
    refreshToken = data.refresh_token || refreshToken;
    expiresAt = data.expires_at ? data.expires_at * 1000 : Date.now() + (data.expires_in || 3600) * 1000;
    write("token", token); write("user", user);
    write("refresh", refreshToken); write("expires", expiresAt);
  }

  let refreshing = null;
  function refreshSession() {
    if (!refreshToken) return Promise.resolve(false);
    if (refreshing) return refreshing;
    refreshing = (async () => {
      try {
        const r = await fetch(AUTH() + "/token?grant_type=refresh_token", {
          method: "POST",
          headers: { apikey: CONFIG.SUPABASE_ANON_KEY, "Content-Type": "application/json" },
          body: JSON.stringify({ refresh_token: refreshToken })
        });
        const d = await r.json();
        if (!r.ok || !d.access_token) return false;
        storeSession(d);
        return true;
      } catch { return false; }
      finally { refreshing = null; }
    })();
    return refreshing;
  }

  function expireSession() {
    clearSession();
    try { window.dispatchEvent(new CustomEvent("hb:session-expired")); } catch {}
  }

  async function api(path, options = {}, retried = false) {
    // Renew an admin token shortly before it expires.
    if (token && expiresAt && Date.now() > expiresAt - 60000 && !retried) {
      if (!(await refreshSession())) expireSession();
    }
    const url = CONFIG.SUPABASE_URL.replace(/\/$/, "") +
      "/rest/v1/" + path;

    const headers = Object.assign({
      apikey: CONFIG.SUPABASE_ANON_KEY,
      Authorization: "Bearer " + (token || CONFIG.SUPABASE_ANON_KEY),
      "Content-Type": "application/json"
    }, options.headers || {});

    const response = await fetch(url, Object.assign({}, options, { headers }));
    const responseText = await response.text();

    if (response.status === 401 && token && !retried) {
      if (await refreshSession()) return api(path, options, true);
      expireSession();
      throw new Error("Your session expired. Please sign in again.");
    }

    if (!response.ok) {
      let detail = responseText || ("HTTP " + response.status);
      try {
        const parsed = JSON.parse(responseText);
        detail = parsed.message || parsed.details || parsed.hint || detail;
      } catch {}
      throw new Error("Supabase " + response.status + ": " + detail);
    }

    if (!responseText) return null;

    try {
      return JSON.parse(responseText);
    } catch {
      return responseText;
    }
  }

  const PRIMARY_KEY = {
    products: "id",
    categories: "id",
    orders: "id",
    coupons: "id",
    gallery: "id",
    testimonials: "id",
    settings: "id"
  };

  function keyFor(table) {
    return PRIMARY_KEY[table] || "id";
  }

  // Translate the admin's friendly objects to the actual Supabase table schemas.
  // orders stores its customer/items/totals payload in JSONB `data`.
  // testimonials stores only real table columns: message, approved, and product_tried.
  // coupons stores `discount` and `data`; `id` is its actual primary key.
  function fromDbRow(table, row) {
    if (!row || typeof row !== "object") return row;
    if (table === "orders") {
      const payload = row.data && typeof row.data === "object" ? row.data : {};
      return Object.assign({}, payload, row, { data: row.data });
    }
    if (table === "coupons") {
      const extra = row.data && typeof row.data === "object" ? row.data : {};
      return Object.assign({}, extra, row, {
        id: row.id,
        code: row.code || extra.code || row.id,
        type: extra.type || (Number(row.discount) > 0 ? "percent" : "shipping"),
        value: extra.value != null ? Number(extra.value) : Number(row.discount || 0),
        min_order: extra.min_order != null ? Number(extra.min_order) : 0,
        active: row.active !== false
      });
    }
    if (table === "testimonials") {
      // The testimonials table has no JSONB `data` column.
      // Visibility is controlled by the database boolean `approved`.
      return Object.assign({}, row, {
        text: row.message || "",
        active: row.approved === true,
        product_tried: row.product_tried || "",
        role: "",
        img: ""
      });
    }
    return row;
  }

  function toDbRow(table, row) {
    if (!row || typeof row !== "object") return row;
    if (table === "orders") {
      const { id, created_at, status, data, ...payload } = row;
      return { id, created_at, status, data: Object.assign({}, data && typeof data === "object" ? data : {}, payload) };
    }
    if (table === "coupons") {
      const { id, code, type, value, min_order, active, data, ...extra } = row;
      const couponCode = String(code || id || "").trim().toUpperCase();
      return {
        id: String(id || couponCode),
        code: couponCode,
        discount: type === "percent" ? Number(value || 0) : 0,
        active: active !== false,
        data: Object.assign({}, data && typeof data === "object" ? data : {}, extra, {
          type: type || "percent", value: Number(value || 0), min_order: Number(min_order || 0)
        })
      };
    }
    if (table === "testimonials") {
      const {
        id,
        name,
        rating,
        text,
        message,
        active,
        approved,
        created_at,
        product_tried
      } = row;

      const isUuid = value =>
        typeof value === "string" &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

      const makeUuid = () => {
        if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
          return crypto.randomUUID();
        }
        return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, character => {
          const random = Math.random() * 16 | 0;
          return (character === "x" ? random : (random & 3) | 8).toString(16);
        });
      };

      // Return only real columns from the testimonials table; never send `data`.
      return {
        id: isUuid(id) ? id : makeUuid(),
        name: String(name || "").trim(),
        rating: Math.min(5, Math.max(1, Number(rating || 5))),
        message: String(message || text || "").trim(),
        approved: approved != null ? approved === true : active === true,
        created_at: created_at || new Date().toISOString(),
        product_tried: product_tried == null || String(product_tried).trim() === ""
          ? null
          : String(product_tried).trim()
      };
    }
    return row;
  }

  // PostgREST returns rows in arbitrary order (upserts move rows), so order client-side.
  function sortRows(table, rows) {
    const out = rows.slice();
    const bySort = (a, b) => (Number(a.sort) || 0) - (Number(b.sort) || 0);
    const byNewest = (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0);
    if (table === "products" || table === "categories") out.sort(bySort);
    else if (table === "orders" || table === "testimonials") out.sort(byNewest);
    return out;
  }

  async function list(table) {
    if (!live()) {
      if (table === "settings") return Object.assign({}, SEED.settings, read("db_settings", {}));
      return sortRows(table, localList(table));
    }

    const query = table === "settings"
      ? "settings?select=*&id=eq.1"
      : table + "?select=*";

    const rows = await api(query);

    if (table === "settings") {
      const saved = rows && rows[0] && rows[0].data && typeof rows[0].data === "object" ? rows[0].data : {};
      return Object.assign({}, SEED.settings, saved);
    }

    return sortRows(table, Array.isArray(rows) ? rows.map(row => fromDbRow(table, row)) : []);
  }

  async function save(table, row) {
    if (!row || typeof row !== "object") {
      throw new Error("Cannot save: item data is missing.");
    }

    if (!live()) {
      if (table === "settings") {
        write("db_settings", row);
        emit();
        return row;
      }

      const rows = localList(table);
      const key = keyFor(table);
      const value = row[key];

      if (value == null || value === "") {
        throw new Error("Cannot save " + table + ": missing " + key + ".");
      }

      const index = rows.findIndex(item => String(item[key]) === String(value));

      if (index >= 0) rows[index] = Object.assign({}, rows[index], row);
      else rows.push(row);

      localSave(table, rows);
      return row;
    }

    if (table === "settings") {
      return api("settings?on_conflict=id", {
        method: "POST",
        headers: {
          Prefer: "resolution=merge-duplicates,return=representation"
        },
        body: JSON.stringify({ id: 1, data: row })
      });
    }

    const dbRow = toDbRow(table, row);
    const key = keyFor(table);
    if (dbRow[key] == null || dbRow[key] === "") {
      throw new Error("Cannot save " + table + ": missing " + key + ".");
    }

    return api(table + "?on_conflict=" + encodeURIComponent(key), {
      method: "POST",
      headers: {
        Prefer: "resolution=merge-duplicates,return=representation"
      },
      body: JSON.stringify(dbRow)
    });
  }

  // Insert-only write used by visitors (orders, reviews). Plain INSERT with no
  // read-back, so it needs only an INSERT policy - never SELECT/UPDATE for anon.
  async function create(table, row) {
    if (!row || typeof row !== "object") throw new Error("Cannot save: data is missing.");
    if (!live()) {
      const rows = localList(table);
      rows.unshift(row);
      localSave(table, rows);
      return row;
    }
    await api(table, {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      keepalive: true,
      body: JSON.stringify(toDbRow(table, row))
    });
    return row;
  }

  async function remove(table, id) {
    if (id == null || id === "") {
      throw new Error("Cannot delete: item identifier is missing.");
    }

    if (table === "settings") {
      throw new Error("Store settings cannot be deleted from this panel.");
    }

    const key = keyFor(table);

    if (!live()) {
      const rows = localList(table);
      const updated = rows.filter(item => String(item[key]) !== String(id));

      if (updated.length === rows.length) {
        throw new Error("No matching item found in local data.");
      }

      localSave(table, updated);
      return [{ [key]: id }];
    }

    const deleted = await api(
      table + "?" + encodeURIComponent(key) +
      "=eq." + encodeURIComponent(id) +
      "&select=" + encodeURIComponent(key),
      {
        method: "DELETE",
        headers: { Prefer: "return=representation" }
      }
    );

    if (!Array.isArray(deleted) || deleted.length === 0) {
      throw new Error(
        "Supabase did not confirm deletion. Check the item identifier and DELETE permissions (RLS)."
      );
    }

    return deleted;
  }

  async function bulkUpsert(table, rows) {
    if (!Array.isArray(rows)) {
      throw new Error("Bulk save expects an array of rows.");
    }

    if (!live()) {
      if (table === "settings") {
        write("db_settings", rows[0] || SEED.settings);
        emit();
        return rows;
      }

      localSave(table, rows);
      return rows;
    }

    if (table === "settings") {
      return save("settings", rows[0] || SEED.settings);
    }

    const key = keyFor(table);

    return api(table + "?on_conflict=" + encodeURIComponent(key), {
      method: "POST",
      headers: {
        Prefer: "resolution=merge-duplicates,return=representation"
      },
      body: JSON.stringify(rows.map(row => toDbRow(table, row)))
    });
  }

  async function login(email, password) {
    if (!live()) {
      throw new Error("Supabase configuration is missing.");
    }

    let cleanEmail = String(email || "").trim();

    if (!cleanEmail || !password) {
      throw new Error("Enter your email and password.");
    }
    if (!cleanEmail.includes("@") && CONFIG.ADMIN_EMAIL_SUFFIX) {
      cleanEmail += CONFIG.ADMIN_EMAIL_SUFFIX.startsWith("@") ? CONFIG.ADMIN_EMAIL_SUFFIX : "@" + CONFIG.ADMIN_EMAIL_SUFFIX;
    }
    if (!cleanEmail.includes("@")) {
      throw new Error("Enter the full admin email address.");
    }

    const response = await fetch(
      AUTH() + "/token?grant_type=password",
      {
        method: "POST",
        headers: {
          apikey: CONFIG.SUPABASE_ANON_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: cleanEmail,
          password
        })
      }
    );

    let data = {};
    try { data = await response.json(); } catch {}

    if (!response.ok || !data.access_token) {
      const raw = data.message || data.msg || data.error_description || "";
      throw new Error(/invalid login/i.test(raw) ? "Incorrect email or password." : (raw || "Authentication failed."));
    }

    storeSession(data, cleanEmail);
    return true;
  }

  async function logout() {
    const oldToken = token;

    clearSession();

    if (live() && oldToken) {
      try {
        await fetch(
          AUTH() + "/logout",
          {
            method: "POST",
            headers: {
              apikey: CONFIG.SUPABASE_ANON_KEY,
              Authorization: "Bearer " + oldToken
            }
          }
        );
      } catch (error) {
        console.warn("Supabase logout request failed:", error);
      }
    }
  }

  const session = () => user;

  async function placeOrder(order) {
    if (!order || typeof order !== "object") {
      throw new Error("Order details are missing.");
    }

    const newOrder = Object.assign({}, order, {
      id: order.id || ("o" + Date.now()),
      created_at: order.created_at || new Date().toISOString(),
      status: order.status || "new"
    });

    await create("orders", newOrder);
    return newOrder;
  }

  return {
    CONFIG,
    live,
    list,
    save,
    create,
    remove,
    bulkUpsert,
    subscribe,
    login,
    logout,
    session,
    placeOrder,
    refreshSession,
    emit,
    read,
    write,
    SEED,
    IMG
  };
})();
