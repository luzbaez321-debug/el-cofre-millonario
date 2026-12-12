document.addEventListener("DOMContentLoaded", function(){

    const btnJugar = document.getElementById("btnJugar");
    const pantallaInicio = document.getElementById("pantallaInicio");
    const pantallaJuego = document.getElementById("pantallaJuego");
    const mensajeResultado = document.getElementById("mensajeResultado");

    const premios = [10000, 20000, 30000, 50000, 100000, 150000, 200000, 500000, "OTRO TICKET"];
    let premiosSeleccionados = [];

    btnJugar.addEventListener("click", function(){
        pantallaInicio.style.display = "none";
        pantallaJuego.style.display = "block";

        premiosSeleccionados = [];
        for(let i = 0; i < 9; i++){
            let aleatorio = Math.floor(Math.random() * premios.length);
            premiosSeleccionados.push(premios[aleatorio]);
        }
    })

    document.querySelectorAll(".cofre").forEach((cofre) => {
        cofre.addEventListener("click", function(){
            let pos = this.dataset.posicion;
            this.innerHTML = `<span style="font‑size:14px; font‑weight:bold; color:white;">${premiosSeleccionados[pos]}</span>`;

            let contador = {};
            premiosSeleccionados.forEach(p => {
                contador[p] = (contador[p] || 0) + 1;
            })
            let ganador = false;
            let valorPremio = "";
            for(let clave in contador){
                if(contador[clave] >= 3){
                    ganador = true;
                    valorPremio = clave;
                }
            }
            if(ganador){
                mensajeResultado.innerHTML = `🎉 FELICIDADES GANASTE ${valorPremio} 🎉`;
            }else{
                mensajeResultado.innerHTML = `😞 LO SIENTO, SIN PREMIO, SUERTE PARA LA PRÓXIMA`;
            }
        })
    })

})
