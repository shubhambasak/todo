document.addEventListener("DOMContentLoaded", () => {
  let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

  const taskListEl = document.getElementById("taskList");
  const inputEl = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const toggle = document.getElementById("modeToggle");
  const modeLabel = document.getElementById("modeLabel");
  const body = document.body;

  const savedMode = localStorage.getItem("uiMode");
  if (savedMode === "light") {
    body.classList.add("light-mode");
    toggle.checked = true;
    modeLabel.textContent = "Light Mode";
  } else {
    body.classList.remove("light-mode");
    toggle.checked = false;
    modeLabel.textContent = "Dark Mode";
  }

  const saveTasks = () => localStorage.setItem("tasks", JSON.stringify(tasks));

  function render(filter = "all") {
    taskListEl.innerHTML = "";
    if (!tasks.length) {
      const p = document.createElement("p");
      p.style.opacity = "0.7";
      p.style.fontSize = "14px";
      p.textContent = "No tasks yet — add one!";
      taskListEl.appendChild(p);
      return;
    }

    tasks.forEach((t, idx) => {
      if (filter === "active" && t.completed) return;
      if (filter === "completed" && !t.completed) return;

      const li = document.createElement("li");
      li.className = t.completed ? "completed" : "";

      const span = document.createElement("span");
      span.textContent = t.text;
      li.appendChild(span);

      const btns = document.createElement("div");
      btns.className = "btns";

      const doneBtn = document.createElement("button");
      doneBtn.className = "small-btn complete";
      doneBtn.textContent = t.completed ? "Undo" : "Done";
      doneBtn.onclick = () => {
        tasks[idx].completed = !tasks[idx].completed;
        saveTasks();
        render(currentFilter);
      };

      const delBtn = document.createElement("button");
      delBtn.className = "small-btn delete";
      delBtn.textContent = "Delete";
      delBtn.onclick = () => {
        tasks.splice(idx, 1);
        saveTasks();
        render(currentFilter);
      };

      btns.appendChild(doneBtn);
      btns.appendChild(delBtn);
      li.appendChild(btns);
      taskListEl.appendChild(li);
    });
  }

  addBtn.addEventListener("click", () => {
    const text = inputEl.value.trim();
    if (!text) return;
    tasks.push({ text, completed: false });
    saveTasks();
    inputEl.value = "";
    render(currentFilter);
  });

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addBtn.click();
  });

  let currentFilter = "all";
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter");
      render(currentFilter);
    });
  });

  toggle.addEventListener("change", () => {
    if (toggle.checked) {
      body.classList.add("light-mode");
      modeLabel.textContent = "Light Mode";
      localStorage.setItem("uiMode", "light");
    } else {
      body.classList.remove("light-mode");
      modeLabel.textContent = "Dark Mode";
      localStorage.setItem("uiMode", "dark");
    }
  });

  render();
});
