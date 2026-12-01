let activeCompetition = "primera";
let showAllScorers = false;

const clubLogos = LOGOS;
const competitions = {
    primera: {
        label: "Primera Divisi\u00f3n",
        standings: datosPrimera.map(team => [team.nombre, team.pj, team.pts, team.gf, team.gc]),
        scorers: goleadoresDataPrimera.map(player => [player.nombre, player.equipo, player.goles])
    },
    reserva: {
        label: "Reserva",
        standings: datosReserva.map(team => [team.nombre, team.pj, team.pts, team.gf, team.gc]),
        scorers: goleadoresDataReserva.map(player => [player.nombre, player.equipo, player.goles])
    }
};

function renderStandings() {
    if (!document.querySelector("#standings-body")) return;
    const data = competitions[activeCompetition];
    const competitionLabel = document.querySelector("#competition-label");
    if (competitionLabel) competitionLabel.textContent = data.label;
    document.querySelector("#table-caption").textContent = `Segunda parte · ${data.label}`;
    const source = activeCompetition === "reserva" ? datosReserva : datosPrimera;
    const secondHalfTable = new Map(source.map(team => [team.nombre, { nombre: team.nombre, pj: 0, pts: 0, gf: 0, gc: 0 }]));
    (resultadosHistoricos?.[activeCompetition] || []).slice(5).forEach(date => date.partidos.forEach(match => {
        const localGoals = Number(match.gl);
        const awayGoals = Number(match.gv);
        if (!Number.isInteger(localGoals) || !Number.isInteger(awayGoals)) return;
        const local = secondHalfTable.get(match.local);
        const away = secondHalfTable.get(match.visitante);
        if (!local || !away) return;
        local.pj += 1; away.pj += 1;
        local.gf += localGoals; local.gc += awayGoals;
        away.gf += awayGoals; away.gc += localGoals;
        if (localGoals > awayGoals) local.pts += 3;
        else if (localGoals < awayGoals) away.pts += 3;
        else { local.pts += 1; away.pts += 1; }
    }));
    const standings = [...secondHalfTable.values()].map(team => [team.nombre, team.pj, team.pts, team.gf, team.gc]);
    const sortedStandings = standings.sort((a, b) => b[2] - a[2] || (b[3] - b[4]) - (a[3] - a[4]) || a[0].localeCompare(b[0], "es"));
    document.querySelector("#standings-body").innerHTML = sortedStandings.slice(0, 3).map((team, index) => {
        const [name, pj, pts, gf, gc] = team;
        const df = gf - gc;
        return `<tr><td class="position ${index < 3 ? "top" : ""}">${index + 1}</td><td><div class="team"><img src="${clubLogos[name]}" alt="Escudo de ${name}"><span class="team-name">${name}</span></div></td><td>${pj}</td><td class="points">${pts}</td></tr>`;
    }).join("");
}

function renderScorers() {
    const scorerList = document.querySelector("#scorers-list");
    if (!scorerList) return;
    const data = competitions[activeCompetition].scorers;
    const visible = data.slice(0, 3);
    document.querySelector("#scorers-list").innerHTML = visible.map((player, index) => {
        const [name, team, goals] = player;
        return `<article class="leader"><span class="leader-rank">${index + 1}</span><img src="${clubLogos[team]}" alt="Escudo de ${team}"><div><div class="leader-name">${name}</div><div class="leader-team">${team}</div></div><strong class="goals">${goals}</strong></article>`;
    }).join("");
    const toggle = document.querySelector("#scorers-toggle");
    if (toggle) toggle.textContent = "Ver Clausura completo";
}

function renderNextFixture() {
    const fixtureList = document.querySelector("#next-fixture-list");
    const fixtureLabel = document.querySelector("#next-fixture-label");
    if (!fixtureList) return;
    if (fixtureLabel) fixtureLabel.textContent = "Final Clausura · Finalizada el 29/11";
    const finales = [
        { categoria: "RES", ...finalesClausura.reserva },
        { categoria: "1ª", ...finalesClausura.primera }
    ];
    fixtureList.innerHTML = finales.map(final => {
        const goleadores = [...final.goleadoresLocal, ...final.goleadoresVisitante].flatMap(scorer => {
            const parsed = scorer.match(/^(.*?)\s*\((\d+)\)$/);
            const nombre = parsed ? parsed[1] : scorer;
            return Array.from({ length: parsed ? Number(parsed[2]) : 1 }, () => nombre);
        });
        const goleadoresMarkup = goleadores.map(nombre => `<li><i class="fa-solid fa-futbol" aria-hidden="true"></i><span>${nombre}</span></li>`).join("");
        return `<article class="fixture"><div class="fixture-number">${final.categoria}</div><div class="fixture-main"><div class="fixture-teams"><span>${final.local}</span><strong class="fixture-final-score">${final.gl}–${final.gv}</strong><span>${final.visitante}</span></div><div class="fixture-final-winner"><i class="fa-solid fa-trophy" aria-hidden="true"></i> Campeón: ${final.campeon}</div><div class="fixture-meta"><span><i class="fa-regular fa-clock"></i> ${final.hora}</span><span><i class="fa-regular fa-calendar"></i> ${finalesClausura.dia}</span></div><small class="fixture-location"><i class="fa-solid fa-location-dot"></i> ${finalesClausura.cancha}</small><ul class="fixture-scorers">${goleadoresMarkup}</ul></div></article>`;
    }).join("");
}

function setCompetition(competition) {
    activeCompetition = competition;
    showAllScorers = false;
    document.querySelectorAll("[data-competition]").forEach(button => button.classList.toggle("active", button.dataset.competition === competition));
    renderStandings();
    renderScorers();
    renderNextFixture();
}

document.addEventListener("DOMContentLoaded", () => {
    const seasonOptions = document.querySelectorAll("[data-season]");
    const seasonStatus = document.querySelector("[data-season-status]");
    const seasonNotice = document.querySelector("[data-season-notice]");
    seasonOptions.forEach(option => option.addEventListener("click", () => {
        const upcoming = option.dataset.season === "2027";
        seasonOptions.forEach(item => {
            const active = item === option;
            item.classList.toggle("active", active);
            item.setAttribute("aria-selected", String(active));
        });
        if (seasonStatus) seasonStatus.textContent = upcoming ? "Próximamente" : "En curso";
        if (seasonNotice) seasonNotice.hidden = !upcoming;
    }));
    document.querySelectorAll("[data-competition]").forEach(button => button.addEventListener("click", () => setCompetition(button.dataset.competition)));
    const scorersToggle = document.querySelector("#scorers-toggle");
    if (scorersToggle) scorersToggle.addEventListener("click", () => { window.location.href = "clausura.html"; });
    renderNextFixture();
    renderStandings();
    renderScorers();

    document.querySelectorAll("[data-sponsor-carousel]").forEach(carousel => {
        const slides = [...carousel.querySelectorAll(".sponsor-slide")];
        const dots = carousel.parentElement.querySelector(".sponsor-dots");
        const previous = carousel.querySelector(".sponsor-prev");
        const next = carousel.querySelector(".sponsor-next");
        let current = 0;
        let timer;

        const showSlide = index => {
            current = (index + slides.length) % slides.length;
            slides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === current));
            if (dots) dots.querySelectorAll("button").forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === current));
        };
        const restart = () => {
            window.clearInterval(timer);
            timer = window.setInterval(() => showSlide(current + 1), 4500);
        };

        slides.forEach((_, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.setAttribute("aria-label", `Ver auspiciante ${index + 1}`);
            dot.addEventListener("click", () => { showSlide(index); restart(); });
            dots?.appendChild(dot);
        });
        previous?.addEventListener("click", () => { showSlide(current - 1); restart(); });
        next?.addEventListener("click", () => { showSlide(current + 1); restart(); });
        carousel.addEventListener("mouseenter", () => window.clearInterval(timer));
        carousel.addEventListener("mouseleave", restart);
        carousel.addEventListener("focusin", () => window.clearInterval(timer));
        carousel.addEventListener("focusout", restart);
        showSlide(0);
        restart();
    });

    document.querySelectorAll("[data-news-carousel]").forEach(carousel => {
        const slides = [...carousel.querySelectorAll(".home-news-slide")];
        const dots = carousel.querySelector(".home-news-dots");
        const previous = carousel.querySelector(".home-news-prev");
        const next = carousel.querySelector(".home-news-next");
        let current = 0;
        let timer;
        const showSlide = index => {
            current = (index + slides.length) % slides.length;
            slides.forEach((slide, slideIndex) => {
                const active = slideIndex === current;
                slide.classList.toggle("active", active);
                slide.setAttribute("aria-hidden", String(!active));
                slide.tabIndex = active ? 0 : -1;
            });
            dots?.querySelectorAll("button").forEach((dot, dotIndex) => {
                dot.classList.toggle("active", dotIndex === current);
                dot.setAttribute("aria-current", String(dotIndex === current));
            });
        };
        const restart = () => {
            window.clearInterval(timer);
            timer = window.setInterval(() => showSlide(current + 1), 6000);
        };
        slides.forEach((_, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.setAttribute("aria-label", `Ver noticia destacada ${index + 1}`);
            dot.addEventListener("click", () => { showSlide(index); restart(); });
            dots?.appendChild(dot);
        });
        previous?.addEventListener("click", () => { showSlide(current - 1); restart(); });
        next?.addEventListener("click", () => { showSlide(current + 1); restart(); });
        carousel.addEventListener("mouseenter", () => window.clearInterval(timer));
        carousel.addEventListener("mouseleave", restart);
        carousel.addEventListener("focusin", () => window.clearInterval(timer));
        carousel.addEventListener("focusout", restart);
        showSlide(0);
        restart();
    });
});
