
'use strict';
/* ---------- Per-tab identity + per-salesman cart ---------- */
(() => {
  const IDENTITY = 'centi_catalog_requester_v1';
  const PER_USER = new Set([
    'centi_catalog_cart_v1',
    'centi_catalog_cart_no_v1',
    'centi_catalog_shipping_v1',
    'centi_catalog_cart_source_v1',
    'centi_inbox_seen_v1'
  ]);

  const nativeGet = Storage.prototype.getItem;
  const nativeSet = Storage.prototype.setItem;
  const nativeRemove = Storage.prototype.removeItem;

  try {
    // A new tab starts as the last person who chose a name on this device.
    if (nativeGet.call(sessionStorage, IDENTITY) === null) {
      const last = nativeGet.call(localStorage, IDENTITY);
      if (last !== null) nativeSet.call(sessionStorage, IDENTITY, last);
    }
  } catch (e) { /* storage blocked: fall back to normal behaviour */ }

  function tabName() {
    try {
      const raw = nativeGet.call(sessionStorage, IDENTITY);
      return raw ? JSON.parse(raw) : '';
    } catch (e) { return ''; }
  }

  const scoped = (store, key) =>
    store === localStorage && PER_USER.has(key) ? `${key}|${tabName() || '-'}` : key;

  Storage.prototype.getItem = function (key) {
    if (this === localStorage && key === IDENTITY) {
      const own = nativeGet.call(sessionStorage, key);
      return own !== null ? own : nativeGet.call(localStorage, key);
    }
    return nativeGet.call(this, scoped(this, key));
  };

  Storage.prototype.setItem = function (key, value) {
    if (this === localStorage && key === IDENTITY) {
      nativeSet.call(sessionStorage, key, value);      // this tab
      return nativeSet.call(localStorage, key, value); // default for new tabs
    }
    return nativeSet.call(this, scoped(this, key), value);
  };

  Storage.prototype.removeItem = function (key) {
    return nativeRemove.call(this, scoped(this, key));
  };
})();
/* =========================================================
   1. CONFIGURATION
   ========================================================= */

const CONFIG = {
  spreadsheetId: '1wTJRGfmdAARp9d_qNNQ1UUUssuNo5p9tarxPiYllGLo',
  gid: '0',
  currency: 'IDR',
  cacheKey: 'centi_catalog_rows_v1',
  cartKey: 'centi_catalog_cart_v1',
savedOrdersKey: 'centi_catalog_saved_orders_v1',
  settingsKey: 'centi_catalog_settings_v1',
  identityKey: 'centi_catalog_requester_v1',
  refreshInterval: 5 * 60 * 1000
};
const SUPABASE_URL = 'https://rtvxegwgcjoxcmmojhqk.supabase.co';
const SUPABASE_PUBLIC_KEY = 'sb_publishable_but9O4L_QdZiTDU01hVn7w_UJ3VAYa6';
/* =========================================================
   2. LANGUAGE CONFIGURATION
   ========================================================= */

const LANGUAGE_KEY = 'centi_catalog_language_v1';

let currentLanguage =
  localStorage.getItem(LANGUAGE_KEY) === 'id' ? 'id' : 'en';

const LANG = {
  en: {
    connectionSettings: '⚙ Connection settings',
    language: 'Language / Bahasa',
    searchPlaceholder: 'Search SKU or product name…',
    loadingCatalog: 'Loading catalog…',
    connectingCatalog: 'Connecting to product catalog…',
    noProducts: 'No products found',
    tryAnother: 'Try another SKU or product name.',
    refresh: '↻ Refresh',
    selectQuantity: 'Select quantity',
    quantity: 'Quantity',
    subtotal: 'Subtotal',
    addToCart: 'Add to Cart',
    catalog: 'Catalog',
    cart: 'Cart',
    yourOrder: 'Your order',
    differentProducts: 'different products',
    total: 'Total',
    customerType: 'Customer type',
    selectCustomer: 'Select customer',
   
    
    sendTelegram: 'Send to Telegram + Copy',
    copyOrder: 'Copy order text',
    emptyCart: 'Empty cart',
    remove: 'Remove',
    emptyCartTitle: 'Your cart is empty',
    emptyCartText: 'Add products from the catalog.',
    saveSettings: 'Save settings',
    appsScriptURL: 'Apps Script Web App URL',
    orderPIN: 'Order access PIN',
    userSelect: 'Select name',
    changeUser: 'Change user',
    requesterTitle: 'Who is using this device?',
    requesterPrompt: 'Select your name before creating an order.',
    added: 'Added',
    toCart: 'to cart',
    cartEmptied: 'Cart emptied',
    confirmEmpty: 'Are you sure you want to remove all products from your cart?',
    selectName: 'Select your name before sending an order',
    selectCustomerFirst: 'Please select a customer type',
    
    setURL: 'Set your Apps Script URL first',
    enterPIN: 'Enter the order access PIN',
    orderTooLong: 'Order is too long. Copy it instead.',
    telegramTooLong: 'Order is too long for the secure bot request. Copy it instead.',
    confirmTelegram: 'CONFIRM TELEGRAM ORDER',
    
    destination: 'Destination',
    
    confirmSend: 'Are you sure you want to send this order?',
    sending: 'Sending…',
    
    sentTelegram: 'Order sent to Telegram',
    
    orderCopied: 'Order copied',
    copyUnavailable: 'Clipboard unavailable in this browser',
    settingsSaved: 'Settings saved',
    orderFailed: 'Send failed',
    
    catalogUnavailable: 'Catalog unavailable',
    first160: 'Showing first 160 matches. Refine your search to narrow results.',
    close: 'Close',
    sku: 'SKU',
    each: 'each',
    productsLoaded: 'products loaded',
    offline: 'offline',
    
    telegramRejected: 'Telegram rejected the order',
    
    usingSavedCatalog: 'Using saved catalog',
    refreshFailed: 'Refresh failed',
    connectingSheets: 'Connecting to Google Sheets…',
    couldNotLoad: 'Could not load catalog',
    showingFirst: 'Showing first',
    of: 'of',
    products: 'products',
    matching: 'matching products',
    spellingCorrected: 'spelling corrected',
    noEveryWord: 'No product matches every word',
    closest: 'closest products',
    fullTitle: 'found in full product title',
    ranked: 'ranked by relevance',
    sendFailedCopy: 'You can copy the order instead.',
    sentTo: 'Order sent to'
  },

  id: {
    connectionSettings: '⚙ Pengaturan koneksi',
    language: 'Bahasa / Language',
    searchPlaceholder: 'Cari SKU atau nama produk…',
    loadingCatalog: 'Memuat katalog…',
    connectingCatalog: 'Menghubungkan ke katalog produk…',
    noProducts: 'Produk tidak ditemukan',
    tryAnother: 'Coba SKU atau nama produk lainnya.',
    refresh: '↻ Muat ulang',
    selectQuantity: 'Pilih jumlah',
    quantity: 'Jumlah',
    subtotal: 'Subtotal',
    addToCart: 'Tambah ke Keranjang',
    catalog: 'Katalog',
    cart: 'Keranjang',
    yourOrder: 'Pesanan Anda',
    differentProducts: 'produk berbeda',
    total: 'Total',
    destinationPC: 'PC Tujuan',
    selectPC: 'Pilih PC',
    customerType: 'Jenis pelanggan',
    selectCustomer: 'Pilih pelanggan',
    sendToPC: 'Kirim ke PC',
    selectPCFirst: 'Pilih PC terlebih dahulu',
    sendTelegram: 'Kirim ke Telegram + Salin',
    copyOrder: 'Salin teks pesanan',
    emptyCart: 'Kosongkan keranjang',
    remove: 'Hapus',
    emptyCartTitle: 'Keranjang masih kosong',
    emptyCartText: 'Tambahkan produk dari katalog.',
    saveSettings: 'Simpan pengaturan',
    appsScriptURL: 'URL Apps Script Web App',
    orderPIN: 'PIN akses pesanan',
    userSelect: 'Pilih nama',
    changeUser: 'Ganti pengguna',
    requesterTitle: 'Siapa yang menggunakan perangkat ini?',
    requesterPrompt: 'Pilih nama Anda sebelum membuat pesanan.',
    added: 'Ditambahkan',
    toCart: 'ke keranjang',
    cartEmptied: 'Keranjang dikosongkan',
    confirmEmpty: 'Yakin ingin menghapus semua produk dari keranjang?',
    selectName: 'Pilih nama Anda sebelum mengirim pesanan',
    selectCustomerFirst: 'Silakan pilih jenis pelanggan',
    selectDestination: 'Silakan pilih PC tujuan',
    setURL: 'Masukkan URL Apps Script terlebih dahulu',
    enterPIN: 'Masukkan PIN akses pesanan',
    orderTooLong: 'Pesanan terlalu panjang. Silakan salin teks pesanan.',
    telegramTooLong: 'Pesanan terlalu panjang untuk dikirim melalui bot. Silakan salin teks pesanan.',
    confirmTelegram: 'KONFIRMASI PESANAN TELEGRAM',
    confirmPC: 'KONFIRMASI PESANAN KE PC',
    destination: 'Tujuan',
    listenerID: 'ID Listener',
    confirmSend: 'Apakah Anda yakin ingin mengirim pesanan ini?',
    sending: 'Mengirim…',
    sendingPC: 'Mengirim ke PC…',
    sentTelegram: 'Pesanan terkirim ke Telegram',
    sentToPC: 'Pesanan terkirim ke',
    orderCopied: 'Pesanan berhasil disalin',
    copyUnavailable: 'Clipboard tidak tersedia di browser ini',
    settingsSaved: 'Pengaturan berhasil disimpan',
    orderFailed: 'Pengiriman gagal',
    routingFailed: 'Pengiriman ke PC gagal',
    catalogUnavailable: 'Katalog tidak tersedia',
    first160: 'Menampilkan 160 hasil pertama. Persempit pencarian Anda.',
    close: 'Tutup',
    sku: 'SKU',
    each: 'per item',
    productsLoaded: 'produk dimuat',
    offline: 'offline',
    unknownPC: 'PC tidak dikenal',
    telegramRejected: 'Telegram menolak pesanan',
    pcFailed: 'Pengiriman ke PC gagal',
    usingSavedCatalog: 'Menggunakan katalog tersimpan',
    refreshFailed: 'Pembaruan gagal',
    connectingSheets: 'Menghubungkan ke Google Sheets…',
    couldNotLoad: 'Tidak dapat memuat katalog',
    showingFirst: 'Menampilkan',
    of: 'dari',
    products: 'produk',
    matching: 'produk cocok',
    spellingCorrected: 'ejaan diperbaiki',
    noEveryWord: 'Tidak ada produk yang cocok dengan semua kata',
    closest: 'produk terdekat',
    fullTitle: 'ditemukan dalam judul produk lengkap',
    ranked: 'diurutkan berdasarkan relevansi',
    sendFailedCopy: 'Anda dapat menyalin teks pesanan.',
    sentTo: 'Pesanan terkirim ke'
  }
};

function t(key) {
  return LANG[currentLanguage][key] || LANG.en[key] || key;
}

const $ = id => document.getElementById(id);

function setButtonLabel(id, label) {
  const button = $(id);
  if (button) button.textContent = label;
}
function applyLanguage() {
  document.documentElement.lang = currentLanguage;

  const languageSelect = $('languageSelect');
  if (languageSelect) languageSelect.value = currentLanguage;

  $('settingsButton').textContent = t('connectionSettings');
  $('searchInput').placeholder = t('searchPlaceholder');
  $('refreshBtn').textContent = t('refresh');

  $('emptyState').querySelector('strong').textContent = t('noProducts');
  $('emptyState').querySelector('span').textContent = t('tryAnother');

  $('quantityPanel').querySelector('.panel-head strong').textContent =
    t('selectQuantity');

  $('quantityPanel').querySelector('label').textContent = t('quantity');
  const addLabel = document.querySelector('#confirmAddToCart .quantity-add-label');
  if (addLabel) addLabel.textContent = t('addToCart');
  $('navCatalog').lastChild.textContent = t('catalog');
   const importNav = $('navImport');
if (importNav) {
  importNav.lastChild.textContent =
    currentLanguage === 'id' ? 'Impor' : 'Import';
}
  $('navCartLabel').textContent = t('cart');

  $('cartPanel').querySelector('.panel-head strong').textContent =
    t('yourOrder');

  $('cartPanel').querySelector('.total-line span').textContent = t('total');


  setButtonLabel('sendOrder', t('sendTelegram'));
setButtonLabel('copyOrder', t('copyOrder'));
setButtonLabel('emptyCart', t('emptyCart'));

    const pinLabel = $('orderPinLabel');
  if (pinLabel) pinLabel.textContent = t('orderPIN');

   const inboxPinLabel = $('inboxPinLabel');
if (inboxPinLabel) {
  inboxPinLabel.textContent =
    currentLanguage === 'id' ? 'PIN kotak masuk bersama' : 'Shared inbox PIN';
}
  updateRequesterBadge();
  renderProducts();
  renderCart();

}

/* =========================================================
   3. STATE AND STORAGE
   ========================================================= */

const CSV_URL =
  `https://docs.google.com/spreadsheets/d/${CONFIG.spreadsheetId}/export?format=csv&gid=${CONFIG.gid}`;

let products = [];
let cart = readStorage(CONFIG.cartKey, {});
let settings = readStorage(CONFIG.settingsKey, {});
let savedOrders = readStorage(CONFIG.savedOrdersKey, []);
let requesterName = readStorage(CONFIG.identityKey, '');

let toastTimer;
let searchTimer;
let previousSearchQuery = '';
let refreshTimer = null;
let catalogRequest = null;
let selectedProduct = null;
const wooCommerceStockCache = new Map();
const wooCommerceStockExpiry = new Map();
const wooCommerceStockData = new Map();

const stockQueue = [];
const stockQueued = new Set();
const stockInFlight = new Set();

let activeStockBatches = 0;
let stockObserver = null;

const STOCK_BATCH_SIZE = 5;
const STOCK_MAX_CONCURRENT_BATCHES = 4;
const STOCK_CACHE_MS = 5 * 60 * 1000;
const ORDER_LOCATION_KEY = 'centi_catalog_order_location_v1';

let orderLocation = (() => {
  const saved = localStorage.getItem(ORDER_LOCATION_KEY);
  return ['Pusat', 'Cabang Solo'].includes(saved)
    ? saved
    : 'Pusat';
})();

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn(`Could not read storage "${key}".`, error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save storage "${key}".`, error);
  }
}

/* =========================================================
   4. REQUESTER IDENTITY
   ========================================================= */

const REQUESTER_NAMES = [
  'Ye', 'Amin', 'Lukman', 'Resti', 'Bangkit', 'Arif',
  'Raga', 'Rauf', 'Budi', 'Frisky', 'Yudi', 'Serli'
];

// Fixed codes: never renumber. A new salesman gets the next free code.
const SALESMAN_CODES = {
  Ye: '01', Amin: '02', Lukman: '03', Resti: '04',
  Bangkit: '05', Arif: '06', Raga: '07', Rauf: '08',
  Budi: '09', Frisky: '10', Yudi: '11', Serli: '12'
};

function showRequesterPrompt() {
  let overlay = $('requesterIdentityOverlay');

  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'requesterIdentityOverlay';

    overlay.style.cssText = `
      position:fixed;inset:0;z-index:999999;
      display:none;align-items:center;justify-content:center;
      padding:20px;background:rgba(0,0,0,.72);
      font-family:Arial,sans-serif;
    `;

    overlay.innerHTML = `
      <section style="
        width:min(420px,100%);max-height:85vh;overflow:auto;
        padding:22px;background:#fff;color:#222;border-radius:14px;
        box-sizing:border-box
      ">
        <h2>${t('requesterTitle')}</h2>
        <p>${t('requesterPrompt')}</p>
        <div style="
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:9px;
        ">
          ${REQUESTER_NAMES.map(name => `
            <button type="button" data-requester="${esc(name)}"
              style="padding:12px;border:1px solid #ccc;
              border-radius:8px;background:#f7f7f7;
              color:#222;cursor:pointer">
              ${esc(name)}
            </button>
          `).join('')}
        </div>
      </section>
    `;

    document.body.appendChild(overlay);

    overlay.querySelectorAll('[data-requester]').forEach(button => {
      button.addEventListener('click', () => {
        requesterName = button.dataset.requester;
        writeStorage(CONFIG.identityKey, requesterName);
        location.reload();
        overlay.style.display = 'none';
        updateRequesterBadge();
      });
    });
  } else {
    const heading = overlay.querySelector('h2');
    const paragraph = overlay.querySelector('p');

    if (heading) heading.textContent = t('requesterTitle');
    if (paragraph) paragraph.textContent = t('requesterPrompt');
  }

  overlay.style.display = 'flex';
}

function updateRequesterBadge() {
  const badge = $('requesterIdentityBadge');
  if (!badge) return;

  badge.textContent = requesterName || t('userSelect');
  badge.title = t('changeUser');
  badge.onclick = showRequesterPrompt;
}

function ensureRequesterIdentity() {
  updateRequesterBadge();

  if (!REQUESTER_NAMES.includes(requesterName)) {
    showRequesterPrompt();
  }
}

/* =========================================================
   5. GENERAL HELPERS
   ========================================================= */

function money(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: CONFIG.currency,
    maximumFractionDigits: 0
  }).format(Number(value) || 0);
}
function priceTrend(product) {
  const regular = Number(product.regularPrice) || 0;
  const current = Number(product.price) || 0;
  if (!regular || !current || current === regular) return '';
  return current < regular ? 'down' : 'up';
}

function priceArrow(product) {
  const trend = priceTrend(product);
  return trend === 'down' ? '▼ ' : trend === 'up' ? '▲ ' : '';
}
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

/* =========================================================
   6. GOOGLE SHEETS CSV PARSING
   ========================================================= */

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"' && quoted && next === '"') {
      cell += '"';
      i++;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === ',' && !quoted) {
      row.push(cell);
      cell = '';
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && next === '\n') i++;

      row.push(cell);

      if (row.some(value => value !== '')) {
        rows.push(row);
      }

      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }

  return rows;
}

function normalize(rows) {
  if (!rows.length) return [];

  const headers = rows[0].map(value => value.trim().toLowerCase());
  const indexOf = name => headers.indexOf(name.toLowerCase());

  const columns = {
    sku: indexOf('sku'),
    short: indexOf('nama pendek'),
    image: indexOf('images'),
    notes: indexOf('notes'),
    price: indexOf('regular price'),
    name: indexOf('name'),
    variation: indexOf('variation'),
   category: indexOf('code categorizing'),
    newPrice: indexOf('new price'),
    description: indexOf('web description')
  };

  if (columns.sku < 0 || columns.price < 0) {
    throw new Error('Required columns SKU and regular price were not found.');
  }

  return rows.slice(1)
    .map(row => ({
      sku: String(row[columns.sku] || '').trim(),
      short: String(row[columns.short] || '').trim(),
      image: String(row[columns.image] || '').trim(),
      notes: String(row[columns.notes] || '').trim(),
          price:
        Number(String(row[columns.newPrice] || '').replace(/[^0-9.-]/g, '')) ||
        Number(String(row[columns.price] || '').replace(/[^0-9.-]/g, '')) ||
        0,
      regularPrice: Number(
        String(row[columns.price] || '').replace(/[^0-9.-]/g, '')
      ) || 0,
      name: String(row[columns.name] || '').trim(),
      variation: String(row[columns.variation] || '').trim(),
      description: String(row[columns.description] || '').trim().slice(0, 1500),
      category: String(
        columns.category >= 0 ? row[columns.category] || '' : ''
      ).trim()
    }))
    .filter(product => product.sku);
}

/* =========================================================
   7. APPS SCRIPT CONNECTION
   ========================================================= */

function jsonp(url, timeoutMs = 30000) {
  return new Promise((resolve, reject) => {
    const callbackName =
      `centiJsonp_${Date.now()}_${Math.floor(Math.random() * 1e6)}`;

    const script = document.createElement('script');

    const timer = setTimeout(() => {
      finish(new Error('Request timed out'));
    }, timeoutMs);

    function finish(error, data) {
      clearTimeout(timer);
      delete window[callbackName];
      script.remove();

      if (error) reject(error);
      else resolve(data);
    }

    window[callbackName] = data => finish(null, data);
    script.onerror = () => finish(new Error('Could not reach Apps Script'));

    script.src =
      url + (url.includes('?') ? '&' : '?') + 'callback=' + callbackName;

    document.head.appendChild(script);
  });
}

async function fetchCatalogFromGoogleSheets() {
  const freshUrl = `${CSV_URL}&_=${Date.now()}`;

  const response = await fetch(freshUrl, {
    cache: 'no-store'
  });

  if (!response.ok) {
    throw new Error(`Google Sheets returned HTTP ${response.status}`);
  }

  const csvText = await response.text();
  const rows = normalize(parseCSV(csvText));

  if (!rows.length) {
    throw new Error('CSV export returned no product rows');
  }

  return rows;
}

async function fetchCatalogFromAppsScript() {
  if (!settings.scriptUrl) {
    throw new Error('Apps Script fallback is not configured');
  }

  const data = await jsonp(settings.scriptUrl + '?action=catalog');

  if (!data.ok) {
    throw new Error(data.error || 'Apps Script catalog request failed');
  }

  const rows = data.rows || [];

  if (!rows.length) {
    throw new Error('Apps Script returned no product rows');
  }

  return rows;
}

/* =========================================================
   8. CATALOG LOADING AND AUTOMATIC REFRESH
   ========================================================= */

function showCatalogStatus(message, isError = false) {
  $('status').textContent = message;
  $('status').classList.toggle('error', isError);
}

function showCachedCatalog(error) {
  const cachedRows = readStorage(CONFIG.cacheKey, null);

  if (!Array.isArray(cachedRows) || !cachedRows.length) {
    return false;
  }

  products = cachedRows;

  showCatalogStatus(
    `${t('usingSavedCatalog')} (${products.length.toLocaleString('id-ID')} ${t('products')}). ` +
    `${t('refreshFailed')}: ${error.message}`,
    true
  );

  renderProducts();
  return true;
}

async function loadCatalog(options = {}) {
  const { silent = false } = options;

  if (catalogRequest) {
    return catalogRequest;
  }

  catalogRequest = (async () => {
    const refreshButton = $('refreshBtn');

    if (!silent) {
      showCatalogStatus(t('connectingSheets'));
    }

    if (refreshButton) {
      refreshButton.disabled = true;
    }

    try {
      const rows = await fetchCatalogFromGoogleSheets();

      products = rows;
      writeStorage(CONFIG.cacheKey, products);

      showCatalogStatus(
        `${products.length.toLocaleString('id-ID')} ${t('productsLoaded')}` +
        `${navigator.onLine ? '' : ' · ' + t('offline')}`
      );

      renderProducts();
      return true;

    } catch (error) {
      console.error('Catalog refresh failed:', error);

      const usedCache = showCachedCatalog(error);

      if (!usedCache) {
        showCatalogStatus(
          `${t('couldNotLoad')}: ${error.message}`,
          true
        );
        $('resultCount').textContent = t('catalogUnavailable');
      }

      return false;

    } finally {
      if (refreshButton) {
        refreshButton.disabled = false;
      }

      catalogRequest = null;
    }
  })();

  return catalogRequest;
}

function startAutomaticRefresh() {
  if (refreshTimer) {
    clearInterval(refreshTimer);
  }

  refreshTimer = setInterval(() => {
    if (document.hidden || !navigator.onLine) return;
    loadCatalog({ silent: true });
  }, CONFIG.refreshInterval);
}

/* =========================================================
   9. SEARCH RESULTS AND REFINEMENT
   ========================================================= */

function resultLabel(result, list) {
  const count = list.length.toLocaleString('id-ID');

  if (!result) {
    return `${t('showingFirst')} ${list.length} ${t('of')} ` +
      `${CentiSearch.count().toLocaleString('id-ID')} ${t('products')}`;
  }

  if (result.mode === 'corrected') {
    return `${count} ${t('matching')} “${result.corrected}” (${t('spellingCorrected')})`;
  }

  if (result.mode === 'partial') {
    return `${t('noEveryWord')} · ${count} ${t('closest')}`;
  }

  if (result.mode === 'full') {
    return `${count} ${t('matching')} (${t('fullTitle')})`;
  }

  if (result.mode === 'ranked') {
    return `${count} ${t('products')} · ${t('ranked')}`;
  }

  return `${count} ${t('matching')}`;
}

function renderRefine(result) {
  let box = $('refineChips');

  if (!box) {
    box = document.createElement('div');
    box.id = 'refineChips';
    box.className = 'refine-chips';
    box.style.cssText =
      'display:flex;flex-wrap:wrap;gap:6px;margin:8px 0';

    $('resultCount').insertAdjacentElement('afterend', box);
  }

  box.innerHTML = '';

  if (!result) return;

  CentiSearch.refine(result).forEach(chip => {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'refine-chip';
    button.textContent = chip.label;
    button.style.cssText =
      'border:1px solid currentColor;border-radius:999px;' +
      'padding:4px 10px;background:transparent;color:inherit;' +
      'font:inherit;font-size:.85em;cursor:pointer;opacity:.85';

    button.onclick = () => {
      const input = $('searchInput');
      input.value = (input.value.trim() + ' ' + chip.add).trim();

      window.scrollTo({ top: 0, behavior: 'smooth' });

      previousSearchQuery = input.value.trim();
      renderProducts();
      input.focus();
    };

    box.appendChild(button);
  });
}

/* =========================================================
   10. PRODUCT RENDERING
   ========================================================= */

function renderProducts() {
  const query = $('searchInput').value.trim();

  CentiSearch.ensure(products);

  const result = query ? CentiSearch.search(query) : null;
  const list = result ? result.items : CentiSearch.browse(80);

  $('resultCount').textContent = resultLabel(result, list);
  renderRefine(result);

  const host = $('productList');

  host.innerHTML = list.slice(0, 160).map(product => `
    <article class="product-card">
      <div class="media" data-add="${esc(product.sku)}">
        ${
          product.image
            ? `<img
                class="product-image"
                src="${esc(product.image)}"
                loading="lazy"
                referrerpolicy="no-referrer"
                onerror="this.outerHTML='<div class=&quot;image-placeholder&quot;>▧</div>'"
              >`
            : `<div class="image-placeholder">▧</div>`
        }
      </div>

      <div class="product-info">
        <div class="product-name">
          ${esc(product.short || product.name || product.sku)}
        </div>

        <div class="product-price price-${priceTrend(product) || 'same'}">${priceArrow(product)}${money(product.price)}</div>

<div
  class="product-stock-estimate"
  data-stock-for="${esc(product.sku)}"
  style="margin:4px 0 8px;font-size:13px;color:#64748b;"
></div>

<button class="add-button" data-add="${esc(product.sku)}">
          ＋ ${t('addToCart')}
        </button>
      </div>
    </article>
  `).join('');

  $('emptyState').classList.toggle('hidden', list.length !== 0);

  if (list.length > 160) {
    showCatalogStatus(t('first160'));
  }

  host.querySelectorAll('[data-add]').forEach(button => {
  button.addEventListener('click', () => {
    const sku = button.dataset.add;

    fetchAndDisplayProductStock(sku);
    openQuantitySelector(sku);
  });
});

// Restore cached stock and observe cards as they enter the viewport.
if (!stockObserver && 'IntersectionObserver' in window) {
  stockObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const sku = entry.target.dataset.stockFor;

      stockObserver.unobserve(entry.target);
      fetchAndDisplayProductStock(sku);
    });
  }, {
    rootMargin: '150px 0px',
    threshold: 0
  });
}

host.querySelectorAll('[data-stock-for]').forEach(slot => {
  const sku = slot.dataset.stockFor;
  const cached = getCachedStockMessage(sku);

  if (cached) {
    slot.textContent = cached;
  } else if (stockObserver) {
    stockObserver.observe(slot);
  } else {
    fetchAndDisplayProductStock(sku);
  }
});
}

/* =========================================================
   11. PRODUCT QUANTITY SELECTOR
   ========================================================= */
function descriptionToText(html) {
  const source = String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h\d)>/gi, '\n');

  const doc = new DOMParser().parseFromString(source, 'text/html');

  return (doc.body.textContent || '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
function openQuantitySelector(sku) {
  const product = products.find(item => item.sku === sku);
  if (!product) return;

  activatePanelBackGuard();
  selectedProduct = product;

  $('quantityProductName').textContent =
    product.short || product.name || product.sku;

  $('quantityProductSku').textContent = `${t('sku')}: ${product.sku}`;
   $('quantityProductPrice').className =
    'product-price price-' + (priceTrend(product) || 'same');
  $('quantityProductPrice').textContent =
    priceArrow(product) + money(product.price);
     $('quantityDescription').textContent =
    descriptionToText(product.description) ||
    (currentLanguage === 'id'
      ? 'Belum ada deskripsi untuk produk ini.'
      : 'No description for this product yet.');
   let modalStock = $('quantityModalStock');

if (!modalStock) {
  modalStock = document.createElement('div');
  modalStock.id = 'quantityModalStock';
  modalStock.style.cssText =
    'margin-top:6px;font-size:13px;color:#64748b;';

  $('quantityProductPrice').insertAdjacentElement(
    'afterend',
    modalStock
  );
}

modalStock.textContent =
  getCachedStockMessage(sku) ||
  (currentLanguage === 'id'
    ? 'Memeriksa estimasi stok...'
    : 'Checking stock estimate...');

fetchAndDisplayProductStock(sku);
  $('productQuantity').value = 1;

  const image = $('quantityImage');
  const placeholder = $('quantityImagePlaceholder');

  if (product.image) {
    image.src = product.image;
    image.alt = product.short || product.name || product.sku;
    image.classList.remove('hidden');
    placeholder.classList.add('hidden');

    image.onerror = () => {
      image.classList.add('hidden');
      placeholder.classList.remove('hidden');
    };
  } else {
    image.removeAttribute('src');
    image.classList.add('hidden');
    placeholder.classList.remove('hidden');
  }

  updateQuantitySubtotal();

  $('quantityOverlay').classList.remove('hidden');
  $('quantityPanel').classList.remove('hidden');
     $('quantityGallery').scrollLeft = 0;
  
  // PC: jump straight into the quantity box so typed digits go in
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    setTimeout(() => {
      const q = $('productQuantity');
      q.focus();
      q.select();
    }, 60);
  }
}
function closeQuantitySelector() {
  $('quantityOverlay').classList.add('hidden');
  $('quantityPanel').classList.add('hidden');
  selectedProduct = null;
  setTimeout(() => focusSearch(), 60);
}

function updateQuantitySubtotal() {
  if (!selectedProduct) return;

  const rawValue = $('productQuantity').value;

  if (rawValue === '') {
    $('quantitySubtotal').textContent = money(0);
    return;
  }

  const quantity = Math.max(
    0,
    Math.floor(Number(rawValue) || 0)
  );

  $('quantitySubtotal').textContent =
    money(selectedProduct.price * quantity);
}


async function checkWooCommerceStock(sku) {
  if (!settings.scriptUrl) {
    throw new Error('Apps Script URL is not configured.');
  }

  const separator = settings.scriptUrl.includes('?') ? '&' : '?';

  const url =
    settings.scriptUrl +
    separator +
    'action=stock&sku=' +
    encodeURIComponent(sku);

  const result = await jsonp(url, 30000);

  if (!result || !result.ok) {
    throw new Error(result?.error || 'Stock lookup failed.');
  }

  if (result.stock_status === 'not_found') {
    throw new Error('SKU not found in WooCommerce.');
  }

  return result;
}

function showWooCommerceStock(sku) {
  let info = $('wooCommerceStockInfo');

  if (!info) {
    info = document.createElement('div');
    info.id = 'wooCommerceStockInfo';

    info.style.cssText = `
      margin: 10px 0;
      padding: 10px 12px;
      border-radius: 8px;
      background: #f1f5f9;
      color: #334155;
      font-size: 14px;
    `;

    $('quantityProductSku').insertAdjacentElement('afterend', info);
  }

  info.textContent = currentLanguage === 'id'
    ? 'Memeriksa estimasi stok...'
    : 'Checking estimated stock...';
}
function getCachedStockMessage(sku) {
  const expiresAt = wooCommerceStockExpiry.get(sku);

  if (!expiresAt || Date.now() >= expiresAt) {
    wooCommerceStockCache.delete(sku);
    wooCommerceStockExpiry.delete(sku);
     wooCommerceStockData.delete(sku);
    return null;
  }

  return wooCommerceStockCache.get(sku) || null;
}

function formatStockMessage(stock) {
  if (stock.stock_status === 'not_found' || stock.stock_status === 'error') {
    return currentLanguage === 'id'
      ? 'Estimasi stok tidak tersedia'
      : 'Stock estimate unavailable';
  }

  if (stock.stock_status === 'outofstock') {
    return currentLanguage === 'id'
      ? 'Estimasi stok: Habis'
      : 'Estimated stock: Out of stock';
  }

  if (
    stock.manage_stock &&
    stock.quantity !== null &&
    stock.quantity !== undefined
  ) {
    return currentLanguage === 'id'
      ? `Estimasi stok: ${stock.quantity} unit`
      : `Estimated stock: ${stock.quantity} units`;
  }

  return currentLanguage === 'id'
    ? 'Stok tersedia (jumlah tidak dilacak)'
    : 'In stock (quantity not tracked)';
}

function fetchAndDisplayProductStock(sku) {
  const cached = getCachedStockMessage(sku);

  if (cached) {
    updateProductCardStock(sku, cached);
    return;
  }

  if (stockQueued.has(sku) || stockInFlight.has(sku)) {
    return;
  }

  const loadingText = currentLanguage === 'id'
    ? 'Memeriksa estimasi stok...'
    : 'Checking stock estimate...';

  updateProductCardStock(sku, loadingText);

  stockQueue.push(sku);
  stockQueued.add(sku);

  processStockQueue();
}

function processStockQueue() {
  while (
    activeStockBatches < STOCK_MAX_CONCURRENT_BATCHES &&
    stockQueue.length
  ) {
    const batch = stockQueue.splice(0, STOCK_BATCH_SIZE);

    batch.forEach(sku => {
      stockQueued.delete(sku);
      stockInFlight.add(sku);
    });

    activeStockBatches++;

    fetchStockBatch(batch)
      .finally(() => {
        batch.forEach(sku => stockInFlight.delete(sku));
        activeStockBatches--;
        processStockQueue();
      });
  }
}

async function fetchStockBatch(skus) {
  try {
    const uniqueSkus = [...new Set(skus)];

    const query = new URLSearchParams({
      select: 'sku,quantity,stock_status,manage_stock',
      sku: `in.(${uniqueSkus.map(sku => `"${sku.replace(/"/g, '\\"')}"`).join(',')})`
    });

    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/wc_stock_cache?${query}`,
      {
        method: 'GET',
        headers: {
          apikey: SUPABASE_PUBLIC_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLIC_KEY}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Supabase error ${response.status}: ${await response.text()}`);
    }

    const stocks = await response.json();

    stocks.forEach(stock => {
      const message = formatStockMessage(stock);

      wooCommerceStockData.set(stock.sku, stock);
      wooCommerceStockCache.set(stock.sku, message);
      wooCommerceStockExpiry.set(
        stock.sku,
        Date.now() + STOCK_CACHE_MS
      );

      updateProductCardStock(stock.sku, message);
    });

    const returnedSkus = new Set(stocks.map(stock => stock.sku));

    uniqueSkus.forEach(sku => {
      if (!returnedSkus.has(sku)) {
        updateProductCardStock(
          sku,
          currentLanguage === 'id'
            ? 'Estimasi stok tidak tersedia'
            : 'Stock estimate unavailable'
        );
      }
    });

  } catch (error) {
    console.warn('Supabase stock lookup failed:', error);

    skus.forEach(sku => {
      updateProductCardStock(
        sku,
        currentLanguage === 'id'
          ? 'Estimasi stok tidak tersedia'
          : 'Stock estimate unavailable'
      );
    });
  }
}
function updateProductCardStock(sku, message) {
  document.querySelectorAll('[data-stock-for]').forEach(slot => {
    if (slot.dataset.stockFor === sku) {
      slot.textContent = message;
    }
  });

  if (
    selectedProduct &&
    selectedProduct.sku === sku &&
    $('quantityModalStock')
  ) {
    $('quantityModalStock').textContent = message;
  }

  updateCartStockDisplay(sku, message);
}

function updateCartStockDisplay(sku, message) {
  const slot = document.querySelector(
    `[data-cart-stock-for="${CSS.escape(sku)}"]`
  );

  if (!slot) return;

  const text = slot.querySelector('.cart-stock-text');
  const warning = slot.querySelector('.cart-stock-warning');

  if (text) text.textContent = message;

  const stock = wooCommerceStockData.get(sku);
  const item = cart[sku];

  if (!warning || !stock || !item) {
    if (warning) warning.hidden = true;
    return;
  }

  const hasNumericStock =
    stock.manage_stock &&
    stock.quantity !== null &&
    stock.quantity !== undefined &&
    Number.isFinite(Number(stock.quantity));

  const insufficient =
    stock.stock_status === 'outofstock' ||
    (
      hasNumericStock &&
      item.qty > Number(stock.quantity)
    );

  warning.hidden = !insufficient;
  warning.textContent = currentLanguage === 'id'
    ? '⚠ Stok mungkin tidak cukup'
    : '⚠ Stock may be insufficient';
}
/* ---------- add-to-cart animation: a "+qty" chip flies to the cart button ---------- */
function flyToCart(quantity) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const from = $('confirmAddToCart')?.getBoundingClientRect();
  let target = $('cartTop');
  let to = target?.getBoundingClientRect();
  if (!to || !to.width) { target = $('navCart'); to = target?.getBoundingClientRect(); }
  if (!from || !from.width || !to || !to.width) return;

  const dot = document.createElement('div');
  dot.textContent = '+' + quantity;
  dot.style.cssText =
    'position:fixed;z-index:9999;left:0;top:0;min-width:34px;height:34px;' +
    'padding:0 9px;box-sizing:border-box;border-radius:17px;background:#8f0010;' +
    'color:#fff;font:700 14px Arial,sans-serif;display:flex;align-items:center;' +
    'justify-content:center;pointer-events:none;' +
    'box-shadow:0 4px 14px rgba(143,0,16,.35)';
  document.body.appendChild(dot);

  const sx = from.left + from.width / 2 - 17;
  const sy = from.top + from.height / 2 - 17;
  const ex = to.left + to.width / 2 - 17;
  const ey = to.top + to.height / 2 - 17;

  dot.animate([
    { transform: `translate(${sx}px,${sy}px) scale(1)`, opacity: 1 },
    { transform: `translate(${(sx + ex) / 2}px,${Math.min(sy, ey) - 70}px) scale(1.15)`,
      opacity: 1, offset: 0.5 },
    { transform: `translate(${ex}px,${ey}px) scale(.45)`, opacity: 0.25 }
  ], { duration: 520, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => {
    dot.remove();
    target.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }],
      { duration: 260, easing: 'ease-out' }
    );
  };
}
function confirmAddToCart() {
  if (!selectedProduct) return;

  const quantity = Math.max(
    1,
    Math.floor(Number($('productQuantity').value) || 1)
  );

  const sku = selectedProduct.sku;
  flyToCart(quantity);
  addToCart(sku, quantity);
  closeQuantitySelector();

  showToast(`${t('added')} ${quantity} × ${sku} ${t('toCart')}`);
}


/* =========================================================
   12. SHOPPING CART
   ========================================================= */

function addToCart(sku, quantity = 1) {
  const product = products.find(item => item.sku === sku);
  if (!product) return;

  quantity = Math.max(1, Math.floor(Number(quantity) || 1));

  cart[sku] ??= {
    sku: product.sku,
    name: product.short || product.name,
    price: product.price,
    image: product.image || '',
    qty: 0
  };

  cart[sku].image = product.image || cart[sku].image || '';
  cart[sku].qty += quantity;

  saveCart();
}

function saveCart() {
  writeStorage(CONFIG.cartKey, cart);
  if (!cartValues().length) {
    setCartNo('');
    shippingCost = 0;
    cartSource = null;
    try { localStorage.removeItem(CART_SOURCE_KEY); } catch (e) {}
    try { localStorage.removeItem(SHIPPING_KEY); } catch (e) {}
  }
  updateCartBadge();
  renderCart();
}
const CART_NO_KEY = 'centi_catalog_cart_no_v1';

function newOrderNo() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) +
         p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) +
         (SALESMAN_CODES[requesterName] || '00');
}

function getCartNo() {
  let no = localStorage.getItem(CART_NO_KEY);
  if (!no) {
    no = newOrderNo();
    localStorage.setItem(CART_NO_KEY, no);
  }
  return no;
}

function setCartNo(no) {
  if (no) localStorage.setItem(CART_NO_KEY, no);
  else localStorage.removeItem(CART_NO_KEY);
}

/* ---------- used invoice numbers (per channel) ---------- */
const USED_NOS_KEY = 'centi_catalog_used_nos_v1';
let usedNos = readStorage(USED_NOS_KEY, {});
if (!usedNos || typeof usedNos !== 'object' || Array.isArray(usedNos)) usedNos = {};

// channel: 'telegram' or 'salesman'
function markNoUsed(channel, extra = {}) {
  const no = getCartNo();
  usedNos[no] = { ...(typeof usedNos[no] === 'object' ? usedNos[no] : {}), [channel]: true, ...extra };

  const keys = Object.keys(usedNos);
  if (keys.length > 500) {
    keys.slice(0, keys.length - 500).forEach(key => delete usedNos[key]);
  }
  writeStorage(USED_NOS_KEY, usedNos);
  renderCartInfo();
}

function askResendOrNew(no) {
  return new Promise(resolve => {
    const id = currentLanguage === 'id';

    const overlay = document.createElement('div');
    overlay.id = 'invoiceNoOverlay';
    overlay.className = 'salesman-recipient-overlay';
    overlay.innerHTML = `
      <section class="salesman-recipient-dialog" role="dialog" aria-modal="true">
        <h2>${id ? 'Nomor sudah terkirim' : 'Number already sent'}</h2>
        <p class="order-prompt-text">
          ${id
            ? `Pesanan <strong>CAT-${esc(no)}</strong> sudah pernah dikirim. Apa yang ingin Anda lakukan?`
            : `Order <strong>CAT-${esc(no)}</strong> was already sent. What do you want to do?`}
        </p>
        <div style="display:grid;gap:10px;margin-top:14px">
          <button type="button" data-choice="resend"
            style="min-height:46px;border:1px solid var(--line);border-radius:10px;
                   background:#fff;color:var(--ink);font-weight:700">
            ${id ? 'Kirim ulang (nomor sama)' : 'Resend (same number)'}
          </button>
          <button type="button" data-choice="new" class="primary-button"
            style="min-height:46px">
            ${id ? 'Buat nomor baru' : 'Create new number'}
          </button>
          <button type="button" data-choice="cancel"
            style="min-height:42px;border:0;background:none;color:var(--muted);font-weight:700">
            ${id ? 'Batal' : 'Cancel'}
          </button>
        </div>
      </section>`;

    document.body.appendChild(overlay);

    overlay.querySelectorAll('[data-choice]').forEach(button => {
      button.addEventListener('click', () => {
        overlay.remove();
        resolve(button.dataset.choice);
      });
    });
  });
}

// true = OK to continue, false = user cancelled
async function ensureFreshCartNo(channel) {
  const no = getCartNo();

  if (!(usedNos[no] && usedNos[no][channel])) return true;

  const choice = await askResendOrNew(no);

  if (choice === 'new') {
    setCartNo(newOrderNo());
    return true;
  }
  return choice === 'resend';
}
/* ---------- Telegram revisions (counted on the server) ---------- */
// Returns the revision number (0 = none), or null if cancelled.
let telegramCopyOnly = false;
let telegramPayment = '';

function askPaymentMethod() {
  return new Promise(resolve => {
    const id = currentLanguage === 'id';

    const overlay = document.createElement('div');
    overlay.id = 'telegramPaymentOverlay';
    overlay.className = 'salesman-recipient-overlay';
    overlay.innerHTML = `
      <section class="salesman-recipient-dialog" role="dialog" aria-modal="true">
        <h2>${id ? 'Metode pembayaran' : 'Payment method'}</h2>
        <p class="order-prompt-text">
          ${id ? 'Pesanan dikirim ke Telegram sebagai pesanan selesai. Pilih metode pembayaran.'
               : 'The order goes to Telegram as finished. Choose the payment method.'}
        </p>
        <div class="salesman-recipient-options">
          ${['QRIS', 'Cash', 'Transfer'].map(method => `
            <button type="button" class="salesman-recipient-option" data-pay="${method}">${method}</button>
          `).join('')}
        </div>
        <div class="salesman-recipient-actions" style="grid-template-columns:1fr">
          <button type="button" data-pay="">${id ? 'Batal' : 'Cancel'}</button>
        </div>
      </section>`;

    document.body.appendChild(overlay);

    overlay.querySelectorAll('[data-pay]').forEach(button => {
      button.addEventListener('click', () => {
        overlay.remove();
        resolve(button.dataset.pay || '');
      });
    });
  });
}

// Returns the revision number (0 = none), or null if cancelled.
// Sets telegramCopyOnly (nothing changed since the last send) and
// telegramPayment (from the server, or asked now).
async function resolveTelegramRev() {
  telegramCopyOnly = false;
  telegramPayment = '';
  if (!window.telegramPrepare) return 0;

  const info = await window.telegramPrepare();

  if (info.rev === null) {
    if (!confirm(currentLanguage === 'id'
      ? 'Revisi tidak bisa dicek di server. Kirim tanpa nomor revisi?'
      : 'Could not check the revision on the server. Send without a revision number?'
    )) return null;

    info.rev = 0;
  }

  telegramCopyOnly = !!info.duplicate;
  telegramPayment = info.payment || '';

  // Sending to Telegram means the order is paid. Ask for the method
  // unless the server already has one (printed invoice or nota).
  if (!telegramCopyOnly && !telegramPayment) {
    const method = await askPaymentMethod();
    if (!method) return null;
    telegramPayment = method;
  }

  return info.rev;
}
function requireCustomer() {
  const select = $('customerType');
  if (select.value) return true;

  showToast(t('selectCustomerFirst'));
  select.focus();
  select.style.outline = '2px solid #dc2626';
  setTimeout(() => { select.style.outline = ''; }, 1500);
  return false;
}

function savedTitle(order) {
  return order.invoiceNumber || order.orderNo || order.name || 'Order';
}
function cartValues() {
  return Object.values(cart).filter(item => item.qty > 0);
}
/* ---------- Ongkir (shipping) ---------- */
const SHIPPING_KEY = 'centi_catalog_shipping_v1';
let shippingCost = Math.max(
  0,
  Math.round(Number(localStorage.getItem(SHIPPING_KEY)) || 0)
);

function cartSubtotal() {
  return cartValues().reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Shipping only counts while the cart has items
function cartShipping() {
  return cartValues().length ? shippingCost : 0;
}

function cartGrandTotal() {
  return cartSubtotal() + cartShipping();
}

function updateTotals() {
  $('cartTotal').textContent = money(cartGrandTotal());

  const breakdown = $('cartBreakdown');
  if (breakdown) {
    const shipping = cartShipping();
    breakdown.hidden = shipping <= 0;
    breakdown.textContent = shipping > 0
      ? `${t('subtotal')} ${money(cartSubtotal())} + Ongkir ${money(shipping)}`
      : '';
  }

  const input = $('shippingInput');
  if (input && document.activeElement !== input) {
    input.value = shippingCost ? shippingCost.toLocaleString('id-ID') : '';
  }
}

function setShipping(value) {
  shippingCost = Math.min(Math.max(0, Math.round(Number(value) || 0)), 100000000);
  try { localStorage.setItem(SHIPPING_KEY, String(shippingCost)); } catch (e) {}
  updateTotals();
}

function bindShippingEvents() {
  const input = $('shippingInput');
  if (!input) return;

  input.addEventListener('input', () => {
    const digits = input.value.replace(/\D/g, '');
    shippingCost = Math.min(Number(digits) || 0, 100000000);
    try { localStorage.setItem(SHIPPING_KEY, String(shippingCost)); } catch (e) {}
    updateTotals();
  });

  input.addEventListener('focus', () => input.select());
  input.addEventListener('blur', () => setShipping(shippingCost));

  document.querySelectorAll('[data-ship]').forEach(button => {
    button.addEventListener('click', () => setShipping(Number(button.dataset.ship)));
  });
}
/* ---------- cart info strip: which invoice, where the cart came from ---------- */
const CART_SOURCE_KEY = 'centi_catalog_cart_source_v1';
let cartSource = readStorage(CART_SOURCE_KEY, null);

function setCartSource(source) {
  cartSource = source || null;

  if (source) writeStorage(CART_SOURCE_KEY, source);
  else {
    try { localStorage.removeItem(CART_SOURCE_KEY); } catch (e) {}
  }

  renderCartInfo();
}

function renderCartInfo() {
  const box = $('cartInfo');
  if (!box) return;

  if (!cartValues().length) {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }

  const id = currentLanguage === 'id';
  const no = getCartNo();
  const used = usedNos[no] && typeof usedNos[no] === 'object' ? usedNos[no] : {};
  const src = cartSource || { type: 'new' };

  let origin;
  if (src.type === 'server') {
    origin = (id ? 'Dari server: ' : 'From server: ') + (src.from || '?') +
      (src.to ? ' → ' + src.to : '');
  } else if (src.type === 'local') {
    origin = id ? 'Dari pesanan tersimpan (lokal)' : 'From saved order (local)';
  } else if (src.type === 'import') {
    origin = id ? 'Diimpor dari teks' : 'Imported from text';
  } else {
    origin = id ? 'Keranjang baru' : 'New cart';
  }

  const chips = [];
  if (savedOrders.some(order => order.orderNo === no)) {
    chips.push(id ? 'Tersimpan lokal' : 'Saved locally');
  }
    if (used.telegram) chips.push((id ? 'Terkirim ke Telegram' : 'Sent to Telegram') + (used.tgRev > 0 ? ` · Rev ${used.tgRev}` : ''));
  if (used.salesman) chips.push(id ? 'Terkirim ke sales' : 'Sent to salesman');

  box.hidden = false;
  box.innerHTML =
    `<strong>INV-${esc(no)}</strong><span>${esc(origin)}</span>` +
    chips.map(chip => `<em>${esc(chip)}</em>`).join('');
}
function setOrderLocation(location) {
  if (!['Pusat', 'Cabang Solo'].includes(location)) return;

  orderLocation = location;
  localStorage.setItem(ORDER_LOCATION_KEY, location);

  document.querySelectorAll('[data-order-location]').forEach(button => {
    const active = button.dataset.orderLocation === orderLocation;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
function updateCartBadge() {
  const count = cartValues().reduce((sum, item) => sum + item.qty, 0);

  $('cartCount').textContent = count;
  $('navCartCount').textContent = count;
     $('navCartCount').textContent = count;
  const tabCount = $('cartTabCount');
  if (tabCount) tabCount.textContent = count;
}

function renderCart() {
  const items = cartValues();

  $('cartSubtitle').textContent =
    `${items.length} ${t('differentProducts')}`;

  $('cartItems').innerHTML = items.length
    ? items.map(item => {
        const product = products.find(p => p.sku === item.sku);
        const image = item.image || product?.image || '';

        return `
          <div class="cart-row">
            <div class="cart-row-main">
              ${
                image
                  ? `<img
                      class="cart-product-image"
                      src="${esc(image)}"
                      alt="${esc(item.name)}"
                      loading="lazy"
                      referrerpolicy="no-referrer"
                      onerror="this.outerHTML='<div class=&quot;cart-image-placeholder&quot;>▧</div>'"
                    >`
                  : `<div class="cart-image-placeholder">▧</div>`
              }

              <div class="cart-product-info">
                <strong>${esc(item.name)}</strong>
                <small>${t('sku')}: ${esc(item.sku)} · ${money(item.price)} ${t('each')}</small>
                <div
  class="cart-stock"
  data-cart-stock-for="${esc(item.sku)}"
  style="font-size:12px; margin-top:5px;"
>
  <span class="cart-stock-text">
    ${currentLanguage === 'id'
      ? 'Memeriksa estimasi stok...'
      : 'Checking stock estimate...'}
  </span>
  <span
    class="cart-stock-warning"
    hidden
   style="color:#dc2626; font-weight:600; margin-top:3px;"
  ></span>
</div>

                <div class="qty-control">
                  <button data-minus="${esc(item.sku)}">−</button>

                  <input
                    data-qty="${esc(item.sku)}"
                    type="number"
                    min="1"
                    step="1"
                    value="${item.qty}"
                  >

                  <button data-plus="${esc(item.sku)}">＋</button>

                  <button class="remove-button" data-remove="${esc(item.sku)}">
                    ${t('remove')}
                  </button>
                </div>
              </div>
            </div>

            <div class="cart-row-price">
              ${money(item.price * item.qty)}
            </div>
          </div>
        `;
      }).join('')
    : `
      <div class="empty">
        <strong>${t('emptyCartTitle')}</strong>
        <span>${t('emptyCartText')}</span>
      </div>
    `;
items.forEach(item => {
  const cached = getCachedStockMessage(item.sku);

  if (cached) {
    updateProductCardStock(item.sku, cached);
  } else {
    fetchAndDisplayProductStock(item.sku);
  }
});
  $('cartTotal').textContent = money(
    items.reduce((sum, item) => sum + item.price * item.qty, 0)
  );

   updateTotals();

  renderCartInfo();
  const hasItems = items.length > 0;

  // Keep the close button usable so the customer can close the cart.
  document.querySelectorAll('#cartPanel button:not(#closeCart)').forEach(button => {
    button.disabled = !hasItems;
  });

  // Dim (not disable) the action buttons until a customer is chosen
  document.querySelectorAll('#cartPanel .cart-actions button').forEach(button => {
    button.classList.toggle('needs-customer', hasItems && !$('customerType').value);
  });
   
  $('cartItems').querySelectorAll('[data-minus]').forEach(button => {
    button.onclick = () => changeQty(button.dataset.minus, -1);
  });

  $('cartItems').querySelectorAll('[data-plus]').forEach(button => {
    button.onclick = () => changeQty(button.dataset.plus, 1);
  });

  $('cartItems').querySelectorAll('[data-remove]').forEach(button => {
    button.onclick = () => {
      delete cart[button.dataset.remove];
      saveCart();
    };
  });

  $('cartItems').querySelectorAll('[data-qty]').forEach(input => {
    input.onchange = () => {
      const quantity = Math.max(1, Math.floor(Number(input.value) || 1));
      cart[input.dataset.qty].qty = quantity;
      saveCart();
    };
  });
}

function changeQty(sku, difference) {
  if (!cart[sku]) return;

  cart[sku].qty += difference;

  if (cart[sku].qty <= 0) {
    delete cart[sku];
  }

  saveCart();
}

function emptyCart() {
  if (!cartValues().length) return;

  if (!confirm(t('confirmEmpty'))) {
    return;
  }

  cart = {};
  saveCart();
  showToast(t('cartEmptied'));
}

/* =========================================================
   12B. SAVED ORDERS
   ========================================================= */

function saveCurrentOrder() {
  const items = cartValues();
  if (!items.length) return;
  if (!requireCustomer()) return;

  const no = getCartNo();

  // Same invoice number already saved -> update it instead of duplicating
  const existing = savedOrders.findIndex(o => o.orderNo === no);
  if (existing >= 0 && !confirm(`INV-${no} sudah tersimpan. Perbarui?`)) return;

  const oldName = existing >= 0 ? (savedOrders[existing].name || '') : '';
  const name = prompt('Nama / Nomor Pelanggan (opsional)', oldName);
  if (name === null) return;          // Cancel still aborts; blank is allowed

  const order = {
    id: 'SAVED-' + Date.now(),
    orderNo: no,
    invoiceNumber: 'INV-' + no,
    name: name.trim(),
    createdAt: new Date().toISOString(),
    requesterName,
    customerType: $('customerType').value,
    orderLocation,
    items: JSON.parse(JSON.stringify(items)),
    shipping: cartShipping(),
    total: cartGrandTotal()
  };

  if (existing >= 0) savedOrders.splice(existing, 1);
  savedOrders.unshift(order);

  writeStorage(CONFIG.savedOrdersKey, savedOrders);
  renderSavedOrders();
  renderCartInfo();
    showToast(`${order.invoiceNumber} saved`);
  if (window.syncSavedToServer) window.syncSavedToServer(order);
    cart = {};
  saveCart();
}
/* ---------- customer badge + date filter + search (Saved Orders) ---------- */
function typeBadge(type) {
  const s = String(type || '').toLowerCase();
  let cls = '', label = '';
  if (s.includes('3d')) { cls = 'p3d'; label = '3D'; }
  else if (s.includes('offline')) { cls = 'offline'; label = 'Offline'; }
  else if (s.includes('wa')) { cls = 'wa'; label = 'WA'; }
  return label ? `<em class="type-badge ${cls}">${label}</em>` : '';
}

var DATE_BACK_MAX = 5;                         // how far back the buttons can go
var DATE_FILTER = { value: '', days: 1 };      // value = last day (YYYY-MM-DD, '' = all); days = span
var ORDER_SEARCH = '';                         // lower-case search text

function dateKey(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return dateKey(new Date(y, m - 1, d + n));
}

// A search looks through every date, so it overrides the date filter.
function matchesDate(value) {
  if (ORDER_SEARCH) return true;
  if (!DATE_FILTER.value) return true;
  const key = dateKey(value);
  if (!key) return false;
  return key >= addDays(DATE_FILTER.value, -(DATE_FILTER.days - 1)) &&
         key <= DATE_FILTER.value;
}

// Works for a local order and for a server order (both field styles)
function matchesSearch(order) {
  if (!ORDER_SEARCH) return true;
  const text = [
    order.order_no, order.orderNo, order.invoiceNumber, order.id,
    order.customer_name, order.name,
    order.customer_type, order.customerType,
    order.sender_name, order.recipient_name, order.requesterName,
    ...(order.items || []).flatMap(item => [item.sku, item.name])
  ].join(' ').toLowerCase();
  return ORDER_SEARCH.split(/\s+/).every(word => text.includes(word));
}

function paintDateBar() {
  const input = $('dateFilter');
  if (!input) return;
  const today = dateKey(new Date());
  const { value, days } = DATE_FILTER;

  input.value = value;
    let label = $('dateLabel');
  if (!label) {
    const wrap = document.createElement('label');
    wrap.style.cssText = 'position:relative;flex:1 1 170px;min-width:0;height:38px;display:flex;align-items:center;justify-content:center;border:1px solid var(--line);border-radius:10px;background:#fff;font-weight:700;font-size:13px;color:var(--ink);overflow:hidden';
    label = document.createElement('span');
    label.id = 'dateLabel';
    label.style.cssText = 'padding:0 8px;white-space:nowrap;pointer-events:none';
    input.parentNode.insertBefore(wrap, input);
    wrap.append(label, input);
  }
  input.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer';

  const loc = currentLanguage === 'id' ? 'id-ID' : 'en-GB';
  const fmt = key => {
    const [y, m, d] = key.split('-').map(Number);
        return new Date(y, m - 1, d).toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  };
  label.textContent = !value
    ? (currentLanguage === 'id' ? 'Semua tanggal' : 'All dates')
    : days > 1
      ? `${fmt(addDays(value, -(days - 1)))} – ${fmt(value)}`
      : fmt(value);
  $('dateToday')?.classList.toggle('is-active', value === today && days === 1);
  $('dateAll')?.classList.toggle('is-active', value === '');

  const single = value && days === 1;
  const prev = $('datePrev');
  const next = $('dateNext');
  if (prev) prev.disabled = !!single && value <= addDays(today, -DATE_BACK_MAX);
  if (next) next.disabled = !single || value >= today;
}

function setDateFilter(value, days = 1) {
  DATE_FILTER.value = value || '';
  DATE_FILTER.days = value ? days : 1;
  paintDateBar();
  renderSavedOrders();
  if (typeof window.onDateFilterChange === 'function') window.onDateFilterChange();
}

DATE_FILTER.value = dateKey(new Date());       // default view = today
$('dateToday')?.addEventListener('click', () => setDateFilter(dateKey(new Date())));
$('dateAll')?.addEventListener('click', () => setDateFilter(''));
$('dateFilter')?.addEventListener('change', e => setDateFilter(e.target.value));
$('dateFilter')?.addEventListener('click', e => { try { e.target.showPicker(); } catch (err) { /* ignore */ } });

$('datePrev')?.addEventListener('click', () => {
  const today = dateKey(new Date());
  const single = DATE_FILTER.value && DATE_FILTER.days === 1;
  setDateFilter(addDays(single ? DATE_FILTER.value : today, -1));
});

$('dateNext')?.addEventListener('click', () => {
  if (!DATE_FILTER.value || DATE_FILTER.days !== 1) return;
  setDateFilter(addDays(DATE_FILTER.value, 1));
});

$('orderSearch')?.addEventListener('input', e => {
  const was = !!ORDER_SEARCH;
  ORDER_SEARCH = e.target.value.trim().toLowerCase();
  renderSavedOrders();
  // Starting or ending a search changes how much the server list must load
  if (was !== !!ORDER_SEARCH) {
    if (typeof window.onDateFilterChange === 'function') window.onDateFilterChange();
  } else if (typeof window.onSearchChange === 'function') {
    window.onSearchChange();
  }
});
paintDateBar();

function renderSavedOrders() {
  const host = $('savedOrdersList');

   const shown = savedOrders.filter(order => matchesDate(order.createdAt) && matchesSearch(order));

  $('savedOrdersSubtitle').textContent =
    shown.length === savedOrders.length
      ? `${savedOrders.length} saved orders`
      : `${shown.length} of ${savedOrders.length} saved orders`;

  if ($('tabLocalCount')) $('tabLocalCount').textContent = savedOrders.length;

    if (!shown.length) {
    host.innerHTML = `
      <div class="empty">
        <strong>${ORDER_SEARCH ? 'No orders match your search' : (savedOrders.length ? 'No orders on this date' : 'No saved orders')}</strong>
       <span>${ORDER_SEARCH ? 'Try another word.' : (savedOrders.length ? 'Press "All" to see every date.' : 'Save an order from your cart.')}</span>
      </div>
    `;
    return;
  }

    host.innerHTML = shown.map(order => `
    <div class="saved-order-card" data-saved-id="${esc(order.id)}">

      <div class="saved-order-info">
                <div class="server-card-title">
          <strong>${esc(savedTitle(order))}</strong>
          ${typeBadge(order.customerType)}
        </div>
        ${order.name ? `<small>${esc(order.name)}</small>` : ''}

        <small>
          ${order.items.length} different products ·
          ${money(order.total)}
        </small>

        <small>
          ${esc(order.requesterName || 'Unknown')} ·
          ${new Date(order.createdAt).toLocaleString()}
        </small>
      </div>

      <div class="saved-order-actions">
        <button type="button"
                class="primary-button"
                data-load-saved="${esc(order.id)}">
          Load
        </button>

        <button type="button"
                class="remove-button"
                data-delete-saved="${esc(order.id)}">
          Delete
        </button>
<button type="button"
        class="secondary-button"
        data-move-server="${esc(order.id)}">
  ☁ To server
</button>
<button type="button" class="print-saved" data-print-saved="${esc(order.id)}">
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 9V2h12v7"/>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
    <path d="M6 14h12v8H6z"/>
  </svg>
  Print Nota
</button>
<button type="button" class="view-saved" data-id="${order.id}" aria-label="View order" title="View order">
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
</button>
      </div>

    </div>
  `).join('');

  host.querySelectorAll('[data-load-saved]').forEach(button => {
    button.onclick = () => loadSavedOrder(button.dataset.loadSaved);
  });

  host.querySelectorAll('[data-delete-saved]').forEach(button => {
    button.onclick = () => deleteSavedOrder(button.dataset.deleteSaved);
  });
host.querySelectorAll('[data-copy-invoice]').forEach(button => {
  button.onclick = () => copySavedInvoice(button.dataset.copyInvoice);
});
}
async function copySavedInvoice(id) {
  const order = savedOrders.find(item => item.id === id);
  if (!order) return;

  const invoiceNumber =
    order.invoiceNumber ||
    'INV-' + order.id.replace('SAVED-', '');

  const invoiceDate = new Date(order.createdAt)
    .toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  const width = 900;
  const padding = 65;
  const rowHeight = 78;
  const headerHeight = 310;
  const footerHeight = 190;
 const height = headerHeight + order.items.length * rowHeight + footerHeight + 180;

  canvas.width = width;
  canvas.height = height;

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  // Header
  ctx.fillStyle = '#171717';
  ctx.fillRect(0, 0, width, 220);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px Arial';
  ctx.fillText('CENTI STORE', padding, 90);

  ctx.font = '24px Arial';
  ctx.fillStyle = '#d1d5db';
  ctx.fillText('INVOICE', padding, 145);

  ctx.font = '20px Arial';
  ctx.fillText(`Invoice: ${invoiceNumber}`, padding, 185);

  ctx.textAlign = 'right';
  ctx.fillText(invoiceDate, width - padding, 185);
  ctx.textAlign = 'left';

  // Customer
  let y = 275;

  ctx.fillStyle = '#777777';
  ctx.font = 'bold 18px Arial';
  ctx.fillText('CUSTOMER', padding, y);

  y += 38;
  ctx.fillStyle = '#171717';
  ctx.font = 'bold 28px Arial';
    ctx.fillText(String(order.name || order.customerType || '-'), padding, y);

  // Items header
  y += 65;
  ctx.fillStyle = '#f3f4f6';
  ctx.fillRect(padding, y - 30, width - padding * 2, 48);

  ctx.fillStyle = '#555555';
  ctx.font = 'bold 16px Arial';
  ctx.fillText('ITEM', padding + 12, y);
  ctx.textAlign = 'right';
  ctx.fillText('QTY', 560, y);
  ctx.fillText('PRICE', 710, y);
  ctx.fillText('SUBTOTAL', width - padding - 12, y);
  ctx.textAlign = 'left';

  y += 48;

  // Items
  order.items.forEach((item, index) => {
    const subtotal = Number(item.price) * Number(item.qty);

    ctx.strokeStyle = '#e5e7eb';
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();

    y += 28;

    ctx.fillStyle = '#171717';
    ctx.font = 'bold 17px Arial';

    const productName = String(item.name || '');
    ctx.fillText(
      productName.length > 34
        ? productName.slice(0, 31) + '...'
        : productName,
      padding + 12,
      y
    );

    ctx.font = '14px Arial';
    ctx.fillStyle = '#777777';
    ctx.fillText(`SKU: ${item.sku || '-'}`, padding + 12, y + 23);

    ctx.fillStyle = '#333333';
    ctx.font = '16px Arial';
    ctx.textAlign = 'right';
    ctx.fillText(String(item.qty), 560, y);
    ctx.fillText(money(item.price), 710, y);
    ctx.fillText(money(subtotal), width - padding - 12, y);
    ctx.textAlign = 'left';

    y += rowHeight - 28;
  });

  // Grand total
  y += 25;

  ctx.strokeStyle = '#171717';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding, y);
  ctx.lineTo(width - padding, y);
  ctx.stroke();

  y += 65;

  ctx.fillStyle = '#777777';
  ctx.font = 'bold 20px Arial';
  ctx.fillText('GRAND TOTAL', padding, y);

  ctx.fillStyle = '#171717';
  ctx.font = 'bold 34px Arial';
  ctx.textAlign = 'right';
  ctx.fillText(money(order.total), width - padding, y);
  ctx.textAlign = 'left';

  // Footer
  y += 90;
  ctx.fillStyle = '#777777';
  ctx.font = '18px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Centi STORE', width / 2, y);

  try {
    const blob = await new Promise(resolve =>
      canvas.toBlob(resolve, 'image/png')
    );

    if (!blob) throw new Error('PNG generation failed');

    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob })
    ]);

    showToast('Invoice image copied. Paste with Ctrl + V');
  } catch (error) {
    console.error('Invoice image copy failed:', error);
    showToast('Unable to copy invoice image. Check browser clipboard permissions.');
  }
}
function loadSavedOrder(id) {
  const order = savedOrders.find(item => item.id === id);

  if (!order) return;

  if (cartValues().length) {
    if (!confirm(
      'Replace your current cart with ' + savedTitle(order) + '?'
    )) {
      return;
    }
  }

  cart = {};

  order.items.forEach(item => {
    cart[item.sku] = {
      sku: item.sku,
      name: item.name,
      price: Number(item.price) || 0,
      image: item.image || '',
      qty: Math.max(1, Number(item.qty) || 1)
    };
  });

   $('customerType').value = order.customerType || '';
  setOrderLocation(order.orderLocation || 'Pusat');
     setCartNo(order.orderNo || String(order.invoiceNumber || '').replace(/\D/g, ''));
  setShipping(order.shipping || 0);
  setCartSource({ type: 'local' });

  saveCart();

  closeSavedOrders();
  openCart();

 showToast(`Loaded ${savedTitle(order)}`);
}

function deleteSavedOrder(id) {
  const order = savedOrders.find(item => item.id === id);

  if (!order) return;

  if (!confirm(`Delete saved order ${savedTitle(order)}?`)) {
    return;
  }

  savedOrders = savedOrders.filter(item => item.id !== id);

  writeStorage(CONFIG.savedOrdersKey, savedOrders);

  renderSavedOrders();

  showToast('Saved order deleted');
}

function openSavedOrders() {
  activatePanelBackGuard();
  renderSavedOrders();

  $('savedOrdersOverlay').classList.remove('hidden');
  $('savedOrdersPanel').classList.add('open');
  $('savedOrdersPanel').setAttribute('aria-hidden', 'false');
}

function closeSavedOrders() {
  $('savedOrdersOverlay').classList.add('hidden');
  $('savedOrdersPanel').classList.remove('open');
  $('savedOrdersPanel').setAttribute('aria-hidden', 'true');
   setTimeout(() => focusSearch(), 60);
}

/* =========================================================
   13. ORDER GENERATION AND TELEGRAM
   ========================================================= */

function orderText(rev = 0, payment = '') {
  const items = cartValues();

   const id = 'CAT-' + getCartNo();

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const lines = [
    `New Order: ${id}`,
    '---------------------------------',
       `Pelanggan: ${$('customerType').value || 'Unknown'}`,
`Requested by: ${requesterName || 'Unknown'}`,
`Lokasi: ${orderLocation}`,
    'No : Mobile Catalog',
    '',
    'Pesanan :'
  ];

  for (const item of items) {
    lines.push(
      '',
      `${item.qty}x ${item.name}`,
      `  SKU: ${item.sku}`,
      `  Price: ${money(item.price)}`
    );
  }

  const shipping = cartShipping();
  const total = subtotal + shipping;

  lines.push('');
  if (shipping > 0) lines.push(`Ongkir : ${money(shipping)}`);
  lines.push(`Total : ${money(total)}`);

  return {
    id,
            text: lines.join('\n').replace(
      'No : Mobile Catalog',
      [
        'No : Mobile Catalog',
        rev > 0 ? `Rev : ${rev}` : '',
        payment ? `Pembayaran : ${payment} (LUNAS)` : ''
      ].filter(Boolean).join('\n')
    ),
    items,
    total,
    requesterName
  };
}

async function sendOrder() {
  if (!REQUESTER_NAMES.includes(requesterName)) {
    showRequesterPrompt();
    showToast(t('selectName'));
    return;
  }

    if (!requireCustomer()) return;
      const rev = await resolveTelegramRev();
if (rev === null) return;

  if (telegramCopyOnly) {
    try {
      await navigator.clipboard.writeText(orderText(rev, telegramPayment).text);
      showToast(currentLanguage === 'id'
        ? 'Sudah terkirim ke Telegram, tidak ada perubahan. Teks pesanan disalin.'
        : 'Already sent to Telegram and nothing changed. Order text copied.');
    } catch {
      showToast(t('copyUnavailable'));
    }
    return;
  }

  const order = orderText(rev, telegramPayment);
  if (rev > 0) order.id += `-R${rev}`;
  const customerType = $('customerType').value;

  order.customerType = customerType;
  order.orderLocation = orderLocation;

   await navigator.clipboard.writeText(order.text).catch(error => {
  console.warn('Order clipboard copy failed:', error);
});
   
  if (!confirm(
    t('confirmTelegram') + (rev > 0 ? ` (REV ${rev})` : '') + '\n\n' +
    t('destination') + ': TELEGRAM\n\n' +
    t('confirmSend')
  )) {
    return;
  }

 const pin = (settings.pin || '').trim();

if (!pin) {
    openSettings();
    showToast(t('enterPIN'));
    return;
  }

  if (order.text.length > 1500) {
    showToast(t('telegramTooLong'));
    return;
  }

  const button = $('sendOrder');
  button.disabled = true;
  button.textContent = t('sending');

  try {
    const response = await fetch(
  `${SUPABASE_URL}/functions/v1/listener-gateway`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_PUBLIC_KEY,
      'Authorization': `Bearer ${SUPABASE_PUBLIC_KEY}`
    },
    body: JSON.stringify({
      action: 'telegram',
      pin,
      payload: order
    })
  }
);

const result = await response.json();

if (!response.ok || !result.ok) {
  throw new Error(result.error || t('telegramRejected'));
}


    showToast(t('sentTelegram'));
        markNoUsed('telegram', { tgRev: rev });
   if (window.telegramSent) window.telegramSent(telegramPayment, order);
        cart = {};
    saveCart();          // also clears the order number, ongkir and source
     
  } catch (error) {
    showToast(`${t('orderFailed')}: ${error.message}. ${t('sendFailedCopy')}`);
  } finally {
    button.disabled = false;
    button.textContent = t('sendTelegram');
  }
}

function openImportOrder() {
  activatePanelBackGuard();
  $('importOrderOverlay').classList.remove('hidden');
  $('importOrderPanel').classList.add('open');
  $('importOrderPanel').setAttribute('aria-hidden', 'false');
}

function closeImportOrder() {
  $('importOrderOverlay').classList.add('hidden');
  $('importOrderPanel').classList.remove('open');
  $('importOrderPanel').setAttribute('aria-hidden', 'true');
}

async function pasteImportOrder() {
  try {
    $('importOrderText').value =
      await navigator.clipboard.readText();
  } catch (error) {
    showToast('Cannot access clipboard. Paste manually.');
  }
  
}

function importOrderFromText() {
  const text = $('importOrderText').value.trim();

  if (!/^New Order:/m.test(text)) {
    showToast('Invalid order text');
    return;
  }

  const lines = text.split(/\r?\n/);
  const importedCart = {};

  for (let i = 0; i < lines.length; i++) {
    const itemMatch = lines[i].trim().match(/^(\d+)\s*x\s+(.+)$/i);

    if (!itemMatch) continue;

    const skuMatch = lines[i + 1]?.trim().match(/^SKU:\s*(.+)$/i);
    const priceMatch = lines[i + 2]?.trim().match(/^Price:\s*(.+)$/i);

    if (!skuMatch || !priceMatch) continue;

    const qty = Number(itemMatch[1]);
    const name = itemMatch[2].trim();
    const sku = skuMatch[1].trim();
    const price = Number(priceMatch[1].replace(/[^\d]/g, ''));

    if (!sku || !Number.isFinite(price) || qty <= 0) continue;

    const product = products.find(
      p => String(p.sku).trim() === sku
    );

    importedCart[sku] = {
      sku,
      name: product?.short || product?.name || name,
      price,
      image: product?.image || '',
      qty: (importedCart[sku]?.qty || 0) + qty
    };
  }

  if (!Object.keys(importedCart).length) {
    showToast('No valid products found');
    return;
  }

  if (
    cartValues().length &&
    !confirm('Replace your current cart with this imported order?')
  ) {
    return;
  }

  cart = importedCart;
     const noMatch = text.match(/^New Order:\s*CAT-(\d+)/m);
  setCartNo(noMatch ? noMatch[1] : '');
  const shipMatch = text.match(/^Ongkir\s*:\s*(.+)$/im);
  setShipping(shipMatch ? Number(shipMatch[1].replace(/[^\d]/g, '')) || 0 : 0);
  setCartSource({ type: 'import' });
  saveCart();

  closeImportOrder();
  openCart();

  showToast(`Imported ${Object.keys(importedCart).length} products`);
}
async function copyOrder() {
     if (!requireCustomer()) return;
  try {
    await navigator.clipboard.writeText(orderText().text);
    showToast(t('orderCopied'));
  } catch {
    showToast(t('copyUnavailable'));
  }
}

/* =========================================================
   14. PANELS AND NOTIFICATIONS
   ========================================================= */

function openCart() {
    // Desktop: the cart is a side column, just make sure it is expanded
  if (window.matchMedia('(min-width: 1000px)').matches) {
    if (window.expandCart) window.expandCart();
    return;
  }

  activatePanelBackGuard();
  $('cartOverlay').classList.remove('hidden');
  $('cartPanel').classList.add('open');
  $('cartPanel').setAttribute('aria-hidden', 'false');
}

function closeCart() {
  $('cartOverlay').classList.add('hidden');
  $('cartPanel').classList.remove('open');
  $('cartPanel').setAttribute('aria-hidden', 'true');
   releasePanelBackGuard();
    setTimeout(() => focusSearch(), 60);
}

function openSettings() {
  activatePanelBackGuard();

  $('settingsOverlay').classList.remove('hidden');
  $('settingsPanel').classList.remove('hidden');
  $('settingsPanel').setAttribute('aria-hidden', 'false');

  $('orderPin').value = settings.pin || '';
  $('orderPin').type = 'password';
   $('inboxPin').value = settings.inboxPin || '';
$('inboxPin').type = 'password';

  if (!window.matchMedia('(pointer: coarse)').matches) {
    $('orderPin').focus();
  }
}


function closeSettings() {
  $('settingsOverlay').classList.add('hidden');
  $('settingsPanel').classList.remove('open');
  $('settingsPanel').classList.add('hidden');
  $('settingsPanel').setAttribute('aria-hidden', 'true');

  releasePanelBackGuard();
}

function showToast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    $('toast').classList.remove('show');
  }, 2600);
}

// Android / Mobile Back Button
let panelBackGuardActive = false;

function activatePanelBackGuard() {
  if (panelBackGuardActive) return;

  history.pushState({ centiPanel: true }, '', location.href);
  panelBackGuardActive = true;
}

function releasePanelBackGuard() {
  if (!panelBackGuardActive) return;

  panelBackGuardActive = false;
  history.back();
}


window.addEventListener('popstate', () => {
  // Our own history.back() calls: ignore once
  if (window.__skipPop) {
    window.__skipPop = false;
    return;
  }

   // 0) Incoming-order popup sits on top of everything
  if (window.closeOrderPrompt) {
    window.closeOrderPrompt();
    return;
  }

  // 1) Nota popup sits on top of everything
  if (window.closeNotaPopup) {
    window.closeNotaPopup();
    return;
  }

  // 2) View Order panel
  if ($('viewOrderPanel') && $('viewOrderPanel').classList.contains('open')) {
    window.__viewEntry = false;
    window.closeViewOrder();
    return;
  }

  // 3) Everything else uses the shared guard
  if (!panelBackGuardActive) return;

  panelBackGuardActive = false;

  if ($('cartPanel').classList.contains('open')) {
    closeCart();
  } else if (!$('quantityPanel').classList.contains('hidden')) {
    closeQuantitySelector();
  } else if (!$('settingsPanel').classList.contains('hidden')) {
    closeSettings();
   } else if ($('importOrderPanel').classList.contains('open')) {
    closeImportOrder();
  } else if ($('inboxPanel') && $('inboxPanel').classList.contains('open')) {
    closeInbox();
  } else if (!$('savedOrdersPanel').classList.contains('hidden')) {
    closeSavedOrders();
  }
});


/* =========================================================
   15. EVENT LISTENERS
   ========================================================= */

function bindEvents() {
  const menuButton = $('headerMenuButton');
  const menu = $('headerMenu');

  if (menuButton && menu) {
    menuButton.onclick = event => {
      event.stopPropagation();

      const isOpen = !menu.classList.contains('hidden');

      menu.classList.toggle('hidden', isOpen);
      menuButton.setAttribute('aria-expanded', String(!isOpen));
    };

    document.addEventListener('click', event => {
      if (!event.target.closest('.header-menu')) {
        menu.classList.add('hidden');
        menuButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Keep the rest of your existing bindEvents() code here.


  const languageSelect = $('languageSelect');

  if (languageSelect) {
    languageSelect.addEventListener('change', event => {
      currentLanguage = event.target.value === 'id' ? 'id' : 'en';

      try {
        localStorage.setItem(LANGUAGE_KEY, currentLanguage);
      } catch (error) {
        console.warn('Could not save language preference:', error);
      }

      applyLanguage();
    });
  }

  $('searchInput').addEventListener('input', () => {
    clearTimeout(searchTimer);

    const query = $('searchInput').value.trim();

    if (query && !previousSearchQuery) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    previousSearchQuery = query;

    searchTimer = setTimeout(renderProducts, 120);
  });

  $('clearSearch').onclick = () => {
    $('searchInput').value = '';
    previousSearchQuery = '';
    renderProducts();
    $('searchInput').focus();
  };

  $('refreshBtn').onclick = () => loadCatalog();

  $('closeQuantity').onclick = closeQuantitySelector;
  $('quantityOverlay').onclick = closeQuantitySelector;

  $('quantityMinus').onclick = () => {
    const input = $('productQuantity');
    input.value = Math.max(1, Number(input.value || 1) - 1);
    updateQuantitySubtotal();
  };

  $('quantityPlus').onclick = () => {
    const input = $('productQuantity');
    input.value = Math.max(1, Number(input.value || 1) + 1);
    updateQuantitySubtotal();
  };

  $('productQuantity').addEventListener('input', updateQuantitySubtotal);
  $('productQuantity').addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      confirmAddToCart();
    } else if (event.key === 'Escape') {
      closeQuantitySelector();
    }
  });
  $('productQuantity').addEventListener('focus', event => {
    event.target.value = '';
    updateQuantitySubtotal();
  });

  $('productQuantity').addEventListener('blur', () => {
    const input = $('productQuantity');

    input.value = Math.max(
      1,
      Math.floor(Number(input.value) || 1)
    );

    updateQuantitySubtotal();
  });

  $('confirmAddToCart').onclick = confirmAddToCart;

  $('cartTop').onclick = openCart;
  $('navCart').onclick = openCart;
$('savedOrdersTop').onclick = openSavedOrders;
document.querySelectorAll('[data-order-location]').forEach(button => {
  button.onclick = () => setOrderLocation(button.dataset.orderLocation);
});

setOrderLocation(orderLocation);
if ($('closeSavedOrders')) {
  $('closeSavedOrders').onclick = closeSavedOrders;
}
if ($('savedOrdersOverlay')) {
  $('savedOrdersOverlay').onclick = closeSavedOrders;
}

if ($('saveCartOrder')) {
  $('saveCartOrder').onclick = saveCurrentOrder;
}

if ($('navImport')) {
  $('navImport').onclick = openImportOrder;
}

if ($('closeImportOrder')) {
  $('closeImportOrder').onclick = closeImportOrder;
}

if ($('importOrderOverlay')) {
  $('importOrderOverlay').onclick = closeImportOrder;
}

if ($('pasteImportOrder')) {
  $('pasteImportOrder').onclick = pasteImportOrder;
}

if ($('confirmImportOrder')) {
  $('confirmImportOrder').onclick = importOrderFromText;
}

$('navCatalog').onclick = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
  $('customerType').addEventListener('change', renderCart);
  bindShippingEvents();
  $('closeCart').onclick = closeCart;
  $('cartOverlay').onclick = closeCart;

  $('sendOrder').onclick = sendOrder;

  $('copyOrder').onclick = copyOrder;
  $('emptyCart').onclick = emptyCart;

  $('settingsButton').onclick = () => {
    $('headerMenu').classList.add('hidden');
    $('headerMenuButton').setAttribute('aria-expanded', 'false');
    openSettings();
  };

 const closeSettingsButton = $('closeSettings');
if (closeSettingsButton) {
  closeSettingsButton.onclick = closeSettings;
}

const settingsOverlay = $('settingsOverlay');
if (settingsOverlay) {
  settingsOverlay.onclick = closeSettings;
}

    $('saveSettings').onclick = () => {
    settings = {
  ...settings,
  pin: $('orderPin').value.trim(),
  inboxPin: $('inboxPin').value.trim()
};
    writeStorage(CONFIG.settingsKey, settings);
    closeSettings();
    showToast(t('settingsSaved'));
  };

}

/* =========================================================
   16. APP STARTUP
   ========================================================= */
/* =========================================================
   SWIPE GESTURES (phones / tablets)
   - Catalogue: swipe LEFT opens the cart (no swipe to Saved Orders).
   - Cart: swipe RIGHT closes it (same as the X button).
   - Saved Orders: the list follows your finger, swipe LEFT = Server tab,
     swipe RIGHT = Local tab.
   ========================================================= */

function initSwipe() {
  const MIN_DISTANCE = 70;     // px for a quick flick
  const DRAG_COMMIT = 80;      // px for a slow drag in Saved Orders
  const MAX_DURATION = 700;    // ms for a quick flick
  const EDGE = 24;             // px left free for the system back gesture
  const LOCK = 10;             // px before we decide sideways or vertical

  let gesture = null;

  const shown = el =>
    !!el && !el.classList.contains('hidden') &&
    getComputedStyle(el).display !== 'none';

  function dialogOpen() {
    return (
      shown($('quantityPanel')) ||
      shown($('settingsPanel')) ||
      !!document.querySelector(
        '#salesmanRecipientOverlay, #orderPromptOverlay, ' +
        '#notaPopupOverlay, #invoiceNoOverlay, .swipe-block'
      ) ||
      ($('requesterIdentityOverlay') &&
        $('requesterIdentityOverlay').style.display === 'flex')
    );
  }

  // 'catalog' | 'cart' | 'saved' | '' (no swipe right now)
  function currentMode() {
    if (dialogOpen()) return '';

    const open = Array.from(document.querySelectorAll('.cart-panel.open'));

    if (!open.length) return 'catalog';
    if (open.length === 1 && open[0].id === 'savedOrdersPanel') return 'saved';
    if (open.length === 1 && open[0].id === 'cartPanel') return 'cart';
    return '';
  }

  function startedOnBlocked(target) {
    if (!(target instanceof Element)) return true;

    if (target.closest(
      'input, textarea, select, [contenteditable="true"], [data-no-swipe]'
    )) return true;

    for (let el = target; el && el !== document.body; el = el.parentElement) {
      const overflowX = getComputedStyle(el).overflowX;
      if ((overflowX === 'auto' || overflowX === 'scroll') &&
          el.scrollWidth > el.clientWidth + 2) {
        return true;
      }
    }
    return false;
  }

  /* ----- Saved Orders animation helpers ----- */

  const onServerTab = () => $('tabServer').classList.contains('is-active');
  const activePane = () =>
    onServerTab() ? $('serverOrdersPane') : $('savedOrdersList');

  function setPane(el, x, opacity, ms) {
    el.style.transition = ms
      ? `transform ${ms}ms ease, opacity ${ms}ms ease` : 'none';
    el.style.transform = x ? `translateX(${x}px)` : '';
    el.style.opacity = opacity;
  }

  function clearPane(el) {
    el.style.transition = '';
    el.style.transform = '';
    el.style.opacity = '';
  }

  function springBack(el) {
    setPane(el, 0, '1', 180);
    setTimeout(() => clearPane(el), 200);
  }

  function switchTabAnimated(pane, direction) {
    const width = pane.offsetWidth || 320;
    const out = direction < 0 ? -width : width;

    setPane(pane, out, '0', 150);              // slide the old list away

    setTimeout(() => {
      clearPane(pane);
      $(direction < 0 ? 'tabServer' : 'tabLocal').click();

      const next = activePane();               // the list that is now visible
      setPane(next, direction < 0 ? 70 : -70, '0', 0);
      void next.offsetWidth;                   // apply the start position
      setPane(next, 0, '1', 200);              // slide the new list in
      setTimeout(() => clearPane(next), 220);
    }, 150);
  }

  /* ----- touch handling ----- */

  document.addEventListener('touchstart', event => {
    gesture = null;

    if (event.touches.length !== 1) return;

    const touch = event.touches[0];

    if (touch.clientX < EDGE || touch.clientX > window.innerWidth - EDGE) return;
    if (startedOnBlocked(event.target)) return;

    const mode = currentMode();
    if (!mode) return;

    gesture = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
      mode,
      axis: '',
      pane: mode === 'saved' ? activePane() : null
    };
  }, { passive: true });

  document.addEventListener('touchmove', event => {
    if (!gesture) return;

    if (event.touches.length > 1) {          // two fingers: give up
      if (gesture.pane) springBack(gesture.pane);
      gesture = null;
      return;
    }

    const touch = event.touches[0];
    const dx = touch.clientX - gesture.x;
    const dy = touch.clientY - gesture.y;

    if (!gesture.axis) {
      if (Math.abs(dx) < LOCK && Math.abs(dy) < LOCK) return;
      gesture.axis = Math.abs(dx) > Math.abs(dy) * 1.5 ? 'x' : 'y';
    }

    if (gesture.axis !== 'x' || gesture.mode !== 'saved') return;

    // Saved Orders: the list follows the finger
    if (event.cancelable) event.preventDefault();

    const pastEdge = onServerTab() ? dx < 0 : dx > 0;   // nothing further that way
    const shift = pastEdge ? dx * 0.25 : dx * 0.9;

    setPane(gesture.pane, shift, String(1 - Math.min(Math.abs(shift) / 500, 0.35)), 0);
  }, { passive: false });

  document.addEventListener('touchcancel', () => {
    if (gesture && gesture.pane) springBack(gesture.pane);
    gesture = null;
  }, { passive: true });

  document.addEventListener('touchend', event => {
    if (!gesture) return;

    const g = gesture;
    gesture = null;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - g.x;
    const dy = touch.clientY - g.y;
    const time = Date.now() - g.time;
    const sideways = Math.abs(dx) > Math.abs(dy) * 1.8;
    const left = dx < 0;

    if (currentMode() !== g.mode) {
      if (g.pane) clearPane(g.pane);
      return;
    }

    if (g.mode === 'saved') {
      if (g.axis !== 'x') return;

      const target = left ? 'tabServer' : 'tabLocal';
      const alreadyThere = $(target).classList.contains('is-active');
      const speed = Math.abs(dx) / Math.max(time, 1);

      const commit = !alreadyThere && sideways &&
        (Math.abs(dx) >= DRAG_COMMIT || (Math.abs(dx) >= 40 && speed > 0.4));

      if (commit) switchTabAnimated(g.pane, left ? -1 : 1);
      else springBack(g.pane);
      return;
    }

    // Quick flick rules for catalogue and cart
    if (time > MAX_DURATION || Math.abs(dx) < MIN_DISTANCE || !sideways) return;

    if (g.mode === 'catalog') {
      if (window.matchMedia('(min-width: 1000px)').matches) return; // cart is a side column
      if (!left) return;

      // Chrome ignores a history entry added before the page was ever tapped,
      // which would make Back skip the cart.
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) {
        showToast('Tap the page once, then swipe');
        return;
      }

      openCart();
      return;
    }

    if (g.mode === 'cart' && !left) closeCart();
  }, { passive: true });

  // Lets the lists slide sideways without spilling out of the panel
  const savedPanel = $('savedOrdersPanel');
  if (savedPanel) savedPanel.style.overflowX = 'hidden';
}
/* ---------- new day: pending cart from an earlier day ---------- */
var DAY_CHECK_KEY = 'centi_day_checked_v1';

function dayStartCheck() {
  const today = dateKey(new Date()).replace(/-/g, '');

  let checked = '';
  try { checked = localStorage.getItem(DAY_CHECK_KEY) || ''; } catch (e) {}
  if (checked === today) return;                    // already handled today

  // Wait while another dialog is open; the next check will retry
  const identity = $('requesterIdentityOverlay');
  if (
    $('dayStartOverlay') || $('notaPopupOverlay') || $('salesmanRecipientOverlay') ||
    $('invoiceNoOverlay') || $('orderPromptOverlay') || $('telegramPaymentOverlay') ||
    (identity && identity.style.display === 'flex')
  ) return;

  const mark = () => { try { localStorage.setItem(DAY_CHECK_KEY, today); } catch (e) {} };

  const no = localStorage.getItem(CART_NO_KEY) || '';
  const stale = /^\d{8}/.test(no) && no.slice(0, 8) < today;
  const count = cartValues().length;

  if (!stale) { mark(); return; }
  if (!count) { setCartNo(''); mark(); return; }    // empty cart: just renew the number

  const id = currentLanguage === 'id';
  const was = `${no.slice(6, 8)}/${no.slice(4, 6)}/${no.slice(0, 4)}`;

  const overlay = document.createElement('div');
  overlay.id = 'dayStartOverlay';
  overlay.className = 'salesman-recipient-overlay';
  overlay.innerHTML = `
    <section class="salesman-recipient-dialog" role="dialog" aria-modal="true">
      <h2>${id ? 'Selamat pagi!' : 'Good morning!'}</h2>
      <p class="order-prompt-text">
        ${id ? 'Mulai keranjang baru untuk hari ini?' : 'Start a new Cart for the day?'}
      </p>
      <p class="order-prompt-summary">
        CAT-${esc(no)} · ${count} ${id ? 'produk' : 'products'} · ${esc(was)}
      </p>
      <p class="order-prompt-summary">
        ${id ? 'Keranjang lama akan dikosongkan. Simpan dulu jika masih dibutuhkan.'
             : 'The old cart will be emptied. Save it first if you still need it.'}
      </p>
      <div class="salesman-recipient-actions">
        <button id="dayStartKeep" type="button">${id ? 'Simpan dulu' : 'Keep it'}</button>
        <button id="dayStartNew" class="primary-button" type="button">
          ${id ? 'Keranjang baru' : 'New cart'}
        </button>
      </div>
    </section>`;
  document.body.appendChild(overlay);

  $('dayStartKeep').onclick = () => { mark(); overlay.remove(); };
  $('dayStartNew').onclick = () => {
    cart = {};
    saveCart();                 // also clears the number, ongkir and source
    mark();
    overlay.remove();
    showToast(id ? 'Keranjang baru siap' : 'New cart ready');
  };
}
/* =========================================================
   PC EXTRAS: search always focused
   (both do nothing on phones / touch screens)
   ========================================================= */
function isPcPointer() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

// True when the catalogue itself is what the user is looking at
function catalogIdle() {
  const open = id => $(id)?.classList.contains('open');
  const docked = window.innerWidth >= 1000;          // cart is docked on wide screens

  if (!docked && open('cartPanel')) return false;
  if (open('savedOrdersPanel') || open('viewOrderPanel') ||
      open('importOrderPanel') || open('inboxPanel')) return false;
  if (!$('quantityPanel')?.classList.contains('hidden')) return false;
  if (!$('settingsPanel')?.classList.contains('hidden')) return false;
  if (document.querySelector('.salesman-recipient-overlay, #notaPopupOverlay')) return false;

  const identity = $('requesterIdentityOverlay');
  if (identity && identity.style.display === 'flex') return false;
  return true;
}

function focusSearch(selectText = true) {
  if (!isPcPointer() || !catalogIdle()) return;
  const input = $('searchInput');
  if (!input) return;
  input.focus({ preventScroll: true });
  if (selectText) input.select();
}

function initSearchFocus() {
  setTimeout(() => focusSearch(false), 400);
  window.addEventListener('focus', () => setTimeout(() => focusSearch(false), 50));

  // Type anywhere on the catalogue and the letters go to the search box
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key.length !== 1) return;
    const el = document.activeElement;
    if (el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) return;
    if (!isPcPointer() || !catalogIdle()) return;
    $('searchInput')?.focus({ preventScroll: true });
  });
}


function initDayStart() {
  setTimeout(dayStartCheck, 1500);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) dayStartCheck();
  });
  setInterval(dayStartCheck, 60000);
}
function initializeApp() {
  bindEvents();
    initSwipe();
  initDayStart();
    initSearchFocus();
  applyLanguage();
  ensureRequesterIdentity();

  updateCartBadge();
  renderCart();
   renderSavedOrders();

  CentiSearch.loadRules('./search-rules.json')
    .then(() => {
      if (products.length) renderProducts();
    })
    .catch(error => {
      console.error('Could not load search rules:', error);
    });

  loadCatalog();

  window.addEventListener('pageshow', event => {
    if (event.persisted && navigator.onLine) {
      loadCatalog({ silent: true });
    }
  });

  startAutomaticRefresh();

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && navigator.onLine) {
      loadCatalog({ silent: true });
    }
  });

  window.addEventListener('online', () => {
    loadCatalog({ silent: true });
  });

  if ('serviceWorker' in navigator) {
    let refreshing = false;
    let swRegistration;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;

      refreshing = true;
      window.location.reload();
    });

    async function checkForUpdates() {
      if (!navigator.onLine || !swRegistration) return;

      try {
        await swRegistration.update();
      } catch (error) {
        console.log('Update check failed:', error);
      }
    }

    navigator.serviceWorker.register('./sw.js', {
      updateViaCache: 'none'
    })
      .then(registration => {
        swRegistration = registration;
        checkForUpdates();

        setInterval(checkForUpdates, 60 * 1000);

        window.addEventListener('pageshow', checkForUpdates);
        window.addEventListener('focus', checkForUpdates);

        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            checkForUpdates();
          }
        });

        window.addEventListener('online', checkForUpdates);
      })
      .catch(error => {
        console.error('Service worker registration failed:', error);
      });
  }
}

initializeApp();

(function initViewOrder() {
  const $ = (id) => document.getElementById(id);
  const panel = $('viewOrderPanel');
  const overlay = $('viewOrderOverlay');

  function openViewOrder(order) {
    const items = order.items || order.cart || [];
    let total = 0;

    $('viewOrderTitle').textContent = order.invoiceNumber || order.name || 'Order';
    $('viewOrderSubtitle').textContent =
      `${items.length} different products` + (order.name ? ` · ${order.name}` : '');

    $('viewOrderItems').innerHTML = items.map(it => {
      const qty = Number(it.qty ?? it.quantity ?? 1);
      const price = Number(it.price ?? 0);
      const line = qty * price;
      total += line;
      const img = it.image || it.imageUrl || '';
      return `
        <div class="cart-row">
          <div class="cart-row-main">
            ${img
              ? `<img class="cart-product-image" src="${esc(img)}" alt="">`
              : `<div class="cart-image-placeholder">▧</div>`}
            <div class="cart-product-info">
              <strong>${esc(it.name)}</strong>
              <small>SKU: ${esc(it.sku)}</small>
              <small>${qty} × ${money(price)}</small>
            </div>
          </div>
          <div class="cart-row-price">${money(line)}</div>
        </div>`;
    }).join('') || '<div class="empty"><strong>This order is empty</strong></div>';

   $('viewOrderTotal').textContent = money(order.total ?? total);

    const historyBox = $('viewOrderHistory');
    if (historyBox) {
      historyBox.hidden = true;
      historyBox.innerHTML = '';
      historyBox.dataset.orderId = '';
    }
        $('viewOrderMeta').innerHTML = [order.orderLocation, order.customerType, order.requesterName,
      Number(order.shipping) > 0 ? 'Ongkir ' + money(order.shipping) : '',
      ...(order.extraMeta || [])]
      .filter(Boolean).map(esc).join(' · ');
        history.pushState({ centiView: true }, '', location.href);
    window.__viewEntry = true;
    overlay.classList.remove('hidden');
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
  }

    function closeViewOrder() {
    overlay.classList.add('hidden');
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');

    if (window.__viewEntry) {
      window.__viewEntry = false;
      window.__skipPop = true;
      history.back();
    }
  }
 window.closeViewOrder = closeViewOrder;
  window.openViewOrder = openViewOrder;

  $('savedOrdersList').addEventListener('click', (e) => {
    const btn = e.target.closest('.view-saved');
    if (!btn) return;
    const order = savedOrders.find(o => String(o.id) === String(btn.dataset.id)); // <-- ADJUST
    if (order) openViewOrder(order);
  });

  $('closeViewOrder').addEventListener('click', closeViewOrder);
  overlay.addEventListener('click', closeViewOrder);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('open')) closeViewOrder();
  });
})();
/* =========================================================
   NOTA PEMBAYARAN (A5, print)
   ========================================================= */
(function initNota() {
  const W = 1050, H = 1488, M = 60, FOOT = 90;   // ~A5 portrait ratio
  const FOOTER_TEXT =
    'Lembar ini merupakan nota sah yang di keluarkan oleh Centi Store';

   function loadLogo() {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = img.width;
          c.height = img.height;
          const cx = c.getContext('2d');
          cx.drawImage(img, 0, 0);
          const d = cx.getImageData(0, 0, c.width, c.height).data;

          let x1 = c.width, y1 = c.height, x2 = 0, y2 = 0;
          for (let y = 0; y < c.height; y++) {
            for (let x = 0; x < c.width; x++) {
              const i = (y * c.width + x) * 4;
              if (d[i + 3] > 10 && (d[i] < 220 || d[i + 1] < 220 || d[i + 2] < 220)) {
                if (x < x1) x1 = x;
                if (x > x2) x2 = x;
                if (y < y1) y1 = y;
                if (y > y2) y2 = y;
              }
            }
          }

          if (x2 <= x1 || y2 <= y1) return resolve(img);

          const out = document.createElement('canvas');
          out.width = x2 - x1 + 1;
          out.height = y2 - y1 + 1;
          out.getContext('2d').drawImage(
            img, x1, y1, out.width, out.height, 0, 0, out.width, out.height
          );
          resolve(out);
        } catch (e) {
          resolve(img);
        }
      };
      img.onerror = () => resolve(null);
      img.src = 'assets/centi-logo-nota.png';
    });
  }

  function wrapText(ctx, text, maxW, maxLines) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    const lines = [];
    let line = '';
    words.forEach(word => {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
    if (!lines.length) lines.push('');
    if (lines.length > maxLines) {
      lines.length = maxLines;
      lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…';
    }
    return lines;
  }

  function formatDate(iso) {
    const d = new Date(iso);
    const date = d.toLocaleDateString('id-ID',
      { day: '2-digit', month: 'long', year: 'numeric' });
    const time = d.toLocaleTimeString('id-ID',
      { hour: '2-digit', minute: '2-digit' });
    return `${date}, ${time}`;
  }

  /* ---------- popup: name + payment method ---------- */
     function askDetails(defaultType, defaultDoc) {
    return new Promise(resolve => {
      let payment = defaultDoc === 'Invoice' ? '' : 'Cash';
      let docType = defaultDoc || 'Nota';
      let printSize = '58mm';

      const overlay = document.createElement('div');
      overlay.style.cssText =
        'position:fixed;inset:0;z-index:999998;display:flex;' +
        'align-items:flex-start;justify-content:center;' +
        'padding:max(12px,env(safe-area-inset-top)) 14px 14px;' +
        'overflow-y:auto;-webkit-overflow-scrolling:touch;' +
        'background:rgba(0,0,0,.6);';

      overlay.innerHTML = `
               <section style="width:min(380px,100%);padding:20px;background:#fff;margin:0 auto;
                        color:#172033;border-radius:16px;box-sizing:border-box">
                   <h2 style="margin:0 0 12px;font-size:18px">Cetak dokumen</h2>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
            ${['Nota', 'Invoice'].map(d => `
              <button type="button" data-doc="${d}"
                style="padding:11px 6px;border:1px solid #e7eaf0;border-radius:9px;
                       font-size:13px;font-weight:700;cursor:pointer">
                ${d === 'Nota' ? 'Nota Pembayaran' : 'Invoice'}
              </button>
            `).join('')}
          </div>

          <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px">
            Nama pelanggan (opsional)
          </label>
          <input id="notaNameInput" type="text" autocomplete="off"
                 placeholder="Kosongkan = jenis pelanggan saja"
                 style="width:100%;padding:11px;border:1px solid #e7eaf0;
                        border-radius:9px;font-size:14px;box-sizing:border-box">

          <label style="display:block;font-size:12px;font-weight:700;margin:14px 0 6px">
            Ukuran cetak
          </label>
          <div id="notaPrintSizeGroup" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
            <button type="button" data-print-size="58mm"
              style="padding:11px 6px;border:1px solid #e7eaf0;border-radius:9px;
                     font-size:13px;font-weight:700;cursor:pointer">
              58 mm · Struk
            </button>
            <button type="button" data-print-size="A5"
              style="padding:11px 6px;border:1px solid #e7eaf0;border-radius:9px;
                     font-size:13px;font-weight:700;cursor:pointer">
              A5 Docs
            </button>
          </div>
                        
          <label style="display:block;font-size:12px;font-weight:700;margin:14px 0 6px">
            Jenis pelanggan
          </label>
          <select id="notaTypeSelect"
                  style="width:100%;padding:11px;border:1px solid #e7eaf0;
                         border-radius:9px;font-size:14px;background:#fff;
                         box-sizing:border-box">
            <option value="">-</option>
            ${[...document.querySelectorAll('#customerType option')]
              .filter(o => o.value)
              .map(o => `<option value="${o.value}"${o.value === defaultType ? ' selected' : ''}>${o.value}</option>`)
              .join('')}
          </select>

                    <div id="notaPayLabel" style="font-size:12px;font-weight:700;margin:14px 0 6px">Pembayaran</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
            ${['QRIS', 'Cash', 'Transfer'].map(p => `
              <button type="button" data-pay="${p}"
                style="padding:11px 6px;border:1px solid #e7eaf0;border-radius:9px;
                       font-size:13px;font-weight:700;cursor:pointer">${p}</button>
            `).join('')}
          </div>

                   <button type="button" data-nota-wa
            style="width:100%;margin-top:18px;padding:12px;border:0;border-radius:10px;
                   background:#25d366;color:#fff;font-weight:700;cursor:pointer">
            Kirim ke WhatsApp
          </button>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
            <button type="button" data-nota-cancel
              style="padding:12px;border:1px solid #e7eaf0;border-radius:10px;
                     background:#fff;font-weight:700;cursor:pointer">Batal</button>
            <button type="button" data-nota-ok
              style="padding:12px;border:0;border-radius:10px;background:#16845b;
                     color:#fff;font-weight:700;cursor:pointer">Print</button>
          </div>
        </section>`;

      document.body.appendChild(overlay);

      const input = overlay.querySelector('#notaNameInput');
      const payButtons = [...overlay.querySelectorAll('[data-pay]')];

      const paint = () => payButtons.forEach(b => {
        const on = b.dataset.pay === payment;
        b.style.background = on ? '#16845b' : '#fff';
        b.style.color = on ? '#fff' : '#172033';
        b.style.borderColor = on ? '#16845b' : '#e7eaf0';
      });
      const docButtons = [...overlay.querySelectorAll('[data-doc]')];
      const printSizeButtons = [...overlay.querySelectorAll('[data-print-size]')];
      const payLabel = overlay.querySelector('#notaPayLabel');
      const payGrid = payLabel.nextElementSibling;
      const printSizeGroup = overlay.querySelector('#notaPrintSizeGroup');
      const print58Button = overlay.querySelector('[data-print-size="58mm"]');

      const paintPrintSize = () => {
        const isInvoice = docType === 'Invoice';
        if (isInvoice) printSize = 'A5';
        print58Button.hidden = isInvoice;
        printSizeGroup.style.gridTemplateColumns = isInvoice ? '1fr' : '1fr 1fr';
        printSizeButtons.forEach(b => {
          const on = b.dataset.printSize === printSize;
          b.style.background = on ? '#16845b' : '#fff';
          b.style.color = on ? '#fff' : '#172033';
          b.style.borderColor = on ? '#16845b' : '#e7eaf0';
        });
      };

      const paintDoc = () => {
        docButtons.forEach(b => {
          const on = b.dataset.doc === docType;
          b.style.background = on ? '#16845b' : '#fff';
          b.style.color = on ? '#fff' : '#172033';
          b.style.borderColor = on ? '#16845b' : '#e7eaf0';
        });
        const isNota = docType === 'Nota';
        payLabel.style.display = '';
        payLabel.textContent = isNota ? 'Pembayaran' : 'Metode pembayaran (opsional)';
        payGrid.style.display = 'grid';
      };

      docButtons.forEach(b => b.addEventListener('click', () => {
        docType = b.dataset.doc;
        payment = docType === 'Nota' ? 'Cash' : '';
        printSize = docType === 'Invoice' ? 'A5' : '58mm';
        paint();
        paintDoc();
        paintPrintSize();
      }));

      printSizeButtons.forEach(b => b.addEventListener('click', () => {
        if (docType === 'Invoice') return;
        printSize = b.dataset.printSize;
        paintPrintSize();
      }));

      payButtons.forEach(b => b.addEventListener('click', () => {
        payment = docType === 'Invoice' && payment === b.dataset.pay ? '' : b.dataset.pay;
        paint();
      }));

      paint();
      paintPrintSize();
      paintDoc();

                 overlay.id = 'notaPopupOverlay';
      history.pushState({ centiNota: true }, '', location.href);

      const close = (value, fromBack) => {
        overlay.remove();
        window.closeNotaPopup = null;
        if (!fromBack) {
          window.__skipPop = true;
          history.back();
        }
        resolve(value);
      };
      window.closeNotaPopup = () => close(null, true);
       
             overlay.querySelector('[data-nota-wa]').addEventListener('click', () =>
        close({
          name: input.value.trim(),
          payment,
          customerType: overlay.querySelector('#notaTypeSelect').value,
          docType,
          action: 'whatsapp'
        }));
      overlay.querySelector('[data-nota-cancel]')
        .addEventListener('click', () => close(null));
      overlay.querySelector('[data-nota-ok]')
        .addEventListener('click', () =>
                    close({
            name: input.value.trim(),
            payment,
                        customerType: overlay.querySelector('#notaTypeSelect').value,
           docType,
          printSize
          }));

            if (!window.matchMedia('(pointer: coarse)').matches) input.focus();
    });
  }

/* ---------- page drawing ---------- */
  const FOOT_H = 140;   // footer height (Syarat & Ketentuan)
  const TERMS = [
    '1. Nota berlaku sebagai bukti garansi, nota hilang membatalkan garansi',
    '2. Garansi produk yang sudah discontinue akan disarankan untuk tukar produk lain',
    '3. Garansi tidak berlaku jika segel rusak, atau disebabkan kesalahan pengguna',
    '4. PT. Centra Teknologi Indonesia tidak menerima pembelian dengan nota kosong'
  ];
  function drawPage(page, index, totalPages, logo, data) {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    const hline = (yy, color, width) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(M, yy);
      ctx.lineTo(W - M, yy);
      ctx.stroke();
    };

    const isInv = data.docType === 'Invoice';
    const title = isInv ? 'Invoice' : 'Nota Pembayaran';
    let y;

    /* header: logo + title (as before) */
    if (logo) {
      const lw = page.first ? 440 : 300;
      const lh = lw * logo.height / logo.width;
      ctx.drawImage(logo, M, page.first ? 40 : 28, lw, lh);
    } else {
      ctx.fillStyle = '#8f0010';
      ctx.font = 'bold 40px Arial';
      ctx.textAlign = 'left';
      ctx.fillText('CENTI STORE', M, 80);
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = '#171717';

    if (page.first) {
      ctx.font = 'bold 40px Arial';
      ctx.fillText(title, W - M, 78);
      ctx.font = '20px Arial';
      ctx.fillStyle = '#777777';
      ctx.fillText(String(data.invoiceNumber).replace(/^INV-/, isInv ? 'INV-' : 'NOT-'), W - M, 112);
      hline(150, '#171717', 2);

      /* info block: alamat | kepada | term + tanggal */
      const top = 184, lh2 = 28;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#171717';
      ctx.font = '20px Arial';
      ctx.fillText('PT. Centra Teknologi Indonesia', M, top);
      ctx.font = '19px Arial';
      ['Condongcatur, Depok, Sleman', 'DI Yogyakarta, 55283', 'Indonesia', '0878-7788-8865']
        .forEach((t, i) => ctx.fillText(t, M, top + (i + 1) * lh2));

      const kx = 385;
      ctx.font = '20px Arial';
      ctx.fillText('Kepada:', kx, top);
      const kw = ctx.measureText('Kepada:  ').width;
      const maxK = 305;
      ctx.font = '20px Arial';
      const kl = wrapText(ctx, data.customerType || '-', maxK - kw, 2);
      kl.forEach((t, i) => ctx.fillText(t, kx + kw, top + i * lh2));
      if (data.customerName) {
        ctx.font = '19px Arial';
        wrapText(ctx, data.customerName, maxK, 2)
          .forEach((t, i) => ctx.fillText(t, kx, top + (kl.length + i) * lh2));
      }

      const lx = 700;
      let ry = top;
      const row = (label, value) => {
        ctx.textAlign = 'left';
        ctx.fillStyle = '#171717';
        ctx.font = '19px Arial';
        ctx.fillText(label, lx, ry);
        ctx.textAlign = 'right';
        ctx.font = '19px Arial';
        ctx.fillText(value, W - M, ry);
        ry += lh2;
      };
      if (data.payment) row('Term', data.payment);
      {
        const d = new Date(data.createdAt);
        row('Tanggal', d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }));
        ctx.textAlign = 'right';
        ctx.fillStyle = '#777777';
        ctx.font = '17px Arial';
        ctx.fillText(d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }), W - M, ry - 4);
      }
      y = 320;
    } else {
      ctx.font = 'bold 26px Arial';
      ctx.fillText(title + ' (lanjutan)  ' + (index + 1) + '/' + totalPages, W - M, 60);
      hline(105, '#171717', 2);
      y = 130;
    }

    /* table */
    if (page.rows.length) {
      ctx.fillStyle = '#f3f4f6';
      ctx.fillRect(M, y, W - M * 2, 44);

      ctx.fillStyle = '#555555';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'left';
      ctx.fillText('ITEM', M + 12, y + 29);
      ctx.textAlign = 'right';
      ctx.fillText('QTY', 650, y + 29);
      ctx.fillText('HARGA', 820, y + 29);
      ctx.fillText('SUBTOTAL', W - M - 12, y + 29);
      y += 56;

      page.rows.forEach(r => {
        const it = r.item;
        const qty = Number(it.qty) || 0;
        const price = Number(it.price) || 0;

        hline(y, '#e5e7eb', 1);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#171717';
        ctx.font = '19px Arial';
        r.lines.forEach((ln, i) => ctx.fillText(ln, M + 12, y + 26 + i * 24));

        ctx.fillStyle = '#333333';
        ctx.font = '19px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(String(qty), 650, y + 26);
        ctx.fillText(money(price), 820, y + 26);
        ctx.fillText(money(price * qty), W - M - 12, y + 26);

        y += r.h;
      });
    }

    /* totals (last page only): labels under HARGA, values under SUBTOTAL */
    if (page.totals) {
      const ship = Number(data.shipping) || 0;
      const disc = Number(data.discount) || 0;
      const LX = 820, VX = W - M - 12;
      hline(y, '#e5e7eb', 1);
      y += 4;
      const line = (label, value, strong) => {
        const base = strong ? 27 : 22;
        ctx.textAlign = 'right';
        ctx.fillStyle = strong ? '#171717' : '#555555';
        ctx.font = (strong ? 'bold 22px' : '20px') + ' Arial';
        ctx.fillText(label, LX, y + base);
        ctx.fillStyle = '#171717';
        ctx.fillText(value, VX, y + base);
        y += strong ? 34 : 30;
      };
      if (ship > 0 || disc > 0) {
        line('Sub Total', money(data.total - ship + disc));
        if (disc > 0) line('Diskon', '- ' + money(disc));
        if (ship > 0) line('Ongkos Kirim', money(ship));
        /* short rule only under the price column */
        ctx.strokeStyle = '#171717';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(VX - 150, y + 2);
        ctx.lineTo(W - M, y + 2);
        ctx.stroke();
        y += 6;
      }
      line('Grand Total', money(data.total), true);
    }

    /* footer: Syarat & Ketentuan (small) */
    hline(H - FOOT_H, '#cfd3da', 1);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#666666';
    ctx.font = 'bold 14px Arial';
    ctx.fillText('Syarat & Ketentuan:', M, H - FOOT_H + 26);
    ctx.font = '13px Arial';
    TERMS.forEach((t, i) => ctx.fillText(t, M, H - FOOT_H + 48 + i * 19));

    return c;
  }

  async function generatePages(data) {
    const logo = await loadLogo();

    const measure = document.createElement('canvas').getContext('2d');
    measure.font = '19px Arial';

    const rows = data.items.map(item => {
      const lines = wrapText(measure, item.name, 480, 2);
      return { item, lines, h: 14 + lines.length * 24 };
    });

    const HEAD1 = 320, HEADN = 130, TABLE_HEAD = 56;
    const extra = (Number(data.shipping) > 0 ? 1 : 0) + (Number(data.discount) > 0 ? 1 : 0);
    const hasSub = extra > 0;
    // 1 rule + 4 gap, (sub + extras) rows of 30, short rule 6, grand 34
    const TOTALS = 5 + (hasSub ? (1 + extra) * 30 + 6 : 0) + 34;
    const limit = H - FOOT_H - 4;

    const pages = [];
    let cur = { rows: [], first: true };
    let y = HEAD1 + TABLE_HEAD;

    rows.forEach(r => {
      if (y + r.h > limit) {
        pages.push(cur);
        cur = { rows: [], first: false };
        y = HEADN + TABLE_HEAD;
      }
      cur.rows.push(r);
      y += r.h;
    });

    if (y + TOTALS > limit) {
      pages.push(cur);
      cur = { rows: [], first: false };
    }
    cur.totals = true;
    pages.push(cur);

    return pages.map((p, i) => drawPage(p, i, pages.length, logo, data));
  }
  /* ---------- share sheet + WhatsApp ---------- */
  const WA_NUMBER = '6287877888865';

  function buildText(d) {
    const no = String(d.invoiceNumber || '').replace(/\D/g, '') || getCartNo();
    const lines = [
      `New Order: CAT-${no}`,
      '---------------------------------',
      `Pelanggan: ${d.customerType || 'Unknown'}`,
      `Requested by: ${d.requesterName || requesterName || 'Unknown'}`,
      `Lokasi: ${d.orderLocation || orderLocation}`,
      'No : Mobile Catalog',
      '',
      'Pesanan :'
    ];
    d.items.forEach(it => lines.push(
      '',
      `${it.qty}x ${it.name}`,
      `  SKU: ${it.sku}`,
      `  Price: ${money(it.price)}`
    ));
    lines.push('');
    if (Number(d.shipping) > 0) lines.push(`Ongkir : ${money(d.shipping)}`);
    lines.push(`Total : ${money(d.total)}`);
    return lines.join('\n');
  }

  function toFiles(canvases, data) {
    const prefix = String(data.invoiceNumber || 'nota').replace(
      /^INV-/, data.docType === 'Invoice' ? 'INV-' : 'NOT-');
    return Promise.all(canvases.map((c, i) => new Promise(resolve =>
      c.toBlob(b => resolve(new File(
        [b],
        `${prefix}${canvases.length > 1 ? '-' + (i + 1) : ''}.png`,
        { type: 'image/png' }
      )), 'image/png')
    )));
  }

  async function shareFiles(canvases, data) {
    try {
      const files = await toFiles(canvases, data);
      if (!navigator.canShare || !navigator.canShare({ files })) return false;
      await navigator.share({ files });
      return true;
    } catch (error) {
      return error && error.name === 'AbortError';   // user closed the sheet
    }
  }

  async function sendWhatsApp(canvases, data) {
    let copied = false;
    try {
      const blob = await new Promise(r => canvases[0].toBlob(r, 'image/png'));
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      copied = true;
    } catch (error) {
      console.warn('Image copy failed:', error);
    }

    showToast(copied
      ? 'Gambar nota disalin. Tempel di chat WhatsApp'
      : 'Gambar tidak bisa disalin');

    setTimeout(() => {
  const whatsappTab = window.open('about:blank', '_blank');
  if (whatsappTab) {
    whatsappTab.opener = null;
    whatsappTab.location.href =
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildText(data))}`;
  }
}, 700);
  }
   
  /* ---------- print ---------- */
    async function printPages(canvases, data) {
    if (data && window.matchMedia('(pointer: coarse)').matches) {
      if (await shareFiles(canvases, data)) return;
    }
    const old = document.getElementById('notaPrintArea');
    if (old) old.remove();

    const area = document.createElement('div');
    area.id = 'notaPrintArea';

    const imgs = canvases.map(canvas => {
      const img = new Image();
      img.src = canvas.toDataURL('image/png');
      area.appendChild(img);
      return img;
    });

    document.body.appendChild(area);

    await Promise.all(imgs.map(img =>
      img.decode ? img.decode().catch(() => {}) : Promise.resolve()
    ));

    window.addEventListener('afterprint', () => {
      setTimeout(() => area.remove(), 1000);
    }, { once: true });

    window.print();
  }

  async function runNota(base) {
           const details = await askDetails(
      base.customerType || ($('customerType') ? $('customerType').value : ''),
      base.docType
    );
    if (!details) return;

    showToast('Membuat nota…');

  try {
  const merged = {
    ...base,
    customerType: details.customerType,
    docType: details.docType
  };

  if (window.saveOrderToServer) {
    window.saveOrderToServer(merged, details);
  }

  if (details.action === 'whatsapp') {
    const pages = await generatePages({
      ...base,
      customerName: details.name,
      customerType: details.customerType,
      payment: details.payment,
      docType: details.docType
    });
    await sendWhatsApp(pages, merged);
    } else if (details.printSize === 'A5') {
    const pages = await generatePages({
      ...base,
      customerName: details.name,
      customerType: details.customerType,
      payment: details.payment,
      docType: details.docType
    });
    await printPages(pages, merged);
  } else {
    if (!window.Centi58Print) {
      throw new Error('print58.js is not loaded');
    }

    await window.Centi58Print.enqueue({
      ...base,
      customerName: details.name,
      customerType: details.customerType,
      payment: details.payment,
      docType: details.docType
    }, {
      endpoint: `${SUPABASE_URL}/functions/v1/print-bridge`,
      publishableKey: SUPABASE_PUBLIC_KEY,
      pin: settings.pin
    });

    showToast('Receipt sent to the PC print queue');
  }
} catch (error) {
  console.error('Nota failed:', error);
  showToast('Gagal membuat nota');
}
  }

  function printSavedNota(id) {
    const order = savedOrders.find(o => o.id === id);
    if (!order) return;

    runNota({
      items: order.items,
      total: order.total,
      shipping: Number(order.shipping) || 0,
            customerType: order.customerType,
      requesterName: order.requesterName,
      orderLocation: order.orderLocation,
      createdAt: order.createdAt,
      invoiceNumber: order.invoiceNumber ||
        'INV-' + String(order.id).replace('SAVED-', '')
    });
  }

  function printCartNota() {
    const items = cartValues();
    if (!items.length) return;

    runNota({
      items: JSON.parse(JSON.stringify(items)),
      total: cartGrandTotal(),
      shipping: cartShipping(),
      customerType: $('customerType').value,
      createdAt: new Date().toISOString(),
            invoiceNumber: 'INV-' + getCartNo()
    });
  }

  $('savedOrdersList').addEventListener('click', e => {
    const btn = e.target.closest('.print-saved');
    if (btn) printSavedNota(btn.dataset.printSaved);
  });

  const cartBtn = $('printNotaCart');
  if (cartBtn) cartBtn.addEventListener('click', printCartNota);
})();

(function initQuantityGallery() {
  const gallery = $('quantityGallery');
  if (!gallery) return;

  // The two green dots become labelled tabs: Photo | Description
  const tabs = [...document.querySelectorAll('.q-dot')];

  const sync = () => {
    const id = typeof currentLanguage !== 'undefined' && currentLanguage === 'id';
    const names = id ? ['Foto', 'Deskripsi'] : ['Photo', 'Description'];
    const i = Math.round(gallery.scrollLeft / Math.max(1, gallery.clientWidth));

    tabs.forEach((tab, n) => {
      tab.textContent = names[n] || '';
      tab.classList.toggle('active', n === i);
      tab.setAttribute('aria-selected', String(n === i));
    });
  };

  gallery.addEventListener('scroll', sync, { passive: true });

  tabs.forEach(tab => tab.addEventListener('click', () => {
    gallery.scrollTo({
      left: Number(tab.dataset.slide) * gallery.clientWidth,
      behavior: 'smooth'
    });
  }));

  sync();
})();
(function initCartTab() {
  const KEY = 'centi_catalog_cart_collapsed_v1';

  const tab = document.createElement('button');
  tab.type = 'button';
  tab.id = 'cartTab';
  tab.className = 'cart-tab';
  tab.setAttribute('aria-label', 'Show or hide cart');
  tab.innerHTML =
    '<span class="cart-tab-icon">🛒</span>' +
    '<b id="cartTabCount">0</b>' +
    '<span id="cartTabArrow" class="cart-tab-arrow">›</span>';
  document.body.appendChild(tab);

  $('cartTabCount').textContent =
    cartValues().reduce((sum, item) => sum + item.qty, 0);

  function apply(collapsed) {
    document.body.classList.toggle('cart-collapsed', collapsed);
    $('cartTabArrow').textContent = collapsed ? '‹' : '›';
    try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) {}
  }

  tab.addEventListener('click', () => {
    apply(!document.body.classList.contains('cart-collapsed'));
  });

  window.expandCart = () => apply(false);

  let saved = false;
  try { saved = localStorage.getItem(KEY) === '1'; } catch (e) {}
  apply(saved);
})();
