/* =========================================================
   search.js — البحث عن الأماكن بالاسم
   - مربع البحث موجود بالشريط العلوي بكل الصفحات (#search-input)
   - بنقارن اللي كتبه الزائر مع أسماء الأماكن (بالعربي والإنجليزي)
   - النتائج بتطلع بقائمة تحت المربع (#search-results)
   ========================================================= */

/* 1) توحيد الكتابة العربية عشان البحث يلاقي الاسم حتى لو انكتب بطريقة ثانية
      مثلاً: "البترا" و"البتراء" و"بترا" كلهم بيلاقوا البتراء */
function normalize(text) {
    return text
        .toLowerCase()
        .replace(/[\u064B-\u0652\u0640]/g, "")   /* نشيل التشكيل والتطويل */
        .replace(/[أإآ]/g, "ا")                  /* كل أشكال الألف = ا */
        .replace(/ة/g, "ه")                       /* التاء المربوطة = ه */
        .replace(/ى/g, "ي")                       /* الألف المقصورة = ي */
        .replace(/ء/g, "")                        /* نشيل الهمزة لحالها */
        .trim();
}

/* 2) البحث: بيرجّع الأماكن اللي اسمها أو تصنيفها فيه الكلمة */
function searchPlaces(query) {
    const q = normalize(query);
    if (q === "") return [];

    return PLACES.filter(function (place) {
        const text = normalize(place.name + " " + place.en + " " + CATEGORY_NAMES[place.cat]);
        return text.includes(q);
    });
}

/* 3) عرض النتائج تحت مربع البحث */
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

function showResults(results, query) {
    searchResults.innerHTML = "";

    if (query.trim() === "") {
        searchResults.hidden = true;
        return;
    }

    if (results.length === 0) {
        searchResults.innerHTML = '<li class="no-result">لا يوجد مكان بهذا الاسم</li>';
    }

    results.forEach(function (place) {
        searchResults.innerHTML +=
            '<li><a href="' + place.id + '.html">' +
                '<img src="images/' + place.id + '1.webp" alt="">' +
                '<span>' + place.name + '<small>' + CATEGORY_NAMES[place.cat] + '</small></span>' +
            '</a></li>';
    });

    searchResults.hidden = false;
}

if (searchInput && searchResults) {
    /* كل ما الزائر يكتب حرف، بنحدّث النتائج */
    searchInput.addEventListener("input", function () {
        showResults(searchPlaces(searchInput.value), searchInput.value);
    });

    /* إذا كبس Enter، بنوديه على أول نتيجة */
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            const results = searchPlaces(searchInput.value);
            if (results.length > 0) {
                window.location.href = results[0].id + ".html";
            }
        }
        if (event.key === "Escape") {
            searchInput.value = "";
            showResults([], "");
        }
    });

    /* إذا كبس برا مربع البحث، بنسكّر القائمة */
    document.addEventListener("click", function (event) {
        if (!event.target.closest(".search")) {
            searchResults.hidden = true;
        }
    });
}
