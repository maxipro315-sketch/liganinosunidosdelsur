(function () {
    const storageKey = "lnus-memorial-sebastian-arias-acknowledged";
    let storage;
    try {
        storage = window.localStorage;
    } catch {
        storage = window.sessionStorage;
    }
    try {
        if (storage?.getItem(storageKey) === "true") return;
    } catch {
        try {
            storage = window.sessionStorage;
            if (storage.getItem(storageKey) === "true") return;
        } catch { storage = null; }
    }

    const showMemorial = () => {
        const overlay = document.createElement("div");
        overlay.className = "memorial-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-labelledby", "memorial-title");
        overlay.setAttribute("aria-describedby", "memorial-text-1 memorial-text-2 memorial-signoff");
        overlay.innerHTML = `
            <article class="memorial-card">
                <span class="memorial-ribbon" aria-hidden="true"></span>
                <p class="memorial-kicker">En memoria de</p>
                <h2 class="memorial-title" id="memorial-title">Sebastián Arias</h2>
                <p class="memorial-role">Árbitro y parte de nuestra Liga</p>
                <div class="memorial-divider" aria-hidden="true"></div>
                <p class="memorial-message" id="memorial-text-1">La Liga Niños Unidos Del Sur acompaña con profundo pesar a la familia y a los seres queridos de Sebastián Arias. Como árbitro y participante de nuestra comunidad, compartió con nosotros su compromiso y su presencia en cada jornada.</p>
                <p class="memorial-message" id="memorial-text-2">En este momento tan difícil, les hacemos llegar nuestras más sinceras condolencias y todo nuestro cariño. Deseamos que encuentren fortaleza y consuelo en el afecto de quienes los rodean, en los recuerdos compartidos y en el acompañamiento de toda la comunidad de la Liga.</p>
                <p class="memorial-signoff" id="memorial-signoff">A Sebastián, nuestro respeto y recuerdo.<br>Liga Niños Unidos Del Sur</p>
                <button class="memorial-acknowledge" type="button" aria-label="Acompañar el homenaje con una paloma" title="Acompañar con una paloma"><i class="fa-solid fa-dove" aria-hidden="true"></i></button>
                <span class="memorial-button-caption">Un gesto de recuerdo</span>
            </article>`;

        document.body.appendChild(overlay);
        const acknowledge = overlay.querySelector(".memorial-acknowledge");
        requestAnimationFrame(() => overlay.classList.add("is-visible"));
        acknowledge.focus({ preventScroll: true });
        acknowledge.addEventListener("click", () => {
            try {
                storage?.setItem(storageKey, "true");
            } catch {
                // La sesión actual seguirá respetando el cierre aunque el almacenamiento esté bloqueado.
            }
            overlay.classList.remove("is-visible");
            overlay.classList.add("is-closing");
            window.setTimeout(() => overlay.remove(), 480);
        }, { once: true });
    };

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showMemorial, { once: true });
    else showMemorial();
})();
