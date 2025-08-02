const body = document.querySelector('body'); // Usar querySelector para seleccionar el body
const imageLogo = document.querySelector('.logo__img'); // Quitar el punto si es getElementsByClassName, o usar querySelector
const changeModeBTN = document.getElementById('changeMode');
const iconChange = document.querySelector('.icon__change');
const ButtonTags = document.querySelectorAll('.btn__tag');
const extensionSection = document.querySelector('.extensions__section');

let datosObtenidos = [];

// JSON
const datos = "assets/js/data.json";

fetch(datos)
    .then(response => response.json())
    .then(data => {
        console.log(data);
        renderizarExtensions(data)
        datosObtenidos = data;
    })
    .catch(error => console.error('Ups... hubo un error al cargar los datos:', error))


let renderizarExtensions = (datosRecibidos) => {
    extensionSection.innerHTML = ''; // Limpiar las extensiones antes de volver a renderizar
    datosRecibidos.forEach(dato => {
        extensionSection.innerHTML +=
            ` 
        <div class="extension" data-active="${dato.isActive}">
          <div class="header__extension">
            <img src="${dato.logo}" alt="${dato.name}">
            <div class="text__extension">
              <h3 class="title__extensions">${dato.name}</h3>
              <p>${dato.description}</p>
            </div>
          </div>
          <div class="extension__bottom">
            <button class="btn__remove">Remove</button>
            <label class="toggle-switch">
              <input type="checkbox" id="myToggle" ${dato.isActive ? 'checked' : ''}>
              <span class="slider"></span>
            </label>
          </div>
</div>`;
    });
}

changeModeBTN.addEventListener('click', () => {
    body.classList.toggle('light__mode');
    if(body.classList.contains('light__mode')){ // Usar contains para verificar clases
    imageLogo.src = 'assets/images/logo-light.svg';
    iconChange.src = 'assets/images/icon-moon.svg';
    }else{
    imageLogo.src = 'assets/images/logo-dark.svg';
    iconChange.src = 'assets/images/icon-sun.svg';
    }
})
/* 
    Code By: Damián Rosano :D 
    GitHub:           https://github.com/damistydesign
    Instagram:        https://instagram.com/damiitf_
    FrontEndMentor:   https://www.frontendmentor.io/profile/damistydesign
    Thanks  for 
      read :D!

*/
ButtonTags.forEach((boton) => {
    
    boton.addEventListener('click', (e) => {
        // Primero, eliminar la clase 'btn__actual' de todos los botones
        ButtonTags.forEach((btn) => btn.classList.remove('btn__actual'));

        // Luego, agregar la clase 'btn__actual' solo al botón clickeado
        boton.classList.add('btn__actual');
        // Filtrar las extensiones según el botón clickeado
        if (boton.id === 'active') {
            // Mostrar solo las extensiones activas
            const extensionsActivas = datosObtenidos.filter(dato => dato.isActive);
            renderizarExtensions(extensionsActivas);
        } else if (boton.id === 'inactive') {
            // Mostrar solo las extensiones inactivas
            const extensionsInactivas = datosObtenidos.filter(dato => !dato.isActive);
            renderizarExtensions(extensionsInactivas);
        } else {
            // Mostrar todas las extensiones
            renderizarExtensions(datosObtenidos);
        }
    });
});

