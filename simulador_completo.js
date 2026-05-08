
  let clientes = [
  {
    cedula: "1712345678",
    nombre: "Juan",
    apellido: "Pérez",
    ingresos: 1200,
    egresos: 500
  },
  {
    cedula: "1723456789",
    nombre: "María",
    apellido: "Gómez",
    ingresos: 1500,
    egresos: 600
  },
  {
    cedula: "1734567890",
    nombre: "Carlos",
    apellido: "Ramírez",
    ingresos: 900,
    egresos: 350
  }
  ];
  let creditos = [
      {
    cedula: "1712345678",
    nombre: "Juan",
    apellido: "Pérez",
    monto: 3000,
    tasa: 15,
    plazo: 12,
    cuota: 287.50
  },
  {
    cedula: "1723456789",
    nombre: "María",
    apellido: "Gómez",
    monto: 5000,
    tasa: 14,
    plazo: 24,
    cuota: 237.50
  },
  {
    cedula: "1734567890",
    nombre: "Carlos",
    apellido: "Ramírez",
    monto: 1500,
    tasa: 16,
    plazo: 6,
    cuota: 290.00
  }
  ];

  let tasaInteres = 15;
  let clienteSeleccionado = null;
  let cuotaCalculada = 0;
  let montoCalculado = 0;
  let plazoCalculado = 0;
  let creditoAprobado = false;

  
//Para recuperar o mostrar información usar los métodos de la clase utilitarios, puede agregar métodos adicionales en utilitarios
function ocultarSecciones(){
  let componente = document.getElementById("parametros");
  let listaClass = componente.classList;
  listaClass.remove("activa");

  let componente2 = document.getElementById("clientes");
  let listaClass2 = componente2.classList;
  listaClass2.remove("activa");

  let componente3 = document.getElementById("credito");
  let listaClass3 = componente3.classList;
  listaClass3.remove("activa");

  let componente4 = document.getElementById("listaCreditos");
  let listaClass4 = componente4.classList;
  listaClass4.remove("activa");
}

function mostrarSeccion(id){
  ocultarSecciones();

  let componente = document.getElementById(id);
  let listaClass = componente.classList;
  listaClass.add("activa");
}

function guardarTasa(){
  let tasa = recuperarFloat("tasaInteres");
  if(tasa>=10 && tasa<=20){
    mostrarTexto("mensajeTasa","Tasa configurada correctamente: "+tasa+"%")  
      tasaInteres = tasa;
  } else {
    mostrarTexto("mensajeTasa","La tasa debe estar entre 10% y 20%")
  }
}

function guardarCliente(){
  let txtcedula = recuperaraTexto("txtCedula")
  let txtnombre = recuperaraTexto("txtNombre")
  let txtapellido = recuperaraTexto("txtApellido")
  let txtingresos = recuperarInt("txtIngresos")
  let txtegresos = recuperarInt("txtEgresos")

  let clienteExistente = buscarCliente(txtcedula)

  if (clienteExistente == null){

    let cliente = {
      cedula: txtcedula,
      nombre: txtnombre,
      apellido: txtapellido,
      ingresos: txtingresos,
      egresos: txtegresos

    }
    clientes.push(cliente);

  } else {

    clienteExistente.nombre = txtnombre 
    clienteExistente.apellido = txtapellido 
    clienteExistente.ingresos = txtingresos 
    clienteExistente.egresos = txtegresos

    clienteSeleccionado = null

  }

  pintarClientes()
  limpiar()
}

function pintarClientes(){
    let elementosCliente;
    let contenidoTabla = "";
    let cmpTabla = document.getElementById("tablaClientes");

    for(let i = 0; i < clientes.length; i++){
    elementosCliente = clientes[i]
    contenidoTabla += "<tr>";
    contenidoTabla += "<td>"+elementosCliente.cedula+"</td>";
    contenidoTabla += "<td>"+elementosCliente.nombre+"</td>";
    contenidoTabla += "<td>"+elementosCliente.apellido+"</td>";
    contenidoTabla += "<td>"+elementosCliente.ingresos+"</td>";
    contenidoTabla += "<td>"+elementosCliente.egresos+"</td>";
    contenidoTabla += "<td>";
    contenidoTabla += `<button onclick="seleccionarCliente('`+elementosCliente.cedula+`')">Actualizar</button>`;
    contenidoTabla += "<button>Eliminar</button>";
    contenidoTabla += "</td></tr>";
    }
    cmpTabla.innerHTML = contenidoTabla
}

function buscarCliente(cedula){
  for(let i = 0; i < clientes.length; i++){
    if(clientes[i].cedula == cedula){
      return clientes[i];
    }
  }
  return null;
}

function seleccionarCliente(cedula) {
  let cliente = buscarCliente(cedula)
  
  clienteSeleccionado = cliente
  
  if (cliente !== null) {
    mostrarTextoEnCaja("txtCedula", cliente.cedula)
    mostrarTextoEnCaja("txtNombre", cliente.nombre)
    mostrarTextoEnCaja("txtApellido", cliente.apellido)
    mostrarTextoEnCaja("txtIngresos", cliente.ingresos)
    mostrarTextoEnCaja("txtEgresos", cliente.egresos)
  }
}

function limpiar() { 
  mostrarTextoEnCaja("txtCedula", "") 
  mostrarTextoEnCaja("txtNombre", "") 
  mostrarTextoEnCaja("txtApellido", "") 
  mostrarTextoEnCaja("txtIngresos", "") 
  mostrarTextoEnCaja("txtEgresos", "")
  mostrarTextoEnCaja("montoCredito", "")
  mostrarTextoEnCaja("plazoCredito", "")
}

function buscarClienteCredito(){
  let cedula = recuperaraTexto("buscarCedulaCredito");
  let clienteExistente = buscarCliente(cedula);

  let cmpTabla = document.getElementById("datosClienteCredito");

  if (clienteExistente !== null){

    clienteSeleccionado = clienteExistente;

    let contenidoTabla = "";

    contenidoTabla += "<h3>Datos del Cliente</h3>";
    contenidoTabla += "<p><strong>Cédula: </strong>"+clienteExistente.cedula+"</p>";
    contenidoTabla += "<p><strong>Nombre: </strong>"+clienteExistente.nombre+"</p>";
    contenidoTabla += "<p><strong>Apellido: </strong>"+clienteExistente.apellido+"</p>";
    contenidoTabla += "<p><strong>Ingresos: </strong>"+clienteExistente.ingresos+"</p>";
    contenidoTabla += "<p><strong>Egresos: </strong>"+clienteExistente.egresos+"</p>";

    cmpTabla.innerHTML = contenidoTabla;

  } else {
    alert("El cliente no fue encontrado");
  }
}

function calcularCredito(){
  if (!clienteSeleccionado){
    alert("Primero busca un cliente");
    return;
  }
  let elementosCliente;
  let contenidoTabla = "";
  let cmpTabla = document.getElementById("resultadoCredito");
  let asignar = document.getElementById("btnAsignarCredito");

  let ingresos = clienteSeleccionado.ingresos;
  let egresos = clienteSeleccionado.egresos;

  let monto = parseFloat(document.getElementById("montoCredito").value);
  let plazo = parseFloat(document.getElementById("plazoCredito").value);
  let tasa = parseFloat(document.getElementById("tasaInteres").value);

  let disponible = calcularDisponible(ingresos, egresos);
  let capacidad = calcularCapacidadPago(disponible);
  let interes = calcularInteresesSimple(plazo, monto, tasa);
  let total = calcularTotalPagar(monto, interes);
  let cuota = calcularCuotaMensual(total, plazo);
  let aprobado = aprobarCredito(capacidad, cuota);

  montoCalculado = monto;
  plazoCalculado = plazo;
  cuotaCalculada = cuota;
  creditoAprobado = aprobado;

    if (aprobado) {
        cmpTabla.className = "aprobado";
        asignar.disabled = false;

    } else {
        cmpTabla.className = "rechazado";
        asignar.disabled = true;
    }

    contenidoTabla += "<p>Capacidad de pago: "+capacidad.toFixed(2)+"</p><br>";
    contenidoTabla += "<p>Total a pagar: "+total.toFixed(2)+"</p><br>";
    contenidoTabla += "<p>Cuota mensual: "+cuota.toFixed(2)+"</p><br>";
    contenidoTabla += "<p>Resultado: "+(aprobado ? "APROBADO" : "RECHAZADO")+"</p><br>";
    cmpTabla.innerHTML = contenidoTabla
  }

function solicitarCredito(){
  if (!clienteSeleccionado){
    alert("Primero busca un cliente");
    return;
  }
  let credito = {
    cedula: clienteSeleccionado.cedula,
    nombre: clienteSeleccionado.nombre,
    apellido: clienteSeleccionado.apellido,
    monto: montoCalculado,
    tasa: tasaInteres,
    plazo: plazoCalculado,
    cuota: cuotaCalculada
  }
  creditos.push(credito);
}

function buscarCreditos(cedula){
  let creditosEncontrados = [];
  for(let i = 0; i < creditos.length; i++){
    if(creditos[i].cedula == cedula){
      let elementoCredito = creditos[i];
      if(elementoCredito.cedula == cedula){
        creditosEncontrados.push(elementoCredito);
      }
    }
  }
  return creditosEncontrados;
}

function pintarCreditos(creditosCliente){
  let contenidoTabla = "";
  let cmpTabla = document.getElementById("tablaCreditos");

  for(let i = 0; i < creditosCliente.length; i++){

    let elementoCredito = creditosCliente[i];

    contenidoTabla += "<tr>";
    contenidoTabla += "<td>"+elementoCredito.cedula+"</td>";
    contenidoTabla += "<td>"+elementoCredito.nombre+"</td>";
    contenidoTabla += "<td>"+elementoCredito.apellido+"</td>";
    contenidoTabla += "<td>"+elementoCredito.monto+"</td>";
    contenidoTabla += "<td>"+elementoCredito.tasa+"%"+"</td>";
    contenidoTabla += "<td>"+elementoCredito.plazo+" meses"+"</td>";
    contenidoTabla += "<td>"+elementoCredito.cuota.toFixed(2)+"</td>";
    contenidoTabla += "<td>";
    contenidoTabla += "<button>Eliminar</button>";
    contenidoTabla += "</td></tr>";
    }
    cmpTabla.innerHTML = contenidoTabla
  }

function buscarCreditosCliente(){
  let cedula = recuperaraTexto("buscarCedulaListado");
  let creditosCliente = buscarCreditos(cedula);
  pintarCreditos(creditosCliente);
}