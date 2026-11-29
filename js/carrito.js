// -------------------------------------------------------------------------------------------------------------------
// Este modulo maneja la visualizacion del carrito de compras y la interaccion con el usuario para vaciarlo o cerrarlo
// -------------------------------------------------------------------------------------------------------------------

const cartLink = document.querySelector(".shopping-cart a");
const cartOverlay = document.getElementById("cart-overlay");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalPrice = document.getElementById("cart-total-price");
const clearCartBtn = document.getElementById("clear-cart");

const renderCartOverlay = () => {
    cartItemsContainer.innerHTML = "";  // Limpia el contenedor de productos del carrito antes de renderizar los productos actuales
    let totalGeneral = 0;

    if (articles.length === 0) {  // Muestra un mensaje si el carrito está vacío
        cartItemsContainer.innerHTML = "<p>El carrito está vacío.</p>";
        cartTotalPrice.textContent = "$0.00";
        return;
    }

    articles.forEach(item => {  // Itera sobre los productos en el carrito y calcula el subtotal y total general
        const subtotal = item.price * item.count;
        totalGeneral += subtotal;

        const itemElement = document.createElement("div");
        itemElement.classList.add("cart-item");
        itemElement.innerHTML = `
            <h4>${item.title}</h4>
            <p>Cantidad: <strong>${item.count}</strong></p>
            <p>Subtotal: <strong>$${subtotal.toFixed(2)}</strong></p>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    cartTotalPrice.textContent = `$${totalGeneral.toFixed(2)}`;
};

// Abrir overlay al hacer clic en el ícono del carrito
cartLink.addEventListener("click", (e) => {
    e.preventDefault();  // Evita navegar a ./pages/shopping-cart.html
    renderCartOverlay();
    cartOverlay.classList.add("open");
});

// Cerrar overlay con el botón X
closeCartBtn.addEventListener("click", () => {  // Cierra el overlay y actualiza la visualización del carrito
    cartOverlay.classList.remove("open");
});

// Botón para vaciar el carrito
clearCartBtn.addEventListener("click", () => {  // Vacía el carrito y actualiza localStorage y la visualización
    articles.length = 0;
    countP = 0;
    localStorage.setItem("productCount", JSON.stringify(countP));
    localStorage.setItem("shoppingCart", JSON.stringify(articles));
    updateCount();  // Actualiza el contador del carrito en la interfaz
    renderCartOverlay();  // Actualiza la visualización del carrito después de vaciarlo
});