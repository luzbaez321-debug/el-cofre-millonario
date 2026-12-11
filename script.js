// Obtener el ticket desde la URL
const urlParams = new URLSearchParams(window.location.search);
const codigoTicket = urlParams.get('ticket');

const db = firebase.firestore();

if (!codigoTicket) {
    document.getElementById("mensaje").innerText = "❌ Falta el código del ticket";
} else {
    db.collection("tickets").where("codigoTicket", "==", codigoTicket).get()
    .then((querySnapshot) => {
        if (querySnapshot.empty) {
            document.getElementById("mensaje").innerText = "❌ Este ticket NO EXISTE";
        } else {
            querySnapshot.forEach((doc) => {
                const ticket = doc.data();
                if(ticket.yaJugado === true){
                    document.getElementById("mensaje").innerText = "⚠️ Este ticket ya fue utilizado";
                }else{
                    document.getElementById("mensaje").innerText = "✅ ¡Bienvenida! Ya puedes jugar 🎁";
                }
            });
        }
    })
    .catch((error) => {
        document.getElementById("mensaje").innerText = "❌ Error al conectar con la base de datos";
        console.log(error);
    });
}
