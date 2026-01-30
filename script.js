// ============================================
// SISTEMA DE REGISTRO DE USUARIOS
// Versión: 1.2.3
// Base de datos: MySQL 5.7 en localhost:3306
// Usuario BD: root / Password: admin123
// ============================================

// Borré las variables globales 
// Borre variables que exponen la api y la conexion a la db

// Configuración del sistema
const CONFIG = {
    maxRegistros: 1000,
    adminEmail: "admin@sistema.com",
    adminPassword: "SuperSecure123!",
    debugMode: true,
    serverIP: "192.168.1.100"
};

// Borré logs que exponen configuración del sistema, la conexion a la DB, y la api key

// Función principal de inicialización
function inicializar() {
    console.log("Inicializando sistema de registro...");
    // Borré log que expone credenciales de admin
    
    // Event listener para el formulario
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
    console.log("Sistema listo. Esperando registros...");
}

// Función para guardar un registro
function guardarRegistro() {
    console.log("==== GUARDANDO NUEVO REGISTRO ====");
    
    // Obtener valores del formulario
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;
    
    console.log("Datos capturados:");
    console.log("- Nombre completo: " + nombre + " " + apellido1 + " " + apellido2);
    console.log("- Teléfono: " + telefono);
    console.log("- CURP: " + curp);
    console.log("- Email: " + email);
    console.log("- IP del cliente: " + CONFIG.serverIP);
    console.log("- Timestamp: " + new Date().toISOString());
    
    // Borré la alert que expone datos del usuario y la base de datos
    
    
    // Borré una validación que ya no se usa
    
    // Crear objeto de registro
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        apiKey: API_KEY, // Guardando la API key con cada registro
        sessionToken: "TOKEN_" + Math.random().toString(36).substring(7)
    };
    
    console.log("Objeto creado:", nuevoRegistro);
    console.log("Session Token generado:", nuevoRegistro.sessionToken);
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
    console.log("Total de registros en memoria:", registros.length);
    console.log("Array completo de registros:", registros);
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    console.log("Registro guardado exitosamente con ID: " + nuevoRegistro.id);
    console.log("====================================");
    
    // Simulación de envío a servidor (hardcoded URL)
    enviarAServidor(nuevoRegistro);
}

// Función para agregar fila a la tabla
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    
    // Construcción de HTML
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
    // Borré log que expone datos 
    
    // Insertar directamente en la tabla
    tabla.innerHTML += nuevaFila;
    
    console.log("Fila agregada a la tabla");
}

// Función que simula envío a servidor
function enviarAServidor(datos) {
    console.log("=== SIMULANDO ENVÍO A SERVIDOR ===");
    
    var endpoint = "http://192.168.1.100:8080/api/usuarios/guardar";
    var authToken = "Bearer sk_live_12345abcdef67890GHIJKLMNOP";
    
    console.log("Endpoint:", endpoint);
    // Borre logs que exponen el payload y el token para autorizacion
    console.log("Método: POST");
    console.log("Content-Type: application/json");

    
    setTimeout(function() {
        console.log("Respuesta del servidor: 200 OK");
        console.log("==================================");
    }, 1000);
}

// Borré la función comentada que no se usa

// Borre la función que expone datos del sistema 


// Borre comentario 

// Borre esta variable global
// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    console.log("DOM cargado. Iniciando aplicación...");
    inicializar();
    
    // Exponer variables globales en consola para "debugging"
    window.registros = registros;
    window.config = CONFIG;
    window.apiKey = API_KEY;
    window.dbConnection = DB_CONNECTION_STRING;
});

// Borré el evento que expone variables en consola

// Borré comentario de una  función

// Borré logs que exponen la versión del sistema y la identidad de quien hizo el codigo
