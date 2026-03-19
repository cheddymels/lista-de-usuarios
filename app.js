function cargarUsuarios(){

fetch("https://jsonplaceholder.typicode.com/users")

.then(function(response){
return response.json();
})

.then(function(data){

let contenedor = document.getElementById("contenedor");

contenedor.innerHTML = "";

// recorrer usuarios
data.forEach(function(usuario){

// crear contenedor individual
let div = document.createElement("div");

div.style.border = "1px solid black";
div.style.margin = "10px";
div.style.padding = "10px";

// contenido
div.innerHTML = `
<strong>${usuario.name}</strong><br>
Email: ${usuario.email}<br>
Ciudad: ${usuario.address.city}<br>
Empresa: ${usuario.company.name}
`;

// agregar al DOM
contenedor.appendChild(div);

});

})

.catch(function(error){
console.log("Error:", error);
});

}