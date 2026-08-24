import { menuArray } from "/data.js";

// Step 0 - Fetching the elements from html into JS

const menuEl = document.getElementById("menu");
const orderEl = document.getElementById("order");
const billingPopup = document.querySelector(".billing-popup");
const paymentBtn = document.querySelector(".payment-btn");
const thankYouPopup = document.querySelector(".thank-you-popup");

const orderArray = [];

// Step 3 - Adding eventlisterner to add button

menuEl.addEventListener("click", function (e) {
  if (e.target.dataset.add) {
    handleAddItem(e.target.dataset.add);
  }
});

orderEl.addEventListener("click", function (e) {
  if (e.target.dataset.remove) {
    handleRemoveItem(e.target.dataset.remove);
  }
});

//Step 4 - HandleAddItem function

function handleAddItem(itemId) {
  const targetMenuObj = menuArray.find(function (item) {
    return item.id.toString() === itemId.toString();
  });
  orderArray.push(targetMenuObj);
  render();
}

// Step 6 - HandleRemoveFunction

function handleRemoveItem(itemId) {
  const targetIndex = orderArray.findIndex(function (item) {
    return item.id.toString() === itemId.toString();
  });

  if (targetIndex > -1) {
    orderArray.splice(targetIndex, 1);
  }
  render();
}

// Step 7 - Payment Section
orderEl.addEventListener("click", function (e) {
  if (e.target.id === "complete-order-btn") {
    billingPopup.classList.toggle("show");
  }
});

// Step 8- RESET

paymentBtn.addEventListener("click", function () {
  orderArray.length = 0; // ← order array emptied
  billingPopup.classList.remove("show");
  render(); // ← re-renders with the now-empty array

  setTimeout(function () {
    thankYouPopup.classList.add("show");
  }, 1000);
});

// Step 5 - getting the order html

function getOrderHtml() {
  if (orderArray.length === 0) {
    return "";
  }
  let orderItemsHtml = "";
  let totalPrice = 0;

  orderArray.forEach((item) => {
    totalPrice += item.price;

    orderItemsHtml += `<div class="order-item">
                <span class="order-item-name">${item.name}</span>
                <div class="order-item-right">
                    <button class="remove-btn" data-remove="${item.id}">remove</button>
                    <span class="order-item-price">$${item.price}</span>
                </div>
                </div>`;
  });

  return `<div class="order-inner">
            <h2 class="section-title">Your order</h2>
            <div class="order-items">
            ${orderItemsHtml}
            </div>
            <div class="order-total">
                <span class="total-label">Total price:</span>
                <span class="total-price">$${totalPrice}</span>
            </div>
            <button id="complete-order-btn" class="complete-order-btn">Complete order</button>
        </div>`;
}

// Step 1 - getting the feed from Data

function getMenuHtml() {
  let menuHtml = `<ul class="menu-list">`;

  menuArray.forEach((item) => {
    menuHtml += `   
          <li class="menu-items">
              <span class="menu-emoji">${item.emoji}</span>            
              <div class="item-info">
              <h3 class="item-name" data-name="${item.id}">${item.name}</h3>
              <p class="item-ingredients">${item.ingredients}</p>
              <h4 class="item-price" data-price="${item.id}">$${item.price}</h4>
            </div>
            <button class="add-bt" data-add="${item.id}">+</button>
          </li>`;
  });
  menuHtml += `</ul>`;
  return menuHtml;
}

// Step 2 - Display the hmtl to Dom

function render() {
  menuEl.innerHTML = getMenuHtml();
  orderEl.innerHTML = getOrderHtml();
}

render();
