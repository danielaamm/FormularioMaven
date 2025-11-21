const form = document.getElementById("saludoForm");
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const mostarerror = document.querySelector(".mostarerror");
    const elementos = form.querySelectorAll(".campoObligatorio");
    for (let el of elementos) {
        if (el.value.trim() === "") {
            mostarerror.innerHTML = "<p>Faltan llenar campos</p>";
            return;
        }
    }
    mostarerror.innerHTML = "";
    const datos = {
        nombre: document.getElementById("nombre").value,
        apellidoPaterno: document.getElementById("apellidoPaterno").value,
        apellidoMaterno: document.getElementById("apellidoMaterno").value,
        email: document.getElementById("email").value
    };

    const respuesta = await fetch("/saludo", {
        method: 'POST',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos)
    });

    const json = await respuesta.json();
    document.getElementById("respuesta").textContent = json.mensaje;
});
