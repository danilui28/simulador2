
  let clientes = [
  {
    cedula: "1712345678",
    nombre: "Juan",
    apellido: "Pérez",
    ingresos: 1200,
    egresos: 500,
    email: "juanperez2008@gmail.com",
    telefono: "0998762023"
  },
  {
    cedula: "1723456789",
    nombre: "María",
    apellido: "Gómez",
    ingresos: 1500,
    egresos: 600,
    email: "mariagomez20@gmail.com",
    telefono: "0987731980"
  },
  {
    cedula: "1734567890",
    nombre: "Carlos",
    apellido: "Ramírez",
    ingresos: 900,
    egresos: 350,
    email: "CarlitosRam18@gmail.com",
    telefono: "0967893344"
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
  let MontoMaximo = 1000;

  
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

  let componente5 = document.getElementById("seccionCompleta");
  let listaClass5 = componente5.classList;
  listaClass5.remove("activa");

  let componente6 = document.getElementById("creditosVIP");
  let listaClass6 = componente6.classList;
  listaClass6.remove("activa");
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
    mostrarTexto("mensajeMonto","Tasa configurada correctamente: "+tasa+"%")  
      tasaInteres = tasa;
  } else {
    mostrarTexto("mensajeMonto","La tasa debe estar entre 10% y 20%")
  }
}

function guardarMaximo(){
  let montoMax = recuperarFloat("montoMaximo");
  if(montoMax>=1000 && montoMax<=10000){
    mostrarTexto("mensajeTasa","El monto ha sido configurado correctamente: "+montoMax)  
      MontoMaximo = montoMax;
  } else {
    mostrarTexto("mensajeTasa","El monto debe ser inferior a 10000")
    mostrarTextoEnCaja("montoMaximo", "")
  }
}

function guardarCliente(){
  let txtcedula = recuperaraTexto("txtCedula")
  let txtnombre = recuperaraTexto("txtNombre")
  let txtapellido = recuperaraTexto("txtApellido")
  let txtingresos = recuperarInt("txtIngresos")
  let txtegresos = recuperarInt("txtEgresos")
  let txtemail = recuperaraTexto("txtEmail")
  let txttelefono = recuperaraTexto("txtTelefono")

  if (txtcedula == "") {
    alert("La cédula es obligatoria");
    return;
  }

  if (txtcedula.length != 10) {
  alert("La cédula debe tener 10 dígitos");
  return;
  }

  if (isNaN(txtcedula)) {
  alert("La cédula solo debe contener números");
  return;
  }

  if (txtnombre == "") {
    alert("El nombre es obligatorio");
    return;
  }

  if (txtapellido == "") {
    alert("El apellido es obligatorio");
    return;
  }

  if (txtingresos <= 0 || isNaN(txtingresos)) {
    alert("Los ingresos deben ser mayores a 0");
    return;
  }
  if (txtegresos < 0 || isNaN(txtegresos)) {
    alert("Los egresos no pueden ser negativos");
    return;
  }

  if (txtegresos > txtingresos) {
    alert("Los egresos no pueden ser mayores que los ingresos");
    return;
  }

    if (txttelefono == "") {
    alert("El telefono es obligatorio");
    return;
  }

  if (txttelefono.length != 10) {
  alert("El telefono debe tener 10 dígitos");
  return;
  }

  if (isNaN(txttelefono)) {
  alert("El telefono solo debe contener números");
  return;
  }


  let clienteExistente = buscarCliente(txtcedula)

  if (clienteExistente == null){

    let cliente = {
      cedula: txtcedula,
      nombre: txtnombre,
      apellido: txtapellido,
      ingresos: txtingresos,
      egresos: txtegresos,
      email: txtemail,
      telefono: txttelefono
    }
    clientes.push(cliente);

  } else {

    clienteExistente.nombre = txtnombre 
    clienteExistente.apellido = txtapellido 
    clienteExistente.ingresos = txtingresos 
    clienteExistente.egresos = txtegresos
    clienteExistente.email = txtemail
    clienteExistente.telefono = txttelefono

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
    contenidoTabla += "<td>"+elementosCliente.email+"</td>";
    contenidoTabla += "<td>"+elementosCliente.telefono+"</td>";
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
    mostrarTextoEnCaja("txtEmail", cliente.email)
    mostrarTextoEnCaja("txtTelefono", cliente.telefono)
  }
}

function limpiar() { 
  mostrarTextoEnCaja("txtCedula", "") 
  mostrarTextoEnCaja("txtNombre", "") 
  mostrarTextoEnCaja("txtApellido", "") 
  mostrarTextoEnCaja("txtIngresos", "") 
  mostrarTextoEnCaja("txtEgresos", "")
  mostrarTextoEnCaja("txtEmail", "")
  mostrarTextoEnCaja("txtTelefono", "")
  mostrarTextoEnCaja("montoCredito", "")
  mostrarTextoEnCaja("plazoCredito", "")
}

function buscarClienteCredito(){
  let cedula = recuperaraTexto("buscarCedulaCredito");
  let clienteExistente = buscarCliente(cedula);

    if (cedula == "") {
    alert("La cédula es obligatoria");
    return;
  }

  if (cedula.length != 10) {
  alert("La cédula debe tener 10 dígitos");
  return;
  }

  if (isNaN(cedula)) {
  alert("La cédula solo debe contener números");
  return;
  }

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

function buscarCreditosVIP(){
  let creditosVIPEncontrados = [];
  for(let i = 0; i < creditos.length; i++){
      let elementoCredito = creditos[i];
      if(elementoCredito.monto >= 5000){
        creditosVIPEncontrados.push(elementoCredito);
    }
  }
  return creditosVIPEncontrados;
}

function pintarCreditosVIP(creditosVIP){
  let contenidoTabla = "";
  let cmpTabla = document.getElementById("tablaCreditosVIP");

  for(let i = 0; i < creditosVIP.length; i++){

    let elementoCredito = creditosVIP[i];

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

function mostrarCreditosVIP(){
  let creditosVIP = buscarCreditosVIP();
  pintarCreditosVIP(creditosVIP);
}
