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

let botonesAgregar = document.getElementsByClassName("product-button");  // Agregar producto al carrito

fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
        const contenedor = document.getElementById("product-container");
        let productoCard = '';
        data.forEach(producto => {
            productoCard += `
                <article class="product-card">
                    <img src="${producto.image}" alt="${producto.title}">
                    <h3>${producto.title}</h3>
                    <p>Precio: $${producto.price}</p>
                    <button class="product-button" data-id="${producto.id}">Añadir al carrito</button>
                </article>
            `;
        });
        contenedor.innerHTML = productoCard;

        for (const boton of botonesAgregar) {
            boton.addEventListener("click", () => {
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
                alert("Producto agregado correctamente!");
            });
        }
    })
    .catch(error => {
        console.log('Error en la comunicación con la API:', error);
    });

