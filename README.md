# TooDo App

A simple todo list web application built with HTML, CSS, and JavaScript.

## Features

- Add new tasks with real-time validation
- Inline editing of existing tasks
- Prevent duplicate task names
- Require at least 3 characters for task text
- Require task text to start with an uppercase letter
- Mark tasks as completed using a checkbox
- Delete tasks with confirmation prompt
- Clear all tasks at once with confirmation
- Reorder tasks using drag and drop
- Visual drag feedback while moving items

## Validation rules

The application enforces the following task validation rules:

- Task text cannot be empty
- Task text must contain at least 3 characters
- Task text must start with an uppercase letter
- Task text must not duplicate another existing task (case-insensitive)

## Project structure

- `TooDo/index.html` — main application markup
- `TooDo/styles.css` — application styles and layout
- `TooDo/todo.js` — todo list behavior and validation logic

## Usage

1. Open `TooDo/index.html` in your browser.
2. Enter a new task in the input field.
3. Click `Add` to create the task.
4. Click the checkbox to mark tasks as complete.
5. Click `Edit` to change task text inline.
6. Click `Delete` to remove a task after confirmation.
7. Click `Clear all` to remove all tasks at once after confirmation.
8. Drag tasks to reorder the list.

## Notes

- The app uses Bootstrap from a CDN for styling.
- The current validation rules are enforced both when adding and editing tasks.
- Duplicate task names are blocked even if the text differs only by case.
- The `Clear all` button is disabled when the todo list is empty.
