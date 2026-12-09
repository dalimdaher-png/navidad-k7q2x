# My Christmas Wishlist 🎄

Página de una sola pantalla, pensada para el celular, lista para publicar en GitHub Pages.
No necesita instalar nada: es HTML, CSS y JavaScript puros.

## Qué hay en la carpeta

- `index.html`, `style.css`, `script.js`: la página.
- `foto.jpg`: la foto de la sección final. Para cambiarla, reemplazá el archivo por otro con el mismo nombre (conviene que sea horizontal, 4:3).
- `assets/pattern.svg`: el dibujito de fondo (árboles, coronas, duendes, regalos). Para sacarlo, borrá el bloque `body::before` de `style.css`; para que se note menos, bajá el `opacity: .16`.
- `assets/fonts/`: las tipografías (Pacifico y Caveat), guardadas acá para que la página no dependa de Google.
- `assets/img/`: acá van las fotos de los regalos. Está vacía a propósito (ver más abajo).
- `.nojekyll`: le avisa a GitHub que publique los archivos tal cual.

## Fotos de los regalos

Cada tarjeta busca primero su foto en `assets/img/` y, si no la encuentra, la carga desde Unsplash (fotos de uso libre, sin atribución obligatoria). Por eso la página funciona así como está, con internet.

Si querés fotos propias, guardalas en `assets/img/` con estos nombres y se usan solas (sirve `.jpg`, `.jpeg`, `.png` o `.webp`):

| Regalo | Archivo |
| --- | --- |
| Algo de Zara | `01-zara.jpg` |
| Maquillaje | `02-maquillaje.jpg` |
| Anillos o charms | `03-anillos.jpg` |
| Cadenita | `04-cadenita.jpg` |
| Aritos | `05-aritos.jpg` |
| Juego para la Play | `06-play.jpg` |
| Velas aromáticas | `07-velas.jpg` |
| Cartera o mochila | `08-cartera.jpg` |
| Neceser | `09-neceser.jpg` |
| Algo de Marvel | `10-marvel.jpg` |
| Algo de Stitch | `11-stitch.jpg` |
| Pijama | `12-pijama.jpg` |
| Kindle | `13-kindle.jpg` |
| Girasoles | `14-girasoles.jpg` |

Marvel y Stitch llevan fotos que no muestran personajes (pochoclos y una flor azul). Si querés algo más parecido a lo que pediste, poné tu propia foto con el nombre de la tabla.

## Publicar en GitHub Pages

1. En GitHub, creá un repositorio nuevo. Ponele un nombre difícil de adivinar (por ejemplo `navidad-xk27q`). Tiene que ser público: GitHub Pages gratis no publica repositorios privados.
2. Subí el **contenido** de esta carpeta (no el `.zip`): en el repositorio, "Add file", "Upload files", arrastrá todo y confirmá con "Commit changes".
3. Andá a "Settings", "Pages". En "Source" elegí "Deploy from a branch", rama `main`, carpeta `/ (root)` y guardá.
4. Esperá uno o dos minutos. La dirección queda así: `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.
5. Pegá esa dirección en WhatsApp. El mensaje muestra el título y "para el bebi"; la foto de ustedes no aparece en la vista previa del link.

## Privacidad

- La página lleva la marca `noindex`, así que Google no debería listarla. Pero cualquiera que tenga el link la puede abrir, y la foto queda accesible en `…/foto.jpg`.
- Como el repositorio es público, también se pueden ver sus archivos. Para sacarla después, borrá el repositorio o pasalo a privado desde "Settings".

## Licencias

- Fotos de regalos: Unsplash License (uso libre).
- Tipografías Pacifico y Caveat: SIL Open Font License, tomadas de Fontsource.
