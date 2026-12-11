const urlParams = new URLSearchParams(window.location.search);
const codigoTicket = urlParams.get('ticket');
console.log("Código recibido desde la URL:", codigoTicket);

const db = firebase.firestore();

if (!codigoTicket) {
    document.getElementById("mensaje").innerText = "❌ Falta el código del ticket";
} else {
    db.collection("tickets").where("codigoTicket", "==", codigoTicket).get()
    .then((querySnapshot) => {
        console.log("Resultado consulta:", querySnapshot.empty, querySnapshot.size);
        if (querySnapshot.empty) {
            document.getElementById("mensaje").innerText = "❌ Este ticket NO EXISTE";
        } else {
            querySnapshot.forEach((doc) => {
                const ticket = doc.data();
                console.log("Datos del ticket:", ticket);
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
        console.log("ERROR FIREBASE:", error);
    });
}
