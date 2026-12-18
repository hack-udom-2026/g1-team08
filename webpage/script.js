// JavaScript: สิ่งที่เกิดขึ้นตอนกด
const input = document.getElementById("newHomework");
const button = document.getElementById("addButton");
const list = document.getElementById("homeworkList");

button.addEventListener("click", () => {
  const title = input.value.trim();
  if (title === "") return;

  const item = document.createElement("li");
  const text = document.createElement("span");
  text.contentEditable = "true";
  text.textContent = title;
  const edit = document.createElement("button");
  edit.className = "editButton";
  edit.textContent = "แก้ไข";
  const del = document.createElement("button");
  del.className = "deleteButton";
  del.textContent = "ลบ";
  item.appendChild(text);
  item.appendChild(edit);
  item.appendChild(del);
  list.appendChild(item);
  input.value = "";
});

list.addEventListener("click", (event) => {
  if (event.target.classList.contains("deleteButton")) {
    event.target.parentElement.remove();
  }
  if (event.target.classList.contains("editButton")) {
    event.target.parentElement.querySelector("span").focus();
  }
});
