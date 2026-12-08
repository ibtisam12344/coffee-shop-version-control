// Coffee Shop application logic
const menu = {
  coffeePrice: 200,
  sandwichPrice: 300
};

let currentTotal = 0;

function calculateTotal(wantsCoffee, wantsSandwich) {
  let total = 0;
  if (wantsCoffee) total += menu.coffeePrice;
  if (wantsSandwich) total += menu.sandwichPrice;
  return total;
}

function updateDisplayedPrices() {
  document.getElementById("coffee-price").textContent = `Rs. ${menu.coffeePrice}`;
  document.getElementById("sandwich-price").textContent = `Rs. ${menu.sandwichPrice}`;
}

if (typeof document !== "undefined") {
  document.getElementById("calculate-btn").addEventListener("click", () => {
    const wantsCoffee = document.getElementById("coffee").checked;
    const wantsSandwich = document.getElementById("sandwich").checked;

    currentTotal = calculateTotal(wantsCoffee, wantsSandwich);
    document.getElementById("total").textContent = `Rs. ${currentTotal}`;
    document.getElementById("message").textContent = "";
  });

  document.getElementById("pay-btn").addEventListener("click", () => {
    const message = document.getElementById("message");
    if (currentTotal <= 0) {
      message.textContent = "Please select an item and calculate the total first.";
      return;
    }
    message.textContent = `Payment successful! Rs. ${currentTotal} received.`;
  });

  document.getElementById("update-btn").addEventListener("click", () => {
    const coffeePrice = Number(document.getElementById("new-coffee-price").value);
    const sandwichPrice = Number(document.getElementById("new-sandwich-price").value);
    const message = document.getElementById("message");

    if (!Number.isFinite(coffeePrice) || !Number.isFinite(sandwichPrice) ||
        coffeePrice < 0 || sandwichPrice < 0) {
      message.textContent = "Please enter valid prices (zero or greater).";
      return;
    }

    menu.coffeePrice = coffeePrice;
    menu.sandwichPrice = sandwichPrice;
    updateDisplayedPrices();
    message.textContent = "Menu prices updated successfully.";
  });

}

// Export the calculation function for Node.js unit tests.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateTotal };
}

if (typeof document !== "undefined") updateDisplayedPrices();
