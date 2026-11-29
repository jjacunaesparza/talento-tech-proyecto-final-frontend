# 🍀 Celtic Store

Tienda online de temática celta/irlandesa, desarrollada como **proyecto final del curso Front End con JavaScript de Talento Tech**.

🔗 **Demo en línea:** [https://celtic-store.netlify.app/](https://celtic-store.netlify.app/)

**Autor:** Juan José Acuña-Esparza

---

## 📖 Descripción

Celtic Store es un sitio web de una sola página (single page) que simula una tienda en línea. Muestra un catálogo de productos obtenido desde una API pública, permite agregarlos a un carrito de compras que se conserva entre visitas, e incluye música de fondo, reseñas de clientes y un formulario de contacto. El diseño es completamente **responsivo** y se adapta a celulares, tablets y computadoras de escritorio.

## ✨ Funcionalidades

- **Catálogo dinámico:** los productos se cargan desde [Fake Store API](https://fakestoreapi.com/products) usando `fetch`.
- **Carga progresiva:** se muestra una fila de 4 productos y el botón *"Mostrar más productos"* agrega una fila adicional por clic. El botón se oculta cuando ya no quedan productos.
- **Carrito de compras:**
  - Botón *"Añadir al carrito"* en cada tarjeta.
  - Contador de artículos junto al ícono del carrito.
  - Panel lateral (overlay) que muestra cada producto, su cantidad, subtotal y el total general.
  - Botón *"Vaciar Carrito"*.
  - Los datos se guardan en `localStorage`, por lo que persisten al recargar la página o cerrar el navegador.
- **Música de fondo:** reproductor con lista de 5 canciones en bucle, que se activa o pausa con el ícono de música del encabezado.
- **Menú hamburguesa:** en pantallas de hasta 930 px de ancho el menú se colapsa y se despliega con un botón animado (☰ → ✕).
- **Reseñas de clientes:** sección con tarjetas de opiniones.
- **Formulario de contacto:** envía los mensajes mediante [Formspree](https://formspree.io/).
- **Diseño responsivo:** grillas que pasan de 4 → 2 → 1 columnas, menú adaptable, carrito a pantalla completa en celulares y efectos *hover* solo en dispositivos con mouse.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica de la página |
| CSS3 | Estilos, variables CSS, Flexbox, Grid, *media queries*, CSS anidado |
| JavaScript (ES6+) | Lógica del carrito, consumo de API, menú y música |
| Fake Store API | Fuente de datos de los productos |
| Formspree | Procesamiento del formulario de contacto |
| Google Fonts | Tipografías *MedievalSharp* y *Uncial Antiqua* |
| Netlify | Hosting y despliegue |

## 📁 Estructura del proyecto

```
celtic-store/
├── index.html
├── css/
│   ├── style.css            # Variables, body, header, menú, footer y menú hamburguesa
│   ├── product-cards.css    # Catálogo y tarjetas de producto
│   ├── cart.css             # Panel lateral del carrito
│   ├── reviews.css          # Tarjetas de reseñas
│   └── form.css             # Formulario de contacto
├── js/
│   ├── elegir-producto.js   # Carga del catálogo y agregado al carrito
│   ├── carrito.js           # Panel del carrito (mostrar, cerrar, vaciar)
│   ├── hamburguesa.js       # Menú hamburguesa
│   └── musica.js            # Reproductor de música de fondo
└── assets/
    ├── img/                 # Logos, íconos, favicon e imagen de portada
    └── audio/               # Canciones de fondo (.mp3)
```

## ⚙️ Cómo funciona

### Catálogo (`elegir-producto.js`)
1. Al cargar la página se hace un `fetch` a `https://fakestoreapi.com/products`.
2. La función `mostrarMas()` toma los siguientes 4 productos con `slice()` y los inserta con `insertAdjacentHTML("beforeend", ...)`, de modo que los ya mostrados no se vuelven a renderizar.
3. Cada tarjeta incluye imagen, título, descripción (limitada a 3 líneas con `line-clamp`), precio y botón de compra.
4. Se usa **delegación de eventos**: un único listener sobre el contenedor atiende los clics de todos los botones *"Añadir al carrito"*, incluso los de productos agregados después.
5. Si hay un error de comunicación con la API, se registra en la consola.

### Carrito (`elegir-producto.js` y `carrito.js`)
- El estado se guarda en `localStorage` bajo dos claves:
  - `shoppingCart`: arreglo de productos `{ title, price, count }`.
  - `productCount`: cantidad total de artículos.
- Si el producto ya está en el carrito se incrementa su `count`; si no, se agrega como nuevo.
- Al hacer clic en el ícono del carrito se evita la navegación (`preventDefault`), se renderiza el panel con `renderCartOverlay()` y se desliza hacia adentro agregando la clase `open`.
- El subtotal de cada producto es `precio × cantidad` y el total es la suma de todos ellos.
- *"Vaciar Carrito"* limpia el arreglo, reinicia el contador y actualiza `localStorage` y la interfaz.

> `carrito.js` usa las variables `articles`, `countP` y la función `updateCount()` definidas en `elegir-producto.js`. Ambos scripts se cargan con `defer` y comparten el mismo ámbito global, por lo que el orden de las etiquetas `<script>` en `index.html` debe mantenerse.

### Música (`musica.js`)
- Define una lista de canciones y reproduce la siguiente automáticamente cuando termina la actual (`ended`), volviendo a la primera al llegar al final.
- El ícono de música alterna entre reproducir y pausar. La reproducción no inicia sola: los navegadores bloquean el audio automático hasta que el usuario interactúa con la página.

### Menú hamburguesa (`hamburguesa.js`)
- El botón alterna la clase `open` del menú y actualiza `aria-expanded` y `aria-label` para mantener la accesibilidad.
- El menú se cierra automáticamente al tocar cualquier enlace (útil para las anclas `#catalogo`, `#review` y `#contact`).

### Estilos
- Los colores y tipografías están centralizados en **variables CSS** (`:root` en `style.css`), con una paleta de verdes esmeralda, dorado antiguo y blanco pergamino.
- Cada archivo CSS contiene al final su propio bloque `/* Responsive */`.

## 📱 Puntos de quiebre (responsive)

| Ancho | Cambio |
|---|---|
| ≤ 1100 px | El catálogo pasa de 4 a 2 columnas |
| ≤ 930 px | Aparece el menú hamburguesa y la portada se reduce a 300 px de alto |
| ≤ 900 px | Las reseñas pasan a 1 columna |
| ≤ 600 px | Catálogo en 1 columna, carrito a pantalla completa y formulario con menos relleno |

## 🚀 Cómo ejecutarlo localmente

1. Clona o descarga el repositorio.
2. Abre `index.html` en el navegador, o usa una extensión como *Live Server* de VS Code.
3. Se necesita conexión a internet para cargar los productos, las tipografías y enviar el formulario.

No requiere instalación de dependencias ni proceso de compilación.

## 🌐 Despliegue

El sitio está publicado en **Netlify** en [https://celtic-store.netlify.app/](https://celtic-store.netlify.app/). Al ser un sitio estático, basta con subir la carpeta del proyecto.

## 📝 Notas y posibles mejoras

- Los productos y precios provienen de una API de prueba (Fake Store API), por lo que no corresponden a artículos reales ni hay proceso de pago.
- Posibles mejoras futuras: botones para sumar/restar o eliminar productos individuales dentro del carrito, pasarela de pago simulada y filtros por categoría.

---

© 2026 Celtic Store · Juan J. Acuña-Esparza · Talento Tech