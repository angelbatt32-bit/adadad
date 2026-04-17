function validarLogin() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const errorMsg = document.getElementById("error-msg");

    // Credenciales básicas
    const usuarioCorrecto = "admin"; 
    const passCorrecta = "f12026"; 

    if (user === usuarioCorrecto && pass === passCorrecta) {
        // Si es correcto, ocultamos el login y mostramos el contenido
        document.getElementById("login-screen").style.display = "none";
        document.getElementById("main-content").style.display = "block";
        
        // Guardar en el navegador que ya inició sesión 
        sessionStorage.setItem("logueado", "true");
    } else {
        errorMsg.innerText = "Usuario o contraseña incorrectos ❌";
    }
}

// Al cargar la página se comprobará si ya estaba logueado
window.onload = function() {
    if (sessionStorage.getItem("logueado") === "true") {
        document.getElementById("login-screen").style.display = "none";
        document.getElementById("main-content").style.display = "block";
    }
}

document.addEventListener("keypress", (e) => {
    if (e.key === "Enter") validarLogin();
});