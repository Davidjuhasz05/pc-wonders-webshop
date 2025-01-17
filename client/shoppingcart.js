async function getCart() {
    const cartData = await fetch("/cart");
    const cart = await cartData.json();
    return cart;
  }

const createCartInfoElement = (item) => `
  <div id="${item.id}">
    <ul>
      <li>id: ${item.id}</li>
      <li>Name: ${item.name}</li>
      <li>Price: ${item.price}</li>
    </ul>
    <button id="deleteButton">Delete</button>
  </div>
`

const createCheckoutForm = () => `
    <div id="shippingInfoFormDiv">
        <h2>Checkout Information:</h2>
        <form id="shippingInfoForm">
            <h3>Personal Information:</h3><br>
            <label for="fname">First name:</label>
            <input type="text" id="fname" name="fname"><br><br>
            <label for="mname">Middle name:</label>
            <input type="text" id="mname" name="mname"><br><br>
            <label for="lname">Last name:</label>
            <input type="text" id="lname" name="lname"><br><br>
            <label for="email">Email:</label>
            <input type="text" id="email" name="email"><br><br>
            <h3>Shipping Address: </h3><br>
            <label for="shippingCountry">Country:</label>
            <input type="text" id="shippingCountry" name="shippingCountry"><br><br>
            <label for="shippingZip">Zipcode:</label>
            <input type="text" id="shippingZip" name="shippingZip"><br><br>
            <label for="shippingCity">City:</label>
            <input type="text" id="shippingCity" name="shippingCity"><br><br>
            <label for="shippingAddress">Address:</label>
            <input type="text" id="shippingAddress" name="shippingAddress"><br><br>
            <h3>Billing Address: </h3><br>
            <label for="billingCountry">Country:</label>
            <input type="text" id="billingCountry" name="billingCountry"><br><br>
            <label for="billingZip">Zipcode:</label>
            <input type="text" id="billingZip" name="billingZip"><br><br>
            <label for="billingCity">City:</label>
            <input type="text" id="billingCity" name="billingCity"><br><br>
            <label for="billingAddress">Address:</label>
            <input type="text" id="billingAddress" name="billingAddress"><br><br>
            <input type="submit" value="Checkout">
        </form>
    </div>
`

const clearCart = async () => {
  await fetch("/cart/clear", {
    method: 'DELETE'
  });
}

const deleteItem = async (id) => {
  await fetch(`/api/cart/${id}`, {
    method: 'DELETE'
  });
}

const postNewOrder = async (newOrder) => {
  await fetch("/api/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newOrder)
  })
}

const handleCheckout = async (event) => {
  event.preventDefault();
  const form = event.target;
  const cart = await getCart();

  const newOrder = {
      name: {
          first: form.elements["fname"].value,
          middle: form.elements["mname"].value,
          last: form.elements["lname"].value
      },
      email: form.elements["email"].value,
      shipping: {
        country: form.elements["shippingCountry"].value,
        zip: form.elements["shippingZip"].value,
        city: form.elements["shippingCity"].value,
        address: form.elements["shippingAddress"].value
      },
      invoice: {
        country: form.elements["billingCountry"].value,
        zip: form.elements["billingZip"].value,
        city: form.elements["billingCity"].value,
        address: form.elements["billingAddress"].value
      },
      order: cart
  }

  await postNewOrder(newOrder);
  await clearCart();
  window.location.href="/shopping-cart";
}

const handleDeleteButton = async (event) => {
  const id = parseInt(event.target.parentElement.id);
  await deleteItem(id);

  event.target.parentElement.remove();
}

async function main() {
  const cart = await getCart();
  const rootElement = document.getElementById("root");
  const productsButton = document.getElementById("products-page");
  
  const cartInfoDivs = cart.map(item => createCartInfoElement(item)).join("");

  cartInfoDivs.length === 0 ? rootElement.insertAdjacentHTML("beforeend", "<h3>Your cart is empty!</h3>") : rootElement.insertAdjacentHTML("beforeend", cartInfoDivs);
  rootElement.insertAdjacentHTML("beforeend", createCheckoutForm());

  const deleteButtons = document.querySelectorAll("#deleteButton");
  const checkoutForm = document.getElementById("shippingInfoForm");

  productsButton.addEventListener("click", () => {
    window.location.href = "/";
  });

  checkoutForm.addEventListener("submit", handleCheckout);

  deleteButtons.forEach(deleteButton => {
    deleteButton.addEventListener("click", handleDeleteButton)
});
}

main();