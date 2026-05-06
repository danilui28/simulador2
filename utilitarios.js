function recuperaraTexto(idComponente){
    let componente;
    let valorIngresado;
    componente=document.getElementById(idComponente);
    valorIngresado=componente.value;
    return valorIngresado;
    }
    
    function recuperarInt(idComponente){
        let valorCaja=recuperaraTexto(idComponente);
        let valorEntero=parseInt(valorCaja);
        return valorEntero;
    }
    function recuperarFloat(idComponente){
        let valorCaja=recuperaraTexto(idComponente);
        let valorFlotante=parseFloat(valorCaja);
        return valorFlotante;
    }
    function mostrarTexto(idComponente,mensaje){
        let componente;
        componente=document.getElementById(idComponente);
        componente.innerText=mensaje;
    }
    function mostrarTextoEnCaja(idComponente,mensaje){
        let componente;
        componente=document.getElementById(idComponente);
        componente.value=mensaje;
    }
    
    function mostrarImagen(idComponente,rutaImagen){
        let componente;
        componente=document.getElementById(idComponente);
        componente.src = rutaImagen;
    
    }

function calcularDisponible(ingresos,egresos){
    let Disponible
    Disponible = ingresos - egresos
    if (Disponible < 0) {
        Disponible = 0
    }
    return Disponible
}

function calcularCapacidadPago(disponible){
    let Capacidad
    Capacidad = disponible*0.50
    return Capacidad
}

function calcularInteresesSimple(plazoAnios,monto,tasa){
    let ValorInteres
    ValorInteres = plazoAnios*monto*(tasa/100)
    return ValorInteres
}

function calcularTotalPagar(monto,ValorInteres){
    let Total
    Total = monto+ValorInteres+100
    return Total
}

function calcularCuotaMensual(totalPagar,plazoAnios){
    let Cuota
    Cuota = totalPagar/(plazoAnios*12)
    return Cuota
}

function aprobarCredito(Capacidad,Cuota){
    let Credito
    if (Capacidad >= Cuota){
        Credito = true;
    } else if (Capacidad < Cuota){
        Credito = false;
    }
    return Credito
}
