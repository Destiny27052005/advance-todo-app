const todoData = {
    title: "Complete Stage 1a Refactor",
    description: "Implement stateful logic, edit mode, and overdue indicators for the Frontend Wizards task. Ensure all ARIA attributes are synced.",
    priority: "High", // Low, Medium, High
    status: "In Progress", // Pending, In Progress, Done
    dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16), // Tomorrow
    isExpanded: false,
    isEditing: false
};

const root = document.getElementById('todo-card-root');

function render() {
    if (todoData.isEditing) {
        renderEditMode();
    } else {
        renderViewMode();
    }
}

function renderViewMode() {
    const isOverdue = new Date(todoData.dueDate) < new Date() && todoData.status !== 'Done';
    const isDone = todoData.status === 'Done';

    root.className = `todo-card priority-${todoData.priority.toLowerCase()} ${isOverdue ? 'is-overdue' : ''} ${isDone ? 'is-done' : ''}`;
    
    root.innerHTML = `
        <div class="header">
            <input type="checkbox" data-testid="test-todo-complete-toggle" id="check" ${isDone ? 'checked' : ''}>
            <label for="check" class="sr-only">Mark as Done</label>
            <h2 data-testid="test-todo-title">${todoData.title}</h2>
        </div>

        <div class="status-row">
            <select data-testid="test-todo-status-control" aria-label="Change Status" id="status-ctrl">
                <option value="Pending" ${todoData.status === 'Pending' ? 'selected' : ''}>Pending</option>
                <option value="In Progress" ${todoData.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                <option value="Done" ${todoData.status === 'Done' ? 'selected' : ''}>Done</option>
            </select>
            <span data-testid="test-todo-status">${todoData.status}</span>
            <span data-testid="test-todo-priority-indicator" class="priority-dot">Priority: ${todoData.priority}</span>
        </div>

        <button data-testid="test-todo-expand-toggle" aria-expanded="${todoData.isExpanded}" aria-controls="desc-section">
            ${todoData.isExpanded ? 'Collapse' : 'Expand'} Description
        </button>

        <div id="desc-section" data-testid="test-todo-collapsible-section" class="collapsible-content ${todoData.isExpanded ? 'expanded' : ''}">
            <p data-testid="test-todo-description">${todoData.description}</p>
        </div>

        <div class="time-mgmt">
            <time data-testid="test-todo-due-date">Due: ${new Date(todoData.dueDate).toLocaleString()}</time>
            <span data-testid="test-todo-time-remaining" aria-live="polite">${getTimeRemainingText()}</span>
            ${isOverdue ? '<span data-testid="test-todo-overdue-indicator" class="overdue-label">OVERDUE</span>' : ''}
        </div>

        <div class="actions">
            <button data-testid="test-todo-edit-button">Edit</button>
            <button data-testid="test-todo-delete-button">Delete</button>
        </div>
    `;
    attachViewListeners();
}

function renderEditMode() {
    root.innerHTML = `
        <form class="edit-form" data-testid="test-todo-edit-form">
            <label for="edit-title">Title</label>
            <input id="edit-title" data-testid="test-todo-edit-title-input" value="${todoData.title}">
            
            <label for="edit-desc">Description</label>
            <textarea id="edit-desc" data-testid="test-todo-edit-description-input">${todoData.description}</textarea>
            
            <label for="edit-pri">Priority</label>
            <select id="edit-pri" data-testid="test-todo-edit-priority-select">
                <option value="Low" ${todoData.priority === 'Low' ? 'selected' : ''}>Low</option>
                <option value="Medium" ${todoData.priority === 'Medium' ? 'selected' : ''}>Medium</option>
                <option value="High" ${todoData.priority === 'High' ? 'selected' : ''}>High</option>
            </select>

            <label for="edit-date">Due Date</label>
            <input type="datetime-local" id="edit-date" data-testid="test-todo-edit-due-date-input" value="${todoData.dueDate}">

            <div class="form-btns">
                <button type="button" data-testid="test-todo-save-button">Save</button>
                <button type="button" data-testid="test-todo-cancel-button">Cancel</button>
            </div>
        </form>
    `;
    attachEditListeners();
}

// Logical Syncing (Checkbox vs Status)
function attachViewListeners() {
    document.querySelector('[data-testid="test-todo-complete-toggle"]').onchange = (e) => {
        todoData.status = e.target.checked ? "Done" : "Pending";
        render();
    };

    document.getElementById('status-ctrl').onchange = (e) => {
        todoData.status = e.target.value;
        render();
    };

    document.querySelector('[data-testid="test-todo-expand-toggle"]').onclick = () => {
        todoData.isExpanded = !todoData.isExpanded;
        render();
    };

    document.querySelector('[data-testid="test-todo-edit-button"]').onclick = () => {
        todoData.isEditing = true;
        render();
    };
}

function attachEditListeners() {
    document.querySelector('[data-testid="test-todo-save-button"]').onclick = () => {
        todoData.title = document.getElementById('edit-title').value;
        todoData.description = document.getElementById('edit-desc').value;
        todoData.priority = document.getElementById('edit-pri').value;
        todoData.dueDate = document.getElementById('edit-date').value;
        todoData.isEditing = false;
        render();
    };

    document.querySelector('[data-testid="test-todo-cancel-button"]').onclick = () => {
        todoData.isEditing = false;
        render();
    };
}

function getTimeRemainingText() {
    if (todoData.status === "Done") return "Completed";
    const now = new Date();
    const due = new Date(todoData.dueDate);
    const diff = due - now;
    const absDiff = Math.abs(diff);

    const hours = Math.floor(absDiff / (1000 * 60 * 60));
    const mins = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));

    if (diff < 0) return `Overdue by ${hours}h ${mins}m`;
    return `Due in ${hours}h ${mins}m`;
}

// Timer for aria-live updates
setInterval(() => {
    if (!todoData.isEditing && todoData.status !== 'Done') render();
}, 60000);

render(); // Initial Start