//======================================
// MENU HAMBURGUESA
//======================================

const menuToggle = document.getElementById("menu-toggle");
const menu = document.querySelector(".header__menu");

if (menuToggle && menu) {

    menuToggle.addEventListener("click", () => {

        menu.classList.toggle("header__menu--show");

    });

}

//======================================
// ANIMACIÓN SCROLL
//======================================

const reveals = document.querySelectorAll(".reveal");

if (reveals.length > 0) {

    window.addEventListener("scroll", revealSections);
    revealSections();

}

function revealSections() {

    const trigger = window.innerHeight - 100;

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < trigger) {

            section.classList.add("active");

        }

    });

}

//======================================
// PRODUCTO DINÁMICO + CANTIDAD
//======================================

const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productImage = document.getElementById("product-image");

if (productName && productPrice && productImage) {

    const params = new URLSearchParams(window.location.search);
    const producto = params.get("producto");

    let precio = 25000;

    if (producto === "cuadrado") {

        productName.textContent = "Pop It Cuadrado";
        productPrice.textContent = "$18.000 COP";
        productImage.src = "images/square.png";

        precio = 18000;

    }

    else if (producto === "amongus") {

        productName.textContent = "Pop It Among Us";
        productPrice.textContent = "$30.000 COP";
        productImage.src = "images/amongus.png";

        precio = 30000;

    }

    else {

        productName.textContent = "Pop It Redondo";
        productPrice.textContent = "$25.000 COP";
        productImage.src = "images/round.png";

        precio = 25000;

    }

    const minus = document.getElementById("minus");
    const plus = document.getElementById("plus");
    const quantity = document.getElementById("quantity");
    const total = document.getElementById("total");

    let cantidad = 1;

    function actualizar() {

        quantity.textContent = cantidad;

        total.textContent =
            "$" + (precio * cantidad).toLocaleString("es-CO") + " COP";

    }

    actualizar();

    plus.addEventListener("click", () => {

        cantidad++;
        actualizar();

    });

    minus.addEventListener("click", () => {

        if (cantidad > 1) {

            cantidad--;
            actualizar();

        }

    });

}

//======================================
// FINALIZAR COMPRA
//======================================

const formulario = document.getElementById("checkout-form");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        alert(
`🎉 ¡Gracias por tu compra!

Tu pedido fue recibido correctamente.

POP IT STORE`
        );

        window.location.href = "index.html";

    });

}