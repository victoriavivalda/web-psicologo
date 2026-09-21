/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}", // Escanea todos los componentes standalone de Angular
  ],
  theme: {
    extend: {
      colors: {
        // La paleta orgánica de L'Oliveto
        'salvia': '#87a987',      // Frescura, calma, fondo suave
        'lavanda': '#e3d7ff',     // Introspección, transformación
        'ciruela': '#3b1c32',     // Tipografía principal de alto contraste accesible
        'bosque': '#1e3f20',      // Botones, enlaces y realces vitales
      },
    },
  },
  plugins: [],
}
