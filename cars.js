/* ============================================================
   بيانات السيارات — عدّل هذا الملف فقط عند إضافة أو تعديل سيارة
   ------------------------------------------------------------
   type: "sale" | "rent"
   city: "دمشق" | "حلب" | "إدلب"
   image: مسار الصورة داخل مجلد images
   demo: true  => تظهر شارة "صورة تعريفية" على الصورة
   ============================================================ */

const CARS = [
  // للبيع — سيارة واحدة فقط (كل صور sale هي لنفس السيارة)
  { id: 1, name: "Toyota Land Cruiser GXR 4.0", type: "sale", city: "دمشق", price: 68000, year: 2026, fuel: "بنزين", gearbox: "أوتوماتيك", engine: "4.0L V6", image: "images/sale1.jpg.jpeg", demo: true },

  // للبيع — هايلوكس 2027 (بطاقة واحدة تضم 3 صور قابلة للتقليب)
  {
    id: 2,
    name: "Toyota Hilux 2027",
    type: "sale",
    city: "دمشق",
    price: 40000,
    year: 2027,
    fuel: "ديزل",
    gearbox: "أوتوماتيك",
    engine: "2.8L ديزل",
    image: "images/hilux-2027-1.jpg",
    gallery: [
      "images/hilux-2027-1.jpg",
      "images/hilux-2027-2.jpg",
      "images/hilux-2027-3.jpg"
    ],
    demo: false
  },

  // للبيع — لكزس LX600 2026 (17 صورة قابلة للتقليب)
  {
    id: 3,
    name: "Lexus LX600 2026",
    type: "sale",
    city: "دمشق",
    price: 128000,
    year: 2026,
    fuel: "بنزين",
    gearbox: "أوتوماتيك",
    engine: "3.5L V6 Twin-Turbo",
    image: "1.jpeg.jpeg",
    gallery: [
      "1.jpeg.jpeg",
      "2.jpeg.jpeg",
      "3.jpeg.jpeg",
      "4.jpeg.jpeg",
      "5.jpeg.jpeg",
      "6.jpeg.jpeg",
      "7.jpeg.jpeg",
      "8.jpeg.jpeg",
      "9.jpeg.jpeg",
      "10.jpeg.jpeg",
      "11.jpeg.jpeg",
      "12.jpeg.jpeg",
      "13.jpeg.jpeg",
      "14.jpeg.jpeg",
      "15.jpeg.jpeg",
      "16.jpeg.jpeg",
      "17.jpeg.jpeg"
    ],
    demo: false
  },

  // للإيجار — دمشق (السعر 30 دولار لكل سيارة)
  { id: 16, name: "Hyundai H1", type: "rent", city: "دمشق", price: 30, year: 2022, fuel: "ديزل", gearbox: "عادي", engine: "2.5L ديزل", image: "images/rent1.jpg.jpeg", demo: true },
  { id: 17, name: "Hyundai H1", type: "rent", city: "دمشق", price: 30, year: 2021, fuel: "ديزل", gearbox: "عادي", engine: "2.5L ديزل", image: "images/rent2.jpg.jpeg", demo: true },
  { id: 18, name: "Kia Soul", type: "rent", city: "دمشق", price: 30, year: 2022, fuel: "بنزين", gearbox: "أوتوماتيك", engine: "1.6L", image: "images/rent3.jpg.jpeg", demo: true },

  // للإيجار — حلب
  { id: 19, name: "Toyota Corolla", type: "rent", city: "حلب", price: 30, year: 2023, fuel: "بنزين", gearbox: "أوتوماتيك", engine: "1.6L", image: "images/rent4.jpg.jpeg", demo: true },
  { id: 20, name: "Hyundai Tucson", type: "rent", city: "حلب", price: 30, year: 2022, fuel: "ديزل", gearbox: "أوتوماتيك", engine: "2.0L", image: "images/rent5.jpg.jpeg", demo: true },
  { id: 21, name: "Hyundai Tucson", type: "rent", city: "حلب", price: 30, year: 2022, fuel: "ديزل", gearbox: "أوتوماتيك", engine: "2.0L", image: "images/rent6.jpg.jpeg", demo: true },

  // للإيجار — إدلب
  { id: 22, name: "Toyota Corolla", type: "rent", city: "إدلب", price: 30, year: 2021, fuel: "بنزين", gearbox: "أوتوماتيك", engine: "1.6L", image: "images/rent7.jpg.jpeg", demo: true },
  { id: 23, name: "Toyota Yaris", type: "rent", city: "إدلب", price: 30, year: 2021, fuel: "بنزين", gearbox: "أوتوماتيك", engine: "1.4L", image: "images/rent8.jpg.jpeg", demo: true }
];

/* أرقام التواصل — تعديلها هنا يحدّث كل أزرار الموقع */
const CONTACTS = {
  sy1: "963984307849",
  sy2: "963982504050",
  ae:  "00971502003394"
};

const HERO_SLIDES = [
  { image: "images/hero-umayyad.jpg.jpeg", title: "من دمشق، حيث يبدأ كل شيء", subtitle: "دمشق • الحلم يبدأ من هنا" },
  { image: "images/hero-car1.jpg.webp",    title: "أناقة تليق بطريقك",         subtitle: "مجموعة مختارة من أفخم السيارات" },
  { image: "images/hero-car2.jpg.jpg",     title: "قيادة بلا حدود",             subtitle: "تجربة قيادة استثنائية في كل رحلة" },
  { image: "images/hero-car3.jpg.jpg",     title: "ثقة تعرفها الطريق",          subtitle: "صيانة وخدمة ما بعد البيع" }
];

if (typeof window !== "undefined") {
  window.CARS = CARS;
  window.CONTACTS = CONTACTS;
  window.HERO_SLIDES = HERO_SLIDES;
}

if (typeof module !== "undefined") {
  module.exports = { CARS, CONTACTS, HERO_SLIDES };
}
