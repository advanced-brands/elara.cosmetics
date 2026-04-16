let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({name, price});
    total += price;

    document.getElementById("count").innerText = cart.length;
    document.getElementById("total").innerText = total.toLocaleString();
}

function checkout() {
    if(cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    let message = "Hello elara.cosmetics, I want to order:\n\n";

    cart.forEach(item => {
        message += `- ${item.name} (UGX ${item.price})\n`;
    });

    message += `\nTotal: UGX ${total}`;

    let url = `https://wa.me/256702469183?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}