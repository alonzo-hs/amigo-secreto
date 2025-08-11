// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
const listaAmigos = [];
const inputAmigo = document.getElementById("amigo");
const ulListaAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");


function agregarAmigo(){
if(inputAmigo.value){
    alert("ingresaste un amigo correctamente ");
} else{
    alert("ingresa un amigo ")
};

    listaAmigos.push(inputAmigo.value);
    ulListaAmigos.innerHTML += `<li>${inputAmigo.value} </li>`;
};
function sortearAmigo(){
const randon = Math.floor(Math.random() * listaAmigos.length);
const amigoSecreto = listaAmigos[randon];
ulResultado.innerHTML = `<li>El amigo secreto es : ${amigoSecreto} </li>`;
};