const urlParams = new URLSearchParams(window.location.search);
const codigoTicket = urlParams.get('ticket');
const db = firebase.firestore();

let ticketData = null;

if (!codigoTicket) {
    document.getElementById("mensaje").innerText = "❌ Falta el código del ticket";
} else {
    db.collection("tickets").where("codigoTicket", "==", codigoTicket).get()
    .then((querySnapshot) => {
        if (querySnapshot.empty) {
            document.getElementById("mensaje").innerText = "❌ Este ticket NO EXISTE";
        } else {
            querySnapshot.forEach((doc) => {
                ticketData = doc.data();
                if (ticketData.yaJugado === true) {
                    document.getElementById("mensaje").innerText = "⚠️ Este ticket ya fue utilizado";
                } else {
                    document.getElementById("mensaje").innerText = "✅ ¡Bienvenida! Ya puedes jugar 🎁";
                    iniciarJuego();
                }
            });
        }
    })
    .catch((error) => {
        document.getElementById("mensaje").innerText = "❌ Error al conectar con la base de datos";
        console.log("ERROR FIREBASE:", error);
    });
}

function iniciarJuego(){
    const premios = ["10000", "20000", "30000", "50000", "100000", "150000", "200000", "500000", "SORTEO"];
    const cartas = document.querySelectorAll(".flip-card");
    
    cartas.forEach((carta, index) => {
        carta.querySelector(".flip-card-back").innerText = premios[index];
        carta.onclick = function(){
            carta.classList.add("girar");
            setTimeout(()=>{
                verificarGanador();
            }, 600);
        }
    })
}

function verificarGanador(){
    const cartasAbiertas = document.querySelectorAll(".girar .flip-card-back");
    const valores = Array.from(cartasAbiertas).map(c => c.innerText);
    const conteo = {};
    valores.forEach(v => conteo[v] = (conteo[v] || 0) + 1);
    
    for(const valor in conteo){
        if(conteo[valor] >= 3){
            document.getElementById("mensaje").innerText = `🎉 ¡FELICIDADES! GANASTE ${valor} GS`;
            return;
        }
    }
    document.getElementById("mensaje").innerText = "😞 Sin premio, suerte para la próxima";
}
