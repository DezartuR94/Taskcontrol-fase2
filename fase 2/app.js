const validUser = "arturo";
const validPassword = "12345";

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginMessage = document.getElementById("loginMessage");
const mainContent = document.getElementById("mainContent");
const loginSection = document.getElementById("loginSection");
const registeredUser = document.getElementById("registeredUser");

const taskForm = document.getElementById("taskForm");
const taskMessage = document.getElementById("taskMessage");
const taskTableBody = document.getElementById("taskTableBody");

const filterStatus = document.getElementById("filterStatus");
const editTaskId = document.getElementById("editTaskId");
const editTaskTitle = document.getElementById("editTaskTitle");
const editTaskDescription = document.getElementById("editTaskDescription");
const editStartDate = document.getElementById("editStartDate");
const editClientName = document.getElementById("editClientName");
const editProjectId = document.getElementById("editProjectId");
const editComments = document.getElementById("editComments");
const editStatus = document.getElementById("editStatus");
const newComment = document.getElementById("newComment");
const updateTaskBtn = document.getElementById("updateTaskBtn");
const editMessage = document.getElementById("editMessage");

let selectedRow = null;

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  try {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === validUser && password === validPassword) {
      loginMessage.style.color = "green";
      loginMessage.textContent = "Autenticación correcta.";
      registeredUser.value = username;
      loginSection.classList.add("hidden");
      mainContent.classList.remove("hidden");
    } else {
      loginMessage.style.color = "red";
      loginMessage.textContent = "Usuario o contraseña incorrectos.";
    }
  } catch (error) {
    loginMessage.style.color = "red";
    loginMessage.textContent = "Ocurrió un error durante el inicio de sesión.";
    console.error(error);
  }
});

function limpiarCampos(callback) {
  callback();
}

function obtenerFechaHoraActual() {
  const ahora = new Date();
  return ahora.toLocaleString();
}

function cargarFilaEnSeccionCambios(row) {
  const cells = row.children;

  editTaskId.value = cells[0].textContent;
  editTaskTitle.value = cells[1].textContent;
  editTaskDescription.value = cells[2].textContent;
  editStartDate.value = cells[3].textContent;
  editClientName.value = cells[4].textContent;
  editProjectId.value = cells[5].textContent;
  editComments.value = cells[6].textContent;

  const currentStatus = cells[7].textContent;
  const optionExists = Array.from(editStatus.options).some(
    (option) => option.value === currentStatus,
  );

  if (optionExists) {
    editStatus.value = currentStatus;
  } else {
    editStatus.selectedIndex = 0;
  }

  newComment.value = "";
  selectedRow = row;

  editMessage.style.color = "green";
  editMessage.textContent = "Tarea cargada correctamente para edición.";
}

function agregarEventosFila(row) {
  row.addEventListener("dblclick", function () {
    try {
      cargarFilaEnSeccionCambios(row);
    } catch (error) {
      editMessage.style.color = "red";
      editMessage.textContent = "No se pudieron cargar los datos del ticket.";
      console.error(error);
    }
  });
}

function filtrarTareas() {
  try {
    const filas = taskTableBody.querySelectorAll("tr");
    const selectedFilter = filterStatus.value;

    filas.forEach((fila) => {
      const estatus = fila.children[7].textContent;

      if (selectedFilter === "Todos" || estatus === selectedFilter) {
        fila.style.display = "";
      } else {
        fila.style.display = "none";
      }
    });
  } catch (error) {
    console.error("Error al filtrar tareas:", error);
  }
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  try {
    const taskId = document.getElementById("taskId").value.trim();
    const taskTitle = document.getElementById("taskTitle").value.trim();
    const taskDescription = document
      .getElementById("taskDescription")
      .value.trim();
    const startDate = document.getElementById("startDate").value;
    const clientName = document.getElementById("clientName").value.trim();
    const projectId = document.getElementById("projectId").value.trim();
    const comments = document.getElementById("comments").value.trim();
    const status = document.getElementById("status").value;

    if (
      taskId === "" ||
      taskTitle === "" ||
      taskDescription === "" ||
      startDate === "" ||
      clientName === "" ||
      projectId === "" ||
      comments === ""
    ) {
      taskMessage.style.color = "red";
      taskMessage.textContent = "Todos los campos deben estar llenos.";
      return;
    }

    if (isNaN(taskId) || isNaN(projectId)) {
      taskMessage.style.color = "red";
      taskMessage.textContent =
        "El código de tarea y el ID del proyecto deben ser numéricos.";
      return;
    }

    const existingRows = Array.from(taskTableBody.querySelectorAll("tr"));
    const duplicated = existingRows.some(
      (row) => row.children[0].textContent === taskId,
    );

    if (duplicated) {
      taskMessage.style.color = "red";
      taskMessage.textContent = "Ya existe una tarea con ese ID.";
      return;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${taskId}</td>
      <td>${taskTitle}</td>
      <td>${taskDescription}</td>
      <td>${startDate}</td>
      <td>${clientName}</td>
      <td>${projectId}</td>
      <td>${comments}</td>
      <td>${status}</td>
    `;

    taskTableBody.appendChild(row);
    agregarEventosFila(row);

    taskMessage.style.color = "green";
    taskMessage.textContent = "Tarea registrada correctamente.";

    limpiarCampos(function () {
      document.getElementById("taskId").value = "";
      document.getElementById("taskTitle").value = "";
      document.getElementById("taskDescription").value = "";
      document.getElementById("startDate").value = "";
      document.getElementById("clientName").value = "";
      document.getElementById("projectId").value = "";
      document.getElementById("comments").value = "";
      document.getElementById("status").value = "Por hacer";
    });

    filtrarTareas();
  } catch (error) {
    taskMessage.style.color = "red";
    taskMessage.textContent = "Ocurrió un error al registrar la tarea.";
    console.error(error);
  }
});

updateTaskBtn.addEventListener("click", function () {
  try {
    if (!selectedRow) {
      editMessage.style.color = "red";
      editMessage.textContent =
        "Primero debes seleccionar una tarea con doble clic.";
      return;
    }

    let comentariosActuales = editComments.value.trim();
    const comentarioNuevo = newComment.value.trim();
    const nuevoEstatus = editStatus.value;

    if (comentarioNuevo !== "") {
      const fecha = obtenerFechaHoraActual();
      const comentarioConFecha = `[${fecha}] ${comentarioNuevo}`;
      comentariosActuales = comentariosActuales
        ? `${comentariosActuales} | ${comentarioConFecha}`
        : comentarioConFecha;
    }

    selectedRow.children[6].textContent = comentariosActuales;
    selectedRow.children[7].textContent = nuevoEstatus;

    editComments.value = comentariosActuales;
    newComment.value = "";

    editMessage.style.color = "green";
    editMessage.textContent = "La tarea se actualizó correctamente.";

    filtrarTareas();
  } catch (error) {
    editMessage.style.color = "red";
    editMessage.textContent = "Ocurrió un error al actualizar la tarea.";
    console.error(error);
  }
});

filterStatus.addEventListener("change", filtrarTareas);
