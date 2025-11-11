
  document.addEventListener("DOMContentLoaded", () => {
    const buyButtons = document.querySelectorAll(".buy-btn");

    buyButtons.forEach(button => {
      button.addEventListener("click", () => {
        const productElement = button.closest(".grid-item");
        const product = {
          name: productElement.dataset.name,
          image: productElement.dataset.image,
          price: parseFloat(productElement.dataset.price)
        };

        // Récupérer le panier existant ou créer un nouveau
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));

        alert(`${product.name} ajouté au panier !`);
      });
    });
  });


  const cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.forEach(product => {
  fetch("add_to_cart.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: product.name,
      price: product.price
    })
  })
  .then(res => res.json())
  .then(data => {
    console.log("Réponse API :", data);
  })
  .catch(err => {
    console.error("Erreur API :", err);
  });
});


// Chargement du panier
const carts = JSON.parse(localStorage.getItem("cart")) || [];
const container = document.getElementById("cart-container");
const totalDisplay = document.getElementById("cart-total");

let total = 0;

carts.forEach(product => {
  total += product.price;

  const item = document.createElement("div");
  item.className = "cart-item";

  item.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="cart-item-info">
      <h3>${product.name}</h3>
      <p>Prix : ${product.price.toFixed(2)} €</p>
    </div>
  `;

  container.appendChild(item);
});

// Mise à jour du total et du compteur
totalDisplay.textContent = `Total : ${total.toFixed(2)} €`;
updateCartCount(); // Appel ici, une seule fois après le rendu


document.addEventListener("DOMContentLoaded", function () {
  const buyButtons = document.querySelectorAll(".buy-btn");

  buyButtons.forEach(button => {
    button.addEventListener("click", function () {
      const productElement = button.closest(".grid-item");
      const product = {
        name: productElement.dataset.name,
        image: productElement.dataset.image,
        price: productElement.dataset.price
      };

      // Récupère le panier existant ou initialise un nouveau tableau
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));

      // Redirection vers la page du panier
      window.location.href = "index_cart.html";
    });
  });
});
