/* =========================================================
   lightbox.js — تكبير صور المعرض جوا نفس الصفحة
   - لما الزائر يكبس على صورة بالمعرض (.gallery)، بتكبر فوق الصفحة
     مع خلفية غامقة، ووصف الصورة، وأسهم للتنقل بين الصور
   - إذا JavaScript مش شغّال، الرابط بيفتح الصورة لحالها زي قبل
   ========================================================= */

const galleryLinks = document.querySelectorAll(".gallery a");

if (galleryLinks.length > 0) {

    /* 1) نبني نافذة التكبير مرة وحدة ونضيفها للصفحة */
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.hidden = true;
    lightbox.innerHTML =
        '<button class="lb-close" aria-label="إغلاق">&times;</button>' +
        '<button class="lb-prev" aria-label="الصورة السابقة">&#8250;</button>' +
        '<figure>' +
            '<img class="lb-img" src="" alt="">' +
            '<figcaption><span class="lb-caption"></span><span class="lb-count"></span></figcaption>' +
        '</figure>' +
        '<button class="lb-next" aria-label="الصورة التالية">&#8249;</button>';
    document.body.appendChild(lightbox);

    const bigImage = lightbox.querySelector(".lb-img");
    const caption = lightbox.querySelector(".lb-caption");
    const counter = lightbox.querySelector(".lb-count");
    let current = 0;

    /* 2) نعرض الصورة رقم index */
    function showImage(index) {
        /* إذا وصلنا للآخر بنرجع للأول، والعكس */
        current = (index + galleryLinks.length) % galleryLinks.length;
        const smallImage = galleryLinks[current].querySelector("img");
        bigImage.src = galleryLinks[current].href;
        bigImage.alt = smallImage.alt;
        caption.textContent = smallImage.alt;
        counter.textContent = (current + 1) + " / " + galleryLinks.length;
    }

    function openLightbox(index) {
        showImage(index);
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";   /* نوقف تمرير الصفحة من ورا */
    }

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.style.overflow = "";
    }

    /* 3) لما نكبس على صورة بالمعرض: بدل ما تفتح صفحة جديدة، بتفتح النافذة */
    galleryLinks.forEach(function (link, index) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            openLightbox(index);
        });
    });

    /* 4) الأزرار */
    lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".lb-next").addEventListener("click", function () { showImage(current + 1); });
    lightbox.querySelector(".lb-prev").addEventListener("click", function () { showImage(current - 1); });

    /* الكبس على الخلفية الغامقة بيسكّر */
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });

    /* 5) الكيبورد: Esc للإغلاق، والأسهم للتنقل (الصفحة عربية، فاليسار = التالي) */
    document.addEventListener("keydown", function (event) {
        if (lightbox.hidden) return;
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showImage(current + 1);
        if (event.key === "ArrowRight") showImage(current - 1);
    });
}
