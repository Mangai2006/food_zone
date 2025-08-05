function addToCart(imageUrl, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push({ image: imageUrl, price: price });
  localStorage.setItem('cart', JSON.stringify(cart));

  updateCartCount();
  alert("Item added to cart!");
}

  
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    document.getElementById('cart-count').textContent = `Cart (${cart.length})`;
  }
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    document.getElementById('cart-count').textContent = `Cart (${cart.length})`;
  }
  
  
  updateCartCount();
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartContainer = document.getElementById('cart-items');

cart.forEach(item => {
  // Create a wrapper for each cart item
  let itemWrapper = document.createElement('div');
  itemWrapper.style.textAlign = 'center';

  // Create and append image
  let img = document.createElement('img');
  img.src = item.image;
  itemWrapper.appendChild(img);

  // Create and append price
  let price = document.createElement('p');
  price.textContent = `Price: ₹${item.price}`;
  price.style.marginTop = '10px';
  price.style.fontWeight = 'bold';
  itemWrapper.appendChild(price);

  cartContainer.appendChild(itemWrapper);
});


