import './style.css'

// Selecionamos o elemento para demonstrar manipulação via JS
const mapShape = document.querySelector('.map-shape');
const mapContainer = document.querySelector('.map-container');

// Podemos alterar as cores programaticamente
const aplicarCores = (corInterna, corBorda) => {
  mapShape.style.backgroundColor = corInterna;
  mapContainer.style.filter = `
    drop-shadow(2px 0px 0px ${corBorda})
    drop-shadow(-2px 0px 0px ${corBorda})
    drop-shadow(0px 2px 0px ${corBorda})
    drop-shadow(0px -2px 0px ${corBorda})
  `;
};

// Cores do desafio
aplicarCores('#2d2d2d', '#ff3131');