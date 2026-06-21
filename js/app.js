document.addEventListener('DOMContentLoaded', () =>{
    const form = document.getElementById('search_form');
    const input = document.getElementById('fecha-id');
    const boton = document.getElementById('buscar-boton');

    const loader = document.getElementById('cargando');
    const errorBox = document.getElementById('error');
    const emptyBox = document.getElementById('empty');
    const card = document.getElementById('card');

    function ocultarTodo(){
        loader.classList.add('hidden');
        errorBox.classList.add('hidden');
        emptyBox.classList.add('hidden');
        card.classList.add('hidden');
    }

    function  mostrarCargando(){
        ocultarTodo();
        loader.classList.remove('hidden');
        boton.disabled = true;
    }

    function mostrarError(mensaje){
        ocultarTodo();
        errorBox.textContent = `⚠️​ ${mensaje}`;
        errorBox.classList.remove('hidden');
        boton.disabled = false;
    }
// Le cambiamos el nombre a plural: mostrarFotos y recibe un arreglo
    function mostrarFotos(fotos) {
        ocultarTodo();
        boton.disabled = false;

        // Recorremos el arreglo de fotos con .map() para crear una tarjeta por cada foto
        const tarjetasHTML = fotos.map(foto => `
            <div class="tarjeta-item" style="background: var(--bg-panel-2); border-radius: var(--radius); overflow: hidden; border: 1px solid var(--border);">
                <div class="card__media">
                    <img class="card__img" src="${foto.img_src}" alt="Foto de Marte ${foto.id}" loading="lazy" />
                </div>
                <div class="card__body">
                    <span class="card__badge">${foto.rover.name}</span>
                    <h3 class="card__title">Foto #${foto.id}</h3>
                    <dl class="card__data">
                        <div><dt>Cámara</dt><dd>${foto.camera.full_name}</dd></div>
                        <div><dt>Sol (día)</dt><dd>${foto.sol}</dd></div>
                        <div><dt>Fecha</dt><dd>${foto.earth_date}</dd></div>
                        <div><dt>Estado</dt><dd>${foto.rover.status ?? 'No informado'}</dd></div>
                    </dl>
                    <a class="card__link" href="${foto.img_src}" target="_blank" rel="noopener">
                        Ver imagen original ↗
                    </a>
                </div>
            </div>
        `).join(''); // .join('') une todas las tarjetas en un solo bloque de texto HTML

        // Inyectamos todas las tarjetas dentro de tu contenedor Grid
        card.innerHTML = tarjetasHTML;
        card.classList.remove('hidden');
    }

    async function buscarFotos(fecha) {
        mostrarCargando();
        try {
            // Cambiamos "foto" por "fotos" para tener claro que es un arreglo
            const fotos = await window.MarsRoverAPI.buscarFotosPorFecha(fecha);
            mostrarFotos(fotos);
        } catch (error) {
            mostrarError(error.message);
        }
    }

    form.addEventListener('submit', (evento) =>{
        evento.preventDefault();
        const fecha = input.value.trim();
        if (fecha === ''){
            mostrarError('Escribe una fecha antes de buscar.');
            return;
        }
        buscarFotos(fecha);
    });

    document.querySelectorAll('.predeterminado').forEach((chip)=>{
        chip.addEventListener('click', () =>{
            input.value = chip.dataset.id;
            buscarFotos(chip.dataset.id);
        });
    });



});