// Datos finales del Torneo Clausura al 30/11/2026.
const finalesClausura = {
    dia: "Domingo 29/11/2026",
    cancha: "Club Atlético Adelia María",
    reserva: {
        local: "Muni San Basilio", gl: 0, visitante: "Real Imperio FC", gv: 2,
        hora: "17:00 hs", goleadoresLocal: [], goleadoresVisitante: ["Quintero Maximo", "Torres Fran"], campeon: "Real Imperio FC"
    },
    primera: {
        local: "Carlos A. Mayol", gl: 3, visitante: "Confraternidad", gv: 0,
        hora: "19:00 hs", goleadoresLocal: ["Sibona Valentin (2)", "Lima Silvio"], goleadoresVisitante: [], campeon: "Carlos A. Mayol"
    }
};

(function () {
    const fecha9 = {
        primera: [
            { local: "Confraternidad", gl: 2, visitante: "Potrero FC", gv: 0, dia: "28/11/2026", cancha: "El Bosque", localidad: "Monte De Los Gauchos, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Muni San Basilio", gl: 3, visitante: "Real Imperio FC", gv: 0, dia: "28/11/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba", goleadoresLocal: ["Allen Yrusta", "Allen Yrusta", "Allen Yrusta"], goleadoresVisitante: [] },
            { local: "Carlos A. Mayol", gl: 3, visitante: "Juventud Unida", gv: 2, dia: "28/11/2026", cancha: "El Mayol", localidad: "Huanchilla, Provincia de Córdoba", goleadoresLocal: ["Quiroga Douglas", "Sibona Valentin", "Gonzales Marcos"], goleadoresVisitante: ["Suárez Matías", "Torres Juan"] }
        ],
        reserva: [
            { local: "Confraternidad", gl: 2, visitante: "Potrero FC", gv: 0, dia: "28/11/2026", cancha: "El Bosque", localidad: "Monte De Los Gauchos, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Muni San Basilio", gl: 3, visitante: "Real Imperio FC", gv: 0, dia: "28/11/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba", goleadoresLocal: ["Arias Mayco", "Tizzian Joaquín", "Tizzian Joaquín"], goleadoresVisitante: [] },
            { local: "Carlos A. Mayol", gl: 3, visitante: "Juventud Unida", gv: 0, dia: "28/11/2026", cancha: "El Mayol", localidad: "Huanchilla, Provincia de Córdoba", goleadoresLocal: ["Joaquin Trigo", "Gonzales Marcos", "Gonzales Marcos"], goleadoresVisitante: [] }
        ]
    };

    ["primera", "reserva"].forEach(categoria => {
        const fechas = resultadosHistoricos[categoria] || [];
        const actualizada = fechas.find(fecha => fecha.id === "f9");
        if (actualizada) actualizada.partidos = fecha9[categoria];
        resultadosHistoricos[categoria] = fechas.filter(fecha => fecha.id !== "f10");
    });

    const actualizarTabla = (lista, cambios) => cambios.forEach(cambio => {
        const equipo = lista.find(item => item.nombre === cambio.nombre);
        if (equipo) Object.assign(equipo, cambio);
    });
    actualizarTabla(datosPrimera, [
        { nombre: "Potrero FC", pj: 6, pts: 10, gf: 10, gc: 5 }, { nombre: "Confraternidad", pj: 6, pts: 13, gf: 11, gc: 5 },
        { nombre: "Juventud Unida", pj: 6, pts: 9, gf: 10, gc: 14 }, { nombre: "Muni San Basilio", pj: 6, pts: 9, gf: 10, gc: 9 },
        { nombre: "Carlos A. Mayol", pj: 6, pts: 7, gf: 7, gc: 9 }, { nombre: "Real Imperio FC", pj: 6, pts: 3, gf: 5, gc: 11 }
    ]);
    actualizarTabla(datosReserva, [
        { nombre: "Real Imperio FC", pj: 6, pts: 10, gf: 9, gc: 11 }, { nombre: "Carlos A. Mayol", pj: 6, pts: 12, gf: 13, gc: 8 },
        { nombre: "Juventud Unida", pj: 6, pts: 8, gf: 10, gc: 11 }, { nombre: "Muni San Basilio", pj: 6, pts: 11, gf: 10, gc: 5 },
        { nombre: "Potrero FC", pj: 6, pts: 4, gf: 8, gc: 8 }, { nombre: "Confraternidad", pj: 6, pts: 5, gf: 6, gc: 13 }
    ]);

    const normalizarNombre = nombre => nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const sumarGoles = (lista, nombre, equipo, goles) => {
        const nombreNormalizado = normalizarNombre(nombre);
        const jugador = lista.find(item => item.equipo === equipo && normalizarNombre(item.nombre).includes(nombreNormalizado));
        if (jugador) jugador.goles += goles;
        else lista.push({ nombre, equipo, goles, escudo: getFoto(equipo) });
    };
    sumarGoles(goleadoresDataPrimera, "Allen Yrusta", "Muni San Basilio", 3);
    sumarGoles(goleadoresDataPrimera, "Torres Juan", "Juventud Unida", 1);
    sumarGoles(goleadoresDataPrimera, "Quiroga Douglas", "Carlos A. Mayol", 1);
    sumarGoles(goleadoresDataPrimera, "Sibona Valentin", "Carlos A. Mayol", 1);
    sumarGoles(goleadoresDataPrimera, "Gonzales Marcos", "Carlos A. Mayol", 1);
    sumarGoles(goleadoresDataPrimera, "Suárez Matías", "Juventud Unida", 1);
    sumarGoles(goleadoresDataReserva, "Mayco Arias", "Muni San Basilio", 1);
    sumarGoles(goleadoresDataReserva, "Tizzian Joaquín", "Muni San Basilio", 2);
    sumarGoles(goleadoresDataReserva, "Joaquin Trigo", "Carlos A. Mayol", 1);
    sumarGoles(goleadoresDataReserva, "Gonzales Marcos", "Carlos A. Mayol", 2);
    sumarGoles(goleadoresDataReserva, "Quintero Maximo", "Real Imperio FC", 1);
    sumarGoles(goleadoresDataReserva, "Fran Torres", "Real Imperio FC", 1);
    sumarGoles(goleadoresDataPrimera, "Sibona Valentin", "Carlos A. Mayol", 2);
    sumarGoles(goleadoresDataPrimera, "Silvio Lima", "Carlos A. Mayol", 1);

    // La tabla se deriva de los goleadores cargados en cada partido y las finales.
    const normalizarNombreCompleto = nombre => Array.from(nombre.normalize("NFD"))
        .filter(caracter => caracter.charCodeAt(0) < 768)
        .join("")
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .sort()
        .join(" ");
    const aliasesGoleadores = {
        "primera|Carlos A. Mayol|lima": "lima silvio",
        "primera|Carlos A. Mayol|quiroga": "jeremias quiroga",
        "reserva|Muni San Basilio|arias": "arias mayco",
        "reserva|Muni San Basilio|pissini": "matias pissinis",
        "reserva|Carlos A. Mayol|gonzales": "gonzales marcos"
    };
    const nombresPreferidosGoleadores = {
        "primera|Real Imperio FC|azcurra carlos": "Carlos Azcurra"
    };
    const golesIndividualesAcreditados = {
        // La resoluciÃ³n anulÃ³ el resultado del partido, pero el gol de Fran Torres se conserva para su estadÃ­stica individual.
        reserva: [{ nombre: "Fran Torres", equipo: "Real Imperio FC", goles: 1 }]
    };
    const nombresCasiIguales = (a, b) => {
        if (Math.abs(a.length - b.length) > 1) return false;
        let i = 0, j = 0, diferencias = 0;
        while (i < a.length && j < b.length) {
            if (a[i] === b[j]) { i++; j++; continue; }
            if (++diferencias > 1) return false;
            if (a.length >= b.length) i++;
            if (b.length >= a.length) j++;
        }
        return diferencias + (i < a.length || j < b.length ? 1 : 0) <= 1;
    };
    const recalcularGoleadores = (categoria, lista) => {
        const nombresPrevios = [...lista];
        const grupos = [];
        const registrarGol = (equipo, registro) => {
            if (/en contra|autogol/i.test(registro)) return;
            const marcador = registro.lastIndexOf("(");
            const sufijo = marcador >= 0 && registro.endsWith(")") ? registro.slice(marcador + 1, -1) : "";
            const goles = sufijo && Number.isInteger(Number(sufijo)) ? Number(sufijo) : 1;
            const nombre = sufijo && Number.isInteger(Number(sufijo)) ? registro.slice(0, marcador).trim() : registro.trim();
            const claveOriginal = normalizarNombreCompleto(nombre);
            const alias = aliasesGoleadores[`${categoria}|${equipo}|${claveOriginal}`];
            const clave = alias || claveOriginal;
            let grupo = grupos.find(item => item.equipo === equipo && (item.clave === clave || nombresCasiIguales(item.clave, clave)));
            if (!grupo) {
                grupo = { equipo, clave, goles: 0, variantes: [] };
                grupos.push(grupo);
            }
            grupo.goles += goles;
            grupo.variantes.push(nombre);
        };

        (resultadosHistoricos[categoria] || []).forEach(fecha => (fecha.partidos || []).forEach(partido => {
            if (!Number.isInteger(Number(partido.gl)) || !Number.isInteger(Number(partido.gv))) return;
            const equipos = [partido.local, partido.visitante];
            const partidoDePotreroSinEstadistica = ["f7", "f8", "f9"].includes(fecha.id) && equipos.includes("Potrero FC");
            const reservaPorIncomparecencia = categoria === "reserva" && fecha.id === "f6" &&
                equipos.includes("Real Imperio FC") && equipos.includes("Potrero FC");
            const juvenRealPorIncomparecencia = fecha.id === "f8" &&
                equipos.includes("Juventud Unida") && equipos.includes("Real Imperio FC");
            if (partidoDePotreroSinEstadistica || reservaPorIncomparecencia || juvenRealPorIncomparecencia) return;
            (partido.goleadoresLocal || []).forEach(nombre => registrarGol(partido.local, nombre));
            (partido.goleadoresVisitante || []).forEach(nombre => registrarGol(partido.visitante, nombre));
        }));
        const final = finalesClausura[categoria];
        [[final.local, final.goleadoresLocal], [final.visitante, final.goleadoresVisitante]].forEach(([equipo, nombres]) =>
            (nombres || []).forEach(nombre => registrarGol(equipo, nombre))
        );
        (golesIndividualesAcreditados[categoria] || []).forEach(gol =>
            registrarGol(gol.equipo, `${gol.nombre} (${gol.goles})`)
        );

        const resultado = grupos.map(grupo => {
            const preferido = nombresPrevios.find(jugador => jugador.equipo === grupo.equipo &&
                (normalizarNombreCompleto(jugador.nombre) === grupo.clave || nombresCasiIguales(normalizarNombreCompleto(jugador.nombre), grupo.clave)));
            const nombre = nombresPreferidosGoleadores[`${categoria}|${grupo.equipo}|${grupo.clave}`] ||
                preferido?.nombre || [...grupo.variantes].sort((a, b) => b.length - a.length)[0];
            return { nombre, equipo: grupo.equipo, goles: grupo.goles, escudo: getFoto(grupo.equipo) };
        }).sort((a, b) => {
            if (a.goles !== b.goles) return b.goles - a.goles;
            const prioridad = { "Sibona Valentin": 0, "Carlos Azcurra": 1, "Allen Yrusta": 2 };
            const prioridadA = prioridad[a.nombre] ?? 2;
            const prioridadB = prioridad[b.nombre] ?? 2;
            return prioridadA - prioridadB || a.nombre.localeCompare(b.nombre, "es");
        });
        lista.splice(0, lista.length, ...resultado);
    };
    recalcularGoleadores("primera", goleadoresDataPrimera);
    recalcularGoleadores("reserva", goleadoresDataReserva);
})();
