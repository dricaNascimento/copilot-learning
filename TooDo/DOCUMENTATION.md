# TooDo App Documentation

## English

### Overview

TooDo is a simple web-based todo list application built with HTML, CSS, and JavaScript. It allows users to create, edit, delete, reorder, and clear todo items with validation rules to ensure a good user experience.

### Project structure

- `TooDo/index.html` — contains the application HTML layout and user interface structure.
- `TooDo/styles.css` — provides layout and visual styling for the todo list and controls.
- `TooDo/todo.js` — contains application logic, event handling, validation, and state updates.

### HTML elements

#### Main elements

- `#todo-form` — form element wrapping the todo input and Add button.
- `#todo-input` — text input field for entering new tasks.
- `#todo-list` — unordered list container (`<ul>`) for generated todo items.
- `#remaining-count` — small text showing the number of remaining tasks.
- `#clear-completed` — button to remove completed tasks.
- `#clear-all` — button to remove all tasks after confirmation.

#### Generated todo item structure

Each todo item is represented by a `<li>` with class `list-group-item` and includes:

- a checkbox input with class `form-check-input` to toggle completion state;
- a `span` with class `task-text` to display the todo text;
- an `Edit` button to switch the item into inline editing mode;
- a `Delete` button to remove the item after confirmation.

### CSS overview

Important styles in `styles.css`:

- `#todo-list .list-group-item` uses flex layout to align text and buttons.
- `.task-text` and `.edit-input` use flexible margins to grow inside the item.
- Buttons inside a todo item are spaced with `margin-left: 0.3cm`.
- `.draggable-todo` uses `cursor: grab` for drag interactions.
- `.dragging` reduces opacity while an item is being dragged.
- `.drag-over` adds a dashed blue border and light background during drag hover.
- `.completed .task-text` applies line-through styling and lower opacity.

### JavaScript functions and behavior

#### DOM references

The script obtains references to the core controls:

- `todoForm` — the form used to submit new tasks.
- `todoInput` — the text input for task names.
- `todoList` — the container where tasks are added.
- `clearCompleted` — button to delete completed tasks.
- `clearAll` — button to delete all tasks.
- `remainingCount` — element that displays remaining task count.

#### `updateCount`

This function updates the displayed remaining task count and toggles button states:

- counts total todo items and non-completed items;
- updates text in `#remaining-count` accordingly;
- disables `Clear completed` when there are no completed items;
- disables `Clear all` when there are no tasks in the list.

#### `createTodoItem(text)`

This function builds a new todo item and attaches event listeners:

- creates a `<li>` item with class `list-group-item`;
- appends the checkbox, label, `Edit` button, and `Delete` button;
- enables dragging via `item.draggable = true` and `.draggable-todo`;
- updates the count when the checkbox changes or the item is removed.

#### Editing flow

The edit flow is managed by the following functions inside `createTodoItem`:

- `startEditing()` — hides the edit and delete buttons, replaces the label with an input, and shows Save/Cancel buttons.
- `finishEdit()` — validates the edited text and restores the label with the new content.
- `cancelEdit()` — discards changes and restores the original label.

The inline editing handles keyboard shortcuts:

- `Enter` saves the edit;
- `Escape` cancels the edit.

#### `normalizeTodoText(text)`

Normalizes a task string by trimming whitespace and converting to lowercase. This is used for duplicate detection.

#### `isValidTodoText(text)`

Checks whether the text:

- begins with an uppercase letter;
- contains at least 3 characters.

#### `isDuplicateTodoText(text, excludeItem = null)`

Returns whether a normalized task text already exists in the list. When editing, the current item is excluded from the comparison.

#### `validateTodoText(text, excludeItem = null)`

Centralizes validation by combining content rules and duplicate checking.

### Drag and drop behavior

The todo items support reordering using standard drag-and-drop events:

- `dragstart` — stores the dragged item reference and applies the `.dragging` class.
- `dragend` — clears drag styling.
- `dragover` — allows dropping by calling `preventDefault()` and applying `.drag-over`.
- `dragleave` — removes hover styling.
- `drop` — inserts the dragged item before or after the drop target and updates the count.

The list container also handles `dragover` and `drop` events to support dragging items to the end of the list.

### Event listeners

The application sets up event listeners for:

- form submit to add a new task with validation;
- input on `todoInput` to clear validation errors while typing;
- `clearCompleted` button to delete all completed tasks;
- `clearAll` button to delete all tasks after confirmation.

### Validation rules

The application enforces the following rules:

- task text cannot be empty;
- task text must contain at least 3 characters;
- task text must start with an uppercase letter;
- task text must not duplicate an existing task (case-insensitive).

---

## Português (Brasil)

### Visão geral

TooDo é uma aplicação de lista de tarefas simples em HTML, CSS e JavaScript. Ela permite criar, editar, excluir, reordenar e limpar tarefas com regras de validação que garantem uma boa experiência.

### Estrutura do projeto

- `TooDo/index.html` — contém a estrutura HTML da aplicação e os elementos de interface.
- `TooDo/styles.css` — define o estilo visual e o layout da lista de tarefas e dos controles.
- `TooDo/todo.js` — contém a lógica da aplicação, manipulação de eventos, validação e atualizações de estado.

### Elementos HTML

#### Elementos principais

- `#todo-form` — formulário que envolve o campo de tarefa e o botão Add.
- `#todo-input` — campo de texto para digitar novas tarefas.
- `#todo-list` — lista não ordenada (`<ul>`) que recebe os itens gerados.
- `#remaining-count` — texto que exibe a quantidade de tarefas restantes.
- `#clear-completed` — botão para remover tarefas concluídas.
- `#clear-all` — botão para remover todas as tarefas com confirmação.

#### Estrutura gerada de cada todo

Cada item de tarefa é um `<li>` com classe `list-group-item` e inclui:

- um checkbox com classe `form-check-input` para alternar estado de conclusão;
- um `span` com classe `task-text` para o texto da tarefa;
- um botão `Edit` para ativar o modo de edição inline;
- um botão `Delete` para remover a tarefa após confirmação.

### Visão geral do CSS

Principais estilos em `styles.css`:

- `#todo-list .list-group-item` usa layout flex para alinhar texto e botões.
- `.task-text` e `.edit-input` usam margens flexíveis para expandir dentro do item.
- Botões adjacentes dentro de um item recebem `margin-left: 0.3cm`.
- `.draggable-todo` define `cursor: grab` para interações de arraste.
- `.dragging` reduz opacidade enquanto um item está sendo arrastado.
- `.drag-over` aplica borda tracejada azul e fundo claro durante o hover de arraste.
- `.completed .task-text` aplica risco e opacidade reduzida.

### Funções e comportamento em JavaScript

#### Referências ao DOM

O script obtém referências para os controles principais:

- `todoForm` — formulário usado para enviar novas tarefas.
- `todoInput` — campo de texto dos nomes de tarefa.
- `todoList` — contêiner onde as tarefas são adicionadas.
- `clearCompleted` — botão para apagar tarefas concluídas.
- `clearAll` — botão para apagar todas as tarefas.
- `remainingCount` — elemento que mostra a contagem de tarefas restantes.

#### `updateCount`

Atualiza a contagem de tarefas e o estado dos botões:

- conta o total de itens e os não concluídos;
- atualiza o texto em `#remaining-count`;
- desabilita `Clear completed` quando não há tarefas concluídas;
- desabilita `Clear all` quando não há tarefas na lista.

#### `createTodoItem(text)`

Cria um novo item de tarefa e anexa os manipuladores de evento:

- cria um `<li>` com classe `list-group-item`;
- insere checkbox, label, botão `Edit` e botão `Delete`;
- habilita arrastar com `item.draggable = true` e `.draggable-todo`;
- atualiza a contagem sempre que o estado mudar ou o item for removido.

#### Fluxo de edição

O fluxo de edição usa as funções internas:

- `startEditing()` — oculta os botões de editar e excluir, substitui o label por um input e adiciona botões Salvar/Cancelar.
- `finishEdit()` — valida o texto editado e restaura o label com o conteúdo novo.
- `cancelEdit()` — descarta alterações e restaura o label original.

Atalhos de teclado:

- `Enter` salva a edição;
- `Escape` cancela a edição.

#### `normalizeTodoText(text)`

Normaliza o texto da tarefa removendo espaços extras e convertendo para minúsculas. Usado para detectar duplicatas.

#### `isValidTodoText(text)`

Verifica se o texto:

- começa com letra maiúscula;
- tem ao menos 3 caracteres.

#### `isDuplicateTodoText(text, excludeItem = null)`

Retorna se um texto normalizado já existe na lista. Ao editar, o item atual é excluído da comparação.

#### `validateTodoText(text, excludeItem = null)`

Centraliza a validação combinando regras de conteúdo e verificação de duplicatas.

### Comportamento de arrastar e soltar

Os itens da lista podem ser reordenados com eventos de drag-and-drop:

- `dragstart` — guarda o item arrastado e aplica `.dragging`;
- `dragend` — remove os estilos de arraste;
- `dragover` — permite soltar e aplica `.drag-over`;
- `dragleave` — remove o estilo de hover;
- `drop` — move o item arrastado antes ou depois do alvo e atualiza a contagem.

O contêiner `todoList` também trata `dragover` e `drop` para permitir arrastar itens até o fim da lista.

### Listeners de eventos

O aplicativo define listeners para:

- envio do formulário para adicionar uma nova tarefa com validação;
- entrada no `todoInput` para limpar erros de validação enquanto digita;
- botão `clearCompleted` para remover todas as tarefas concluídas;
- botão `clearAll` para remover todas as tarefas com confirmação.

### Regras de validação

A aplicação aplica as seguintes regras:

- o texto da tarefa não pode ficar vazio;
- o texto da tarefa deve ter pelo menos 3 caracteres;
- o texto da tarefa deve começar com letra maiúscula;
- o texto da tarefa não pode duplicar uma tarefa existente (insensível a maiúsculas/minúsculas).
