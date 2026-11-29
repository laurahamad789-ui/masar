var Masar = (function () {
  var lang = "ar";
  try {
    var savedLang = window.localStorage.getItem("masar_lang");
    if (savedLang === "ar" || savedLang === "en") {
      lang = savedLang;
    }
  } catch (e) {}

  var listeners = [];

  var TEXT = {
    ar: {
      brand: "مسار",
      tagline: "خطط لرحلتك في السعودية",
      greeting: "مرحبًا،",
      signout: "خروج",
      "login.title": "تسجيل الدخول",
      "login.sub": "أدخل اسم المستخدم وكلمة المرور للمتابعة.",
      "login.username": "اسم المستخدم",
      "login.password": "كلمة المرور",
      "login.submit": "دخول",
      "login.error": "يرجى إدخال اسم المستخدم وكلمة المرور.",
      "plan.region": "المنطقة",
      "plan.budget": "الميزانية (ريال)",
      "plan.days": "عدد الأيام",
      "plan.travelers": "عدد المسافرين",
      "plan.submit": "تحديث الخطة",
      "result.title": "خطة رحلتك إلى",
      "unit.perNight": "لليلة",
      "unit.total": "لكل الإقامة",
      "unit.perPerson": "للفرد",
      "stat.budget": "الميزانية الكلية",
      "stat.spent": "المصروفات",
      "stat.left": "المتبقي من الميزانية",
      "section.itinerary": "البرنامج اليومي",
      "section.cost": "تكاليف الرحلة",
      "day.label": "اليوم",
      "weather.seasonal": "معدل موسمي",
      "weather.mild": "معتدل",
      "weather.hot": "حار",
      "weather.cold": "بارد",
      "cost.stay": "الإقامة",
      "cost.food": "الطعام والمقاهي",
      "cost.activities": "الأنشطة والفعاليات",
      "cost.buffer": "المتبقي من الميزانية",
      "cost.total": "الإجمالي",
      "picks.stays": "الإقامة",
      "picks.restaurants": "المطاعم",
      "picks.cafes": "المقاهي",
      "picks.attractions": "الأنشطة والمعالم",
      "badge.free": "مجاني",
      "footer.follow": "تابع مسار:",
      "social.x": "إكس",
      "social.instagram": "إنستغرام",
      "social.snapchat": "سناب شات"
    },
    en: {
      brand: "Masar",
      tagline: "Plan your trip in Saudi Arabia",
      greeting: "Hi,",
      signout: "Sign out",
      "login.title": "Sign in",
      "login.sub": "Enter a username and password to continue.",
      "login.username": "Username",
      "login.password": "Password",
      "login.submit": "Sign in",
      "login.error": "Please enter a username and password.",
      "plan.region": "Region",
      "plan.budget": "Budget (SAR)",
      "plan.days": "Days",
      "plan.travelers": "Travellers",
      "plan.submit": "Update plan",
      "result.title": "Your plan for",
      "unit.perNight": "per night",
      "unit.total": "total",
      "unit.perPerson": "per person",
      "stat.budget": "Total budget",
      "stat.spent": "Expenses",
      "stat.left": "Left from budget",
      "section.itinerary": "Daily itinerary",
      "section.cost": "Trip costs",
      "day.label": "Day",
      "weather.seasonal": "Seasonal average",
      "weather.mild": "Mild",
      "weather.hot": "Hot",
      "weather.cold": "Cold",
      "cost.stay": "Stay",
      "cost.food": "Food & cafés",
      "cost.activities": "Activities & events",
      "cost.buffer": "Left from budget",
      "cost.total": "Total",
      "picks.stays": "Stays",
      "picks.restaurants": "Restaurants",
      "picks.cafes": "Cafés",
      "picks.attractions": "Activities & attractions",
      "badge.free": "Free",
      "footer.follow": "Follow Masar:",
      "social.x": "X",
      "social.instagram": "Instagram",
      "social.snapchat": "Snapchat"
    }
  };

  function getUser() {
    var q = window.location.search || "";
    if (q.charAt(0) === "?") q = q.substring(1);
    var parts = q.split("&");
    for (var i = 0; i < parts.length; i += 1) {
      var pair = parts[i].split("=");
      if (decodeURIComponent(pair[0]) === "user") return decodeURIComponent(pair[1] || "");
    }
    return "";
  }

  function toWesternDigits(value) {
    var map = {
      "٠": "0",
      "١": "1",
      "٢": "2",
      "٣": "3",
      "٤": "4",
      "٥": "5",
      "٦": "6",
      "٧": "7",
      "٨": "8",
      "٩": "9"
    };
    return String(value).replace(/[٠-٩]/g, function (d) {
      return map[d] || d;
    });
  }

  function formatNum(value) {
    return toWesternDigits(Math.round(Number(value) || 0).toLocaleString("en-US"));
  }

  function t(key) {
    return (TEXT[lang] && TEXT[lang][key]) || TEXT.ar[key] || key;
  }

  function L(ar, en) {
    return lang === "ar" ? ar : en;
  }

  function formatSAR(v) {
    return formatNum(v) + (lang === "ar" ? " ريال" : " SAR");
  }

  function categoryLabel(id) {
    if (typeof CATEGORIES !== "undefined") {
      for (var i = 0; i < CATEGORIES.length; i += 1) {
        if (CATEGORIES[i].id === id) return L(CATEGORIES[i].ar, CATEGORIES[i].en);
      }
    }
    return L("مكان", "Place");
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i += 1) {
      nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    }

    var toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = lang === "ar" ? "English" : "العربية";

    var u = getUser();
    var g = document.getElementById("greeting");
    if (g) {
      g.hidden = !u;
      g.textContent = u ? t("greeting") + " " + u : "";
    }

    for (var j = 0; j < listeners.length; j += 1) listeners[j]();
  }

  function init() {
    applyLang();
    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.onclick = function () {
        lang = lang === "ar" ? "en" : "ar";
        try {
          window.localStorage.setItem("masar_lang", lang);
        } catch (e) {}
        applyLang();
      };
    }
  }

  return {
    t: t,
    L: L,
    toWesternDigits: toWesternDigits,
    formatNum: formatNum,
    formatSAR: formatSAR,
    categoryLabel: categoryLabel,
    getUser: getUser,
    onLangChange: function (fn) { listeners.push(fn); },
    init: init
  };
})();