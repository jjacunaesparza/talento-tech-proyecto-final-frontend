// -------------------------------------------------------------------------------------------------------------------
// Este modulo maneja la eleccion de productos y su almacenamiento en el carrito de compras usando localStorage
// -------------------------------------------------------------------------------------------------------------------

const cantProd = JSON.parse(localStorage.getItem("productCount")) || 0;
const articles = JSON.parse(localStorage.getItem('shoppingCart')) || [];

let countP = parseInt(cantProd);
let carrito = document.querySelector(".count");

const updateCount = () => {
    if (countP > 0){
        carrito.textContent = countP;
    }
    else {
        carrito.textContent = '';  // Para evitar que e muestre un 0 si el carrito esta vacio
    }
}

updateCount();

const PER_ROW = 4;   // Productos que se muestran por fila / por cada clic en "Mostrar más"
let visibles = 0;    // Cantidad de productos ya mostrados

fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
        const contenedor = document.getElementById("product-container");
        const btnMas = document.getElementById("load-more");

        // Renderiza la siguiente tanda de productos sin borrar los ya mostrados
        const mostrarMas = () => {
            const nuevos = data.slice(visibles, visibles + PER_ROW);

            contenedor.insertAdjacentHTML("beforeend", nuevos.map(producto => `
                <article class="product-card">
                    <img class="product-img" src="${producto.image}" alt="${producto.title}">
                    <div class="product-content">
                        <h3 class="product-title">${producto.title}</h3>
                        <p class="product-description">${producto.description}</p>
                        <div class="product-footer">
                            <p class="product-price">Precio: $${producto.price}</p>
                            <button class="product-button" data-id="${producto.id}">Añadir al carrito</button>
                        </div>
                    </div>
                </article>
            `).join(""));

            visibles += nuevos.length;

            // Oculta el botón cuando ya no quedan productos por mostrar
            if (visibles >= data.length) {
                btnMas.style.display = "none";
            }
        };

        mostrarMas();   // Primera fila al cargar la página
        btnMas.addEventListener("click", mostrarMas);

        // Agregar producto al carrito (delegación de eventos: un solo listener para todos los botones)
        contenedor.addEventListener("click", e => {
            const boton = e.target.closest(".product-button");
            if (!boton) return;

            const idBuscado = parseInt(boton.dataset.id);
            const productoEncontrado = data.find(item => item.id === idBuscado);

            const productData = {
                title: productoEncontrado.title,
                price: productoEncontrado.price,
                count: 1
            };

            const existingItem = articles.find(item => item.title === productData.title);

            if (existingItem) {
                existingItem.count += 1;
            }
            else {
                articles.push(productData);
            }

            countP += 1;

            localStorage.setItem("productCount", JSON.stringify(countP));
            localStorage.setItem('shoppingCart', JSON.stringify(articles));
            updateCount();
        });
    })
    .catch(error => {
        console.log('Error en la comunicación con la API:', error);
    });