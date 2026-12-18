/* =========================================================
   places.js — بيانات الأماكن التسعة
   ملف واحد بتستخدمه الخريطة (map.js) والبحث (search.js)،
   فإذا بدنا نضيف مكان، بنضيفه هون بس.
   ========================================================= */

const PLACES = [
    { id: "petra",          name: "البتراء",        en: "petra",          cat: "historical", lat: 30.3285, lng: 35.4444 },
    { id: "jerash",         name: "جرش",            en: "jerash",         cat: "historical", lat: 32.2803, lng: 35.8913 },
    { id: "karak",          name: "قلعة الكرك",     en: "karak castle",   cat: "historical", lat: 31.1808, lng: 35.7016 },
    { id: "wadirum",        name: "وادي رم",        en: "wadi rum",       cat: "nature",     lat: 29.5760, lng: 35.4200 },
    { id: "deadsea",        name: "البحر الميت",    en: "dead sea",       cat: "nature",     lat: 31.7186, lng: 35.5897 },
    { id: "ajloun",         name: "غابات عجلون",    en: "ajloun",         cat: "nature",     lat: 32.3811, lng: 35.7647 },
    { id: "maghtas",        name: "المغطس",         en: "maghtas baptism site", cat: "religious", lat: 31.8371, lng: 35.5503 },
    { id: "nebo",           name: "جبل نيبو",       en: "mount nebo",     cat: "religious",  lat: 31.7683, lng: 35.7256 },
    { id: "seven-sleepers", name: "كهف أهل الكهف",  en: "seven sleepers cave", cat: "religious", lat: 31.8988, lng: 35.9736 }
];

/* اسم كل تصنيف بالعربي */
const CATEGORY_NAMES = {
    historical: "تاريخي",
    nature: "طبيعة",
    religious: "ديني"
};
