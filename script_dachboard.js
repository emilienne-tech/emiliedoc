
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

 
    const imageFolder = 'image/';
    const imageList = ['manette (1).jpg', 'Drone.jpg', 'pc (1).jpg', 'phones (4).jpg']; // Ajoute ici tous les noms de fichiers

    function changeImage() {
      const randomIndex = Math.floor(Math.random() * imageList.length);
      const newSrc = imageFolder + imageList[randomIndex];
      document.getElementById('randomImage').src = newSrc;
    }

    setInterval(changeImage, 1000); // Change toutes les 5 secondes
 
