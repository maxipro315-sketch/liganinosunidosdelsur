const EQUIPOS = { POTRERO: "Potrero FC", JUVE: "Juventud Unida", CONFRA: "Confraternidad", IMPERIO: "Real Imperio FC", MUNI: "Muni San Basilio", MAYOL: "Carlos A. Mayol" };

const datosPrimera = [
    { nombre: "Potrero FC", pj: 6, pts: 10, gf: 10, gc: 5, foto: getFoto("Potrero FC") },
    { nombre: "Confraternidad", pj: 6, pts: 13, gf: 11, gc: 5, foto: getFoto("Confraternidad") },
    { nombre: "Juventud Unida", pj: 6, pts: 9, gf: 10, gc: 14, foto: getFoto("Juventud Unida") },
    { nombre: "Muni San Basilio", pj: 6, pts: 9, gf: 10, gc: 9, foto: getFoto("Muni San Basilio") },
    { nombre: "Carlos A. Mayol", pj: 6, pts: 7, gf: 7, gc: 9, foto: getFoto("Carlos A. Mayol") },
    { nombre: "Real Imperio FC", pj: 6, pts: 3, gf: 5, gc: 11, foto: getFoto("Real Imperio FC") }
];

const datosReserva = [
    { nombre: "Real Imperio FC", pj: 6, pts: 10, gf: 9, gc: 11, foto: getFoto("Real Imperio FC") },
    { nombre: "Carlos A. Mayol", pj: 6, pts: 12, gf: 13, gc: 8, foto: getFoto("Carlos A. Mayol") },
    { nombre: "Juventud Unida", pj: 6, pts: 8, gf: 10, gc: 11, foto: getFoto("Juventud Unida") },
    { nombre: "Muni San Basilio", pj: 6, pts: 11, gf: 10, gc: 5, foto: getFoto("Muni San Basilio") },
    { nombre: "Potrero FC", pj: 6, pts: 4, gf: 8, gc: 8, foto: getFoto("Potrero FC") },
    { nombre: "Confraternidad", pj: 6, pts: 5, gf: 6, gc: 13, foto: getFoto("Confraternidad") }
];

const resultadosHistoricos = {
    primera: [
        { id: "f1", nombre: "FECHA 1", libre: "-", partidos: [
            { local: "Confraternidad", gl: 2, visitante: "Carlos A. Mayol", gv: 1, dia: "09/08/2026", cancha: "El Bosque", goleadoresLocal: ["Díaz Cristian", "Bonzanini Lázaro"], goleadoresVisitante: ["Boaglio Tomas"] },
            { local: "Muni San Basilio", gl: 2, visitante: "Juventud Unida", gv: 3, dia: "09/08/2026", cancha: "San Basilio", goleadoresLocal: ["Coppini Facundo", "Moriondo Tomás"], goleadoresVisitante: ["Gutiérrez Ezequiel", "Toledo Gabriel", "Moyano Francisco"] },
            { local: "Potrero FC", gl: 2, visitante: "Real Imperio FC", gv: 2, dia: "09/08/2026", cancha: "Renato Cesarini", goleadoresLocal: ["Lucero Jeremías", "Axel Quevedo"], goleadoresVisitante: ["Cardetti Daniel", "Carlos Azcurra"] }
        ]},
        { id: "f2", nombre: "FECHA 2", libre: "-", partidos: [
            { local: "Real Imperio FC", gl: 1, visitante: "Confraternidad", gv: 1, dia: "16/08/2026", cancha: "Pucara IV", goleadoresLocal: ["Carlos Azcurra"], goleadoresVisitante: ["Aimar Bruno"] },
            { local: "Carlos A. Mayol", gl: 3, visitante: "Muni San Basilio", gv: 1, dia: "23/08/2026", cancha: "El Mayol", goleadoresLocal: ["Quiroga Jeremías", "Lima Silvio", "Cejas Alexis"], goleadoresVisitante: ["Yrusta Allen"] },
            { local: "Potrero FC", gl: 4, visitante: "Juventud Unida", gv: 0, dia: "23/08/2026", cancha: "Pucara IV", goleadoresLocal: ["Christopher Escudero", "Jeremías Lucero (2)", "Facundo Torres"], goleadoresVisitante: [] }
        ]},
        { id: "f3", nombre: "FECHA 3", libre: "-", partidos: [
            { local: "Potrero FC", gl: 3, visitante: "Carlos A. Mayol", gv: 0, dia: "30/08/2026", cancha: "El Mayol", goleadoresLocal: ["Farias Valentín", "Escudero Christopher", "Bildoza Kevin"], goleadoresVisitante: [] },
            { local: "Confraternidad", gl: 2, visitante: "Muni San Basilio", gv: 1, dia: "30/08/2026", cancha: "El Bosque", goleadoresLocal: ["Aimar Bruno"], goleadoresVisitante: ["Ramonda Gaston"] },
            { local: "Juventud Unida", gl: 3, visitante: "Real Imperio FC", gv: 1, dia: "30/08/2026", cancha: "Predio Ramón J. Carcano", goleadoresLocal: ["Arias Hernán", "Oyola Néstor", "Enzo Rosales"], goleadoresVisitante: ["Fernández Maximiliano"] }
        ]},
        { id: "f4", nombre: "FECHA 4", libre: "-", partidos: [
            { local: "Juventud Unida", gl: 1, visitante: "Carlos A. Mayol", gv: 0, dia: "06/09/2026", cancha: "Predio Ramón J. Carcano", goleadoresLocal: ["Facundo Molina"], goleadoresVisitante: [] },
            { local: "Real Imperio FC", gl: 1, visitante: "Muni San Basilio", gv: 2, dia: "06/09/2026", cancha: "Pucara IV", goleadoresLocal: ["Alfaro Leandro"], goleadoresVisitante: ["Ramonda Gastón", "Canciano Francisco"] },
            { local: "Potrero FC", gl: 1, visitante: "Confraternidad", gv: 0, dia: "06/09/2026", cancha: "Centro Cultural Alberdi", goleadoresLocal: ["Escudero Christopher"], goleadoresVisitante: [] }
        ]},
            { id: "f5", nombre: "FECHA 5", partidos: [
                { local: "Confraternidad", gl: 4, visitante: "Juventud Unida", gv: 1, dia: "20/09/2026", cancha: "El Bosque", localidad: "Monte De Los Gauchos, Provincia de Córdoba", goleadoresLocal: ["Bonzanini Lázaro (2)", "Morales Tomas", "Aimar Bruno"], goleadoresVisitante: ["Torres Juan"] },
                { local: "Carlos A. Mayol", gl: 0, visitante: "Real Imperio FC", gv: 0, dia: "20/09/2026", cancha: "El Mayol", localidad: "Huanchilla, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
                { local: "Muni San Basilio", gl: 1, visitante: "Potrero FC", gv: 0, dia: "20/09/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba", goleadoresLocal: ["Ramonda Gastón"], goleadoresVisitante: [] }
        ]},
        { id: "f6", nombre: "FECHA 6", partidos: [
            { local: "Real Imperio FC", gl: 4, visitante: "Potrero FC", gv: 2, dia: "27/09/2026", cancha: "Asociación Atlética Banda Norte", localidad: "Río Cuarto, Provincia de Córdoba", goleadoresLocal: ["Azcurra Carlos", "González Michael", "Alfaro Leandro", "Martinez Nazareno"], goleadoresVisitante: ["Juarez Agustin", "En Contra (Real Imperio FC)"] },
            { local: "Carlos A. Mayol", gl: 1, visitante: "Confraternidad", gv: 0, dia: "27/09/2026", cancha: "El Mayol", localidad: "Huanchilla, Provincia de Córdoba", goleadoresLocal: ["Sibona Valentin"], goleadoresVisitante: [] },
            { local: "Juventud Unida", gl: 1, visitante: "Muni San Basilio", gv: 1, dia: "27/09/2026", cancha: "Predio Ramón J. Carcano", localidad: "General Levalle, Provincia de Córdoba", goleadoresLocal: ["Gabriel Toledo"], goleadoresVisitante: ["Canciano Francisco"] }
        ]},
        { id: "f7", nombre: "FECHA 7", partidos: [
            { local: "Juventud Unida", gl: 2, visitante: "Potrero FC", gv: 0, dia: "11/10/2026", cancha: "Predio Ramón J. Carcano", localidad: "General Levalle, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Muni San Basilio", gl: 1, visitante: "Carlos A. Mayol", gv: 2, dia: "11/10/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba", goleadoresLocal: ["Ruarte Gustavo"], goleadoresVisitante: ["Lima", "Quiroga"] },
            { local: "Confraternidad", gl: 1, visitante: "Real Imperio FC", gv: 5, dia: "11/10/2026", cancha: "El Bosque", localidad: "Monte De Los Gauchos, Provincia de Córdoba", goleadoresLocal: ["Eliseo Giménez"], goleadoresVisitante: ["Carlos Azcurra", "Agustín Varela", "David Savorgonano", "Alejo Villalobo", "Gabriel Arce"] }
        ]},
        { id: "f8", nombre: "FECHA 8", partidos: [
            { local: "Real Imperio FC", gl: 2, visitante: "Juventud Unida", gv: 0, dia: "18/10/2026", cancha: "Pucara IV", localidad: "Río Cuarto, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Potrero FC", gl: 0, visitante: "Carlos A. Mayol", gv: 2, dia: "18/10/2026", cancha: "A confirmar", localidad: "Río Cuarto, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Muni San Basilio", gl: 1, visitante: "Confraternidad", gv: 0, dia: "18/10/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba", goleadoresLocal: ["Ponce"], goleadoresVisitante: [] }
        ]},
        { id: "f9", nombre: "FECHA 9", partidos: [
            { local: "Confraternidad", gl: "-", visitante: "Potrero FC", gv: "-", dia: "01/11/2026", cancha: "El Bosque", localidad: "Monte De Los Gauchos, Provincia de Córdoba" },
            { local: "Muni San Basilio", gl: "-", visitante: "Real Imperio FC", gv: "-", dia: "01/11/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba" },
            { local: "Carlos A. Mayol", gl: "-", visitante: "Juventud Unida", gv: "-", dia: "01/11/2026", cancha: "El Mayol", localidad: "Huanchilla, Provincia de Córdoba" }
        ]},
        { id: "f10", nombre: "FECHA 10", partidos: [
            { local: "Potrero FC", gl: "-", visitante: "Muni San Basilio", gv: "-", dia: "08/11/2026", cancha: "A confirmar", localidad: "Río Cuarto, Provincia de Córdoba" },
            { local: "Real Imperio FC", gl: "-", visitante: "Carlos A. Mayol", gv: "-", dia: "08/11/2026", cancha: "Pucara IV", localidad: "Río Cuarto, Provincia de Córdoba" },
            { local: "Juventud Unida", gl: "-", visitante: "Confraternidad", gv: "-", dia: "08/11/2026", cancha: "Predio Ramón J. Carcano", localidad: "General Levalle, Provincia de Córdoba" }
        ]}
    ],
    reserva: [
        { id: "f1", nombre: "FECHA 1", libre: "-", partidos: [
            { local: "Confraternidad", gl: 1, visitante: "Carlos A. Mayol", gv: 2, dia: "09/08/2026", cancha: "El Bosque", goleadoresLocal: ["Giles Genaro"], goleadoresVisitante: ["Ojeda Tomas", "Vega Sebastián"] },
            { local: "Muni San Basilio", gl: 1, visitante: "Juventud Unida", gv: 1, dia: "09/08/2026", cancha: "San Basilio", goleadoresLocal: ["Ruarte Gustavo"], goleadoresVisitante: ["Ávila Nicolino"] },
            { local: "Potrero FC", gl: 0, visitante: "Real Imperio FC", gv: 1, dia: "09/08/2026", cancha: "Renato Cesarini", goleadoresLocal: [], goleadoresVisitante: ["Torres Fran"] }
        ]},
        { id: "f2", nombre: "FECHA 2", libre: "-", partidos: [
            { local: "Real Imperio FC", gl: 0, visitante: "Confraternidad", gv: 0, dia: "16/08/2026", cancha: "Pucara IV", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Carlos A. Mayol", gl: 1, visitante: "Muni San Basilio", gv: 2, dia: "23/08/2026", cancha: "El Mayol", goleadoresLocal: ["Trigo Joaquín"], goleadoresVisitante: ["Arias Mayco (2)"] },
            { local: "Potrero FC", gl: 0, visitante: "Juventud Unida", gv: 2, dia: "23/08/2026", cancha: "Pucara IV", goleadoresLocal: [], goleadoresVisitante: ["Ávila Nicolino", "Torres Juan"] }
        ]},
        { id: "f3", nombre: "FECHA 3", libre: "-", partidos: [
            { local: "Potrero FC", gl: 0, visitante: "Carlos A. Mayol", gv: 1, dia: "30/08/2026", cancha: "El Mayol", goleadoresLocal: [], goleadoresVisitante: ["Trigo Joaquín"] },
            { local: "Confraternidad", gl: 1, visitante: "Muni San Basilio", gv: 3, dia: "30/08/2026", cancha: "El Bosque", goleadoresLocal: ["Calderón Franco"], goleadoresVisitante: ["Arias Mayco", "Giraudo Agustín", "Burany Juan"] },
            { local: "Juventud Unida", gl: 5, visitante: "Real Imperio FC", gv: 3, dia: "30/08/2026", cancha: "Predio Ramón J. Carcano", goleadoresLocal: ["Fernandez Mariano", "Díaz Bruno", "Suárez Matías", "Torres Marcos (2)"], goleadoresVisitante: ["Torres Fran (2)", "Molinero Tomas"] }
        ]},
        { id: "f4", nombre: "FECHA 4", libre: "-", partidos: [
            { local: "Juventud Unida", gl: 1, visitante: "Carlos A. Mayol", gv: 3, dia: "06/09/2026", cancha: "Predio Ramón J. Carcano", goleadoresLocal: ["Alexis Rocha"], goleadoresVisitante: ["Joaquín Trigo (3)"] },
            { local: "Real Imperio FC", gl: 1, visitante: "Muni San Basilio", gv: 0, dia: "06/09/2026", cancha: "Pucara IV", goleadoresLocal: ["Rojas Pablo"], goleadoresVisitante: [] },
            { local: "Potrero FC", gl: 7, visitante: "Confraternidad", gv: 1, dia: "06/09/2026", cancha: "Centro Cultural Alberdi", goleadoresLocal: ["Escudero Christopher", "Sosa Rodrigo", "Varela Luciano", "Gabosi Lautaro", "Arias Nahuel", "Gabriel Oviedo", "Autogol"], goleadoresVisitante: ["Chávez Benjamin"] }
        ]},
        { id: "f5", nombre: "FECHA 5", partidos: [
            { local: "Confraternidad", gl: 1, visitante: "Juventud Unida", gv: 1, dia: "20/09/2026", cancha: "El Bosque", localidad: "Monte De Los Gauchos, Provincia de Córdoba", goleadoresLocal: ["Yago Miranda"], goleadoresVisitante: ["Pérez Leandro"] },
            { local: "Carlos A. Mayol", gl: 3, visitante: "Real Imperio FC", gv: 4, dia: "20/09/2026", cancha: "El Mayol", localidad: "Huanchilla, Provincia de Córdoba", goleadoresLocal: ["Sibona Valentin (2)", "Trigo Joaquin"], goleadoresVisitante: ["Gonzalo Ortiz", "Torres Fran (2)", "Acevedo Martin"] },
            { local: "Muni San Basilio", gl: 1, visitante: "Potrero FC", gv: 1, dia: "20/09/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba", goleadoresLocal: ["Ayala Alexis"], goleadoresVisitante: ["Farias Valentin"] }
        ]},
        { id: "f6", nombre: "FECHA 6", partidos: [
            { local: "Real Imperio FC", gl: 2, visitante: "Potrero FC", gv: 0, dia: "27/09/2026", cancha: "Asociación Atlética Banda Norte", localidad: "Río Cuarto, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Carlos A. Mayol", gl: 3, visitante: "Confraternidad", gv: 2, dia: "27/09/2026", cancha: "El Mayol", localidad: "Huanchilla, Provincia de Córdoba", goleadoresLocal: ["Trigo Joaquin (2)", "Piquer Pablo"], goleadoresVisitante: ["Leguizamón Omar", "Suárez Axel"] },
            { local: "Juventud Unida", gl: 1, visitante: "Muni San Basilio", gv: 2, dia: "27/09/2026", cancha: "Predio Ramón J. Carcano", localidad: "General Levalle, Provincia de Córdoba", goleadoresLocal: ["Gabriel Toledo"], goleadoresVisitante: ["Arias Mayco", "Pissinis Matías"] }
        ]},
        { id: "f7", nombre: "FECHA 7", partidos: [
            { local: "Juventud Unida", gl: 2, visitante: "Potrero FC", gv: 0, dia: "11/10/2026", cancha: "Predio Ramón J. Carcano", localidad: "General Levalle, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Muni San Basilio", gl: 3, visitante: "Carlos A. Mayol", gv: 2, dia: "11/10/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba", goleadoresLocal: ["Arias Mayco", "Pissini", "Cataldo"], goleadoresVisitante: ["Fernández", "Gonzáles"] },
            { local: "Confraternidad", gl: 2, visitante: "Real Imperio FC", gv: 1, dia: "11/10/2026", cancha: "El Bosque", localidad: "Monte De Los Gauchos, Provincia de Córdoba", goleadoresLocal: ["Pedernera Thiago (2)"], goleadoresVisitante: ["Quintero Maximo"] }
        ]},
        { id: "f8", nombre: "FECHA 8", partidos: [
            { local: "Real Imperio FC", gl: 2, visitante: "Juventud Unida", gv: 0, dia: "18/10/2026", cancha: "Pucara IV", localidad: "Río Cuarto, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Potrero FC", gl: 0, visitante: "Carlos A. Mayol", gv: 2, dia: "18/10/2026", cancha: "A confirmar", localidad: "Río Cuarto, Provincia de Córdoba", goleadoresLocal: [], goleadoresVisitante: [] },
            { local: "Muni San Basilio", gl: 3, visitante: "Confraternidad", gv: 0, dia: "18/10/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba", goleadoresLocal: ["Pissini", "Arias", "Cataldo"], goleadoresVisitante: [] }
        ]},
        { id: "f9", nombre: "FECHA 9", partidos: [
            { local: "Confraternidad", gl: "-", visitante: "Potrero FC", gv: "-", dia: "01/11/2026", cancha: "El Bosque", localidad: "Monte De Los Gauchos, Provincia de Córdoba" },
            { local: "Muni San Basilio", gl: "-", visitante: "Real Imperio FC", gv: "-", dia: "01/11/2026", cancha: "San Basilio", localidad: "San Basilio, Provincia de Córdoba" },
            { local: "Carlos A. Mayol", gl: "-", visitante: "Juventud Unida", gv: "-", dia: "01/11/2026", cancha: "El Mayol", localidad: "Huanchilla, Provincia de Córdoba" }
        ]},
        { id: "f10", nombre: "FECHA 10", partidos: [
            { local: "Potrero FC", gl: "-", visitante: "Muni San Basilio", gv: "-", dia: "08/11/2026", cancha: "A confirmar", localidad: "Río Cuarto, Provincia de Córdoba" },
            { local: "Real Imperio FC", gl: "-", visitante: "Carlos A. Mayol", gv: "-", dia: "08/11/2026", cancha: "Pucara IV", localidad: "Río Cuarto, Provincia de Córdoba" },
            { local: "Juventud Unida", gl: "-", visitante: "Confraternidad", gv: "-", dia: "08/11/2026", cancha: "Predio Ramón J. Carcano", localidad: "General Levalle, Provincia de Córdoba" }
        ]}
    ]
};

function getProximaFecha(categoria = "primera") {
    const fechas = resultadosHistoricos[categoria] || [];
    return fechas.find(fecha => fecha.proxima) || fechas.find(fecha => fecha.partidos.some(partido => partido.gl === "-" && partido.gv === "-"));
}

const goleadoresDataPrimera = [
    { nombre: "Jeremías Lucero", equipo: "Potrero FC", goles: 3, escudo: getFoto("Potrero FC") },
    { nombre: "Christopher Escudero", equipo: "Potrero FC", goles: 3, escudo: getFoto("Potrero FC") },
    { nombre: "Aimar Bruno", equipo: "Confraternidad", goles: 2, escudo: getFoto("Confraternidad") },
    { nombre: "Gastón Ramonda", equipo: "Muni San Basilio", goles: 3, escudo: getFoto("Muni San Basilio") },
    { nombre: "Cristian Díaz", equipo: "Confraternidad", goles: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Lázaro Bonzanini", equipo: "Confraternidad", goles: 3, escudo: getFoto("Confraternidad") },
    { nombre: "Morales Tomas", equipo: "Confraternidad", goles: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Tomás Boaglio", equipo: "Carlos A. Mayol", goles: 1, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Facundo Coppini", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") },
    { nombre: "Tomás Moriondo", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") },
    { nombre: "Ezequiel Gutiérrez", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Gabriel Toledo", equipo: "Juventud Unida", goles: 2, escudo: getFoto("Juventud Unida") },
    { nombre: "Francisco Moyano", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Axel Quevedo", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Daniel Cardetti", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Pablo Azcurra", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Jeremías Quiroga", equipo: "Carlos A. Mayol", goles: 2, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Silvio Lima", equipo: "Carlos A. Mayol", goles: 2, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Alexis Cejas", equipo: "Carlos A. Mayol", goles: 1, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Allen Yrusta", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") },
    { nombre: "Facundo Torres", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Valentín Farias", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Kevin Bildoza", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Hernán Arias", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Néstor Oyola", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Enzo Rosales", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Maximiliano Fernández", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Francisco Canciano", equipo: "Muni San Basilio", goles: 2, escudo: getFoto("Muni San Basilio") },
    { nombre: "Leandro Alfaro", equipo: "Real Imperio FC", goles: 2, escudo: getFoto("Real Imperio FC") },
    { nombre: "Facundo Molina", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Torres Juan", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Barraguirre Álvaro", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Sibona Valentin", equipo: "Carlos A. Mayol", goles: 1, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Azcurra Carlos", equipo: "Real Imperio FC", goles: 2, escudo: getFoto("Real Imperio FC") },
    { nombre: "González Michael", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Martinez Nazareno", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Juarez Agustin", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Ruarte Gustavo", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") },
    { nombre: "Eliseo Giménez", equipo: "Confraternidad", goles: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Agustín Varela", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "David Savorgonano", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Alejo Villalobo", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Gabriel Arce", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Ponce", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") }
];

const vallaInvictaPrimera = [
    { nombre: "Romero Fabricio", equipo: "Potrero FC", partidos: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Salinas Daniel", equipo: "Potrero FC", partidos: 2, escudo: getFoto("Potrero FC") },
    { nombre: "Fernando González", equipo: "Juventud Unida", partidos: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Carlos Vera", equipo: "Juventud Unida", partidos: 1, escudo: getFoto("Juventud Unida") }
];
const vallaInvictaReserva = [
    { nombre: "Pérez Nahuel", equipo: "Real Imperio FC", partidos: 3, escudo: getFoto("Real Imperio FC") },
    { nombre: "Javier Morales", equipo: "Carlos A. Mayol", partidos: 1, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Saucedo Julio", equipo: "Confraternidad", partidos: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Carlos Vera", equipo: "Juventud Unida", partidos: 1, escudo: getFoto("Juventud Unida") }
];

const normalizarPortero = nombre => Array.from(nombre.normalize("NFD"))
    .filter(caracter => caracter.charCodeAt(0) < 768)
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .sort()
    .join(" ");
const registrarVallaInvicta = (lista, nombre, equipo, partidos) => {
    const portero = lista.find(item => item.equipo === equipo && normalizarPortero(item.nombre) === normalizarPortero(nombre));
    if (portero) portero.partidos = partidos;
    else lista.push({ nombre, equipo, partidos, escudo: getFoto(equipo) });
};
registrarVallaInvicta(vallaInvictaPrimera, "Gonzalez Santiago", "Real Imperio FC", 1);
registrarVallaInvicta(vallaInvictaPrimera, "Canavessio", "Muni San Basilio", 2);
registrarVallaInvicta(vallaInvictaPrimera, "Ferrarese Gustavo", "Carlos A. Mayol", 3);
// Fecha 6: Real Imperio–Potrero se jugó 0–0; el 2–0 posterior fue administrativo.
// Se acredita la valla a Pérez Nahuel, pero no a Potrero porque su arquero no pudo confirmarse.
registrarVallaInvicta(vallaInvictaReserva, "Perez Nahuel", "Real Imperio FC", 5);
registrarVallaInvicta(vallaInvictaReserva, "Javier Morales", "Carlos A. Mayol", 2);
registrarVallaInvicta(vallaInvictaReserva, "Gabelle Mauro", "Muni San Basilio", 1);

const goleadoresDataReserva = [
    { nombre: "Joaquín Trigo", equipo: "Carlos A. Mayol", goles: 8, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Fran Torres", equipo: "Real Imperio FC", goles: 7, escudo: getFoto("Real Imperio FC") },
    { nombre: "Mayco Arias", equipo: "Muni San Basilio", goles: 8, escudo: getFoto("Muni San Basilio") },
    { nombre: "Nicolino Ávila", equipo: "Juventud Unida", goles: 2, escudo: getFoto("Juventud Unida") },
    { nombre: "Marcos Torres", equipo: "Juventud Unida", goles: 2, escudo: getFoto("Juventud Unida") },
    { nombre: "Genaro Giles", equipo: "Confraternidad", goles: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Yago Miranda", equipo: "Confraternidad", goles: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Sibona Valentin", equipo: "Carlos A. Mayol", goles: 2, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Tomás Ojeda", equipo: "Carlos A. Mayol", goles: 1, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Sebastián Vega", equipo: "Carlos A. Mayol", goles: 1, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Gustavo Ruarte", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") },
    { nombre: "Juan Torres", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Gabriel Toledo", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Pissinis Matías", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") },
    { nombre: "Leguizamón Omar", equipo: "Confraternidad", goles: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Suárez Axel", equipo: "Confraternidad", goles: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Piquer Pablo", equipo: "Carlos A. Mayol", goles: 1, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Franco Calderón", equipo: "Confraternidad", goles: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Agustín Giraudo", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") },
    { nombre: "Juan Burany", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") },
    { nombre: "Mariano Fernández", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Bruno Díaz", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Matías Suárez", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Tomás Molinero", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Gonzalo Ortiz", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Acevedo Martin", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Alexis Rocha", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Pérez Leandro", equipo: "Juventud Unida", goles: 1, escudo: getFoto("Juventud Unida") },
    { nombre: "Pablo Rojas", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Christopher Escudero", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Ayala Alexis", equipo: "Muni San Basilio", goles: 1, escudo: getFoto("Muni San Basilio") },
    { nombre: "Farias Valentin", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Rodrigo Sosa", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Luciano Varela", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Lautaro Gabosi", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Nahuel Arias", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Gabriel Oviedo", equipo: "Potrero FC", goles: 1, escudo: getFoto("Potrero FC") },
    { nombre: "Benjamín Chávez", equipo: "Confraternidad", goles: 1, escudo: getFoto("Confraternidad") },
    { nombre: "Pedernera Thiago", equipo: "Confraternidad", goles: 2, escudo: getFoto("Confraternidad") },
    { nombre: "Quintero Maximo", equipo: "Real Imperio FC", goles: 1, escudo: getFoto("Real Imperio FC") },
    { nombre: "Pissini", equipo: "Muni San Basilio", goles: 2, escudo: getFoto("Muni San Basilio") },
    { nombre: "Cataldo", equipo: "Muni San Basilio", goles: 2, escudo: getFoto("Muni San Basilio") },
    { nombre: "Fernández", equipo: "Carlos A. Mayol", goles: 1, escudo: getFoto("Carlos A. Mayol") },
    { nombre: "Gonzáles", equipo: "Carlos A. Mayol", goles: 1, escudo: getFoto("Carlos A. Mayol") }
];

