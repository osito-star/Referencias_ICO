document.getElementById(

    "nombreUsuario"

).innerText =

localStorage.getItem(

    "username"

);



const tabla = document.getElementById("tabla");

let seccionActual = "referencias";



// =========================
// REFERENCIAS
// =========================

function cargarReferencias(){

    seccionActual = "referencias";

    fetch("http://localhost:3000/referencias")

    .then(response => response.json())

    .then(data => {

        tabla.innerHTML = `

        <tr class="table-dark">

            <th>ID</th>
            <th>Autor</th>
            <th>Título</th>
            <th>Área</th>
            <th>Materia</th>
            <th>Tema</th>
            <th>Año</th>
            <th>Tipo</th>
            <th>País</th>
            <th>Editorial</th>
            <th>URL</th>
            <th>Acciones</th>

        </tr>

        `;



        data.forEach(r => {

            tabla.innerHTML += `

            <tr>

                <td>${r.id_referencia}</td>

                <td>${r.autor}</td>

                <td>${r.titulo}</td>

                <td>${r.nombre_area || ""}</td>

                <td>${r.nombre_materia || ""}</td>

                <td>${r.nombre_tema || ""}</td>

                <td>${r.anio_publicacion}</td>

                <td>${r.tipo_referencia}</td>

                <td>${r.pais}</td>

                <td>${r.editorial}</td>

                <td>

                    ${r.url

                        ?

                        `

                        <a
                            href="${r.url}"
                            target="_blank"
                        >

                            Ver enlace

                        </a>

                        `

                        :

                        `No disponible`

                    }

                </td>

                <td>

                    <button
                        class="btn btn-success btn-sm"
                        onclick='generarReferencia(
                            ${JSON.stringify(r)}
                        )'
                    >

                        Generar

                    </button>

                </td>

            </tr>

            `;

        });

    });

}



cargarReferencias();



// =========================
// BUSCADOR
// =========================

function buscarReferencias(){

    let texto = document.getElementById(

        "busqueda"

    ).value.toLowerCase();



    if(seccionActual == "referencias"){

        fetch(

            "http://localhost:3000/buscar/" + texto

        )

        .then(response => response.json())

        .then(data => {

            tabla.innerHTML = `

            <tr class="table-dark">

                <th>ID</th>
                <th>Autor</th>
                <th>Título</th>
                <th>Área</th>
                <th>Materia</th>
                <th>Tema</th>
                <th>Año</th>
                <th>Tipo</th>
                <th>País</th>
                <th>Editorial</th>
                <th>URL</th>
                <th>Acciones</th>

            </tr>

            `;



            data.forEach(r => {

                tabla.innerHTML += `

                <tr>

                    <td>${r.id_referencia}</td>

                    <td>${r.autor}</td>

                    <td>${r.titulo}</td>

                    <td>${r.nombre_area || ""}</td>

                    <td>${r.nombre_materia || ""}</td>

                    <td>${r.nombre_tema || ""}</td>

                    <td>${r.anio_publicacion}</td>

                    <td>${r.tipo_referencia}</td>

                    <td>${r.pais}</td>

                    <td>${r.editorial}</td>

                    <td>

                        ${r.url

                            ?

                            `

                            <a
                                href="${r.url}"
                                target="_blank"
                            >

                                Ver enlace

                            </a>

                            `

                            :

                            `No disponible`

                        }

                    </td>

                    <td>

                        <button
                            class="btn btn-success btn-sm"
                            onclick='generarReferencia(
                                ${JSON.stringify(r)}
                            )'
                        >

                            Generar

                        </button>

                    </td>

                </tr>

                `;

            });

        });

    }



    else if(seccionActual == "areas"){

        mostrarAreas(texto);

    }



    else if(seccionActual == "materias"){

        mostrarMaterias(texto);

    }



    else if(seccionActual == "temas"){

        mostrarTemas(texto);

    }

}



// =========================
// AREAS
// =========================

function mostrarAreas(filtro = ""){

    seccionActual = "areas";

    fetch("http://localhost:3000/areas")

    .then(response => response.json())

    .then(data => {

        tabla.innerHTML = `

        <tr class="table-dark">

            <th>ID Área</th>
            <th>Nombre Área</th>

        </tr>

        `;



        data

        .filter(a =>

            a.nombre_area.toLowerCase()

            .includes(filtro)

        )

        .forEach(a => {

            tabla.innerHTML += `

            <tr>

                <td>${a.id_area}</td>

                <td>${a.nombre_area}</td>

            </tr>

            `;

        });

    });

}



// =========================
// MATERIAS
// =========================

function mostrarMaterias(filtro = ""){

    seccionActual = "materias";

    fetch("http://localhost:3000/materias")

    .then(response => response.json())

    .then(data => {

        tabla.innerHTML = `

        <tr class="table-dark">

            <th>ID Materia</th>
            <th>Nombre Materia</th>

        </tr>

        `;



        data

        .filter(m =>

            m.nombre_materia.toLowerCase()

            .includes(filtro)

        )

        .forEach(m => {

            tabla.innerHTML += `

            <tr>

                <td>${m.id_materia}</td>

                <td>${m.nombre_materia}</td>

            </tr>

            `;

        });

    });

}



// =========================
// TEMAS
// =========================

function mostrarTemas(filtro = ""){

    seccionActual = "temas";

    fetch("http://localhost:3000/temas")

    .then(response => response.json())

    .then(data => {

        tabla.innerHTML = `

        <tr class="table-dark">

            <th>ID Tema</th>
            <th>Nombre Tema</th>

        </tr>

        `;



        data

        .filter(t =>

            t.nombre_tema.toLowerCase()

            .includes(filtro)

        )

        .forEach(t => {

            tabla.innerHTML += `

            <tr>

                <td>${t.id_tema}</td>

                <td>${t.nombre_tema}</td>

            </tr>

            `;

        });

    });

}



// =========================
// HISTORIAL
// =========================

function guardarHistorial(

    idReferencia,
    formato

){

    const datos = {

        id_usuario:
        localStorage.getItem("id_usuario"),

        id_referencia:
        idReferencia,

        formato:
        formato

    };



    fetch(

        "http://localhost:3000/historial",

        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify(datos)

        }

    )

    .then(response => response.text())

    .then(data => {

        console.log(data);

    });

}



// =========================
// GENERAR REFERENCIA
// =========================

function generarReferencia(r){

    const formato = document.getElementById(

        "formato"

    ).value;



    guardarHistorial(

        r.id_referencia,
        formato

    );



    let referencia = "";



    // ================= APA

    if(formato == "APA"){

        referencia =

        `${r.autor}. (${r.anio_publicacion}). ` +

        `${r.titulo}. ` +

        `${r.editorial}.`;



        if(r.url){

            referencia += ` ${r.url}`;

        }

    }



    // ================= IEEE

    else if(formato == "IEEE"){

        referencia =

        `[${r.id_referencia}] ${r.autor}, ` +

        `"${r.titulo}," ` +

        `${r.editorial}, ${r.anio_publicacion}.`;



        if(r.url){

            referencia += ` [Online]. Available: ${r.url}`;

        }

    }



    // ================= ACM

    else if(formato == "ACM"){

        referencia =

        `${r.autor}. ${r.anio_publicacion}. ` +

        `${r.titulo}. ` +

        `${r.editorial}.`;



        if(r.url){

            referencia += ` ${r.url}`;

        }

    }



    // ================= CHICAGO

    else if(formato == "Chicago"){

        referencia =

        `${r.autor}. "${r.titulo}." ` +

        `${r.editorial}, ${r.anio_publicacion}.`;



        if(r.url){

            referencia += ` ${r.url}`;

        }

    }



    // ================= HARVARD

    else if(formato == "Harvard"){

        referencia =

        `${r.autor} (${r.anio_publicacion}) ` +

        `${r.titulo}. ` +

        `${r.editorial}.`;



        if(r.url){

            referencia += ` Available at: ${r.url}`;

        }

    }



    document.getElementById(

        "referenciaGenerada"

    ).value = referencia;

}