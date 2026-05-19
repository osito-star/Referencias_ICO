require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended:true }));

app.use(express.static("public"));



// =========================
// CONEXION MYSQL
// =========================

const conexion = mysql.createConnection({

    host: process.env.DB_HOST,

    user: process.env.DB_USER,

    password: process.env.DB_PASSWORD,

    database: process.env.DB_NAME

});



conexion.connect((error)=>{

    if(error){

        console.log(error);

    }

    else{

        console.log("MySQL conectado");

    }

});



// =========================
// LOGIN
// =========================

app.post("/login", (req,res)=>{

    const datos = req.body;

    conexion.query(

        "SELECT * FROM usuarios WHERE username=? AND password=?",

        [

            datos.username,
            datos.password

        ],

        (error,resultado)=>{

            if(error){

                console.log(error);

            }

            else{

                if(resultado.length > 0){

                    res.json({

                        login:true,

                        rol:resultado[0].rol,

                        username:resultado[0].username,

                        id_usuario:resultado[0].id_usuario

                    });

                }

                else{

                    res.json({

                        login:false

                    });

                }

            }

        }

    );

});



// =========================
// OBTENER REFERENCIAS
// =========================

app.get("/referencias", (req,res)=>{

    conexion.query(

        `

        SELECT

        referencias.*,

        temas.nombre_tema,

        materias.nombre_materia,

        areas.nombre_area

        FROM referencias

        LEFT JOIN temas
        ON referencias.id_tema = temas.id_tema

        LEFT JOIN materias
        ON temas.id_materia = materias.id_materia

        LEFT JOIN areas
        ON materias.id_area = areas.id_area

        `,

        (error,resultado)=>{

            if(error){

                console.log(error);

            }

            else{

                res.json(resultado);

            }

        }

    );

});



// =========================
// BUSCADOR
// =========================

app.get("/buscar/:texto", (req,res)=>{

    const texto = "%" + req.params.texto + "%";

    conexion.query(

        `

        SELECT

        referencias.*,

        temas.nombre_tema,

        materias.nombre_materia,

        areas.nombre_area

        FROM referencias

        LEFT JOIN temas
        ON referencias.id_tema = temas.id_tema

        LEFT JOIN materias
        ON temas.id_materia = materias.id_materia

        LEFT JOIN areas
        ON materias.id_area = areas.id_area

        WHERE

        referencias.autor LIKE ?
        OR referencias.titulo LIKE ?
        OR areas.nombre_area LIKE ?
        OR materias.nombre_materia LIKE ?
        OR temas.nombre_tema LIKE ?

        `,

        [

            texto,
            texto,
            texto,
            texto,
            texto

        ],

        (error,resultado)=>{

            if(error){

                console.log(error);

            }

            else{

                res.json(resultado);

            }

        }

    );

});



// =========================
// AREAS
// =========================

app.get("/areas", (req,res)=>{

    conexion.query(

        "SELECT * FROM areas",

        (error,resultado)=>{

            if(error){

                console.log(error);

            }

            else{

                res.json(resultado);

            }

        }

    );

});



// =========================
// MATERIAS
// =========================

app.get("/materias", (req,res)=>{

    conexion.query(

        "SELECT * FROM materias",

        (error,resultado)=>{

            if(error){

                console.log(error);

            }

            else{

                res.json(resultado);

            }

        }

    );

});



// =========================
// TEMAS
// =========================

app.get("/temas", (req,res)=>{

    conexion.query(

        "SELECT * FROM temas",

        (error,resultado)=>{

            if(error){

                console.log(error);

            }

            else{

                res.json(resultado);

            }

        }

    );

});



// =========================
// CREATE
// =========================

app.post("/referencias", (req,res)=>{

    const datos = req.body;



    conexion.query(

        `

        SELECT temas.id_tema

        FROM temas

        INNER JOIN materias
        ON temas.id_materia = materias.id_materia

        INNER JOIN areas
        ON materias.id_area = areas.id_area

        WHERE

        areas.nombre_area = ?
        AND materias.nombre_materia = ?

        LIMIT 1

        `,

        [

            datos.area,
            datos.materia

        ],

        (error,resultado)=>{

            if(error){

                console.log(error);

            }

            else{

                if(resultado.length > 0){

                    const idTema = resultado[0].id_tema;



                    conexion.query(

                        `

                        INSERT INTO referencias(

                            autor,
                            titulo,
                            anio_publicacion,
                            tipo_referencia,
                            pais,
                            editorial,
                            url,
                            id_tema

                        )

                        VALUES(?,?,?,?,?,?,?,?)

                        `,

                        [

                            datos.autor,
                            datos.titulo,
                            datos.anio_publicacion,
                            datos.tipo_referencia,
                            datos.pais,
                            datos.editorial,
                            datos.url,
                            idTema

                        ],

                        (error2)=>{

                            if(error2){

                                console.log(error2);

                            }

                            else{

                                res.send(

                                    "Referencia agregada"

                                );

                            }

                        }

                    );

                }

                else{

                    res.send(

                        "Área o materia no encontrada"

                    );

                }

            }

        }

    );

});



// =========================
// UPDATE
// =========================

app.put("/referencias/:id", (req,res)=>{

    const datos = req.body;



    conexion.query(

        `

        SELECT temas.id_tema

        FROM temas

        INNER JOIN materias
        ON temas.id_materia = materias.id_materia

        INNER JOIN areas
        ON materias.id_area = areas.id_area

        WHERE

        areas.nombre_area = ?
        AND materias.nombre_materia = ?

        LIMIT 1

        `,

        [

            datos.area,
            datos.materia

        ],

        (error,resultado)=>{

            if(error){

                console.log(error);

            }

            else{

                if(resultado.length > 0){

                    const idTema = resultado[0].id_tema;



                    conexion.query(

                        `

                        UPDATE referencias SET

                        autor=?,
                        titulo=?,
                        anio_publicacion=?,
                        tipo_referencia=?,
                        pais=?,
                        editorial=?,
                        url=?,
                        id_tema=?

                        WHERE id_referencia=?

                        `,

                        [

                            datos.autor,
                            datos.titulo,
                            datos.anio_publicacion,
                            datos.tipo_referencia,
                            datos.pais,
                            datos.editorial,
                            datos.url,
                            idTema,
                            req.params.id

                        ],

                        (error2)=>{

                            if(error2){

                                console.log(error2);

                            }

                            else{

                                res.send(

                                    "Referencia actualizada"

                                );

                            }

                        }

                    );

                }

                else{

                    res.send(

                        "Área o materia no encontrada"

                    );

                }

            }

        }

    );

});



// =========================
// DELETE
// =========================

app.delete("/referencias/:id", (req,res)=>{

    const id = req.params.id;



    // ELIMINAR HISTORIAL

    conexion.query(

        "DELETE FROM historial_consultas WHERE id_referencia=?",

        [id],

        (error)=>{

            if(error){

                console.log(error);

                res.send("Error eliminando historial");

            }

            else{

                // ELIMINAR RELACION AUTOR

                conexion.query(

                    "DELETE FROM referencia_autor WHERE id_referencia=?",

                    [id],

                    (error2)=>{

                        if(error2){

                            console.log(error2);

                            res.send("Error eliminando referencia_autor");

                        }

                        else{

                            // ELIMINAR REFERENCIA

                            conexion.query(

                                "DELETE FROM referencias WHERE id_referencia=?",

                                [id],

                                (error3)=>{

                                    if(error3){

                                        console.log(error3);

                                        res.send("Error eliminando referencia");

                                    }

                                    else{

                                        res.send(

                                            "Referencia eliminada"

                                        );

                                    }

                                }

                            );

                        }

                    }

                );

            }

        }

    );

});



// =========================
// HISTORIAL
// =========================

app.post("/historial", (req,res)=>{

    conexion.query(

        `

        INSERT INTO historial_consultas(

            id_usuario,
            id_referencia,
            formato

        )

        VALUES(?,?,?)

        `,

        [

            req.body.id_usuario,
            req.body.id_referencia,
            req.body.formato

        ],

        (error)=>{

            if(error){

                console.log(error);

            }

            else{

                res.send(

                    "Historial guardado"

                );

            }

        }

    );

});



// =========================
// SERVIDOR
// =========================

app.listen(3000, ()=>{

    console.log(

        "Servidor funcionando"

    );

});