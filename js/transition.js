/* ============================================
   Page Transition Script
   Handles smooth fade transitions between pages.
   
   Usage:
   - On the SOURCE page (e.g. index.html): 
     Set data-transition-target on the overlay div to specify 
     the destination URL. Clicking anywhere triggers the transition.
   
   - On the DESTINATION page (e.g. home.html):
     Set data-transition-mode="fade-in" on the overlay div.
     The page will fade in smoothly on load.
   ============================================ */

(function () {
    "use strict";

    /**
     * Prefetch the target page and its critical resources
     * so the browser has them cached before navigation.
     */
    function prefetchTarget(targetUrl) {
        // 1. Prefetch the target HTML page itself
        var linkPage = document.createElement("link");
        linkPage.rel = "prefetch";
        linkPage.href = targetUrl;
        document.head.appendChild(linkPage);

        // 2. Preconnect to external domains used by home.html
        //    so DNS + TLS handshake is done ahead of time
        var domains = [
            "https://www.stanleymarthin.com",
            "https://fonts.gstatic.com",
            "https://fonts.googleapis.com"
        ];

        domains.forEach(function (domain) {
            // dns-prefetch
            var dns = document.createElement("link");
            dns.rel = "dns-prefetch";
            dns.href = domain;
            document.head.appendChild(dns);

            // preconnect
            var preconn = document.createElement("link");
            preconn.rel = "preconnect";
            preconn.href = domain;
            preconn.crossOrigin = "anonymous";
            document.head.appendChild(preconn);
        });

        // 3. Prefetch the heaviest external resources that home.html needs
        var criticalResources = [
            // JS
            "https://www.stanleymarthin.com/wp-includes/js/jquery/jquery.min.js?ver=3.7.1",
            "https://www.stanleymarthin.com/wp-content/plugins/revslider/public/assets/js/rs6.min.js?ver=6.6.5",
            "https://www.stanleymarthin.com/wp-content/plugins/revslider/public/assets/js/rbtools.min.js?ver=6.6.5",
            "https://www.stanleymarthin.com/wp-content/themes/Divi/js/scripts.min.js?ver=4.27.4",
            // CSS
            "https://www.stanleymarthin.com/wp-content/plugins/revslider/public/assets/css/rs6.css?ver=6.6.5",
            "https://www.stanleymarthin.com/wp-content/et-cache/7/et-divi-dynamic-7.css?ver=1733906108",
            "https://www.stanleymarthin.com/wp-content/et-cache/7/et-divi-dynamic-7-late.css?ver=1733906108",
            "https://www.stanleymarthin.com/wp-content/et-cache/7/et-core-unified-deferred-7.min.css?ver=1733906110"
        ];

        criticalResources.forEach(function (url) {
            var link = document.createElement("link");
            link.rel = "prefetch";
            link.href = url;
            document.head.appendChild(link);
        });

        // 4. Prefetch hero/car images from home.html sliders
        //    These are the main visible images that take longest to appear
        var heroImages = [
            // First slider hero (190SL)
            "//www.stanleymarthin.com/wp-content/uploads/2019/03/StanleyMarthin_Image_190SL_01-1.jpg",
            // Workshop backgrounds
            "//www.stanleymarthin.com/wp-content/uploads/2019/03/StanleyMarthin-Workshop-01_2400px.jpg",
            "//www.stanleymarthin.com/wp-content/uploads/2019/03/StanleyMarthin-Workshop-01_1800px.jpg",
            // Pioneers
            "//www.stanleymarthin.com/wp-content/uploads/2018/02/Pioneers.jpg",
            "//www.stanleymarthin.com/wp-content/uploads/2018/03/Pioneers-1.jpg",
            // Garage
            "//www.stanleymarthin.com/wp-content/uploads/2018/04/Garage-Update1.jpg",
            "//www.stanleymarthin.com/wp-content/uploads/2018/04/Garage-Update2.jpg",
            // About yellow car
            "//stanleymarthin.com/wp-content/uploads/2018/03/About-Yellow-1.png",
            // Logo/overlay element
            "//stanleymarthin.com/wp-content/uploads/2017/12/a2-1.png",
            // Project thumbnails (carousel)
            "//www.stanleymarthin.com/wp-content/uploads/2019/03/StanleyMarthin_Project_Thumbnail_BMW_Alpina_C1.jpg",
            "//www.stanleymarthin.com/wp-content/uploads/2019/03/StanleyMarthin_Project_Thumbnail_MB_190SL.jpg",
            "//www.stanleymarthin.com/wp-content/uploads/2020/07/Citroen-DS-Pallas-Front-Face-85-Percent_1.jpg",
            "//www.stanleymarthin.com/wp-content/uploads/2019/03/StanleyMarthin_Project_Thumbnail_Porsche356.jpg",
            "//www.stanleymarthin.com/wp-content/uploads/2019/03/StanleyMarthin_Project_Thumbnail_Porsche_964.jpg",
            "//www.stanleymarthin.com/wp-content/uploads/2019/03/StanleyMarthin_Project_Thumbnail_MB_SL350.jpg",
            "//www.stanleymarthin.com/wp-content/uploads/2019/03/StanleyMarthin_Project_Thumbnail_MB_SE280.jpg"
        ];

        heroImages.forEach(function (url) {
            var img = new Image();
            img.src = url;
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        var overlay = document.getElementById("page-transition-overlay");
        if (!overlay) return;

        var mode = overlay.getAttribute("data-transition-mode");
        var target = overlay.getAttribute("data-transition-target");

        if (mode === "fade-out" && target) {
            // SOURCE page: fade out on click, then navigate
            overlay.classList.add("fade-out-ready");

            // Start prefetching the target page immediately
            prefetchTarget(target);

            document.body.addEventListener("click", function (e) {
                e.preventDefault();
                overlay.style.opacity = "1";
                setTimeout(function () {
                    window.location.href = target;
                }, 500);
            });

        } else if (mode === "fade-in") {
            // DESTINATION page: start black, fade in
            overlay.classList.add("fade-in-ready");

            setTimeout(function () {
                overlay.style.opacity = "0";
                setTimeout(function () {
                    overlay.style.display = "none";
                }, 500);
            }, 50);
        }
    });
})();
