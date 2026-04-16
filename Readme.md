# Stage 1a: Advanced Todo Card (Interactive & Stateful)

An evolved version of the Todo Card component, featuring complex state management, an interactive edit mode, and enhanced accessibility patterns using Vanilla JavaScript.

## 🚀 New Features (Stage 1a)

- **Edit Mode**: Toggle between "View" and "Edit" modes without page refreshes.
- **Stateful Logic**: Centralized data object (`todoData`) that serves as the single source of truth.
- **Status Synchronization**: 
    - Checking the box sets status to **Done**.
    - Changing the dropdown to **Done** checks the box.
    - Unchecking "Done" reverts the status to **Pending**.
- **Collapsible Description**: Uses `aria-expanded` and `aria-controls` for an accessible expand/collapse behavior.
- **Dynamic Priority**: Left-border color and indicators update visually based on Low, Medium, or High priority levels.
- **Overdue Detection**: Automatically triggers a visual "Overdue" state and badge if the deadline passes.
- **Granular Time**: Displays real-time countdowns (Hours/Minutes) updated every 60 seconds.

## 🛠️ New Data Test IDs

| Element | `data-testid` |
| :--- | :--- |
| **Edit Form** | `test-todo-edit-form` |
| **Title Input** | `test-todo-edit-title-input` |
| **Description Input** | `test-todo-edit-description-input` |
| **Priority Select** | `test-todo-edit-priority-select` |
| **Due Date Input** | `test-todo-edit-due-date-input` |
| **Save Button** | `test-todo-save-button` |
| **Cancel Button** | `test-todo-cancel-button` |
| **Status Dropdown** | `test-todo-status-control` |
| **Priority Indicator** | `test-todo-priority-indicator` |
| **Expand Toggle** | `test-todo-expand-toggle` |
| **Collapsible Container** | `test-todo-collapsible-section` |
| **Overdue Indicator** | `test-todo-overdue-indicator` |

## 📂 Project Structure

- `index.html`: Contains the core container and the logic for the `render()` function.
- `style.css`: Advanced CSS including transitions for the collapsible section and priority-based color logic.
- `script.js`: Manages the state object, event listeners, and the DOM reconciliation.

## ✅ Accessibility (A11y) Improvements

- **ARIA Controls**: The expand button correctly manages `aria-expanded` state for screen readers.
- **Focus Management**: Labels are strictly associated with all form inputs in Edit Mode.
- **Live Regions**: `aria-live="polite"` ensures time updates are announced non-intrusively.
- **Keyboard Flow**: Logical tab order: `Checkbox` -> `Status Control` -> `Expand Toggle` -> `Edit` -> `Delete`.

## ⚙️ How to Run

1. Clone the repository.
2. Open `index.html` in your browser.
3. Click the **Edit** button to modify the task details.
4. Try changing the **Due Date** to a time in the past to see the **Overdue** indicator trigger.

---
*Developed for the Frontend Wizards Stage 1a Challenge.*