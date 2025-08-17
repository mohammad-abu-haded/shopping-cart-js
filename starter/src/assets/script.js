const products = [{
      name: "Cherry",
      price: 5,
      quantity: 0,
      productId: 1,
      image: "./images/cherry.jpg"
   },
   {
      name: "Orange",
      price: 3,
      quantity: 0,
      productId: 2,
      image: "./images/orange.jpg"
   },
   {
      name: "Strawberry",
      price: 4,
      quantity: 0,
      productId: 3,
      image: "./images/strawberry.jpg"
   }
];

const cart = [];

// Find product index in cart by productId
function findProductIndexInCart(productId) {
   let found = false;
   let index;
   for (let i = 0; i < cart.length; ++i) {
      if (productId === cart[i].productId) {
         found = true;
         index = i;
         break;
      }
   }
   if (!found) {
      index = -1;
   }
   return index;
}

// Add product or increase quantity if exists
function addProductToCart(productId) {

   let index = findProductIndexInCart(productId);
   if (index === -1) {

      for (let i = 0; i < products.length; ++i) {
         if (products[i].productId === productId) {
            index = i;
            break;
         }

      }
      if (index >= 0 && index < products.length) {
         products[index].quantity = 1;
         cart.push(products[index]);
      }

   } else {
      cart[index].quantity += 1;

   }
}

// Increase quantity of product in cart
function increaseQuantity(productId) {

   let index = findProductIndexInCart(productId);
   cart[index].quantity += 1;
}

// Decrease quantity and remove if zero
function decreaseQuantity(productId) {
   let index = findProductIndexInCart(productId);
   cart[index].quantity -= 1;
   if (cart[index].quantity === 0) {
      cart.splice(index, 1);
   }

}

// Remove product from cart completely
function removeProductFromCart(productId) {
   let index = findProductIndexInCart(productId);
   cart[index].quantity = 0;
   cart.splice(index, 1);

}

// Calculate total cart cost
function cartTotal() {
   let total_cost = 0;
   for (let i = 0; i < cart.length; ++i) {
      total_cost += (cart[i].quantity * cart[i].price)
   }
   return total_cost;
}

// Empty the cart
function emptyCart() {

   cart.splice(0, cart.length);

}


let totalPaid = 0;

// Process payment and return balance
function pay(amount) {
   totalPaid += amount;
   let total = cartTotal();
   let balance = totalPaid - total;

   

   return balance;
}


module.exports = {
   products,
   cart,
   addProductToCart,
   increaseQuantity,
   decreaseQuantity,
   removeProductFromCart,
   cartTotal,
   pay,
   emptyCart,
   // currency
}