# 🎄 Calendario de Adviento

Una app para el celular con 32 casillas, del **7 de diciembre de 2026 al 7 de enero de 2027**.
Cada casilla se desbloquea el día que le toca (según la fecha del celular) y al tocarla muestra un mensaje.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `contenido.js` | **El único que necesitas editar.** Aquí están los mensajes de cada día. |
| `index.html`, `styles.css`, `app.js` | La app (diseño y funcionamiento). |
| `manifest.webmanifest`, `sw.js`, `icons/` | Permiten instalarla en el celular y abrirla sin internet. |
| `img/` | Fotos ya reducidas que usa la app. Las originales grandes están en `fotos/` (esa carpeta no se sube). |

## ✏️ Cómo editar el mensaje de cada día

Abre `contenido.js` con el Bloc de notas (o VS Code) y cambia el texto de cada línea:

```js
{ fecha: "2026-12-07", emoji: "🎄", titulo: "Día 1", mensaje: "Aquí va tu mensaje", imagen: "" },
```

- **titulo**: lo que sale en grande al abrir la casilla.
- **mensaje**: el texto. Para un salto de línea escribe `\n`.
- **emoji**: el dibujito que aparece arriba y en la casilla ya abierta.
- **imagen** (opcional): guarda la foto (en .jpg, nombre en minúsculas) en la carpeta `img` y pon por ejemplo `"img/dia1.jpg"`.
- No cambies la `fecha`, ni borres las comillas `"` o la coma `,` del final de cada línea.
- También puedes cambiar el título y subtítulo de la app (`TITULO_APP` y `SUBTITULO_APP`) al inicio del archivo.

## 🚀 Subirla a GitHub y activarla (GitHub Pages)

1. Entra a [github.com](https://github.com) e inicia sesión.
2. Arriba a la derecha toca **+** → **New repository**. Ponle un nombre, por ejemplo `adviento`, déjalo en **Public** y toca **Create repository**.
3. En la página del repositorio toca **uploading an existing file** (o **Add file → Upload files**).
4. Arrastra **todo el contenido** de esta carpeta (los archivos y las carpetas `icons` e `img`; **no** subas `fotos` ni `.tmpprev`) y toca **Commit changes**.
5. Ve a **Settings → Pages**. En *Branch* elige `main` y carpeta `/ (root)`, y toca **Save**.
6. Espera 1 o 2 minutos. Arriba aparecerá la dirección, algo como:
   `https://TU-USUARIO.github.io/adviento/`

> Nota: con GitHub gratis, el repositorio debe ser público para usar Pages. Cualquiera con el enlace podría ver el código (y los mensajes) si lo busca, aunque la app solo los muestra el día que toca.

## 📱 Instalarla en el celular

Abre la dirección en el celular y:

- **Android (Chrome):** menú ⋮ → **Agregar a pantalla principal** / **Instalar app**.
- **iPhone (Safari):** botón Compartir → **Agregar a pantalla de inicio**.

Queda con su ícono como una app normal y funciona aunque no haya internet (después de abrirla una vez).

## 🔄 Cambiar mensajes después de subirla

Edita `contenido.js` en tu computadora y vuelve a subirlo a GitHub (Add file → Upload files, reemplaza el archivo).
También puedes editarlo directo en GitHub: abre el archivo → ícono del lápiz ✏️ → **Commit changes**.
El celular toma los cambios la próxima vez que abra la app con internet.

## 🧪 Probar cómo se ve un día concreto

Añade `?fecha=AAAA-MM-DD` al final de la dirección, por ejemplo:
`https://TU-USUARIO.github.io/adviento/?fecha=2026-12-25`

Así puedes revisar los mensajes antes de tiempo. Las casillas que abras en modo prueba quedan marcadas como abiertas en ese navegador; para reiniciarlo borra los datos del sitio. (Pruébalo en tu celular, no en el de quien la va a recibir 😉)

Para probarla en la computadora sin subirla, abre `index.html` con doble clic en el navegador.
