const inputBuscar = document.getElementById('inputBuscar');
const btnBuscar = document.getElementById('btnBuscar');
const contenedor = document.getElementById('contenedor');

const URL_API = 'https://images-api.nasa.gov/search';

// Hacer la búsqueda en la API de la NASA
async function buscarImagenes(consulta) {
    try {
    // Mostrar mensaje de carga
    mostrarMensaje('Buscando imágenes...', 'info');
    
    // Realizar petición a la API
    const respuesta = await fetch(`${URL_API}?q=${consulta}`);
    
    // Verificar si la respuesta es exitosa
    if (!respuesta.ok) {
        throw new Error('Error al conectar con la API');
    }
    
    // Convertir respuesta a JSON
    const datos = await respuesta.json();
    
    // Extraer los items del resultado
    const items = datos.collection.items;
    
    // Verificar si hay resultados
    if (items.length === 0) {
        mostrarMensaje('No se encontraron resultados. Probá con otro término.', 'warning');
        return;
    }
    
    // Mostrar los resultados
    mostrarResultados(items);
    
    } catch (error) {
    console.error('Error:', error);
    mostrarMensaje('Ocurrió un error al buscar las imágenes. Intentá nuevamente.', 'danger');
    }
}

// Mostrar los resultados en tarjetas
function mostrarResultados(items) {
    // Limpiar contenedor
    contenedor.innerHTML = '';

    // Fila de Bootstrap para las tarjetas
    const fila = document.createElement('div');
    fila.className = 'row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3';

    // Crear una tarjeta por cada item
    items.forEach(item => {
    const tarjeta = crearTarjeta(item);
    fila.appendChild(tarjeta);
});

// Agregar fila al contenedor
contenedor.appendChild(fila);
}

// Crear una tarjeta individual con los datos de un item
function crearTarjeta(item) {
    // Extraer datos del item
    const { data, links } = item;
    const titulo = data[0]?.title || 'Sin título';
    const descripcion = data[0]?.description || 'Sin descripción';
    const fecha = data[0]?.date_created || 'Fecha desconocida';
    const imagenUrl = links?.[0]?.href || '';

    // Formatear la fecha
    const fechaFormateada = formatearFecha(fecha);

    // Crear estructura de la tarjeta
    const columna = document.createElement('div');
    columna.className = 'col';

    columna.innerHTML = `
    <div class="card shadow-sm h-100">
        <img src="${imagenUrl}" class="card-img-top" alt="${titulo}" style="height: 225px; object-fit: cover;">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${titulo}</h5>
                <p class="card-text flex-grow-1">${truncarTexto(descripcion, 150)}</p>
                <p class="card-text">
                    <small class="text-muted">Fecha: ${fechaFormateada}</small>
                </p>
            </div>
    </div>
    `;

    return columna;
}

// Muestra un mensaje en el contenedor
function mostrarMensaje(mensaje, tipo) {
    contenedor.innerHTML = `
    <div class="alert alert-${tipo} text-center" role="alert">
        ${mensaje}
    </div>
    `;
}

// Formatea una fecha ISO a formato legible
function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO);
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    return fecha.toLocaleDateString('es-ES', opciones);
}

// Truncar un texto si excede cierta longitud
function truncarTexto(texto, longitudMaxima) {
    if (texto.length > longitudMaxima) {
        return texto.substring(0, longitudMaxima) + '...';
    }
    return texto;
}

// Validar que el input no esté vacío
function validarInput() {
    const consulta = inputBuscar.value.trim();

    if (consulta === '') {
        mostrarMensaje('Por favor, ingresá un término de búsqueda.', 'warning');
        return false;
    }

    return true;
}

function manejarBusqueda() {
    // Validar input
    if (!validarInput()) {
        return;
    }

    // Obtener valor del input
    const consulta = inputBuscar.value.trim();

    // Realizar búsqueda
    buscarImagenes(consulta);
}

// Maneja la tecla Enter en el input
function manejarEnter(evento) {
    if (evento.key === 'Enter') {
        manejarBusqueda();
    }
}

// Agregar event listeners
btnBuscar.addEventListener('click', manejarBusqueda);
inputBuscar.addEventListener('keypress', manejarEnter);