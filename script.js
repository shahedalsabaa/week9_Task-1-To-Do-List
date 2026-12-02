const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const empty = document.getElementById("empty");
const countEl = document.getElementById("count");
const clearBtn = document.getElementById("clear-btn");
const filterBtns = document.querySelectorAll(".filter");

// البيانات
let todos = JSON.parse(localStorage.getItem("todos") || "[]");
let currentFilter = "all";

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// رسم القائمة
function render() {
  list.innerHTML = "";

  const visible = todos.filter(function (t) {
    if (currentFilter === "active") return !t.done;
    if (currentFilter === "completed") return t.done;
    return true;
  });

  visible.forEach(function (t) {
    const li = document.createElement("li");
    li.className = "item" + (t.done ? " done" : "");

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.addEventListener("change", function () {
      t.done = cb.checked;
      save();
      render();
    });

    const span = document.createElement("span");
    span.textContent = t.text;

    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "×";
    del.addEventListener("click", function () {
      todos = todos.filter(function (x) { return x.id !== t.id; });
      save();
      render();
    });

    li.append(cb, span, del);
    list.appendChild(li);
  });

  empty.classList.toggle("hidden", visible.length > 0);

  const remaining = todos.filter(function (t) { return !t.done; }).length;
  countEl.textContent = remaining;
  document.querySelector(".counter").lastChild.textContent =
    (remaining === 1 ? " task remaining" : " tasks remaining");
}

// إضافة مهمة
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  todos.push({ id: Date.now(), text: text, done: false });
  input.value = "";
  save();
  render();
});

// الفلاتر
filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    currentFilter = btn.dataset.filter;
    filterBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    render();
  });
});

// مسح المكتملة
clearBtn.addEventListener("click", function () {
  todos = todos.filter(function (t) { return !t.done; });
  save();
  render();
});

render();