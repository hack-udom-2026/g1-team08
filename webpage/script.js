// JavaScript: สิ่งที่เกิดขึ้นตอนกด
const input = document.getElementById("newHomework");
const button = document.getElementById("addButton");
const list = document.getElementById("homeworkList");

function render(items) {
  list.innerHTML = "";
  items.forEach((item) => {
    const row = document.createElement("li");
    row.dataset.id = item.id;

    const text = document.createElement("span");
    text.contentEditable = "true";
    text.textContent = item.title;
    text.addEventListener("blur", () => {
      const title = text.textContent.trim();
      if (title === "" || title === item.title) return;
      fetch(`/api/item/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      }).then(load);
    });

    const edit = document.createElement("button");
    edit.className = "editButton";
    edit.textContent = "แก้ไข";
    edit.addEventListener("click", () => text.focus());

    const del = document.createElement("button");
    del.className = "deleteButton";
    del.textContent = "ลบ";
    del.addEventListener("click", () => {
      fetch(`/api/item/${item.id}`, { method: "DELETE" }).then(load);
    });

    row.appendChild(text);
    row.appendChild(edit);
    row.appendChild(del);
    list.appendChild(row);
  });
}

function load() {
  fetch("/api/item")
    .then((response) => response.json())
    .then(render);
}

button.addEventListener("click", () => {
  const title = input.value.trim();
  if (title === "") return;
  fetch("/api/item", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then(load);
  input.value = "";
});

load();
