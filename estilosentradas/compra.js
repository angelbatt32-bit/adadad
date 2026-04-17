// Precios de grada
const gradasPorCarrera = {
    "Bahrein": [
        { nombre: "Main Grandstand", precio: 150 },
        { nombre: "Oasis Grandstand", precio: 100 },
        { nombre: "Victory Grandstand", precio: 80 }
    ],
    "Barcelona": [
        { nombre: "Grada Principal (Recta)", precio: 180 },
        { nombre: "Grada J (Final de Recta)", precio: 130 },
        { nombre: "Grada Pelouse (General)", precio: 60 }
    ],
    "Paises Bajos": [
        { nombre: "Tarzan-bocht (Curva 1)", precio: 220 },
        { nombre: "Arena Grandstand", precio: 160 },
        { nombre: "Eastside Grandstand", precio: 110 }
    ],
    "Austria": [
        { nombre: "Red Bull Grandstand", precio: 170 },
        { nombre: "Steiermark Grandstand", precio: 140 },
        { nombre: "General Admission", precio: 70 }
    ],
    "Austin": [
        { nombre: "Main Grandstand (Subida T1)", precio: 250 },
        { nombre: "Turn 12 (Zona Técnica)", precio: 150 },
        { nombre: "General Admission", precio: 95 }
    ],
    "Arabia Saudi": [
        { nombre: "Main Grandstand", precio: 200 },
        { nombre: "Central Grandstand", precio: 130 },
        { nombre: "General Admission", precio: 85 }
    ],
    "Abu Dhabi": [
        { nombre: "North Grandstand (Horquilla)", precio: 280 },
        { nombre: "West Grandstand", precio: 210 },
        { nombre: "Marina Grandstand", precio: 160 }
    ]
};

const modal = document.getElementById("modalVenta");
const btnAbrir = document.getElementById("btnAbrirVenta");
const btnCerrar = document.getElementById("btnCerrar");
const form = document.getElementById("ticketForm");
const selectCarrera = document.getElementById("carrera");
const selectGrada = document.getElementById("grada");
const displayPrecio = document.getElementById("precio");

// abrir y cerrar la ventana
btnAbrir.onclick = () => modal.style.display = "block";
btnCerrar.onclick = () => modal.style.display = "none";

// Cerrar si hacen clic fuera
window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
};

// actualiza las gradas segun la carrera
selectCarrera.addEventListener("change", function() {
    
    const carreraTexto = selectCarrera.options[selectCarrera.selectedIndex].text;
    const limpiar = carreraTexto.split(' - ')[0];

    //limpia el menú de gradas
    selectGrada.innerHTML = "";

    // Se Rellena con las nuevas gradas
    if (gradasPorCarrera[limpiar]) { 
        gradasPorCarrera[limpiar].forEach(grada => {
            let nuevaopcion = document.createElement("option");
            nuevaopcion.value = grada.precio;
            nuevaopcion.text = `${grada.nombre} (+ $${grada.precio})`; //muestra el nombre de grada y el precio
            selectGrada.appendChild(nuevaopcion);
        });
    } else {
        let defecto = document.createElement("option");
        defecto.text = "Selecciona una carrera primero";
        selectGrada.appendChild(defecto);
    }
    
    // Cada vez que se cambia la carrera recalcula el precio total
    calcularPrecioTotal();
});

// se calcula el precio total
function calcularPrecioTotal() {
    const precioBase = parseFloat(selectCarrera.value) || 0;
    const dias = parseFloat(document.getElementById("dias").value);
    const preciograda = parseFloat(selectGrada.value) || 0;
    const extraVip = document.getElementById("vip").checked ? 200 : 0;

    // Formula: (Precio Base Carrera * Días) +  Grada + vip
    let total = (precioBase * dias) + preciograda + extraVip;

    displayPrecio.innerText = total.toFixed(2);
}

// escucha cualquier cambio en el formulario para actualizar el precio
form.addEventListener("change", calcularPrecioTotal);

// genera el ticket final
document.getElementById("btnComprar").onclick = function() {
    const carreraFinal = selectCarrera.options[selectCarrera.selectedIndex].text.split(' - ')[0];
    const gradaFinal = selectGrada.options[selectGrada.selectedIndex].text.split(' (+')[0];
    const montoFinal = displayPrecio.innerText;

    // Ocultamos el formulario y mostramos el ticket
    form.style.display = "none";
    document.getElementById("ticketFinal").style.display = "block";

    // Facturacion
    document.getElementById("detalleTicket").innerHTML = `
        <strong>Evento:</strong> ${carreraFinal}<br>
        <strong>Ubicación:</strong> ${gradaFinal}<br>
        <strong>Total Pagado:</strong> $${montoFinal}
    `;
};