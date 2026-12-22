// Campus Canteen - Interactive JavaScript Lab
// MODULE 1: Variables and Scope
const canteenName = "RGUKT Campus Canteen";
const gstRate = 5;
const discountRate = 10;
let cart = [];

function exploreVariableScope() {
  var foodItem = "Veg Fried Rice"; // var example
  let quantity = 2;                 // let example
  const price = 80;                // const example
  let result = `var: ${foodItem}\nlet: quantity = ${quantity}\nconst: price = ₹${price}\n`;

  // Global scope: canteenName is available inside this function.
  result += `Global scope: ${canteenName}\n`;

  function functionScopeExample() {
    let billAmount = price * quantity; // function-scoped to this function
    return billAmount;
  }
  result += `Function scope: bill = ₹${functionScopeExample()}\n`;

  if (true) {
    let blockDiscount = 20;
    const blockGST = 5;
    result += `Block scope: discount = ₹${blockDiscount}, GST = ${blockGST}%\n`;
  }

  function cartScopeExample() {
    let cartTotal = 500;
    function displayCartTotal() { // lexical scope: inner function accesses outer variable
      return cartTotal;
    }
    return displayCartTotal();
  }
  result += `Lexical scope: cart total = ₹${cartScopeExample()}`;

  document.getElementById("scopeOutput").textContent = result;
  console.log("VARIABLES AND SCOPE\n" + result);
}

// MODULE 2: Functions
function calculateTotal(price, quantity) {
  return price * quantity; // declaration with parameters and return value
}
const calculateGST = function(amount) {
  return amount * gstRate / 100; // function expression
};
const calculateDiscount = amount => amount * discountRate / 100; // arrow function

function welcomeMessage() { // no parameters
  return "Welcome to RGUKT Campus Canteen!";
}
function showOrderMessage() { // no explicit return value
  console.log("Order message displayed.");
}

function runIIFEExample() {
  (function() {
    console.log("IIFE: Canteen application initialized.");
  })();
  return "IIFE executed immediately. Check the Console.";
}

function showFunctionResult(message) {
  document.getElementById("functionOutput").textContent = message;
}

function initializeFunctions() {
  document.getElementById("declarationBtn").addEventListener("click", function() {
    const total = calculateTotal(100, 2);
    showFunctionResult(`Function declaration\ncalculateTotal(100, 2) = ₹${total}\n${welcomeMessage()}`);
    console.log("Function declaration result:", total);
  });

  document.getElementById("expressionBtn").addEventListener("click", function() {
    const gst = calculateGST(500);
    showFunctionResult(`Function expression\nGST on ₹500 at ${gstRate}% = ₹${gst.toFixed(2)}`);
    console.log("GST:", gst);
  });

  document.getElementById("arrowBtn").addEventListener("click", function() {
    const discount = calculateDiscount(500);
    showFunctionResult(`Arrow function\n10% discount on ₹500 = ₹${discount.toFixed(2)}`);
    console.log("Discount:", discount);
  });

  // Anonymous function used as an event callback.
  document.getElementById("anonymousBtn").addEventListener("click", function() {
    showFunctionResult("Anonymous function executed when this button was clicked.");
    console.log("Anonymous function callback executed.");
  });

  document.getElementById("iifeBtn").addEventListener("click", function() {
    showFunctionResult(runIIFEExample());
  });

  console.log("Function without parameters:", welcomeMessage());
  showOrderMessage();
}

// MODULE 3: Events
function initializeEvents() {
  const mouseDemo = document.getElementById("mouseDemo");
  const mouseOutput = document.getElementById("mouseOutput");

  mouseDemo.addEventListener("click", () => mouseOutput.textContent = "click event detected.");
  mouseDemo.addEventListener("dblclick", () => mouseOutput.textContent = "dblclick event detected.");
  mouseDemo.addEventListener("mouseover", () => mouseOutput.textContent = "mouseover: pointer entered.");
  mouseDemo.addEventListener("mouseout", () => mouseOutput.textContent = "mouseout: pointer left.");
  mouseDemo.addEventListener("mousedown", () => mouseOutput.textContent = "mousedown event detected.");
  mouseDemo.addEventListener("mouseup", () => mouseOutput.textContent = "mouseup event detected.");
  mouseDemo.addEventListener("mousemove", event => {
    if (event.buttons) mouseOutput.textContent = `mousemove: X ${event.offsetX}, Y ${event.offsetY}`;
  });

  document.addEventListener("keydown", event => {
    document.getElementById("keyboardOutput").textContent = `keydown: ${event.key}`;
  });
  document.getElementById("keyboardInput").addEventListener("keyup", event => {
    document.getElementById("keyboardOutput").textContent = `keyup: ${event.key} | Current text: ${event.target.value}`;
  });

  const eventName = document.getElementById("eventName");
  const formOutput = document.getElementById("formEventOutput");
  eventName.addEventListener("input", () => formOutput.textContent = `input: ${eventName.value}`);
  eventName.addEventListener("focus", () => formOutput.textContent = "focus: name field selected.");
  eventName.addEventListener("blur", () => formOutput.textContent = "blur: name field lost focus.");
  document.getElementById("eventCategory").addEventListener("change", event => {
    formOutput.textContent = `change: selected ${event.target.value}`;
  });

  // Window and document events.
  window.addEventListener("resize", () => console.log("Window resized:", window.innerWidth));
  window.addEventListener("scroll", () => {
    document.body.classList.toggle("page-scrolled", window.scrollY > 250);
  });
}

// MODULE 4: Event handling and programmatic triggers
function inlineEventDemo() {
  document.getElementById("triggerOutput").textContent = "Inline event: onclick called inlineEventDemo().";
}
let listenerFunction = function() {
  document.getElementById("triggerOutput").textContent = "addEventListener: listener executed.";
};

function initializeTriggers() {
  document.getElementById("domPropertyBtn").onclick = function() {
    document.getElementById("triggerOutput").textContent = "DOM event property: onclick function executed.";
  };

  const listenerButton = document.getElementById("listenerBtn");
  listenerButton.addEventListener("click", listenerFunction);

  document.getElementById("removeListenerBtn").addEventListener("click", function() {
    listenerButton.removeEventListener("click", listenerFunction);
    document.getElementById("triggerOutput").textContent = "Listener removed. Click the addEventListener Demo button to test.";
  });

  document.getElementById("autoAddBtn").addEventListener("click", function() {
    const firstAddButton = document.querySelector('.add-cart-btn[data-id="1"]');
    firstAddButton.click(); // programmatically triggers the button's click event
    document.getElementById("triggerOutput").textContent = "click(): first food item was automatically added to cart.";
  });

  const cartElement = document.getElementById("cart");
  cartElement.addEventListener("cartUpdated", function(event) {
    document.getElementById("triggerOutput").textContent =
      `dispatchEvent(): cart updated. Total different items: ${event.detail.itemCount}`;
  });

  document.getElementById("dispatchBtn").addEventListener("click", function() {
    const updateEvent = new CustomEvent("cartUpdated", {
      detail: { itemCount: cart.length }
    });
    cartElement.dispatchEvent(updateEvent);
  });

  document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerOutput").textContent =
      `CustomEvent received: Order ${event.detail.orderId} - ${event.detail.status}`;
  });

  document.getElementById("customEventBtn").addEventListener("click", function() {
    document.dispatchEvent(new CustomEvent("orderPlaced", {
      detail: { orderId: 101, status: "Demo success" }
    }));
  });
}

// MODULE 5: Popup boxes
let customerName = "";
function initializePopups() {
  document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to RGUKT Campus Canteen!");
  });

  document.getElementById("confirmBtn").addEventListener("click", function() {
    const result = confirm("Do you want to place a demo order?");
    document.getElementById("popupOutput").textContent =
      result ? "You selected OK: order confirmed for demo." : "You selected Cancel: order cancelled.";
  });

  document.getElementById("promptBtn").addEventListener("click", function() {
    const name = prompt("Please enter your name:");
    if (name && name.trim()) {
      customerName = name.trim();
      document.getElementById("popupOutput").textContent = `Welcome, ${customerName}!`;
    } else {
      document.getElementById("popupOutput").textContent = "No name was entered.";
    }
  });
}

// MINI APPLICATION: Food menu and shopping cart
const foodItems = [
  { id: 1, name: "Veg Fried Rice", price: 80 },
  { id: 2, name: "Chicken Biryani", price: 150 },
  { id: 3, name: "Masala Dosa", price: 60 },
  { id: 4, name: "Sandwich", price: 50 },
  { id: 5, name: "Fresh Juice", price: 40 }
];

function addToCart(itemId, quantity = 1) {
  const item = foodItems.find(food => food.id === Number(itemId));
  if (!item) return;
  const existing = cart.find(cartItem => cartItem.id === item.id);
  if (existing) existing.quantity += quantity;
  else cart.push({ ...item, quantity });
  renderCart();
  document.getElementById("cart").dispatchEvent(new CustomEvent("cartUpdated", {
    detail: { itemCount: cart.length }
  }));
}

function calculateCartSubtotal() {
  // Function declaration with return value.
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateQuantity(itemId, change) {
  const item = cart.find(cartItem => cartItem.id === Number(itemId));
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(cartItem => cartItem.id !== Number(itemId));
  renderCart();
}

function removeFromCart(itemId) {
  cart = cart.filter(item => item.id !== Number(itemId));
  renderCart();
}

function formatRupees(amount) {
  return `₹${amount.toFixed(2)}`;
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = `${totalQuantity} item${totalQuantity === 1 ? "" : "s"}`;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add something delicious!</p>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-row">
        <div><h4>${item.name}</h4><small>${formatRupees(item.price)} each · Subtotal ${formatRupees(item.price * item.quantity)}</small></div>
        <div class="quantity-controls">
          <button type="button" data-action="decrease" data-id="${item.id}" aria-label="Decrease ${item.name}">−</button>
          <strong>${item.quantity}</strong>
          <button type="button" data-action="increase" data-id="${item.id}" aria-label="Increase ${item.name}">+</button>
        </div>
        <button class="remove-btn" type="button" data-action="remove" data-id="${item.id}">Remove</button>
      </div>`).join("");
  }

  const subtotal = calculateCartSubtotal();
  const discount = calculateDiscount(subtotal); // arrow function
  const taxableAmount = subtotal - discount;
  const gst = calculateGST(taxableAmount);
  const finalTotal = taxableAmount + gst;

  document.getElementById("subtotal").textContent = formatRupees(subtotal);
  document.getElementById("gst").textContent = formatRupees(gst);
  document.getElementById("discount").textContent = `−${formatRupees(discount)}`;
  document.getElementById("finalTotal").textContent = formatRupees(finalTotal);
}

function initializeShoppingCart() {
  document.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", function() {
      addToCart(this.dataset.id);
    });
  });

  // Event delegation handles quantity and remove buttons created dynamically.
  document.getElementById("cartItems").addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    if (button.dataset.action === "increase") updateQuantity(id, 1);
    if (button.dataset.action === "decrease") updateQuantity(id, -1);
    if (button.dataset.action === "remove") removeFromCart(id);
  });

  document.getElementById("foodSearch").addEventListener("input", function() {
    const searchText = this.value.trim().toLowerCase();
    let visibleCount = 0;
    document.querySelectorAll(".food-card").forEach(card => {
      const matches = card.dataset.name.toLowerCase().includes(searchText);
      card.hidden = !matches;
      if (matches) visibleCount++;
    });
    document.getElementById("menuCount").textContent = `${visibleCount} item${visibleCount === 1 ? "" : "s"} found`;
  });

  document.getElementById("placeOrderBtn").addEventListener("click", function() {
    if (cart.length === 0) {
      alert("Your cart is empty. Please add food items first.");
      return;
    }

    const confirmed = confirm("Do you want to place this order?");
    if (!confirmed) {
      document.getElementById("orderOutput").textContent = "Order cancelled.";
      return;
    }

    const enteredName = prompt("Enter your name to place the order:", customerName);
    if (!enteredName || !enteredName.trim()) {
      document.getElementById("orderOutput").textContent = "Order not placed: customer name is required.";
      return;
    }

    customerName = enteredName.trim();
    const orderId = Math.floor(1000 + Math.random() * 9000);
    const finalAmount = document.getElementById("finalTotal").textContent;
    document.getElementById("orderOutput").textContent =
      `Thank you, ${customerName}. Order #${orderId} placed. Final bill: ${finalAmount}.`;
    document.dispatchEvent(new CustomEvent("orderPlaced", {
      detail: { orderId, status: "Success" }
    }));
    alert(`Order placed successfully, ${customerName}! Your bill is ${finalAmount}.`);
    cart = [];
    renderCart();
  });
}

// Mobile navigation
function initializeNavigation() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
}

// IIFE: runs immediately when this script is loaded.
(function initializeApplication() {
  console.log(`${canteenName} initialized.`);
  document.addEventListener("DOMContentLoaded", function() {
    initializeFunctions();
    initializeEvents();
    initializeTriggers();
    initializePopups();
    initializeShoppingCart();
    initializeNavigation();
    document.getElementById("scopeBtn").addEventListener("click", exploreVariableScope);
    renderCart();
    console.log("All application modules are ready.");
  });
})();
