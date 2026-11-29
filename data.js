var CATEGORIES = [
  { id: "cafe", en: "Cafés", ar: "مقاهٍ" },
  { id: "restaurant", en: "Restaurants", ar: "مطاعم" },
  { id: "attraction", en: "Attractions", ar: "معالم" },
  { id: "nature", en: "Nature", ar: "طبيعة" },
  { id: "adventure", en: "Adventure", ar: "مغامرة" },
  { id: "culture", en: "Culture", ar: "ثقافة" },
  { id: "stay", en: "Stays", ar: "إقامة" }
];

var REGIONS = [
  {
    id: "riyadh", name: "Riyadh", ar: "الرياض", image: "riyadh.png",
    climate: { winter: [9, 24], summer: [28, 44] },
    areas: [["الدرعية", "Diriyah", "culture", 0], ["حافة العالم", "Edge of the World", "nature", 0], ["بوليفارد سيتي", "Boulevard City", "attraction", 60], ["الرياض القديمة", "Old Riyadh", "culture", 25]],
    restaurants: [["مطعم نجد التراثي", "Najd Heritage Restaurant", 95, 4.6], ["مطعم سدح", "Sdah Restaurant", 120, 4.5]],
    cafes: [["مقهى البجيري", "Bujairi Café", 45, 4.7], ["مقهى الرصيف", "Al Raseef Café", 35, 4.4]],
    stays: [["فندق الدرعية", "Diriyah Hotel", 720, 4.6], ["نزل الرياض", "Riyadh Guesthouse", 480, 4.3]]
  },
  {
    id: "makkah", name: "Makkah", ar: "مكة المكرمة", image: "makkah.png",
    climate: { winter: [19, 32], summer: [30, 44] },
    areas: [["المسجد الحرام", "The Grand Mosque", "culture", 0], ["جبل النور", "Jabal Al Nour", "nature", 0], ["برج الساعة", "Clock Tower", "attraction", 75], ["أجياد", "Ajyad", "culture", 0]],
    restaurants: [["مطعم أبراج مكة", "Makkah Towers Restaurant", 85, 4.4], ["مطعم الحرم", "Al Haram Restaurant", 110, 4.3]],
    cafes: [["مقهى أجياد", "Ajyad Café", 30, 4.2], ["كافيه المقام", "Maqam Café", 40, 4.5]],
    stays: [["فندق دار التوحيد", "Dar Al Tawhid Hotel", 950, 4.7], ["نزل أجياد", "Ajyad Guesthouse", 420, 4.1]]
  },
  {
    id: "madinah", name: "Madinah", ar: "المدينة المنورة", image: "madinah.png",
    climate: { winter: [13, 28], summer: [29, 43] },
    areas: [["المسجد النبوي", "Prophet's Mosque", "culture", 0], ["مسجد قباء", "Quba Mosque", "culture", 0], ["جبل أحد", "Mount Uhud", "nature", 0], ["القبلتين", "Qiblatain", "culture", 0]],
    restaurants: [["مطعم المدينة", "Madinah Restaurant", 70, 4.4], ["مطعم النخيل", "Al Nakheel Restaurant", 95, 4.5]],
    cafes: [["مقهى قباء", "Quba Café", 30, 4.3], ["كافيه العوالي", "Al Awali Café", 38, 4.4]],
    stays: [["فندق دار الإيمان", "Dar Al Iman Hotel", 780, 4.6], ["نزل المدينة", "Madinah Guesthouse", 380, 4.2]]
  },
  {
    id: "eastern", name: "Eastern Province", ar: "المنطقة الشرقية", image: "eastern.png",
    climate: { winter: [13, 26], summer: [30, 45] },
    areas: [["كورنيش الخبر", "Khobar Corniche", "attraction", 0], ["نصف القمر", "Half Moon Bay", "nature", 0], ["واحة القطيف", "Qatif Oasis", "nature", 0], ["الأحساء", "Al Ahsa", "culture", 45]],
    restaurants: [["مطعم الأسماك", "Al Asmak Seafood", 110, 4.6], ["مطعم شاطئ الخبر", "Khobar Beach Restaurant", 90, 4.3]],
    cafes: [["مقهى الواجهة", "Al Wajha Café", 42, 4.5], ["كافيه الظهران", "Dhahran Café", 35, 4.2]],
    stays: [["فندق كورنيش الخبر", "Khobar Corniche Hotel", 620, 4.5], ["نزل الدمام", "Dammam Guesthouse", 390, 4.1]]
  },
  {
    id: "asir", name: "Asir", ar: "عسير", image: "asir.png",
    climate: { winter: [6, 20], summer: [17, 30] },
    areas: [["رجال ألمع", "Rijal Almaa", "culture", 35], ["السودة", "Soudah", "nature", 0], ["الجبل الأخضر", "Green Mountain", "nature", 0], ["أبها العالية", "Abha High City", "attraction", 0]],
    restaurants: [["مطعم عسير", "Asir Restaurant", 65, 4.4], ["مطعم السودة", "Soudah Restaurant", 80, 4.5]],
    cafes: [["مقهى الضباب", "Mist Café", 30, 4.6], ["كافيه أبها", "Abha Café", 28, 4.2]],
    stays: [["منتجع السودة", "Soudah Resort", 560, 4.7], ["نزل أبها", "Abha Guesthouse", 280, 4.2]]
  },
  {
    id: "tabuk", name: "Tabuk", ar: "تبوك", image: "tabuk.png",
    climate: { winter: [3, 20], summer: [23, 39] },
    areas: [["وادي ديسة", "Wadi Disah", "adventure", 0], ["قلعة تبوك", "Tabuk Castle", "culture", 20], ["ساحل شرما", "Sharma Coast", "nature", 0], ["حقل", "Haql", "attraction", 0]],
    restaurants: [["مطعم تبوك", "Tabuk Restaurant", 70, 4.2], ["مطعم الوادي", "Al Wadi Restaurant", 85, 4.4]],
    cafes: [["مقهى ديسة", "Disah Café", 32, 4.3], ["كافيه شرما", "Sharma Café", 45, 4.5]],
    stays: [["منتجع شرما", "Sharma Resort", 640, 4.6], ["نزل تبوك", "Tabuk Guesthouse", 260, 4.0]]
  },
  {
    id: "jazan", name: "Jazan", ar: "جازان", image: "jazan.png",
    climate: { winter: [22, 32], summer: [30, 40] },
    areas: [["جزر فرسان", "Farasan Islands", "adventure", 90], ["جبال فيفا", "Fifa Mountains", "nature", 0], ["القصار", "Al Qassar", "culture", 25], ["كورنيش جازان", "Jazan Corniche", "attraction", 0]],
    restaurants: [["مطعم جازان", "Jazan Restaurant", 60, 4.3], ["مطعم فرسان", "Farasan Restaurant", 95, 4.5]],
    cafes: [["مقهى المانجو", "Mango Café", 25, 4.4], ["كافيه الكورنيش", "Corniche Café", 30, 4.2]],
    stays: [["منتجع فرسان", "Farasan Resort", 480, 4.5], ["نزل جازان", "Jazan Guesthouse", 240, 4.1]]
  },
  {
    id: "qassim", name: "Qassim", ar: "القصيم", image: "qassim.png",
    climate: { winter: [6, 23], summer: [27, 43] },
    areas: [["سوق التمور ببريدة", "Buraydah Date Souq", "culture", 0], ["عنيزة", "Unaizah", "culture", 0], ["روضة الخفس", "Al Khafs", "nature", 0], ["سوق الإبل", "Camel Market", "culture", 15]],
    restaurants: [["مطعم القصيم", "Qassim Restaurant", 55, 4.3], ["مطعم بريدة", "Buraydah Restaurant", 70, 4.4]],
    cafes: [["مقهى التمور", "Dates Café", 22, 4.2], ["كافيه عنيزة", "Unaizah Café", 28, 4.3]],
    stays: [["فندق القصيم", "Qassim Hotel", 420, 4.4], ["نزل بريدة", "Buraydah Guesthouse", 230, 4.0]]
  },
  {
    id: "hail", name: "Ha'il", ar: "حائل", image: "hail.png",
    climate: { winter: [4, 19], summer: [24, 40] },
    areas: [["جبال أجا", "Aja Mountains", "nature", 0], ["نقوش جبة", "Jubbah Rock Art", "culture", 30], ["النفود", "Al Nafud", "adventure", 0], ["قلعة عيرف", "A'arif Fort", "culture", 20]],
    restaurants: [["مطعم حائل", "Hail Restaurant", 60, 4.2], ["مطعم أجا", "Aja Restaurant", 75, 4.4]],
    cafes: [["مقهى الجبل", "Mountain Café", 25, 4.3], ["كافيه عيرف", "A'arif Café", 30, 4.2]],
    stays: [["فندق حائل", "Hail Hotel", 400, 4.3], ["نزل أجا", "Aja Guesthouse", 220, 4.0]]
  },
  {
    id: "albaha", name: "Al Baha", ar: "الباحة", image: "albaha.png",
    climate: { winter: [8, 22], summer: [20, 32] },
    areas: [["ذي عين", "Dhee Ayn", "nature", 20], ["غابة رغدان", "Raghadan Forest", "nature", 0], ["بني سار", "Bani Saar", "culture", 15], ["مدينة الباحة", "Al Baha City", "attraction", 0]],
    restaurants: [["مطعم الباحة", "Al Baha Restaurant", 55, 4.3], ["مطعم رغدان", "Raghadan Restaurant", 70, 4.4]],
    cafes: [["مقهى السحاب", "Clouds Café", 24, 4.5], ["كافيه بلجرشي", "Baljurashi Café", 26, 4.2]],
    stays: [["منتجع رغدان", "Raghadan Resort", 450, 4.5], ["نزل الباحة", "Al Baha Guesthouse", 210, 4.0]]
  },
  {
    id: "najran", name: "Najran", ar: "نجران", image: "najran.png",
    climate: { winter: [11, 28], summer: [27, 41] },
    areas: [["الأخدود", "Al Ukhdud", "culture", 25], ["قصر العان", "Aan Palace", "culture", 15], ["سد نجران", "Najran Dam", "nature", 0], ["الفهدية", "Al Fahdah", "nature", 0]],
    restaurants: [["مطعم نجران", "Najran Restaurant", 55, 4.2], ["مطعم الأخدود", "Al Ukhdud Restaurant", 70, 4.4]],
    cafes: [["مقهى الوادي", "Valley Café", 22, 4.3], ["كافيه نجران", "Najran Café", 25, 4.1]],
    stays: [["فندق نجران", "Najran Hotel", 380, 4.3], ["نزل الأخدود", "Al Ukhdud Guesthouse", 200, 4.0]]
  },
  {
    id: "jouf", name: "Al Jouf", ar: "الجوف", image: "jouf.png",
    climate: { winter: [3, 19], summer: [24, 40] },
    areas: [["قلعة زعبل", "Zaabal Castle", "culture", 20], ["دومة الجندل", "Dumat al-Jandal", "culture", 25], ["بساتين الزيتون", "Olive Groves", "nature", 0], ["سكاكا", "Sakaka", "attraction", 0]],
    restaurants: [["مطعم الجوف", "Al Jouf Restaurant", 55, 4.2], ["مطعم الزيتون", "Olive Restaurant", 70, 4.4]],
    cafes: [["مقهى سكاكا", "Sakaka Café", 22, 4.2], ["كافيه دومة", "Dumat Café", 26, 4.3]],
    stays: [["فندق الجوف", "Al Jouf Hotel", 390, 4.3], ["نزل سكاكا", "Sakaka Guesthouse", 210, 4.0]]
  },
  {
    id: "northern", name: "Northern Borders", ar: "الحدود الشمالية", image: "northern.png",
    climate: { winter: [2, 18], summer: [23, 39] },
    areas: [["النفود الكبير", "Great Nafud", "adventure", 0], ["عرعر", "Arar", "attraction", 0], ["رفحاء", "Rafha", "attraction", 0], ["بحيرة لينا", "Lina Lake", "nature", 15]],
    restaurants: [["مطعم الشمال", "North Restaurant", 50, 4.1], ["مطعم عرعر", "Arar Restaurant", 65, 4.3]],
    cafes: [["مقهى الحدود", "Borders Café", 20, 4.2], ["كافيه رفحاء", "Rafha Café", 24, 4.1]],
    stays: [["فندق الشمال", "North Hotel", 360, 4.2], ["نزل عرعر", "Arar Guesthouse", 190, 4.0]]
  }
];

var REGION_MAP = {};
for (var i = 0; i < REGIONS.length; i += 1) {
  REGION_MAP[REGIONS[i].id] = REGIONS[i];
}