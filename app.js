// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación.  
// Aquí deberás desarrollar la lógica para resolver el problema.
// Lista para guardar los nombres
let amigos = [];

// Función para añadir un amigo
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, ingrese un nombre válido.");
        return;
    }

    // Evitar nombres repetidos (ignorando mayúsculas/minúsculas)
    if (amigos.some(a => a.toLowerCase() === nombre.toLowerCase())) {
        alert("Ese nombre ya está en la lista.");
        input.value = "";
        return;
    }

    amigos.push(nombre);
    input.value = "";
    mostrarLista();
}

// Función para mostrar los amigos en la lista HTML
function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Debe añadir al menos un nombre para sortear.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSecreto}</strong> 🎉</li>`;

    // 🔹 Limpiar la lista y el arreglo para empezar de nuevo
    amigos = [];
    document.getElementById("listaAmigos").innerHTML = "";
}
