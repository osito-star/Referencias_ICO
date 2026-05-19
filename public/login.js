document.getElementById("formLogin")

.addEventListener("submit", (e)=>{

    e.preventDefault();



    const datos = {

        username:

        document.getElementById("username").value,

        password:

        document.getElementById("password").value

    };



    fetch("http://localhost:3000/login", {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify(datos)

    })

    .then(response => response.json())

    .then(data => {



        console.log(data);



        // GUARDAR SESION

        localStorage.setItem(

            "id_usuario",

            data.id_usuario

        );



        localStorage.setItem(

            "username",

            data.username

        );



        localStorage.setItem(

            "rol",

            data.rol

        );



        // ADMIN

        if(data.rol == "admin"){

            window.location.href = "index.html";

        }



        // ALUMNO

        else if(data.rol == "alumno"){

            window.location.href = "alumno.html";

        }



        // ERROR

        else{

            alert("Usuario incorrecto");

        }

    });

});

