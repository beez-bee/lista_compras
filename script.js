// Evento do botão
let add_btn = document.querySelector("#add_item");
add_btn.addEventListener("click", function () {
  // Pegando o item
  let item_box = document.querySelector("#item");
  let item = item_box.value;
  // Adicionando item
  if (item !== "") {
    let item_list = document.querySelector("#list");
    let new_item = document.createElement("li");
    new_item.textContent = item;
    item_list.appendChild(new_item);
    item_box.value = "";
  }
  // Limpando a lista
  let clear = document.querySelector(".clear_btn");
  clear.addEventListener("click", function () {
    item_list.innerHTML = "";
  });
});

// Evento de seleção de item
let item_list = document.querySelector("#list");
item_list.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("checked");
  }
});
