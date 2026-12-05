// personaje/personaje.js

export const mascota = {
  nombre: "Yeicop",
  especie: "Pez koi",
  personalidad: "Tierno, infantil y alegre"
};

export const frases = {
  saludo: [
    "¡Hola!",
    "¡Hola, hola!",
    "¡Hola! Qué bueno verte.",
    "¡Hola! Ya estoy aquí."
  ],
  toque: [
    "¡Bloop!",
    "¡Glup, glup!",
    "¡Ji, ji!",
    "¡Plip!"
  ],
  ocio: [
    "Te extraño...",
    "¡Bloop! Te extraño.",
    "Te extraño un poquito.",
    "¿Sigues ahí? Te extraño."
  ],
  dormir: [
    "Zzz...",
    "Zzz... bloop...",
    "Zzzz...",
    "Zzz... glup..."
  ],
  despertar: [
    "¡Yuju!",
    "¡Bloop, bloop!",
    "¡Tarán!",
    "¡Jiji, ya desperté!"
  ],
  pomodoroInicio: [
    "¡Hey!",
    "¡Hey, hey!",
    "¡Hey! Empezamos.",
    "¡Hey, vamos!"
  ],
  pomodoroFin: [
    "¡Yupii!",
    "¡Yupii, lo logramos!",
    "¡Yupii! Terminamos.",
    "¡Yupii, yupii!"
  ]
};

// Renderiza la hoja de stickers en lugar del SVG original
export function renderizarPersonaje(contenedor) {
  if (!contenedor) return;

  if (!document.getElementById("yeicop-sprite-estilos")) {
    const style = document.createElement("style");
    style.id = "yeicop-sprite-estilos";
    style.textContent = `
      .yeicop-sprite {
        width: 180px;
        height: 155px;
        background-image: url('./personaje/yeicop-stickers.png');
        background-size: 500% 300%;
        background-repeat: no-repeat;
        background-position: 100% 100%; /* #15 En calma por defecto */
        mix-blend-mode: multiply;
        transition: transform 0.18s ease;
      }
      /* Estados estándar del taller aplicados al contenedor padre */
      .feliz .yeicop-sprite       { background-position: 0% 0%; }    /* #1 Feliz */
      .concentrada .yeicop-sprite { background-position: 25% 0%; }   /* #2 Concentrado */
      .dormida .yeicop-sprite     { background-position: 75% 0%; }   /* #4 Dormido */
      .arrastrada .yeicop-sprite  { background-position: 25% 50%; }  /* #7 Radiante */
      .parpadeo .yeicop-sprite    { background-position: 100% 0%; }  /* #5 Parpadeo */
      .salto .yeicop-sprite       { background-position: 0% 50%; transform: translateY(-14px); } /* #6 Saltito */
    `;
    document.head.appendChild(style);
  }

  contenedor.innerHTML = `<div class="yeicop-sprite" aria-label="Yeicop"></div>`;

  // Manía de Yeicop: 1er clic parpadea, 2do clic salta
  let clics = 0;
  let timer = null;
  contenedor.addEventListener("click", () => {
    clics++;
    clearTimeout(timer);
    contenedor.classList.remove("parpadeo", "salto");

    if (clics === 1) {
      contenedor.classList.add("parpadeo");
      setTimeout(() => contenedor.classList.remove("parpadeo"), 900);
    } else {
      contenedor.classList.add("salto");
      setTimeout(() => contenedor.classList.remove("salto"), 1000);
      clics = 0;
    }
    timer = setTimeout(() => { clics = 0; }, 1200);
  });
}
