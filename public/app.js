document.getElementById(

    "nombreUsuario"

).innerText =

localStorage.getItem(

    "username"

);



const tabla = document.getElementById("tabla");

let idEditar = null;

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
                        class="btn btn-warning btn-sm me-2"
                        onclick="editar(
                            ${r.id_referencia},
                            '${r.autor}',
                            '${r.titulo}',
                            '${r.nombre_area || ""}',
                            '${r.nombre_materia || ""}',
                            '${r.anio_publicacion}',
                            '${r.tipo_referencia}',
                            '${r.pais}',
                            '${r.editorial}',
                            '${r.url || ""}'
                        )"
                    >

                        Editar

                    </button>



                    <button
                        class="btn btn-danger btn-sm"
                        onclick="eliminar(${r.id_referencia})"
                    >

                        Eliminar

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
                            class="btn btn-warning btn-sm me-2"
                            onclick="editar(
                                ${r.id_referencia},
                                '${r.autor}',
                                '${r.titulo}',
                                '${r.nombre_area || ""}',
                                '${r.nombre_materia || ""}',
                                '${r.anio_publicacion}',
                                '${r.tipo_referencia}',
                                '${r.pais}',
                                '${r.editorial}',
                                '${r.url || ""}'
                            )"
                        >

                            Editar

                        </button>



                        <button
                            class="btn btn-danger btn-sm"
                            onclick="eliminar(${r.id_referencia})"
                        >

                            Eliminar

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
// EDITAR
// =========================

function editar(

    id,
    autor,
    titulo,
    area,
    materia,
    anio,
    tipo,
    pais,
    editorial,
    url

){

    idEditar = id;

    document.getElementById("autor").value = autor;

    document.getElementById("titulo").value = titulo;

    document.getElementById("area").value = area;

    document.getElementById("materia").value = materia;

    document.getElementById("anio").value = anio;

    document.getElementById("tipo").value = tipo;

    document.getElementById("pais").value = pais;

    document.getElementById("editorial").value = editorial;

    document.getElementById("url").value = url;

}



// =========================
// CREATE Y UPDATE
// =========================

document.getElementById("formulario")

.addEventListener("submit", (e)=>{

    e.preventDefault();



    const referencia = {

        autor:
        document.getElementById("autor").value,

        titulo:
        document.getElementById("titulo").value,

        area:
        document.getElementById("area").value,

        materia:
        document.getElementById("materia").value,

        anio_publicacion:
        document.getElementById("anio").value,

        tipo_referencia:
        document.getElementById("tipo").value,

        pais:
        document.getElementById("pais").value,

        editorial:
        document.getElementById("editorial").value,

        url:
        document.getElementById("url").value

    };



    let url = "http://localhost:3000/referencias";

    let metodo = "POST";



    if(idEditar != null){

        url += "/" + idEditar;

        metodo = "PUT";

    }



    fetch(url, {

        method: metodo,

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify(referencia)

    })

    .then(response => response.text())

    .then(data => {

        alert(data);

        cargarReferencias();

        document.getElementById("formulario").reset();

        idEditar = null;

    });

});



// =========================
// DELETE
// =========================

function eliminar(id){

    fetch(

        "http://localhost:3000/referencias/" + id,

        {

            method:"DELETE"

        }

    )

    .then(response => response.text())

    .then(data => {

        alert(data);

        cargarReferencias();

    });

}