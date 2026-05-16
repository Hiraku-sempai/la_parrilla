document.addEventListener("DOMContentLoaded", () => {

    // 1) MENÚ MÓVIL RESPONSIVE
    const menuToggle = document.getElementById("mobile-menu");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("open");
        });
    }

    // 2) REVELADO SUAVE DE TARJETAS AL HACER SCROLL (INTERSECTION OBSERVER)
    const cards = document.querySelectorAll(".menu-item-card");
    if (cards.length > 0 && 'IntersectionObserver' in window) {
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add("visible");
                    }, index * 100);
                    cardObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        cards.forEach(card => cardObserver.observe(card));
    } else {
        // Si no hay IntersectionObserver, hacemos visible todo de inmediato
        cards.forEach(c => c.classList.add("visible"));
    }

    // ==========================================
    // 3) LÓGICA DEL CARRITO CON EDICIÓN Y DETALLE
    // ==========================================
    let cart = {};
    const numberWhatsApp = "+50587485885"; // Reemplaza por el número real

    const cartBar = document.getElementById("cart-bar");
    const cartCountEl = document.getElementById("cart-count");
    const cartTotalEl = document.getElementById("cart-total");
    const btnSendWhatsApp = document.getElementById("send-whatsapp");
    const cartHeaderTrigger = document.getElementById("cart-header-trigger");
    const cartItemsList = document.getElementById("cart-items-list");

    // Manejar click en la cabecera para desplegar detalle (si existe)
    if (cartHeaderTrigger && cartBar) {
        cartHeaderTrigger.addEventListener("click", () => {
            if (Object.keys(cart).length > 0) cartBar.classList.toggle("expanded");
        });
    }

    // Agregar producto al carrito
    document.querySelectorAll(".btn-add-cart").forEach(button => {
        button.addEventListener("click", (e) => {
            const card = e.target.closest(".menu-item-card");
            if (!card) return;

            const id = card.getAttribute("data-id");
            const name = card.getAttribute("data-name");
            const price = parseInt(card.getAttribute("data-price"));

            if (cart[id]) cart[id].qty += 1;
            else cart[id] = { name: name, price: price, qty: 1 };

            // Feedback rápido
            const originalText = e.target.innerText;
            e.target.innerText = "¡Agregado! ✔️";
            e.target.style.backgroundColor = "#ff5722";
            setTimeout(() => {
                e.target.innerText = originalText;
                e.target.style.backgroundColor = "#1a1512";
            }, 600);

            updateCartUI();
        });
    });

    function updateCartUI() {
        let totalItems = 0;
        let totalPrice = 0;

        if (cartItemsList) cartItemsList.innerHTML = "";

        for (const id in cart) {
            const item = cart[id];
            totalItems += item.qty;
            totalPrice += (item.price * item.qty);

            if (cartItemsList) {
                const li = document.createElement("li");
                li.className = "cart-item-row";
                li.innerHTML = `
                    <div class="item-details">
                        <strong>${item.qty}x</strong> ${item.name}
                    </div>
                    <span class="item-row-price">C$${item.price * item.qty}</span>
                    <button class="btn-remove-item" data-id="${id}" title="Eliminar uno">×</button>
                `;

                li.querySelector(".btn-remove-item").addEventListener("click", (e) => {
                    const productId = e.target.getAttribute("data-id");
                    removeItemFromCart(productId);
                });

                cartItemsList.appendChild(li);
            }
        }

        if (totalItems > 0) {
            if (cartBar) cartBar.classList.add("show");
            if (cartCountEl) cartCountEl.innerText = totalItems;
            if (cartTotalEl) cartTotalEl.innerText = totalPrice;
        } else {
            if (cartBar) {
                cartBar.classList.remove("show");
                cartBar.classList.remove("expanded");
            }
        }
    }

    function removeItemFromCart(id) {
        if (!cart[id]) return;
        if (cart[id].qty > 1) cart[id].qty -= 1;
        else delete cart[id];
        updateCartUI();
    }

    // Enviar mensaje a WhatsApp
    if (btnSendWhatsApp) {
        btnSendWhatsApp.addEventListener("click", () => {
            if (Object.keys(cart).length === 0) return;

            let textMessage = "¡Hola, La Parrilla! 🔥\\nMe gustaría realizar el siguiente pedido desde el sitio web:\\n\\n";
            let grandTotal = 0;

            for (const id in cart) {
                const item = cart[id];
                const subtotal = item.price * item.qty;
                grandTotal += subtotal;
                textMessage += `• *${item.qty}x* ${item.name} *(C$${item.price} c/u)* -> C$${subtotal}\\n`;
            }

            textMessage += `\\n💵 *Total Estimado:* C$${grandTotal}\\n\\n`;
            textMessage += "Por favor, confírmenme la recepción. ¡Muchas gracias!";

            const encodedMessage = encodeURIComponent(textMessage);
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${numberWhatsApp}&text=${encodedMessage}`;
            window.open(whatsappUrl, "_blank");
        });
    }

});
