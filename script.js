const itemForm = document.getElementById("item-form");
const itemNameInput = document.getElementById("item-name");
const itemQtyInput = document.getElementById("item-qty");
const itemPriceInput = document.getElementById("item-price");
const itemsBody = document.getElementById("items-body");
const emptyRow = document.getElementById("empty-row");
const gstRateInput = document.getElementById("gst-rate");
const subtotalEl = document.getElementById("subtotal");
const gstAmountEl = document.getElementById("gst-amount");
const grandTotalEl = document.getElementById("grand-total");
const printBtn = document.getElementById("print-btn");

const items = [];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(value);

function renderItems() {
  itemsBody.innerHTML = "";

  if (items.length === 0) {
    itemsBody.appendChild(emptyRow);
  } else {
    items.forEach((item, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>${formatCurrency(item.price)}</td>
        <td>${formatCurrency(item.amount)}</td>
        <td><button class="btn btn-delete" type="button" data-index="${index}">Remove</button></td>
      `;
      itemsBody.appendChild(row);
    });
  }

  updateTotals();
}

function updateTotals() {
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const gstRate = Number(gstRateInput.value) || 0;
  const gstAmount = (subtotal * gstRate) / 100;
  const grandTotal = subtotal + gstAmount;

  subtotalEl.textContent = formatCurrency(subtotal);
  gstAmountEl.textContent = formatCurrency(gstAmount);
  grandTotalEl.textContent = formatCurrency(grandTotal);
}

itemForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = itemNameInput.value.trim();
  const quantity = Number(itemQtyInput.value);
  const price = Number(itemPriceInput.value);

  if (!name || quantity <= 0 || price < 0) {
    alert("Please enter valid item details.");
    return;
  }

  items.push({
    name,
    quantity,
    price,
    amount: quantity * price,
  });

  itemForm.reset();
  itemQtyInput.value = 1;
  itemNameInput.focus();

  renderItems();
});

itemsBody.addEventListener("click", (event) => {
  const target = event.target;

  if (target.matches(".btn-delete")) {
    const index = Number(target.dataset.index);
    items.splice(index, 1);
    renderItems();
  }
});

gstRateInput.addEventListener("input", updateTotals);

printBtn.addEventListener("click", () => {
  window.print();
});

renderItems();
