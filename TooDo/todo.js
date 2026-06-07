const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const clearCompleted = document.getElementById("clear-completed");
const clearAll = document.getElementById("clear-all");
const remainingCount = document.getElementById("remaining-count");
let dragSourceItem = null;

const updateCount = () => {
  const total = todoList.querySelectorAll(".list-group-item").length;
  const remaining = todoList.querySelectorAll(
    ".list-group-item:not(.completed)",
  ).length;
  remainingCount.textContent = `${remaining} task${remaining === 1 ? "" : "s"} remaining`;
  clearCompleted.disabled =
    todoList.querySelectorAll(".completed").length === 0;
  clearAll.disabled = total === 0;
};

const createTodoItem = (text) => {
  const item = document.createElement("li");
  item.className = "list-group-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-check-input";

  const label = document.createElement("span");
  label.className = "task-text";
  label.textContent = text;

  const editButton = document.createElement("button");
  editButton.className = "btn btn-warning btn-sm";
  editButton.textContent = "Edit";

  const deleteButton = document.createElement("button");
  deleteButton.className = "btn btn-danger btn-sm";
  deleteButton.textContent = "Delete";

  item.draggable = true;
  item.classList.add("draggable-todo");

  checkbox.addEventListener("change", () => {
    item.classList.toggle("completed", checkbox.checked);
    updateCount();
  });

  const stopEditing = () => {
    const currentInput = item.querySelector("input.edit-input");
    const saveButton = item.querySelector("button.save-button");
    const cancelButton = item.querySelector("button.cancel-button");

    if (!currentInput) {
      return;
    }

    const restoredLabel = document.createElement("span");
    restoredLabel.className = "task-text";
    restoredLabel.textContent =
      currentInput.dataset.originalText || todoInput.value;

    currentInput.replaceWith(restoredLabel);
    saveButton?.remove();
    cancelButton?.remove();
    editButton.style.display = "inline-block";
    deleteButton.style.display = "inline-block";
    item.classList.remove("editing");
  };

  const startEditing = () => {
    if (item.classList.contains("editing")) {
      return;
    }

    item.classList.add("editing");
    editButton.style.display = "none";
    deleteButton.style.display = "none";

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "form-control edit-input";
    editInput.value = label.textContent;
    editInput.dataset.originalText = label.textContent;

    const saveButton = document.createElement("button");
    saveButton.className = "btn btn-primary btn-sm save-button";
    saveButton.textContent = "Save";

    const cancelButton = document.createElement("button");
    cancelButton.className = "btn btn-outline-secondary btn-sm cancel-button";
    cancelButton.textContent = "Cancel";

    const finishEdit = () => {
      const newText = editInput.value.trim();
      if (!validateTodoText(newText, item)) {
        editInput.classList.add("is-invalid");
        editInput.focus();
        return;
      }

      editInput.classList.remove("is-invalid");
      label.textContent = newText;
      editInput.replaceWith(label);
      saveButton.remove();
      cancelButton.remove();
      editButton.style.display = "inline-block";
      deleteButton.style.display = "inline-block";
      item.classList.remove("editing");
    };

    const cancelEdit = () => {
      editInput.classList.remove("is-invalid");
      editInput.replaceWith(label);
      saveButton.remove();
      cancelButton.remove();
      editButton.style.display = "inline-block";
      deleteButton.style.display = "inline-block";
      item.classList.remove("editing");
    };

    editInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        finishEdit();
      }
      if (event.key === "Escape") {
        event.preventDefault();
        cancelEdit();
      }
    });

    saveButton.addEventListener("click", finishEdit);
    cancelButton.addEventListener("click", cancelEdit);

    label.replaceWith(editInput);
    item.insertBefore(saveButton, deleteButton);
    item.insertBefore(cancelButton, deleteButton);
    editInput.focus();
  };

  editButton.addEventListener("click", startEditing);

  deleteButton.addEventListener("click", () => {
    const shouldRemove = window.confirm(
      "Are you sure you want to remove this task?",
    );

    if (!shouldRemove) {
      return;
    }

    item.remove();
    updateCount();
  });

  item.addEventListener("dragstart", (event) => {
    dragSourceItem = item;
    item.classList.add("dragging");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", "");
  });

  item.addEventListener("dragend", () => {
    dragSourceItem = null;
    item.classList.remove("dragging");
    item.classList.remove("drag-over");
  });

  item.addEventListener("dragover", (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    item.classList.add("drag-over");
  });

  item.addEventListener("dragleave", () => {
    item.classList.remove("drag-over");
  });

  item.addEventListener("drop", (event) => {
    event.preventDefault();
    item.classList.remove("drag-over");

    if (!dragSourceItem || dragSourceItem === item) {
      return;
    }

    const children = Array.from(todoList.children);
    const targetIndex = children.indexOf(item);
    const sourceIndex = children.indexOf(dragSourceItem);

    if (sourceIndex < targetIndex) {
      todoList.insertBefore(dragSourceItem, item.nextSibling);
    } else {
      todoList.insertBefore(dragSourceItem, item);
    }

    updateCount();
  });

  item.append(checkbox, label, editButton, deleteButton);
  return item;
};

const normalizeTodoText = (text) => text.trim().toLowerCase();

const isValidTodoText = (text) => /^\p{Lu}.{2,}$/u.test(text);

const isDuplicateTodoText = (text, excludeItem = null) => {
  const normalizedText = normalizeTodoText(text);

  return Array.from(todoList.querySelectorAll(".task-text")).some((label) => {
    const item = label.closest("li.list-group-item");
    if (excludeItem && item === excludeItem) {
      return false;
    }

    return normalizeTodoText(label.textContent) === normalizedText;
  });
};

const validateTodoText = (text, excludeItem = null) => {
  return isValidTodoText(text) && !isDuplicateTodoText(text, excludeItem);
};

todoList.addEventListener("dragover", (event) => {
  event.preventDefault();
});

todoList.addEventListener("drop", (event) => {
  event.preventDefault();

  if (!dragSourceItem) {
    return;
  }

  const listItem = event.target.closest("li.list-group-item");

  if (!listItem || listItem.parentNode !== todoList) {
    todoList.appendChild(dragSourceItem);
    updateCount();
  }
});

todoInput.addEventListener("input", () => {
  if (todoInput.classList.contains("is-invalid")) {
    todoInput.classList.remove("is-invalid");
  }
});

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = todoInput.value.trim();

  if (!validateTodoText(value)) {
    todoInput.classList.add("is-invalid");
    todoInput.focus();
    return;
  }

  todoInput.classList.remove("is-invalid");
  todoList.appendChild(createTodoItem(value));
  todoInput.value = "";
  todoInput.focus();
  updateCount();
});

clearCompleted.addEventListener("click", () => {
  todoList.querySelectorAll(".completed").forEach((item) => item.remove());
  updateCount();
});

clearAll.addEventListener("click", () => {
  const shouldClear = window.confirm(
    "Are you sure you want to clear all tasks? This cannot be undone.",
  );

  if (!shouldClear) {
    return;
  }

  todoList
    .querySelectorAll(".list-group-item")
    .forEach((item) => item.remove());
  updateCount();
});

updateCount();
