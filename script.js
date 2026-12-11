document.addEventListener('DOMContentLoaded', async () => {

    const urlParams = new URLSearchParams(window.location.search);
    const codigoTicket = urlParams.get('ticket');
    const mensaje = document.getElementById('mensaje');
    const tarjetas = document.querySelectorAll(".flip‑card");

    if (!codigoTicket) {
        mensaje.innerHTML = "⚠️ Falta el código de tu ticket, pide tu enlace a la administradora!";
        return;
    }

    const db = firebase.firestore();

    const refTicket = db.collection("tickets").where("codigoTicket", "==", codigoTicket);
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

    const premiosSnap = await db.collection("configuracionPremios").where("activo", "==", true).get();
    let listaPremios = [];
    premiosSnap.forEach(doc => {
        const p = doc.data();
        for (let i = 0; i < p.cantidadDisponible; i++) {
            listaPremios.push(p.valorPremio);
        }
    });

    let valoresCajas = [];
    if (listaPremios.length >= 3) {
        const premioGanador = listaPremios[Math.floor(Math.random() * listaPremios.length)];
        valoresCajas = [premioGanador, premioGanador, premioGanador];
        for (let i = 3; i < 9; i++) {
            valoresCajas.push(listaPremios[Math.floor(Math.random() * listaPremios.length)]);
        }
        valoresCajas.sort(() => Math.random() - 0.5);
    } else {
        for (let i = 0; i < 9; i++) {
            valoresCajas.push("SIN PREMIO");
        }
    }

    tarjetas.forEach((tarjeta, indice) => {
        tarjeta.querySelector(".flip‑card‑back").innerText = valoresCajas[indice];

        tarjeta.addEventListener("click", () => {
            if (tarjeta.classList.contains("volteado")) return;
            tarjeta.classList.add("volteado");

            const abiertos = Array.from(tarjetas).map(t => t.classList.contains("volteado") ? t.querySelector(".flip‑card‑back").innerText : "");
            const conteo = {};
            abiertos.forEach(v => conteo[v] = (conteo[v] || 0) + 1);

            for (const clave in conteo) {
                if (conteo[clave] >= 3 && clave !== "SIN PREMIO") {
                    mensaje.innerHTML = "🎉 FELICIDADES!!! GANASTE " + clave + "!! Avísale a la administradora con tu código: " + codigoTicket;
                    marcarTicketJugado(ticketId, db);
                    return;
                }
            }

            const todosAbiertos = Array.from(tarjetas).every(t => t.classList.contains("volteado"));
            if (todosAbiertos) {
                mensaje.innerHTML = "😔 No conseguiste 3 iguales, ¡suerte para la próxima!";
                marcarTicketJugado(ticketId, db);
            }
        })
    })

    async function marcarTicketJugado(idTicket, db) {
        await db.collection("tickets").doc(idTicket).update({
            yaJugado: true
        });
    }

})
