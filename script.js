// Obtener el código del ticket desde la URL
const urlParams = new URLSearchParams(window.location.search);
const codigoTicket = urlParams.get('ticket');

const mensaje = document.getElementById('mensaje');

if (!codigoTicket) {
    mensaje.innerHTML = "⚠️ Falta el código de tu ticket, pide tu enlace a la administradora!";
} else {
    iniciarJuego(codigoTicket);
}

async function iniciarJuego(codigo) {
    const db = firebase.firestore();
    const refTicket = db.collection("tickets").where("codigoTicket", "==", codigo);
    const snapshot = await refTicket.get();

    if (snapshot.empty) {
        mensaje.innerHTML = "❌ Este ticket NO EXISTE";
        return;
    }

    let ticketData;
    let ticketId;
    snapshot.forEach(doc => {
        ticketData = doc.data();
        ticketId = doc.id;
    });

    if (!ticketData.disponible) {
        mensaje.innerHTML = "❌ Este ticket NO está disponible";
        return;
    }

    if (ticketData.yaJugado) {
        mensaje.innerHTML = "😔 Ya has jugado este ticket, ¡suerte para la próxima!";
        return;
    }

    // Cargar premios disponibles
    const premiosSnap = await db.collection("configuracionPremios").where("activo", "==", true).get();
    let listaPremios = [];
    premiosSnap.forEach(doc => {
        const p = doc.data();
        for(let i = 0; i < p.cantidadDisponible; i++){
            listaPremios.push(p.valorPremio);
        }
    });

    // Generar los 9 casilleros
    const cajas = document.querySelectorAll(".cofre");
    let valoresCajas = [];

    if(listaPremios.length >= 3){
        // Elegimos un premio ganador al azar
        const premioGanador = listaPremios[Math.floor(Math.random() * listaPremios.length)];
        valoresCajas = [premioGanador, premioGanador, premioGanador];
        // Completamos los 6 restantes con valores aleatorios
        for(let i = 3; i < 9; i++){
            valoresCajas.push(listaPremios[Math.floor(Math.random() * listaPremios.length)]);
        }
        // Mezclamos todo
        valoresCajas.sort(() => Math.random() - 0.5);
    }else{
        // Si no hay premios disponibles, todos pierden
        for(let i = 0; i < 9; i++){
            valoresCajas.push(0);
        }
    }

    // Evento al presionar cada cofre
    cajas.forEach((cofre, indice) => {
        cofre.addEventListener("click", function(){
            const valor = valoresCajas[indice];
            if(valor === 0){
                cofre.innerHTML = "😞 SIN PREMIO";
            }else{
                cofre.innerHTML = "🎁 " + valor + " Gs";
            }
            cofre.style.background = "#ffd700";
            cofre.style.color = "#000";

            // Contamos cuantos valores iguales hay
            const valoresAbiertos = Array.from(cajas).map((c, i) => c.innerHTML);
            const conteo = {};
            valoresAbiertos.forEach(v => conteo[v] = (conteo[v] || 0) + 1);

            for(const clave in conteo){
                if(conteo[clave] >= 3 && clave !== "😞 SIN PREMIO"){
                    mensaje.innerHTML = "🎉 FELICIDADES!!! GANASTE " + clave + "!! Avísale a la administradora con tu código: " + codigo;
                    marcarTicketJugado(ticketId, db);
                    return;
                }
            }

            // Cuando todos estén abiertos y no ganó
            const todosAbiertos = Array.from(cajas).every(c => c.style.background === "rgb(255, 215, 0)");
            if(todosAbiertos){
                mensaje.innerHTML = "😔 No conseguiste 3 iguales, ¡suerte para la próxima!";
                marcarTicketJugado(ticketId, db);
            }
        })
    })
}

async function marcarTicketJugado(idTicket, db){
    await db.collection("tickets").doc(idTicket).update({
        yaJugado: true
    });
}
