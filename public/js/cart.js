function handleAddButtons() {
  document.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const res = await fetch("/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id, qty: 1 }),
      });
      const json = await res.json();
      if (json.success) {
        alert("Added to cart");
        location.reload();
      }
    });
  });
}

function handleRemoveButtons() {
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const res = await fetch("/cart/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id }),
      });
      const json = await res.json();
      if (json.success) {
        location.reload();
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  handleAddButtons();
  handleRemoveButtons();

  const addForm = document.getElementById("addForm");
  if (addForm) {
    addForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(addForm);
      const obj = {
        productId: formData.get("productId"),
        qty: formData.get("qty"),
      };
      const res = await fetch("/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj),
      });
      const json = await res.json();
      if (json.success) {
        alert("Added to cart");
        window.location.href = "/cart";
      }
    });
  }
});
