import {
  getPacientes, savePacientes,
  getCitas, saveCitas,
  getUsuario, logout
} from "./db.js";

/* USER */
document.getElementById("userName").innerText = getUsuario() || "Doctor";

/* ===== MODAL NOTIFICACIÓN ===== */
function showToast(msg){
  let modal = document.getElementById("modalToast");
  let text = document.getElementById("modalMsg");

  text.innerText = msg;
  modal.classList.add("show");
}

window.cerrarModal = function(){
  document.getElementById("modalToast").classList.remove("show");
}

/* ===== MODAL AGENDA ===== */
window.cerrarAgenda = function(){
  document.getElementById("modalAgenda").classList.remove("show");
}

/* ===== PACIENTES ===== */
window.agregarPaciente = function(){
  let pacientes = getPacientes();

  pacientes.push({
    nombre: nombre.value,
    edad: edad.value,
    motivo: motivo.value
  });

  savePacientes(pacientes);
  mostrarPacientes();
  showToast("Paciente agregado correctamente");
}

function mostrarPacientes(){
  let pacientes = getPacientes();
  listaPacientes.innerHTML="";

  pacientes.forEach((p,i)=>{
    listaPacientes.innerHTML += `
      <li>
        ${p.nombre} - ${p.motivo}
        <button onclick="editarPaciente(${i})">✏️</button>
        <button onclick="eliminarPaciente(${i})" style="background:red;">❌</button>
      </li>
    `;
  });

  pacientesHoy.innerText = pacientes.length;
window.eliminarPaciente = function(i){
  let pacientes = getPacientes();

  pacientes.splice(i,1);

  savePacientes(pacientes);
  mostrarPacientes();
  showToast("Paciente eliminado");
}
}

window.editarPaciente = function(i){
  let pacientes = getPacientes();

  let nuevo = prompt("Nuevo nombre:", pacientes[i].nombre);
  if(nuevo){
    pacientes[i].nombre = nuevo;
    savePacientes(pacientes);
    mostrarPacientes();
    showToast("Paciente actualizado");
  }
}

/* ===== CITAS ===== */
window.crearCita = function(){
  let citas = getCitas();

  citas.push({
    nombre: citaNombre.value,
    fecha: fecha.value,
    estado: estado.value,

    // 🔥 NUEVOS CAMPOS (opcionales)
    sintomas: document.getElementById("sintomas")?.value || "",
    responsable: document.getElementById("responsable")?.value || "",
    telefono: document.getElementById("telefonoResp")?.value || ""
  });

  saveCitas(citas);
  mostrarCitas();
  generarCalendario();
  showToast("Cita creada correctamente");
}

function mostrarCitas(){
  let citas = getCitas();
  listaCitas.innerHTML="";

  let pendientesCount = 0;

  citas.forEach((c,i)=>{
    if(c.estado === "pendiente") pendientesCount++;

    listaCitas.innerHTML += `
      <li>
        ${c.nombre} - ${c.fecha} (${c.estado})
        <button onclick="eliminarCita(${i})">❌</button>
      </li>
    `;
  });

  citasTotal.innerText = citas.length;
  pendientes.innerText = pendientesCount;
}

window.eliminarCita = function(i){
  let citas = getCitas();
  citas.splice(i,1);

  saveCitas(citas);
  mostrarCitas();
  generarCalendario();
  showToast("Cita eliminada");
}

/* ===== CALENDARIO ===== */
function generarCalendario(){
  let citas = getCitas();
  calendario.innerHTML="";

  citas.forEach(c=>{
    let clase = c.estado === "pendiente" ? "pending" : "busy";

    calendario.innerHTML += `
      <div class="day ${clase}" onclick="verDia('${c.fecha}')">
        📅 ${c.fecha}
      </div>
    `;
  });
}

/* ===== VER DÍA (MODAL PRO) ===== */
window.verDia = function(fechaSel){
  let citas = getCitas();
  let delDia = citas.filter(c => c.fecha === fechaSel);

  let contenedor = document.getElementById("agendaContenido");
  let modal = document.getElementById("modalAgenda");

  contenedor.innerHTML = "";

  if(delDia.length === 0){
    contenedor.innerHTML = "<p>No hay citas para este día</p>";
  }else{
    delDia.forEach(c=>{
      contenedor.innerHTML += `
        <div class="agenda-item">
          👤 ${c.nombre}<br>
          📌 Estado: ${c.estado}<br>

          ${c.sintomas ? "🩺 Síntomas: " + c.sintomas + "<br>" : ""}
          ${c.responsable ? "👤 Responsable: " + c.responsable + "<br>" : ""}
          ${c.telefono ? "📞 Tel: " + c.telefono : ""}
        </div>
      `;
    });
  }

  modal.classList.add("show");
}

/* ===== LOGOUT ===== */
window.logout = function(){
  logout();
  window.location.href="login.html";
}

/* ===== INIT ===== */
mostrarPacientes();
mostrarCitas();
generarCalendario();