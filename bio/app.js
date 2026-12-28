(function () {
  "use strict";

  const ZALO_URL = "https://zalo.me/1175998936799467639";
  const FALLBACK_LOGO = "assets/logo-cup.png";
  const STORAGE_CART_KEY = "ucraft_bio_cart_v2";
  const STORAGE_CUSTOMER_KEY = "ucraft_bio_customer_v2";

  const TOPPING_OPTIONS = [
    { id: "tc_trang", name: "Trân châu 3Q trắng", price: 5000 },
    { id: "tc_den", name: "Trân châu 3Q đen", price: 5000 },
    { id: "kem_matcha", name: "Kem Matcha", price: 12000 },
    { id: "kem_muoi", name: "Kem Muối", price: 12000 }
  ];

  const SWEETNESS_OPTIONS = ["Bình thường", "Ít ngọt", "Không đường", "Thêm ngọt"];
  const ICE_OPTIONS = ["Bình thường", "Ít đá", "Đá riêng"];

  const MENU_ITEMS = [
    { id: "hong-tra-biscoff", name: "Hồng Trà Biscoff", cat: "milktea", isNew: true, isHot: true, isSig: false, price: "40K", desc: "Hồng trà, sữa đặc, bánh quy caramel Biscoff", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-e7607fb2/photo/88aac6caf9adee46.webp" },
    { id: "latte-biscoff", name: "Latte Biscoff", cat: "phin", isNew: true, isHot: true, isSig: false, price: "55K", desc: "Cà phê, sữa tươi, bánh quy caramel Biscoff", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-375d6157/photo/64189fc465424031.webp" },
    { id: "may-chanh", name: "Mây Chanh", cat: "may", isNew: true, isHot: false, isSig: false, price: "55K", desc: "Cold Brew, syrup chanh vàng, kem chanh", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-6ceb4acc/photo/a9f980b123119992.webp" },

    { id: "u-nguyen", name: "Ủ Nguyên", cat: "coldbrew", isNew: false, isHot: false, isSig: false, price: "S 40K · M 45K", desc: "Cold Brew nguyên vị nhà Ủ", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-f32ae897/photo/b2ac89d20ee4be9a.webp" },
    { id: "yuzu-tinh", name: "Yuzu Tỉnh", cat: "coldbrew", isNew: false, isHot: false, isSig: true, price: "S 45K · M 49K", desc: "Cà phê ủ lạnh thủ công mix mứt Yuzu", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-e7d06041/photo/febb652ee216f435.webp" },
    { id: "rose-tay", name: "Rose Tây", cat: "coldbrew", isNew: false, isHot: true, isSig: true, price: "S 45K · M 49K", desc: "Cà phê ủ lạnh thủ công mix mứt Dâu tây & Hoa hồng · Có phục vụ Nóng hoặc Đá", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-b13907c4/photo/8d0d493860924c21.webp", hotImg: "https://huawei-food-cms.grab.com/compressed_webp/items/url-5c31760c/photo/a3f376394c8806a2.webp" },
    { id: "suong-cam", name: "Sương Cam", cat: "coldbrew", isNew: false, isHot: true, isSig: false, price: "S 45K · M 49K", desc: "Cà phê ủ lạnh thủ công mix cam tươi · Có phục vụ Nóng hoặc Đá", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-61493571/photo/f5a4a1a16290b829.webp" },
    { id: "lam-quat", name: "Lam Quất", cat: "coldbrew", isNew: false, isHot: true, isSig: false, price: "S 45K · M 49K", desc: "Cà phê ủ lạnh thủ công mix mứt Việt Quất (không có quả quất nha) · Có phục vụ Nóng hoặc Đá", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-bae61145/photo/3ded36ce4c864b9.webp", hotImg: "https://huawei-food-cms.grab.com/compressed_webp/items/url-b4b88d43/photo/ec76329f6b9e651c.webp" },
    { id: "bong-buoi", name: "Bòng Bưởi", cat: "coldbrew", isNew: false, isHot: false, isSig: false, price: "S 45K · M 49K", desc: "Cà phê ủ lạnh thủ công mix mứt Bưởi Hồng và Tép Bưởi", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-5b6331c3/photo/a80e6d973682cdc0.webp" },
    { id: "oi-dao", name: "Ổi Đào (Theo mùa)", cat: "coldbrew", isNew: false, isHot: false, isSig: false, price: "S 45K · M 49K", desc: "Cà phê ủ lạnh thủ công kết hợp mứt ổi hồng và đào miếng", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-1172c6b5/photo/8163f9161a773404.webp" },
    { id: "nhiet-doi", name: "Nhiệt Đới · Dứa & Chanh Leo", cat: "coldbrew", isNew: false, isHot: false, isSig: false, price: "S 45K · M 49K", desc: "Cà phê ủ lạnh thủ công mix mứt dứa và chanh leo", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-05aeac2b/photo/2e077a13d65e7da7.webp" },
    { id: "u-chanh", name: "Ủ Chanh · Chanh Vàng", cat: "coldbrew", isNew: false, isHot: true, isSig: false, price: "S 45K · M 49K", desc: "Cà phê ủ lạnh thủ công mix chanh vàng ủ thủ công · Có phục vụ Nóng hoặc Đá", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-4f791ddc/photo/8733bbe3b2701af7.webp", hotImg: "https://huawei-food-cms.grab.com/compressed_webp/items/url-fb4b68ec/photo/8d8a25ecf2d19d2e.webp" },
    { id: "u-sau", name: "Ủ Sấu (Theo mùa)", cat: "coldbrew", isNew: false, isHot: false, isSig: false, price: "S 45K · M 49K", desc: "Cà phê ủ lạnh thủ công kết hợp sấu ủ thủ công", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-35c3cf06/photo/aea9e515661aef1c.webp" },

    { id: "phin-muoi", name: "Phin Muối", cat: "phin", isNew: false, isHot: true, isSig: false, price: "S 30K · M 35K", desc: "Cà phê phin truyền thống, sữa đặc, kem muối", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-e0417249/photo/177b2679b23b91c5.webp" },
    { id: "phin-dam", name: "Phin Đậm", cat: "phin", isNew: false, isHot: true, isSig: false, price: "S 23K · M 28K", desc: "Cà phê phin truyền thống nguyên vị", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-86b496c0/photo/1d7286408a6ecafc.webp" },
    { id: "phin-nau", name: "Phin Nâu", cat: "phin", isNew: false, isHot: true, isSig: false, price: "S 25K · M 30K", desc: "Cà phê phin truyền thống, sữa đặc", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-4573dd89/photo/7f511e9d52b17f7f.webp" },
    { id: "bac-xiu", name: "Bạc Xỉu", cat: "phin", isNew: false, isHot: true, isSig: false, price: "S 30K · M 35K", desc: "Cà phê phin truyền thống, sữa tươi, sữa đặc", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-84c3a297/photo/16f33aa2ad647d52.webp" },

    { id: "gao-rang", name: "Gạo Rang", cat: "milktea", isNew: false, isHot: true, isSig: true, price: "28K", desc: "Trà gạo rang, sữa đặc, bột sữa", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-411be624/photo/62c6af1fcc6d2687.webp" },
    { id: "hoa-tra", name: "Hoa Trà", cat: "milktea", isNew: false, isHot: true, isSig: true, price: "40K", desc: "Trà oolong Camelia, kem Matcha, trân châu trắng", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-288f9669/photo/4a12c9052ecf725e.webp" },
    { id: "oolong-nhai", name: "Oolong Nhài", cat: "milktea", isNew: false, isHot: true, isSig: false, price: "28K", desc: "Trà oolong nhài, sữa đặc", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-0fd7da96/photo/c86cc1a5416f1476.webp" },
    { id: "que-hoa-sua-dua", name: "Quế Hoa Sữa Dừa", cat: "milktea", isNew: false, isHot: false, isSig: false, price: "35K", desc: "Trà oolong quế hoa, sữa dừa, trân châu trắng", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-165723bc/photo/844e8aaf5f857db2.webp" },

    { id: "oolong-buoi-hong", name: "Oolong Bưởi Hồng", cat: "fruittea", isNew: false, isHot: false, isSig: false, price: "35K", desc: "Trà oolong, syrup bưởi hồng", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-239bcbbd/photo/6778b72e45680dc1.webp" },
    { id: "oolong-dau-tay", name: "Oolong Dâu Tây", cat: "fruittea", isNew: false, isHot: false, isSig: false, price: "35K", desc: "Trà oolong, mứt dâu tây", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-b11f9f1a/photo/bd01b6ef78076ccd.webp" },
    { id: "oolong-oi-xoai", name: "Oolong Ổi Xoài", cat: "fruittea", isNew: false, isHot: false, isSig: false, price: "35K", desc: "Trà oolong, mứt ổi, mứt xoài, nước cam", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-c86546d5/photo/4c85f660a92629aa.webp" },

    { id: "matcha-latte", name: "Matcha Latte", cat: "matcha", isNew: false, isHot: false, isSig: false, price: "40K", desc: "Matcha, sữa tươi", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-759c1476/photo/913ea9458af495ea.webp" },
    { id: "matcha-dau", name: "Matcha Dâu", cat: "matcha", isNew: false, isHot: false, isSig: false, price: "45K", desc: "Matcha Latte kết hợp mứt dâu", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-d9bde64c/photo/edcb83e27430fef2.webp" },
    { id: "matcha-xoai", name: "Matcha Xoài", cat: "matcha", isNew: false, isHot: false, isSig: false, price: "45K", desc: "Matcha Latte kết hợp mứt xoài", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-85b4d044/photo/fa59bbb955364da3.webp" },
    { id: "matcha-chanh-mat", name: "Matcha Chanh Mật", cat: "matcha", isNew: false, isHot: false, isSig: false, price: "45K", desc: "Matcha kết hợp syrup chanh vàng & mật ong", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-aef81aee/photo/98cdcc4260b3ffe4.webp" },
    { id: "gao-xanh", name: "Gạo Xanh", cat: "matcha", isNew: false, isHot: true, isSig: false, price: "35K", desc: "Matcha kết hợp trà gạo rang", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-0f25a806/photo/c1cb2f155624183a.webp" },
    { id: "cacao-hat-de", name: "Cacao Hạt Dẻ", cat: "matcha", isNew: false, isHot: true, isSig: false, price: "35K", desc: "Cacao, syrup hạt dẻ", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-0ed809e3/photo/2b1a79a15c6ef1df.webp" },

    { id: "sc-caphe", name: "Sữa Chua Cà Phê", cat: "yogurt", isNew: false, isHot: false, isSig: false, price: "25K", desc: "Sữa chua, cà phê phin, sữa đặc", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-a472fe8a/photo/29868cee0724230c.webp" },
    { id: "sc-dau-tay", name: "Sữa Chua Dâu Tây", cat: "yogurt", isNew: false, isHot: false, isSig: false, price: "25K", desc: "Sữa chua, sữa đặc, mứt dâu tây", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-967520bb/photo/9855ade467125a61.webp" },
    { id: "sc-viet-quat", name: "Sữa Chua Việt Quất", cat: "yogurt", isNew: false, isHot: false, isSig: false, price: "25K", desc: "Sữa chua, sữa đặc, mứt việt quất", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-55cb4d75/photo/b36dbb3a521c2b3f.webp" },
    { id: "sc-caramel", name: "Sữa Chua Caramel", cat: "yogurt", isNew: false, isHot: false, isSig: false, price: "25K", desc: "Sữa chua, sữa đặc, sốt caramel", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-63c842ef/photo/292622e17206ae38.webp" },

    { id: "chai-u-nguyen", name: "Chai Ủ Nguyên (350ml)", cat: "bottle", isNew: false, isHot: false, isSig: false, price: "Đặt trước", desc: "Cold Brew nguyên bản đóng chai thủy tinh", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-6c373cdb/photo/1a28789a518ff7d2.webp" },
    { id: "chai-yuzu-tinh", name: "Chai Yuzu Tỉnh (350ml)", cat: "bottle", isNew: false, isHot: false, isSig: false, price: "Đặt trước", desc: "Cold Brew mix mứt Yuzu đóng chai", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-f84fa0aa/photo/a6dcf3cdb04df833.webp" },
    { id: "chai-rose-tay", name: "Chai Rose Tây (350ml)", cat: "bottle", isNew: false, isHot: false, isSig: false, price: "Đặt trước", desc: "Cold Brew mix mứt Dâu tây & Hoa hồng đóng chai", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-dbd542cc/photo/f803e65f201e715.webp" },
    { id: "chai-lam-quat", name: "Chai Lam Quất (350ml)", cat: "bottle", isNew: false, isHot: false, isSig: false, price: "Đặt trước", desc: "Cold Brew mix mứt Việt Quất đóng chai", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-0c812816/photo/b90f52abbd36f7b3.webp" },
    { id: "chai-bong-buoi", name: "Chai Bòng Bưởi (350ml)", cat: "bottle", isNew: false, isHot: false, isSig: false, price: "Đặt trước", desc: "Cold Brew mix mứt Bưởi Hồng đóng chai", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-be2cbe1a/photo/6b4e3a22107b0944.webp" },
    { id: "hu-syrup-chanh", name: "Hũ Syrup Chanh Vàng (450gr)", cat: "bottle", isNew: false, isHot: false, isSig: false, price: "Đặt trước", desc: "Syrup Chanh Vàng ủ thủ công", img: "https://huawei-food-cms.grab.com/compressed_webp/items/url-0120ea00/photo/24b7f809d06c68e5.webp" },

    { id: "top-tc-3q", name: "Trân châu 3Q (đen / trắng)", cat: "topping", isNew: false, isHot: false, isSig: false, price: "5K", desc: "Topping trân châu 3Q giòn dai", img: "" },
    { id: "top-kem-matcha", name: "Kem Matcha", cat: "topping", isNew: false, isHot: false, isSig: false, price: "12K", desc: "Lớp kem Matcha mịn béo", img: "" },
    { id: "top-kem-muoi", name: "Kem Muối", cat: "topping", isNew: false, isHot: false, isSig: false, price: "12K", desc: "Lớp kem muối mặn nhẹ", img: "" }
  ];

  // Parse pricing into structured form
  MENU_ITEMS.forEach(function (item) {
    const sMatch = item.price.match(/S\s*(\d+)K/i);
    const mMatch = item.price.match(/M\s*(\d+)K/i);
    if (sMatch && mMatch) {
      item.sizes = [
        { label: "Size S", short: "S", price: parseInt(sMatch[1], 10) * 1000 },
        { label: "Size M", short: "M", price: parseInt(mMatch[1], 10) * 1000 }
      ];
      item.basePrice = item.sizes[0].price;
      item.isPreorder = false;
    } else {
      const single = item.price.match(/^(\d+)K$/i);
      if (single) {
        item.sizes = null;
        item.basePrice = parseInt(single[1], 10) * 1000;
        item.isPreorder = false;
      } else {
        item.sizes = null;
        item.basePrice = null;
        item.isPreorder = true;
      }
    }
  });

  const CATEGORIES = [
    {
      id: "new",
      shortLabel: "Mới T12",
      title: "Mới Lên Menu · Mùa Đông",
      desc: "Hồng Trà Biscoff, Latte Biscoff và Mây Chanh mới lên menu tháng 12.",
      filter: function (m) { return m.isNew; }
    },
    {
      id: "coldbrew",
      shortLabel: "Cold Brew",
      title: "Cold Brew",
      desc: "Cà phê ủ lạnh thủ công kết hợp trái cây & hoa. Chọn Nóng/Đá và Size S/M ngay trong từng món.",
      filter: function (m) { return m.cat === "coldbrew"; }
    },
    {
      id: "may",
      shortLabel: "Mây Kem",
      title: "Mây · Cold Brew Kem",
      desc: "Cold brew kết hợp lớp kem mịn.",
      filter: function (m) { return m.cat === "may"; }
    },
    {
      id: "phin",
      shortLabel: "Phin & Latte",
      title: "Phin & Latte",
      desc: "Cà phê phin truyền thống và Latte Biscoff — chọn Nóng/Đá & Size trong món.",
      filter: function (m) { return m.cat === "phin"; }
    },
    {
      id: "milktea",
      shortLabel: "Trà Sữa",
      title: "Trà Sữa",
      desc: "Trà gạo rang, oolong nhài, Hoa Trà và Hồng Trà Biscoff.",
      filter: function (m) { return m.cat === "milktea"; }
    },
    {
      id: "fruittea",
      shortLabel: "Trà Hoa Quả",
      title: "Trà Hoa Quả",
      desc: "Trà oolong kết hợp bưởi hồng, dâu tây và ổi xoài.",
      filter: function (m) { return m.cat === "fruittea"; }
    },
    {
      id: "matcha",
      shortLabel: "Matcha & More",
      title: "Matcha & More",
      desc: "Matcha sữa tươi, Matcha vị trái cây, Gạo Xanh và Cacao Hạt Dẻ.",
      filter: function (m) { return m.cat === "matcha"; }
    },
    {
      id: "yogurt",
      shortLabel: "Sữa Chua",
      title: "Sữa Chua",
      desc: "Sữa chua kết hợp cà phê phin, dâu tây, việt quất hoặc caramel.",
      filter: function (m) { return m.cat === "yogurt"; }
    },
    {
      id: "bottle",
      shortLabel: "Chai & Syrup",
      title: "Chai 350ml & Syrup",
      desc: "Cold Brew đóng chai thủy tinh và hũ syrup chanh vàng — nhận đặt trước qua Zalo.",
      filter: function (m) { return m.cat === "bottle"; }
    },
    {
      id: "topping",
      shortLabel: "Topping",
      title: "Topping Thêm",
      desc: "Chọn thêm trực tiếp khi bấm vào từng ly, hoặc thêm lẻ tại đây.",
      filter: function (m) { return m.cat === "topping"; }
    }
  ];

  const SIGNATURE_IDS = [
    "yuzu-tinh",
    "rose-tay",
    "hong-tra-biscoff",
    "gao-rang",
    "hoa-tra",
    "latte-biscoff",
    "may-chanh",
    "suong-cam"
  ];

  const MOOD_PRESETS = {
    fresh: ["yuzu-tinh", "rose-tay", "suong-cam", "bong-buoi"],
    warm: ["hong-tra-biscoff", "lam-quat", "rose-tay", "cacao-hat-de"],
    bold: ["phin-muoi", "phin-nau", "bac-xiu", "u-nguyen"],
    nocoffee: ["gao-rang", "hoa-tra", "matcha-latte", "oolong-oi-xoai"]
  };

  // State
  let heroIndex = 0;
  let heroTimer = null;
  let sigIndex = 0;
  let searchQuery = "";
  let activeCatId = "new";
  let cart = loadJSON(STORAGE_CART_KEY, []);
  let customer = loadJSON(STORAGE_CUSTOMER_KEY, {
    mode: "delivery", // "delivery" | "pickup"
    name: "",
    phone: "",
    address: "",
    pickupTime: "",
    note: ""
  });
  let draft = null; // Currently open item customization state
  let currentMood = "fresh";
  let toastTimer = null;

  // Helpers
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatVnd(amount) {
    if (amount === null || amount === undefined) return "Đặt trước";
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function formatShortK(amount) {
    if (amount === null || amount === undefined) return "Đặt trước";
    if (amount % 1000 === 0) return (amount / 1000) + "K";
    return formatVnd(amount);
  }

  function getItemById(id) {
    return MENU_ITEMS.find(function (m) { return m.id === id; });
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function showToast(message) {
    const el = document.getElementById("toast-bar");
    if (!el) return;
    el.textContent = message;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("visible");
    }, 2800);
  }

  function copyToClipboard(text) {
    return new Promise(function (resolve) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          resolve(true);
        }).catch(function () {
          resolve(fallbackCopy(text));
        });
      } else {
        resolve(fallbackCopy(text));
      }
    });
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return !!ok;
    } catch (_) {
      return false;
    }
  }

  // --------------------------------------------------------------------------
  // 1. Open Hours Status (Vietnam UTC+7)
  // --------------------------------------------------------------------------
  function updateOpenStatus() {
    const badge = document.getElementById("open-status-badge");
    const txt = document.getElementById("open-status-text");
    if (!badge || !txt) return;
    try {
      const now = new Date();
      const vnMins = ((now.getUTCHours() + 7) % 24) * 60 + now.getUTCMinutes();
      const isOpen = vnMins >= (8 * 60 + 30) && vnMins < (19 * 60);
      badge.classList.toggle("is-open", isOpen);
      txt.innerHTML = isOpen
        ? 'Đang mở<span class="status-hours-ext"> · 8:30–19:00</span>'
        : '8:30–19:00';
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // 2. Hero Carousel
  // --------------------------------------------------------------------------
  function setHeroSlide(idx, instant) {
    const track = document.getElementById("hero-track");
    const dots = document.querySelectorAll("[data-hero-dot]");
    if (!track || !dots.length) return;
    heroIndex = (idx + dots.length) % dots.length;
    if (instant) track.style.transition = "none";
    track.style.transform = "translate3d(-" + (heroIndex * 100) + "%, 0, 0)";
    if (instant) {
      void track.offsetWidth;
      track.style.transition = "";
    }
    dots.forEach(function (d, i) {
      d.classList.toggle("active", i === heroIndex);
    });
  }

  window.addEventListener("resize", function () {
    setHeroSlide(heroIndex, true);
  }, { passive: true });

  function startHeroAutoplay() {
    stopHeroAutoplay();
    heroTimer = setInterval(function () {
      setHeroSlide(heroIndex + 1);
    }, 5500);
  }

  function stopHeroAutoplay() {
    if (heroTimer) clearInterval(heroTimer);
  }

  function initHeroSwipe() {
    const vp = document.getElementById("hero-viewport");
    if (!vp) return;
    let startX = 0;
    let deltaX = 0;
    vp.addEventListener("touchstart", function (e) {
      stopHeroAutoplay();
      startX = e.touches[0].clientX;
      deltaX = 0;
    }, { passive: true });
    vp.addEventListener("touchmove", function (e) {
      deltaX = e.touches[0].clientX - startX;
    }, { passive: true });
    vp.addEventListener("touchend", function () {
      if (Math.abs(deltaX) > 40) {
        setHeroSlide(heroIndex + (deltaX < 0 ? 1 : -1));
      }
      startHeroAutoplay();
    });
    vp.addEventListener("mouseenter", stopHeroAutoplay);
    vp.addEventListener("mouseleave", startHeroAutoplay);
  }

  // --------------------------------------------------------------------------
  // 3. Signature 3-Drink Fanned Showcase
  // --------------------------------------------------------------------------
  const SIG_ITEMS = SIGNATURE_IDS.map(getItemById).filter(Boolean);

  function renderSignature() {
    const stage = document.getElementById("sig-stage");
    const info = document.getElementById("sig-info");
    const dots = document.getElementById("sig-dots");
    if (!stage || !info || !dots || !SIG_ITEMS.length) return;

    const total = SIG_ITEMS.length;
    const prevIdx = (sigIndex - 1 + total) % total;
    const nextIdx = (sigIndex + 1) % total;
    const curr = SIG_ITEMS[sigIndex];
    const prev = SIG_ITEMS[prevIdx];
    const next = SIG_ITEMS[nextIdx];

    stage.innerHTML =
      '<div class="sig-halo" aria-hidden="true"></div>' +
      '<button type="button" class="sig-card sig-card--prev" data-sig-goto="' + prevIdx + '" aria-label="Xem ' + esc(prev.name) + '">' +
        '<img src="' + esc(prev.img || FALLBACK_LOGO) + '" alt="' + esc(prev.name) + '" referrerpolicy="no-referrer" />' +
      '</button>' +
      '<button type="button" class="sig-card sig-card--active" data-open-item="' + esc(curr.id) + '" aria-label="Chọn món ' + esc(curr.name) + '">' +
        '<img src="' + esc(curr.img || FALLBACK_LOGO) + '" alt="' + esc(curr.name) + '" referrerpolicy="no-referrer" />' +
        '<span class="sig-badge">' + (curr.isNew ? "Mới T12" : "Signature") + '</span>' +
      '</button>' +
      '<button type="button" class="sig-card sig-card--next" data-sig-goto="' + nextIdx + '" aria-label="Xem ' + esc(next.name) + '">' +
        '<img src="' + esc(next.img || FALLBACK_LOGO) + '" alt="' + esc(next.name) + '" referrerpolicy="no-referrer" />' +
      '</button>';

    info.innerHTML =
      '<h3 class="sig-title">' + esc(curr.name) + '</h3>' +
      '<p class="sig-desc">' + esc(curr.desc) + '</p>' +
      '<div class="sig-price-row">' +
        '<span class="sig-price">' + esc(curr.price) + '</span>' +
        '<button type="button" class="sig-add-btn" data-open-item="' + esc(curr.id) + '">+ Chọn món</button>' +
      '</div>';

    dots.innerHTML = SIG_ITEMS.map(function (it, i) {
      return '<button type="button" class="sig-dot ' + (i === sigIndex ? "active" : "") + '" data-sig-goto="' + i + '" aria-label="' + esc(it.name) + '"></button>';
    }).join("");
  }

  function initSigSwipe() {
    const stage = document.getElementById("sig-stage");
    if (!stage) return;
    let startX = 0;
    let deltaX = 0;
    stage.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
      deltaX = 0;
    }, { passive: true });
    stage.addEventListener("touchmove", function (e) {
      deltaX = e.touches[0].clientX - startX;
    }, { passive: true });
    stage.addEventListener("touchend", function () {
      if (Math.abs(deltaX) > 36) {
        sigIndex = (sigIndex + (deltaX < 0 ? 1 : -1) + SIG_ITEMS.length) % SIG_ITEMS.length;
        renderSignature();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. Two-Column Split Menu Rendering & Scroll Spy
  // --------------------------------------------------------------------------
  function getItemQtyInCart(itemId) {
    return cart.reduce(function (sum, c) {
      return c.itemId === itemId ? sum + c.qty : sum;
    }, 0);
  }

  function renderSidebar() {
    const sb = document.getElementById("menu-sidebar");
    if (!sb) return;
    sb.innerHTML = CATEGORIES.map(function (cat) {
      const isActive = cat.id === activeCatId;
      return '<button type="button" class="cat-pill ' + (isActive ? "active" : "") + '" data-sidebar-cat="' + esc(cat.id) + '">' + esc(cat.shortLabel) + '</button>';
    }).join("");
  }

  function renderMenuRow(m) {
    const qty = getItemQtyInCart(m.id);
    const tags = [];
    if (m.isNew) tags.push('<span class="mini-tag mini-tag--new">Mới</span>');
    if (m.isSig) tags.push('<span class="mini-tag mini-tag--sig">Signature</span>');
    if (m.isHot) tags.push('<span class="mini-tag mini-tag--hot">Nóng / Đá</span>');

    return (
      '<div class="menu-row" data-open-item="' + esc(m.id) + '" role="button" tabindex="0">' +
        '<div class="menu-thumb-wrap">' +
          '<img src="' + esc(m.img || FALLBACK_LOGO) + '" alt="' + esc(m.name) + '" loading="lazy" referrerpolicy="no-referrer" class="menu-thumb ' + (m.img ? "" : "menu-thumb--contain") + '" />' +
          (qty > 0 ? '<span class="menu-qty-pill">' + qty + '</span>' : '') +
        '</div>' +
        '<div class="menu-row-body">' +
          '<div class="menu-row-title-line">' +
            '<h3 class="menu-row-title">' + esc(m.name) + '</h3>' +
            tags.join("") +
          '</div>' +
          '<p class="menu-row-desc">' + esc(m.desc) + '</p>' +
          '<div class="menu-row-bottom">' +
            '<span class="menu-row-price">' + esc(m.price) + '</span>' +
            '<button type="button" class="add-circle-btn" data-open-item="' + esc(m.id) + '" aria-label="Thêm ' + esc(m.name) + '">+</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderMenuFeed() {
    const feed = document.getElementById("menu-feed");
    const countNote = document.getElementById("menu-count-note");
    const clearBtn = document.getElementById("menu-search-clear");
    if (!feed) return;

    const q = searchQuery.trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle("visible", q.length > 0);

    if (q) {
      const matched = MENU_ITEMS.filter(function (m) {
        return m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q);
      });
      if (countNote) countNote.textContent = matched.length + " món khớp từ khóa";
      if (!matched.length) {
        feed.innerHTML = '<div class="menu-empty">Ủ chưa tìm thấy món khớp “' + esc(searchQuery) + '”. Cậu thử từ khóa khác nha.</div>';
        return;
      }
      feed.innerHTML =
        '<div class="cat-group">' +
          '<div class="cat-intro-box">' +
            '<h3 class="cat-intro-title">Kết quả tìm kiếm</h3>' +
            '<p class="cat-intro-desc">Tìm thấy ' + matched.length + ' món khớp “' + esc(searchQuery) + '”.</p>' +
          '</div>' +
          '<div class="menu-items-list">' + matched.map(renderMenuRow).join("") + '</div>' +
        '</div>';
      return;
    }

    if (countNote) countNote.textContent = "Chọn món → Gửi đơn Zalo";

    feed.innerHTML = CATEGORIES.map(function (cat) {
      const items = MENU_ITEMS.filter(cat.filter);
      if (!items.length) return "";
      return (
        '<div class="cat-group" id="cat-' + esc(cat.id) + '" data-cat-section="' + esc(cat.id) + '">' +
          '<div class="cat-intro-box">' +
            '<h3 class="cat-intro-title">' + esc(cat.title) + '</h3>' +
            '<p class="cat-intro-desc">' + esc(cat.desc) + '</p>' +
          '</div>' +
          '<div class="menu-items-list">' + items.map(renderMenuRow).join("") + '</div>' +
        '</div>'
      );
    }).join("");
  }

  function highlightSidebarCat(catId) {
    if (activeCatId === catId) return;
    activeCatId = catId;
    const pills = document.querySelectorAll("[data-sidebar-cat]");
    pills.forEach(function (p) {
      const match = p.getAttribute("data-sidebar-cat") === catId;
      p.classList.toggle("active", match);
      if (match && p.scrollIntoView) {
        p.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    });
  }

  function jumpToCategory(catId) {
    if (searchQuery) {
      searchQuery = "";
      const input = document.getElementById("menu-search");
      if (input) input.value = "";
      renderMenuFeed();
    }
    highlightSidebarCat(catId);
    const target = document.getElementById("cat-" + catId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function initScrollSpy() {
    let ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking || searchQuery.trim()) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        const sections = document.querySelectorAll("[data-cat-section]");
        let current = sections.length ? sections[0].getAttribute("data-cat-section") : activeCatId;
        const threshold = 135;
        for (let i = 0; i < sections.length; i++) {
          const rect = sections[i].getBoundingClientRect();
          if (rect.top <= threshold) {
            current = sections[i].getAttribute("data-cat-section");
          } else {
            break;
          }
        }
        highlightSidebarCat(current);

        // Update bottom nav active state
        const menuEl = document.getElementById("menu");
        const chEl = document.getElementById("channels");
        let navActive = "top";
        if (menuEl && menuEl.getBoundingClientRect().top <= 220) {
          navActive = "menu";
        } else if (chEl && chEl.getBoundingClientRect().top <= 240) {
          navActive = "channels";
        }
        document.querySelectorAll("[data-nav]").forEach(function (btn) {
          btn.classList.toggle("active", btn.getAttribute("data-nav") === navActive);
        });
      });
    }, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 5. Item Customization Sheet (Lertermer-inspired)
  // --------------------------------------------------------------------------
  function openItemModal(itemId, defaultTemp) {
    const item = getItemById(itemId);
    if (!item) return;

    const isDrink = item.cat !== "bottle" && item.cat !== "topping";
    const initTemp = (item.isHot && defaultTemp === "Nóng") ? "Nóng" : "Đá";
    draft = {
      item: item,
      sizeIndex: 0,
      temp: initTemp,
      sweetness: "Bình thường",
      ice: "Bình thường",
      toppings: [],
      note: "",
      qty: 1,
      isDrink: isDrink
    };

    renderItemModal();
    openBackdrop("item-modal");
  }

  function getDraftUnitPrice() {
    if (!draft) return 0;
    const item = draft.item;
    if (item.isPreorder) return null;
    const base = item.sizes ? item.sizes[draft.sizeIndex].price : item.basePrice;
    const topTotal = draft.toppings.reduce(function (sum, tid) {
      const t = TOPPING_OPTIONS.find(function (x) { return x.id === tid; });
      return sum + (t ? t.price : 0);
    }, 0);
    return base + topTotal;
  }

  function renderItemModal() {
    if (!draft) return;
    const item = draft.item;
    const scrollBox = document.getElementById("item-modal-scroll");
    const footerBox = document.getElementById("item-modal-footer");
    if (!scrollBox || !footerBox) return;

    const unitPrice = getDraftUnitPrice();
    const catMeta = CATEGORIES.find(function (c) { return c.id === item.cat; });
    const catLabel = catMeta ? catMeta.shortLabel : "Thực đơn";
    const displayImg = (draft.temp === "Nóng" && item.hotImg) ? item.hotImg : (item.img || FALLBACK_LOGO);

    let optionsHtml = "";

    // Temperature selector (Hot / Cold) right at top when available
    if (draft.isDrink && item.isHot) {
      optionsHtml +=
        '<div>' +
          '<h4 class="opt-group-title">Nhiệt độ <span class="opt-group-sub">Chọn 1</span></h4>' +
          '<div class="opt-pills">' +
            ["Đá", "Nóng"].map(function (t) {
              return '<button type="button" class="opt-pill ' + (draft.temp === t ? "active" : "") + '" data-draft-temp="' + t + '">' + (t === "Nóng" ? "☕ Nóng" : "🧊 Đá") + '</button>';
            }).join("") +
          '</div>' +
        '</div>';
    }

    // Size selector
    if (item.sizes) {
      optionsHtml +=
        '<div>' +
          '<h4 class="opt-group-title">Kích cỡ <span class="opt-group-sub">Chọn 1</span></h4>' +
          '<div class="opt-pills">' +
            item.sizes.map(function (s, idx) {
              const act = idx === draft.sizeIndex;
              return (
                '<button type="button" class="opt-pill ' + (act ? "active" : "") + '" data-draft-size="' + idx + '">' +
                  '<span>' + esc(s.label) + '</span>' +
                  '<span class="opt-pill-price">' + formatVnd(s.price) + '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>' +
        '</div>';
    }

    // Sweetness selector
    if (draft.isDrink) {
      optionsHtml +=
        '<div>' +
          '<h4 class="opt-group-title">Độ ngọt <span class="opt-group-sub">Có thể điều chỉnh</span></h4>' +
          '<div class="opt-pills">' +
            SWEETNESS_OPTIONS.map(function (sw) {
              return '<button type="button" class="opt-pill ' + (draft.sweetness === sw ? "active" : "") + '" data-draft-sweet="' + esc(sw) + '">' + esc(sw) + '</button>';
            }).join("") +
          '</div>' +
        '</div>';
    }

    // Ice level selector (only when served cold)
    if (draft.isDrink && draft.temp === "Đá") {
      optionsHtml +=
        '<div>' +
          '<h4 class="opt-group-title">Lượng đá</h4>' +
          '<div class="opt-pills">' +
            ICE_OPTIONS.map(function (ic) {
              return '<button type="button" class="opt-pill ' + (draft.ice === ic ? "active" : "") + '" data-draft-ice="' + esc(ic) + '">' + esc(ic) + '</button>';
            }).join("") +
          '</div>' +
        '</div>';
    }

    // Topping add-ons
    if (draft.isDrink) {
      optionsHtml +=
        '<div>' +
          '<h4 class="opt-group-title">Topping thêm <span class="opt-group-sub">Tùy chọn</span></h4>' +
          '<div class="topping-list">' +
            TOPPING_OPTIONS.map(function (top) {
              const checked = draft.toppings.includes(top.id);
              return (
                '<button type="button" class="topping-row ' + (checked ? "checked" : "") + '" data-draft-topping="' + esc(top.id) + '">' +
                  '<span class="topping-left">' +
                    '<span class="topping-check">' + (checked ? "✓" : "") + '</span>' +
                    '<span>' + esc(top.name) + '</span>' +
                  '</span>' +
                  '<span class="topping-price">+' + formatVnd(top.price) + '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>' +
        '</div>';
    }

    // Note input
    optionsHtml +=
      '<div>' +
        '<h4 class="opt-group-title">Ghi chú cho Ủ <span class="opt-group-sub">Không bắt buộc</span></h4>' +
        '<input id="draft-note-input" type="text" class="note-input" value="' + esc(draft.note) + '" placeholder="VD: để riêng kem, ít đá nhiều nước, lấy ống hút..." />' +
      '</div>';

    scrollBox.innerHTML =
      '<div class="item-hero-header">' +
        '<div class="sheet-top-controls">' +
          '<button type="button" class="round-ctrl-btn" data-close-modal aria-label="Quay lại">‹</button>' +
          '<button type="button" class="round-ctrl-btn" data-close-modal aria-label="Đóng">✕</button>' +
        '</div>' +
        '<div class="item-hero-grid">' +
          '<div>' +
            '<div class="item-cat-eyebrow">' + esc(catLabel) + '</div>' +
            '<h3 id="item-modal-title" class="item-hero-name">' + esc(item.name) + '</h3>' +
            '<div class="brush-underline"></div>' +
            '<div class="item-hero-price">' + (unitPrice !== null ? formatVnd(unitPrice) : "Đặt trước (báo giá Zalo)") + '</div>' +
          '</div>' +
          '<div class="item-hero-photo">' +
            '<img src="' + esc(displayImg) + '" alt="' + esc(item.name) + '" referrerpolicy="no-referrer" class="' + (item.img ? "" : "menu-thumb--contain") + '" />' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="item-options-body">' +
        '<p class="item-detail-desc">' + esc(item.desc) + '</p>' +
        optionsHtml +
      '</div>';

    const lineTotal = unitPrice !== null ? formatVnd(unitPrice * draft.qty) : "Đặt trước";
    footerBox.innerHTML =
      '<div class="qty-stepper">' +
        '<button type="button" class="stepper-btn stepper-btn--minus" data-draft-qty="-1" aria-label="Giảm số lượng">−</button>' +
        '<span class="stepper-val">' + draft.qty + '</span>' +
        '<button type="button" class="stepper-btn stepper-btn--plus" data-draft-qty="1" aria-label="Tăng số lượng">+</button>' +
      '</div>' +
      '<button type="button" id="btn-add-to-cart" class="primary-cta-btn">' +
        '<span>Thêm vào giỏ</span>' +
        '<span>' + lineTotal + '</span>' +
      '</button>';

    const noteEl = document.getElementById("draft-note-input");
    if (noteEl) {
      noteEl.addEventListener("input", function (e) {
        if (draft) draft.note = e.target.value;
      });
    }
  }

  function addDraftToCart() {
    if (!draft) return;
    const item = draft.item;
    const sizeLabel = item.sizes ? item.sizes[draft.sizeIndex].label : "";
    const unitPrice = getDraftUnitPrice();
    const toppingNames = draft.toppings.map(function (tid) {
      const t = TOPPING_OPTIONS.find(function (x) { return x.id === tid; });
      return t ? t.name : "";
    }).filter(Boolean);

    const optParts = [];
    if (draft.isDrink && item.isHot) optParts.push(draft.temp);
    if (sizeLabel) optParts.push(sizeLabel);
    if (draft.isDrink) {
      if (draft.sweetness !== "Bình thường") optParts.push(draft.sweetness);
      if (draft.temp === "Đá" && draft.ice !== "Bình thường") optParts.push(draft.ice);
    }

    const sigKey = JSON.stringify({
      id: item.id,
      size: sizeLabel,
      temp: draft.isDrink ? draft.temp : "",
      sweet: draft.isDrink ? draft.sweetness : "",
      ice: draft.isDrink && draft.temp === "Đá" ? draft.ice : "",
      tops: toppingNames.slice().sort(),
      note: (draft.note || "").trim()
    });

    const chosenImg = (draft.temp === "Nóng" && item.hotImg) ? item.hotImg : (item.img || "");
    const existing = cart.find(function (c) { return c.key === sigKey; });
    if (existing) {
      existing.qty += draft.qty;
    } else {
      cart.push({
        key: sigKey,
        itemId: item.id,
        name: item.name,
        img: chosenImg,
        size: sizeLabel,
        optionsText: optParts.join(" · "),
        toppings: toppingNames,
        note: (draft.note || "").trim(),
        unitPrice: unitPrice,
        isPreorder: item.isPreorder,
        qty: draft.qty
      });
    }

    saveJSON(STORAGE_CART_KEY, cart);
    closeAllModals();
    renderCartFab(true);
    renderMenuFeed();
    showToast("Đã thêm " + draft.qty + " × " + item.name + " vào giỏ!");
  }

  // --------------------------------------------------------------------------
  // 6. Floating Cart FAB & Zalo Order Push Sheet
  // --------------------------------------------------------------------------
  function getCartTotals() {
    let totalCount = 0;
    let totalAmount = 0;
    let hasPreorder = false;
    cart.forEach(function (c) {
      totalCount += c.qty;
      if (c.isPreorder || c.unitPrice === null) {
        hasPreorder = true;
      } else {
        totalAmount += c.unitPrice * c.qty;
      }
    });
    return { totalCount: totalCount, totalAmount: totalAmount, hasPreorder: hasPreorder };
  }

  function renderCartFab(animate) {
    const fab = document.getElementById("cart-fab");
    const badge = document.getElementById("cart-fab-badge");
    const summary = document.getElementById("cart-fab-summary");
    const totalEl = document.getElementById("cart-fab-total");
    const navLabel = document.getElementById("nav-cart-label");
    if (!fab) return;

    const totals = getCartTotals();
    if (totals.totalCount > 0) {
      fab.classList.remove("is-empty");
      if (badge) {
        badge.style.display = "inline-flex";
        badge.textContent = String(totals.totalCount);
      }
      if (summary) summary.style.display = "flex";
      if (totalEl) {
        totalEl.textContent = totals.totalAmount > 0
          ? formatVnd(totals.totalAmount) + (totals.hasPreorder ? "+" : "")
          : "Đặt trước";
      }
      if (navLabel) navLabel.textContent = "Đặt Zalo (" + totals.totalCount + ")";
      if (animate) {
        fab.classList.remove("bump");
        void fab.offsetWidth;
        fab.classList.add("bump");
      }
    } else {
      fab.classList.add("is-empty");
      if (badge) badge.style.display = "none";
      if (summary) summary.style.display = "none";
      if (navLabel) navLabel.textContent = "Đặt Zalo";
    }
  }

  function buildZaloOrderMessage() {
    const totals = getCartTotals();
    const lines = [];
    lines.push("ĐƠN ĐẶT MÓN — Ủ CRAFT COLDBREW");
    lines.push("──────────────────");

    cart.forEach(function (c, idx) {
      const optStr = c.optionsText ? " (" + c.optionsText + ")" : "";
      const priceStr = (c.isPreorder || c.unitPrice === null)
        ? "Đặt trước"
        : formatVnd(c.unitPrice * c.qty);
      lines.push((idx + 1) + ". " + c.name + optStr + " x" + c.qty + " — " + priceStr);
      if (c.toppings && c.toppings.length) {
        lines.push("   + Topping: " + c.toppings.join(", "));
      }
      if (c.note) {
        lines.push("   • Ghi chú: " + c.note);
      }
    });

    lines.push("──────────────────");
    const sumLabel = totals.totalAmount > 0
      ? formatVnd(totals.totalAmount) + (totals.hasPreorder ? " (+ món đặt trước)" : "")
      : "Báo giá qua Zalo (món đặt trước)";
    lines.push("Tạm tính: " + sumLabel + " (" + totals.totalCount + " món)");
    if (customer.mode === "delivery") {
      lines.push("Phí ship: Ủ sẽ báo lại sau khi kiểm tra phí giao hàng");
    }
    lines.push("Hình thức: " + (customer.mode === "pickup" ? "Ghé quán Thái Thịnh lấy" : "Giao hàng"));

    if (customer.name.trim()) lines.push("Tên: " + customer.name.trim());
    if (customer.phone.trim()) lines.push("SĐT: " + customer.phone.trim());
    if (customer.mode === "delivery" && customer.address.trim()) {
      lines.push("Địa chỉ: " + customer.address.trim());
    }
    if (customer.mode === "pickup" && customer.pickupTime.trim()) {
      lines.push("Giờ dự kiến ghé: " + customer.pickupTime.trim());
    }
    if (customer.note.trim()) {
      lines.push("Ghi chú đơn: " + customer.note.trim());
    }
    return lines.join("\n");
  }

  function renderCartModal(showHandoffBanner) {
    const body = document.getElementById("cart-modal-body");
    const footer = document.getElementById("cart-modal-footer");
    const clearBtn = document.getElementById("btn-clear-cart");
    if (!body || !footer) return;

    const totals = getCartTotals();

    if (totals.totalCount === 0) {
      if (clearBtn) clearBtn.style.display = "none";
      body.innerHTML =
        '<div class="cart-empty-box">' +
          '<img src="assets/mascot.jpg" alt="Ủ Craft Coldbrew" style="width:92px; height:auto; border-radius:16px;" />' +
          '<h3 class="cart-empty-title">Giỏ hàng đang trống</h3>' +
          '<p class="cart-empty-sub">Cậu chọn vài món yêu thích trong thực đơn, rồi Ủ gửi gọn sang Zalo để pha sẵn nhé.</p>' +
          '<button type="button" class="hero-cta" data-go-menu>Xem thực đơn ngay</button>' +
        '</div>';
      footer.innerHTML =
        '<a href="' + ZALO_URL + '" target="_blank" rel="noopener" class="zalo-submit-btn">' +
          '<span>💬 Nhắn trực tiếp Zalo Ủ</span>' +
        '</a>';
      return;
    }

    if (clearBtn) clearBtn.style.display = "inline-flex";

    const itemsHtml = cart.map(function (c, idx) {
      const metaBits = [];
      if (c.optionsText) metaBits.push(c.optionsText);
      if (c.toppings && c.toppings.length) metaBits.push("+ " + c.toppings.join(", "));
      if (c.note) metaBits.push("Ghi chú: " + c.note);

      const priceText = (c.isPreorder || c.unitPrice === null)
        ? "Đặt trước"
        : formatVnd(c.unitPrice * c.qty);

      return (
        '<div class="cart-item-row">' +
          '<img src="' + esc(c.img || FALLBACK_LOGO) + '" alt="' + esc(c.name) + '" referrerpolicy="no-referrer" class="cart-item-thumb ' + (c.img ? "" : "menu-thumb--contain") + '" />' +
          '<div style="min-width:0;">' +
            '<div class="cart-item-name">' + esc(c.name) + '</div>' +
            (metaBits.length ? '<div class="cart-item-opts">' + esc(metaBits.join(" · ")) + '</div>' : '') +
            '<div class="cart-item-price">' + priceText + '</div>' +
          '</div>' +
          '<div class="cart-stepper-col">' +
            '<div class="mini-stepper">' +
              '<button type="button" class="stepper-btn stepper-btn--minus" data-cart-delta="-1" data-cart-idx="' + idx + '" aria-label="Giảm">−</button>' +
              '<span class="stepper-val">' + c.qty + '</span>' +
              '<button type="button" class="stepper-btn stepper-btn--plus" data-cart-delta="1" data-cart-idx="' + idx + '" aria-label="Tăng">+</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    const orderText = buildZaloOrderMessage();

    body.innerHTML =
      '<div class="cart-body">' +
        '<div class="segmented-toggle" role="tablist" aria-label="Hình thức nhận hàng">' +
          '<button type="button" class="seg-btn ' + (customer.mode === "delivery" ? "active" : "") + '" data-order-mode="delivery">🛵 Giao hàng</button>' +
          '<button type="button" class="seg-btn ' + (customer.mode === "pickup" ? "active" : "") + '" data-order-mode="pickup">🛍️ Ghé quán lấy</button>' +
        '</div>' +

        '<div class="cart-items-card">' + itemsHtml + '</div>' +

        '<div class="form-grid">' +
          '<div class="form-row-2">' +
            '<div>' +
              '<label class="field-label" for="cust-name">Tên cậu</label>' +
              '<input id="cust-name" type="text" class="note-input" value="' + esc(customer.name) + '" placeholder="VD: Minh" />' +
            '</div>' +
            '<div>' +
              '<label class="field-label" for="cust-phone">Số điện thoại</label>' +
              '<input id="cust-phone" type="tel" class="note-input" value="' + esc(customer.phone) + '" placeholder="09xx xxx xxx" />' +
            '</div>' +
          '</div>' +
          (customer.mode === "delivery"
            ? '<div>' +
                '<label class="field-label" for="cust-address">Địa chỉ nhận hàng</label>' +
                '<input id="cust-address" type="text" class="note-input" value="' + esc(customer.address) + '" placeholder="Số nhà, ngõ, phố..." />' +
              '</div>'
            : '<div>' +
                '<label class="field-label" for="cust-pickup-time">Giờ dự kiến ghé Số 7, ngõ 7, Thái Thịnh</label>' +
                '<input id="cust-pickup-time" type="text" class="note-input" value="' + esc(customer.pickupTime) + '" placeholder="VD: 15 phút nữa / 14:30" />' +
              '</div>'
          ) +
          '<div>' +
            '<label class="field-label" for="cust-note">Ghi chú chung (tùy chọn)</label>' +
            '<input id="cust-note" type="text" class="note-input" value="' + esc(customer.note) + '" placeholder="VD: gọi trước khi giao, không lấy túi nilon..." />' +
          '</div>' +
        '</div>' +

        '<div class="zalo-preview-box">' +
          '<div class="zalo-preview-head">' +
            '<span class="zalo-preview-title">Nội dung gửi sang Zalo Ủ</span>' +
            '<button type="button" id="btn-copy-order" class="copy-mini-btn">📋 Copy đơn</button>' +
          '</div>' +
          '<pre id="zalo-preview-text" class="zalo-preview-text">' + esc(orderText) + '</pre>' +
        '</div>' +

        '<div id="zalo-handoff-banner" class="zalo-handoff-banner ' + (showHandoffBanner ? "visible" : "") + '">' +
          '<div><strong>Đã tự động sao chép đơn hàng!</strong> Khi cửa sổ Zalo Ủ mở ra, cậu chỉ cần <strong>Dán (Paste)</strong> và bấm <strong>Gửi</strong> là xong nha.</div>' +
          '<div class="zalo-handoff-actions">' +
            '<a href="' + ZALO_URL + '" target="_blank" rel="noopener" class="zalo-open-link">Mở Zalo Ủ ngay ↗</a>' +
            '<button type="button" id="btn-copy-order-2" class="copy-mini-btn">Copy lại đơn</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    const sumStr = totals.totalAmount > 0
      ? formatVnd(totals.totalAmount) + (totals.hasPreorder ? "+" : "")
      : "Đặt trước";

    const shipHtml = customer.mode === "delivery"
      ? '<div class="cart-ship-row">' +
          '<span>Phí ship</span>' +
          '<span class="cart-ship-note">Ủ sẽ báo lại sau khi kiểm tra phí giao hàng</span>' +
        '</div>'
      : '<div class="cart-ship-row">' +
          '<span>Nhận tại quán</span>' +
          '<span class="cart-ship-note cart-ship-note--free">Không phí ship (Thái Thịnh)</span>' +
        '</div>';

    footer.innerHTML =
      '<div class="cart-totals-block">' +
        '<div class="cart-totals-row">' +
          '<span>Tạm tính (' + totals.totalCount + ' món)</span>' +
          '<span class="cart-totals-price">' + sumStr + '</span>' +
        '</div>' +
        shipHtml +
      '</div>' +
      '<button type="button" id="btn-send-zalo" class="zalo-submit-btn">' +
        '<span>💬 Đặt hàng &amp; Đẩy đơn qua Zalo</span>' +
      '</button>' +
      '<p class="cart-footer-hint">Bấm nút trên sẽ tự động copy toàn bộ thực đơn đã chọn và mở kênh Zalo Ủ.</p>';

    bindCustomerInputs();
  }

  function updateZaloPreviewOnly() {
    const pre = document.getElementById("zalo-preview-text");
    if (pre) pre.textContent = buildZaloOrderMessage();
  }

  function bindCustomerInputs() {
    const map = [
      ["cust-name", "name"],
      ["cust-phone", "phone"],
      ["cust-address", "address"],
      ["cust-pickup-time", "pickupTime"],
      ["cust-note", "note"]
    ];
    map.forEach(function (pair) {
      const el = document.getElementById(pair[0]);
      if (!el) return;
      el.addEventListener("input", function (e) {
        customer[pair[1]] = e.target.value;
        saveJSON(STORAGE_CUSTOMER_KEY, customer);
        updateZaloPreviewOnly();
      });
    });
  }

  function handleSendToZalo() {
    const orderText = buildZaloOrderMessage();
    copyToClipboard(orderText).then(function (copied) {
      const banner = document.getElementById("zalo-handoff-banner");
      if (banner) {
        banner.classList.add("visible");
        banner.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      showToast(copied
        ? "✅ Đã copy đơn! Đang mở Zalo Ủ — cậu Dán & Gửi nha."
        : "Đang mở Zalo Ủ — cậu bấm Copy đơn rồi dán vào khung chat nha."
      );
      window.open(ZALO_URL, "_blank", "noopener");
    });
  }

  // --------------------------------------------------------------------------
  // 7. Mood / Drink Finder Modal
  // --------------------------------------------------------------------------
  function renderMoodResults() {
    const grid = document.getElementById("mood-options-grid");
    const box = document.getElementById("mood-results");
    if (!box) return;
    if (grid) {
      grid.querySelectorAll("[data-mood]").forEach(function (btn) {
        btn.classList.toggle("active", btn.getAttribute("data-mood") === currentMood);
      });
    }
    const ids = MOOD_PRESETS[currentMood] || MOOD_PRESETS.fresh;
    const picks = ids.map(getItemById).filter(Boolean);
    box.innerHTML = picks.map(function (m) {
      return (
        '<div class="mood-result-card">' +
          '<img src="' + esc(m.img || FALLBACK_LOGO) + '" alt="' + esc(m.name) + '" referrerpolicy="no-referrer" />' +
          '<div style="min-width:0;">' +
            '<div class="cart-item-name">' + esc(m.name) + '</div>' +
            '<div class="cart-item-opts">' + esc(m.desc) + '</div>' +
            '<div class="cart-item-price">' + esc(m.price) + '</div>' +
          '</div>' +
          '<button type="button" class="add-circle-btn" data-mood-pick="' + esc(m.id) + '" aria-label="Chọn ' + esc(m.name) + '">+</button>' +
        '</div>'
      );
    }).join("");
  }

  // --------------------------------------------------------------------------
  // 8. Modal Management
  // --------------------------------------------------------------------------
  function openBackdrop(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop.open").forEach(function (m) {
      m.classList.remove("open");
    });
    document.body.style.overflow = "";
  }

  // --------------------------------------------------------------------------
  // 9. Global Event Delegation
  // --------------------------------------------------------------------------
  document.addEventListener("click", function (ev) {
    const t = ev.target;
    if (!t || !t.closest) return;

    // Close modal when clicking backdrop directly
    if (t.classList && t.classList.contains("modal-backdrop")) {
      closeAllModals();
      return;
    }

    if (t.closest("[data-close-modal]")) {
      closeAllModals();
      return;
    }

    // Hero controls
    const heroDot = t.closest("[data-hero-dot]");
    if (heroDot) {
      setHeroSlide(parseInt(heroDot.getAttribute("data-hero-dot"), 10) || 0);
      startHeroAutoplay();
      return;
    }

    const jumpCat = t.closest("[data-jump-cat]");
    if (jumpCat) {
      jumpToCategory(jumpCat.getAttribute("data-jump-cat"));
      return;
    }

    // Signature controls
    if (t.closest("#sig-prev")) {
      sigIndex = (sigIndex - 1 + SIG_ITEMS.length) % SIG_ITEMS.length;
      renderSignature();
      return;
    }
    if (t.closest("#sig-next")) {
      sigIndex = (sigIndex + 1) % SIG_ITEMS.length;
      renderSignature();
      return;
    }
    const sigGoto = t.closest("[data-sig-goto]");
    if (sigGoto) {
      sigIndex = parseInt(sigGoto.getAttribute("data-sig-goto"), 10) || 0;
      renderSignature();
      return;
    }

    // Mood modal
    if (t.closest("#btn-open-mood")) {
      renderMoodResults();
      openBackdrop("mood-modal");
      return;
    }
    const moodBtn = t.closest("[data-mood]");
    if (moodBtn) {
      currentMood = moodBtn.getAttribute("data-mood");
      renderMoodResults();
      return;
    }
    const moodPick = t.closest("[data-mood-pick]");
    if (moodPick) {
      const pickId = moodPick.getAttribute("data-mood-pick");
      closeAllModals();
      openItemModal(pickId, currentMood === "warm" ? "Nóng" : "Đá");
      return;
    }

    // Poster modal
    if (t.closest("#btn-open-poster")) {
      openBackdrop("poster-modal");
      return;
    }

    // Copy shop name for other delivery apps
    const copyApp = t.closest("[data-copy-app]");
    if (copyApp) {
      const appName = copyApp.getAttribute("data-copy-app");
      copyToClipboard("Ủ Craft Coldbrew").then(function () {
        showToast('✅ Đã copy "Ủ Craft Coldbrew" — dán tìm trên ' + appName + ' nha!');
      });
      return;
    }

    // Menu sidebar category click
    const sbCat = t.closest("[data-sidebar-cat]");
    if (sbCat) {
      jumpToCategory(sbCat.getAttribute("data-sidebar-cat"));
      return;
    }

    // Open Item Customization Sheet
    const openItem = t.closest("[data-open-item]");
    if (openItem) {
      openItemModal(openItem.getAttribute("data-open-item"));
      return;
    }

    // Item Customization Sheet actions
    const dSize = t.closest("[data-draft-size]");
    if (dSize && draft) {
      draft.sizeIndex = parseInt(dSize.getAttribute("data-draft-size"), 10) || 0;
      renderItemModal();
      return;
    }
    const dTemp = t.closest("[data-draft-temp]");
    if (dTemp && draft) {
      draft.temp = dTemp.getAttribute("data-draft-temp");
      renderItemModal();
      return;
    }
    const dSweet = t.closest("[data-draft-sweet]");
    if (dSweet && draft) {
      draft.sweetness = dSweet.getAttribute("data-draft-sweet");
      renderItemModal();
      return;
    }
    const dIce = t.closest("[data-draft-ice]");
    if (dIce && draft) {
      draft.ice = dIce.getAttribute("data-draft-ice");
      renderItemModal();
      return;
    }
    const dTop = t.closest("[data-draft-topping]");
    if (dTop && draft) {
      const tid = dTop.getAttribute("data-draft-topping");
      const i = draft.toppings.indexOf(tid);
      if (i >= 0) draft.toppings.splice(i, 1);
      else draft.toppings.push(tid);
      renderItemModal();
      return;
    }
    const dQty = t.closest("[data-draft-qty]");
    if (dQty && draft) {
      const delta = parseInt(dQty.getAttribute("data-draft-qty"), 10) || 0;
      draft.qty = Math.max(1, draft.qty + delta);
      renderItemModal();
      return;
    }
    if (t.closest("#btn-add-to-cart")) {
      addDraftToCart();
      return;
    }

    // Cart FAB & Bottom Navigation
    if (t.closest("#cart-fab")) {
      renderCartModal(false);
      openBackdrop("cart-modal");
      return;
    }

    const navBtn = t.closest("[data-nav]");
    if (navBtn) {
      const target = navBtn.getAttribute("data-nav");
      if (target === "cart") {
        renderCartModal(false);
        openBackdrop("cart-modal");
      } else if (target === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const sec = document.getElementById(target);
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    // Cart modal interactions
    if (t.closest("[data-go-menu]")) {
      closeAllModals();
      const m = document.getElementById("menu");
      if (m) m.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const modeBtn = t.closest("[data-order-mode]");
    if (modeBtn) {
      customer.mode = modeBtn.getAttribute("data-order-mode");
      saveJSON(STORAGE_CUSTOMER_KEY, customer);
      renderCartModal(false);
      return;
    }

    const cartDelta = t.closest("[data-cart-delta]");
    if (cartDelta) {
      const idx = parseInt(cartDelta.getAttribute("data-cart-idx"), 10);
      const delta = parseInt(cartDelta.getAttribute("data-cart-delta"), 10);
      if (!isNaN(idx) && cart[idx]) {
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        saveJSON(STORAGE_CART_KEY, cart);
        renderCartModal(false);
        renderCartFab(false);
        renderMenuFeed();
      }
      return;
    }

    if (t.closest("#btn-clear-cart")) {
      cart = [];
      saveJSON(STORAGE_CART_KEY, cart);
      renderCartModal(false);
      renderCartFab(false);
      renderMenuFeed();
      showToast("Đã làm trống giỏ hàng.");
      return;
    }

    if (t.closest("#btn-copy-order") || t.closest("#btn-copy-order-2")) {
      copyToClipboard(buildZaloOrderMessage()).then(function () {
        showToast("✅ Đã copy nội dung đơn hàng!");
      });
      return;
    }

    if (t.closest("#btn-send-zalo")) {
      handleSendToZalo();
      return;
    }
  });

  // Keyboard support (Escape closes modals, Enter opens menu row)
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      closeAllModals();
    } else if (ev.key === "Enter" && ev.target && ev.target.classList && ev.target.classList.contains("menu-row")) {
      openItemModal(ev.target.getAttribute("data-open-item"));
    }
  });

  // Search box
  const searchInput = document.getElementById("menu-search");
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      searchQuery = e.target.value || "";
      renderMenuFeed();
    });
  }

  const searchClear = document.getElementById("menu-search-clear");
  if (searchClear) {
    searchClear.addEventListener("click", function () {
      searchQuery = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      renderMenuFeed();
    });
  }

  // Graceful image fallback if any remote photo URL expires
  document.addEventListener("error", function (ev) {
    const img = ev.target;
    if (!img || img.tagName !== "IMG" || img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "1";
    img.src = FALLBACK_LOGO;
    img.classList.add("menu-thumb--contain");
  }, true);

  // Boot
  updateOpenStatus();
  renderSignature();
  renderSidebar();
  renderMenuFeed();
  renderCartFab(false);
  initHeroSwipe();
  initSigSwipe();
  initScrollSpy();
  startHeroAutoplay();
})();
