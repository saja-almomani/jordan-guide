/* =========================================================
   map.js — الخريطة التفاعلية لدليل الأردن (مكتبة Leaflet)
   - في الصفحة الرئيسية: خريطة لكل الأماكن (#home-map)
   - في صفحة كل مكان: خريطة صغيرة للمكان نفسه (#place-map)
   ========================================================= */

/* 1) بيانات الأماكن التسعة: الاسم، التصنيف، الإحداثيات */
const PLACES = [
    { id: "petra",          name: "البتراء",        cat: "historical", lat: 30.3285, lng: 35.4444 },
    { id: "jerash",         name: "جرش",            cat: "historical", lat: 32.2803, lng: 35.8913 },
    { id: "karak",          name: "قلعة الكرك",     cat: "historical", lat: 31.1808, lng: 35.7016 },
    { id: "wadirum",        name: "وادي رم",        cat: "nature",     lat: 29.5760, lng: 35.4200 },
    { id: "deadsea",        name: "البحر الميت",    cat: "nature",     lat: 31.7186, lng: 35.5897 },
    { id: "ajloun",         name: "غابات عجلون",    cat: "nature",     lat: 32.3811, lng: 35.7647 },
    { id: "maghtas",        name: "المغطس",         cat: "religious",  lat: 31.8371, lng: 35.5503 },
    { id: "nebo",           name: "جبل نيبو",       cat: "religious",  lat: 31.7683, lng: 35.7256 },
    { id: "seven-sleepers", name: "كهف أهل الكهف",  cat: "religious",  lat: 31.8988, lng: 35.9736 }
];

/* 2) اسم كل تصنيف بالعربي */
const CATEGORY_NAMES = {
    historical: "تاريخي",
    nature: "طبيعة",
    religious: "ديني"
};

/* 3) طبقة الخريطة (صور الخريطة نفسها) من OpenStreetMap */
function addBaseLayer(map) {
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
}

/* 4) شكل الدبوس: دائرة بلون التصنيف */
function makeIcon(cat) {
    return L.divIcon({
        className: "pin pin-" + cat,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
        popupAnchor: [0, -12]
    });
}

/* 5) محتوى النافذة اللي بتطلع لما نكبس على الدبوس */
function popupContent(place) {
    return (
        '<div class="map-popup" dir="rtl">' +
            '<img src="images/' + place.id + '1.webp" alt="' + place.name + '">' +
            '<strong>' + place.name + '</strong>' +
            '<span>' + CATEGORY_NAMES[place.cat] + '</span>' +
            '<a href="' + place.id + '.html">زيارة الصفحة</a>' +
        '</div>'
    );
}

/* 6) خريطة الصفحة الرئيسية: كل الأماكن */
const homeMapBox = document.getElementById("home-map");

if (homeMapBox) {
    const homeMap = L.map(homeMapBox, { scrollWheelZoom: false });
    addBaseLayer(homeMap);

    const allPoints = [];

    PLACES.forEach(function (place) {
        L.marker([place.lat, place.lng], { icon: makeIcon(place.cat), title: place.name })
            .addTo(homeMap)
            .bindPopup(popupContent(place));
        allPoints.push([place.lat, place.lng]);
    });

    /* نكبّر الخريطة بحيث تبين كل الدبابيس */
    homeMap.fitBounds(allPoints, { padding: [30, 30] });
}

/* 7) خريطة صفحة المكان: دبوس واحد */
const placeMapBox = document.getElementById("place-map");

if (placeMapBox) {
    const place = PLACES.find(function (p) {
        return p.id === placeMapBox.dataset.place;
    });

    if (place) {
        const placeMap = L.map(placeMapBox, { scrollWheelZoom: false });
        addBaseLayer(placeMap);
        placeMap.setView([place.lat, place.lng], 11);

        L.marker([place.lat, place.lng], { icon: makeIcon(place.cat), title: place.name })
            .addTo(placeMap)
            .bindPopup("<strong>" + place.name + "</strong>");
    }
}
