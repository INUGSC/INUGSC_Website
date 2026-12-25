// INUGSC site behaviour, used by every page.

// Phone menu: open and close it, and close it again once a link is chosen.
(function () {
    let header = document.querySelector(".site_header");
    let button = document.querySelector(".site_menu_button");
    if (!header || !button) return;

    function setOpen(open) {
        header.classList.toggle("menu_open", open);
        button.setAttribute("aria-expanded", String(open));
    }

    button.addEventListener("click", () => {
        setOpen(!header.classList.contains("menu_open"));
    });

    header.querySelectorAll(".site_nav a").forEach(link => {
        link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", event => {
        if (event.key == "Escape" && header.classList.contains("menu_open")) {
            setOpen(false);
            button.focus();
        }
    });
})();

// The header takes the colour of whichever section is directly beneath it, so it always reads as
// part of the page. It changes at the moment that section's edge meets the header.
(function () {
    const header = document.querySelector(".site_header");
    const theme = document.querySelector('meta[name="theme-color"]');
    if (!header) return;
    const bands = { band_navy: "navy", band_light: "light", band_white: "white" };
    let waiting = false;

    // The link to the section you are in is underlined (on the home page, where the links lead)
    const links = [...header.querySelectorAll('.site_nav a[href^="#"]')];
    function mark(id) {
        if (id === "where") id = "venue";        // the flight belongs to Date and venue
        links.forEach(link => {
            if (link.hash === "#" + id) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    }

    function match() {
        waiting = false;
        const y = Math.ceil(header.getBoundingClientRect().bottom) + 1;
        const hit = document.elementsFromPoint(2, y).find(e => e.closest("main > section"));
        if (!hit) return;
        const under = hit.closest("main > section");
        mark(under.id);
        // a section can hold bands of its own, as the Olympiad does: the nearest one counts
        const surface = hit.closest(".band_deep, .band_navy, .band_light, .band_white") || under;
        const name = Object.keys(bands).find(band => surface.classList.contains(band));
        const band = name ? bands[name] : "deep";
        if (header.dataset.band === band) return;
        header.dataset.band = band;
        if (theme) theme.content = { navy: "#1d1d5f", deep: "#0e0e33", light: "#e1e8f0", white: "#ffffff" }[band];
    }

    function ask() {
        if (waiting) return;
        waiting = true;
        requestAnimationFrame(match);
    }

    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    window.addEventListener("load", ask);
    match();
})();

// Delegate map: point at a lit country to name it. The nearest lit country to the
// pointer wins, so small neighbours (the UK and Belgium, Italy and Malta) stay easy
// to tell apart. On a phone, tap near a country; tap anywhere else to clear the label.
(function () {
    let map = document.querySelector(".delegates_map");
    let svg = map && map.querySelector("svg.dotmap");
    if (!svg) return;

    let label = document.createElement("p");
    label.className = "map_label";
    label.setAttribute("aria-hidden", "true");   // the paragraph above already lists every country
    map.appendChild(label);

    // every dot of every lit country, in map units
    let points = [];
    svg.querySelectorAll("g.dotmap_country").forEach(country => {
        let dots = country.querySelector("path.dotmap_hl");
        if (!dots) return;
        for (let m of dots.getAttribute("d").matchAll(/M([\d.]+) ([\d.]+)/g)) {
            points.push({ x: +m[1], y: +m[2], country });
        }
    });

    let active = null;
    let view = svg.viewBox.baseVal;            // the map's frame starts at view.x, view.y in map units

    function scale() {
        return svg.getBoundingClientRect().width / view.width;
    }

    // the lit country nearest to a point on screen, if one is within reach (in pixels)
    function nearest(clientX, clientY, reach) {
        let box = svg.getBoundingClientRect(), s = scale();
        let x = view.x + (clientX - box.left) / s, y = view.y + (clientY - box.top) / s;
        let best = null, bestDistance = reach / s;
        for (let point of points) {
            let distance = Math.hypot(point.x - x, point.y - y);
            if (distance < bestDistance) {
                best = point.country;
                bestDistance = distance;
            }
        }
        return best;
    }

    function show(country) {
        if (country == active) return;
        if (active) active.classList.remove("is_active");
        active = country;
        country.classList.add("is_active");

        // the label sits just above the country, at a point stored on it in map units
        let box = svg.getBoundingClientRect(), base = map.getBoundingClientRect(), s = scale();
        label.textContent = country.dataset.name;
        label.style.left = (box.left - base.left + (country.dataset.x - view.x) * s) + "px";
        label.style.top = (box.top - base.top + (country.dataset.y - view.y) * s) + "px";
        label.classList.add("is_visible");
    }

    function hide() {
        if (active) active.classList.remove("is_active");
        active = null;
        label.classList.remove("is_visible");
    }

    svg.addEventListener("pointermove", event => {
        if (event.pointerType == "touch") return;
        let country = nearest(event.clientX, event.clientY, 14);
        country ? show(country) : hide();
    });

    svg.addEventListener("pointerleave", event => {
        if (event.pointerType != "touch") hide();
    });

    svg.addEventListener("click", event => {
        let country = nearest(event.clientX, event.clientY, 24);
        country ? show(country) : hide();
    });

    document.addEventListener("pointerdown", event => {
        if (active && !svg.contains(event.target)) hide();
    });
})();

// Workshops: pointing at a title shows its picture and description beside the list. On phones and
// tablets a tap opens it in place instead. Without this script every workshop is simply shown open.
(function () {
    const list = document.querySelector(".workshop_list");
    if (!list) return;

    const wide = window.matchMedia("(min-width: 1001px)");
    const workshops = [...list.querySelectorAll(".workshop")];

    function set(workshop, open) {
        workshop.classList.toggle("is_open", open);
        workshop.querySelector("button").setAttribute("aria-expanded", open);
    }

    function choose(chosen) {
        workshops.forEach(workshop => set(workshop, workshop === chosen));
    }

    // the first one starts open, so a picture is always on show
    function reset() {
        choose(workshops[0]);
    }

    let pointing = 0;

    workshops.forEach(workshop => {
        const button = workshop.querySelector("button");
        button.addEventListener("pointerenter", event => {
            if (!wide.matches || event.pointerType !== "mouse") return;
            // a moment's pause, so crossing a title on the way to the description doesn't change it
            clearTimeout(pointing);
            pointing = setTimeout(() => choose(workshop), 150);
        });
        button.addEventListener("pointerleave", () => clearTimeout(pointing));
        button.addEventListener("focus", () => {
            if (wide.matches) choose(workshop);
        });
        button.addEventListener("click", () => {
            if (wide.matches) choose(workshop);
            else set(workshop, !workshop.classList.contains("is_open"));
        });
    });

    wide.addEventListener("change", reset);
    list.classList.add("workshops_ready");
    reset();
})();

// University belt: a button to stop and restart it, for touch and keyboard as well as the mouse
(function () {
    const belt = document.querySelector(".belt");
    const button = belt && belt.querySelector(".belt_pause");
    if (!button || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    button.hidden = false;
    button.addEventListener("click", () => {
        button.textContent = belt.classList.toggle("belt_paused") ? "Play" : "Pause";
    });
})();

// Keynote speakers: "Full bio" opens the biography underneath
document.querySelectorAll(".keynote").forEach(speaker => {
    const button = speaker.querySelector(".keynote_flip");
    button.addEventListener("click", () => {
        button.setAttribute("aria-expanded", speaker.classList.toggle("is_flipped"));
    });
});

// The Olympiad video plays in place of its cover. Nothing is downloaded before it is asked for.
// Without this script the cover is a plain link to the video.
(function () {
    const frame = document.querySelector(".film_frame");
    if (!frame) return;
    const cover = frame.querySelector(".film_cover");
    const video = frame.querySelector("video");

    cover.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;     // a new tab, if asked for
        event.preventDefault();
        video.poster = cover.querySelector("img").currentSrc;     // the same picture while it loads
        video.controls = true;
        frame.classList.add("film_playing");
        video.focus({ preventScroll: true });
        const started = video.play();
        if (started) started.catch(() => {});       // refused: the cover and the controls are there
    });

    // At the end the cover comes back, unless it is being watched full screen
    video.addEventListener("ended", () => {
        if (document.fullscreenElement || video.webkitDisplayingFullscreen) return;
        const focused = document.activeElement === video;
        video.controls = false;
        frame.classList.remove("film_playing");
        if (focused) cover.focus({ preventScroll: true });
    });

    // Scrolled right past it: stop the sound
    if ("IntersectionObserver" in window) new IntersectionObserver(([seen]) => {
        if (!seen.isIntersecting && document.pictureInPictureElement !== video) video.pause();
    }).observe(frame);
})();
