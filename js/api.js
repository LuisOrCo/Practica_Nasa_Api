const API_BASE_URL =  'https://rovers.nebulum.one/api/v1';


class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status; // código HTTP (404, 500, etc.) o null si fue red
  }
}


async function buscarFotosPorFecha(fecha) {
    const fechaLimpia = fecha;
    if (typeof fechaLimpia !== 'string'){
        throw new ApiError('La fecha debe ser un texto.', null);
    }

    const regexFecha = /^\d{4}-\d{2}-\d{2}$/;

    if(!regexFecha.test(fechaLimpia)) {
        throw new ApiError('La fecha debe tener formato AAAA-MM-DD.',null);
    }


    const url = `${API_BASE_URL}/rovers/perseverance/photos?earth_date=${fechaLimpia}`;

    try {
        const respuesta = await fetch(url);

        if (respuesta.status === 404){
            throw new ApiError(`No se encontró ninguna foto con la fecha ${fechaLimpia}.`, 404);
        }

        if(!respuesta.ok){
            throw new ApiError(`Error del servidor (HTTP ${respuesta.status}).`, respuesta.status);
        }

        const datos = await respuesta.json();
        
        // 1. CHIVATO: Vemos en consola qué forma tienen los datos exactos
        console.log("Respuesta del servidor:", datos);

        // 2. PREVENCIÓN: Algunas APIs no devuelven { photos: [...] } sino el arreglo directamente [...]
        // Si datos.photos existe lo usamos, si no, asumimos que "datos" es el arreglo de fotos.
        const arregloFotos = datos.photos ? datos.photos : datos;

        // 3. Verificamos que sea un arreglo y si está vacío
        if (!Array.isArray(arregloFotos) || arregloFotos.length === 0) {
            throw new ApiError(`No se encontró ninguna foto con la fecha ${fechaLimpia}.`, 404);
        }

        return arregloFotos;

    } catch (error) {
        // 4. CHIVATO DEL ERROR: Esto imprimirá el problema real en rojo en tu navegador
        console.error("💥 Error real atrapado:", error);

        if(error instanceof ApiError){
            throw error;
        }

        // Modificamos el mensaje para recordarte abrir la consola
        throw new ApiError('Error inesperado. Por favor, presiona F12 y revisa la consola.', null)
    }
    
}

window.MarsRoverAPI = {
    buscarFotosPorFecha,
    ApiError,
};