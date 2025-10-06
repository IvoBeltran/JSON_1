const boton = document.getElementById ('boton');

boton.addEventListener('click' , () => {
// usamos fetch para pedir el archivo perfil.json
fetch("perfil.json")


// cuando el archivo llega lo comertimos a un objeto con respose.json()
.then(Response => Response.json())


//cuando los datos estan listo , ejecutamos el siguente bloque 
.then(data =>{
    console.log ("Llegaron los datos con exito");


// mostramos la informacion del JSON en la consola 

console.log("nombre:",  data.nombre);
console.log("edad;", data.edad);
console.log("Profesion:" , data.profesion);


// podemos incluso usarlo para mostrar un mensaje personalizado 


console.log(`Hola ${data.nombre}, ¡Bienvenida al sistema!`);
})


// si algo sale mal, mostrar el error

.catch(error =>{
    console.error("X error al cargar el JSON" , error);
});

})
