// Select all needed elements
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const trashBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalPrice = document.querySelector(".total");

// Function to calculate total price
function updateTotal() {
  let total = 0;

  const products = document.querySelectorAll(".card-body");

  products.forEach(product => {
    const quantity = product.querySelector(".quantity").textContent;
    const unitPrice = product
      .querySelector(".unit-price")
      .textContent.replace("$", "");

    total += quantity * unitPrice;
  });

  totalPrice.textContent = `${total} $`;
}

// Increase quantity
plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    quantityEl.textContent++;
    updateTotal();
  });
});

// Decrease quantity
minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    if (quantityEl.textContent > 0) {
      quantityEl.textContent--;
      updateTotal();
    }
  });
});

// Delete product
trashBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotal();
  });
});

// Like product
heartBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
  });
});
