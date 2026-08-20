/* =========================================
   TASK MANAGEMENT DASHBOARD
========================================= */


/* =========================================
   1. APPLICATION STATE
========================================= */

let tasks = [];

let editingTaskId = null;

const STORAGE_KEY =
    "task-management-dashboard";

const VALID_PRIORITIES = [
    "Low",
    "Medium",
    "High"
];

const VALID_STATUSES = [
    "Todo",
    "In Progress",
    "Completed"
];


/* =========================================
   2. DOM ELEMENTS
========================================= */

const taskForm =
    document.getElementById("task-form");

const openTaskFormButton =
    document.getElementById("open-task-form");

const taskModal =
    document.getElementById("task-modal");

const modalCloseButton =
    document.getElementById("modal-close");

const formTitle =
    document.getElementById("form-title");

const taskTitleInput =
    document.getElementById("task-title");

const taskDescriptionInput =
    document.getElementById("task-description");

const taskPriorityInput =
    document.getElementById("task-priority");

const taskStatusInput =
    document.getElementById("task-status");

const taskDueDateInput =
    document.getElementById("task-due-date");

const taskList =
    document.getElementById("task-list");

const searchInput =
    document.getElementById("search-input");

const statusFilter =
    document.getElementById("status-filter");

const priorityFilter =
    document.getElementById("priority-filter");

const clearFiltersButton =
    document.getElementById("clear-filters");

const cancelTaskButton =
    document.getElementById("cancel-task");

const submitTaskButton =
    document.getElementById("submit-task");

const totalTasksElement =
    document.getElementById("total-tasks");

const todoTasksElement =
    document.getElementById("todo-tasks");

const progressTasksElement =
    document.getElementById("progress-tasks");

const completedTasksElement =
    document.getElementById("completed-tasks");

const titleError =
    document.getElementById("title-error");

const dateError =
    document.getElementById("date-error");


/* =========================================
   3. LOCAL STORAGE
========================================= */

function loadTasks() {

    const storedTasks =
        localStorage.getItem(STORAGE_KEY);

    if (!storedTasks) {

        tasks = [];

        return;
    }

    try {

        const parsedTasks =
            JSON.parse(storedTasks);

        if (!Array.isArray(parsedTasks)) {

            tasks = [];

            return;
        }

        tasks =
            parsedTasks.filter(isValidTask);

    } catch (error) {

        console.error(
            "Unable to load tasks:",
            error
        );

        tasks = [];
    }
}


function saveTasks() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );

    } catch (error) {

        console.error(
            "Unable to save tasks:",
            error
        );
    }
}


/* =========================================
   4. DATA VALIDATION
========================================= */

function isValidTask(task) {

    if (
        !task ||
        typeof task !== "object"
    ) {
        return false;
    }

    if (
        typeof task.id !== "string" ||
        task.id.trim() === ""
    ) {
        return false;
    }

    if (
        typeof task.title !== "string" ||
        task.title.trim() === ""
    ) {
        return false;
    }

    if (
        typeof task.description !== "string"
    ) {
        return false;
    }

    if (
        !VALID_PRIORITIES.includes(
            task.priority
        )
    ) {
        return false;
    }

    if (
        !VALID_STATUSES.includes(
            task.status
        )
    ) {
        return false;
    }

    if (
        typeof task.dueDate !== "string" ||
        !isValidDate(task.dueDate)
    ) {
        return false;
    }

    return true;
}


function isValidDate(dateString) {

    if (!dateString) {
        return false;
    }

    const pattern =
        /^\d{4}-\d{2}-\d{2}$/;

    if (!pattern.test(dateString)) {
        return false;
    }

    const date =
        new Date(
            `${dateString}T00:00:00`
        );

    if (
        Number.isNaN(
            date.getTime()
        )
    ) {
        return false;
    }

    const [
        year,
        month,
        day
    ] =
        dateString
            .split("-")
            .map(Number);

    return (
        date.getFullYear() === year &&
        date.getMonth() + 1 === month &&
        date.getDate() === day
    );
}


/* =========================================
   5. GENERATE TASK ID
========================================= */

function generateTaskId() {

    return (
        Date.now().toString() +
        Math.random()
            .toString(36)
            .substring(2, 9)
    );
}


/* =========================================
   6. OPEN MODAL
========================================= */

function openTaskForm() {

    taskModal.classList.add("open");

    taskModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add(
        "modal-open"
    );

    taskTitleInput.focus();
}


/* =========================================
   7. CLOSE MODAL
========================================= */

function closeTaskForm() {

    taskModal.classList.remove("open");

    taskModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove(
        "modal-open"
    );
}


/* =========================================
   8. ADD TASK BUTTON
========================================= */

openTaskFormButton.addEventListener(
    "click",
    function () {

        resetForm();

        openTaskForm();

    }
);


/* =========================================
   9. MODAL CLOSE BUTTON
========================================= */

modalCloseButton.addEventListener(
    "click",
    function () {

        resetForm();

        closeTaskForm();

    }
);


/* =========================================
   10. FORM VALIDATION
========================================= */

function validateForm() {

    let isValid = true;

    titleError.textContent = "";

    dateError.textContent = "";

    taskDescriptionInput.setCustomValidity(
        ""
    );

    taskPriorityInput.setCustomValidity(
        ""
    );

    taskStatusInput.setCustomValidity(
        ""
    );


    const title =
        taskTitleInput.value.trim();

    const description =
        taskDescriptionInput.value.trim();

    const priority =
        taskPriorityInput.value;

    const status =
        taskStatusInput.value;

    const dueDate =
        taskDueDateInput.value;


    if (!title) {

        titleError.textContent =
            "Task title is required.";

        isValid = false;

    } else if (title.length > 100) {

        titleError.textContent =
            "Task title cannot exceed 100 characters.";

        isValid = false;
    }


    if (!description) {

        taskDescriptionInput.setCustomValidity(
            "Description is required."
        );

        isValid = false;
    }


    if (
        !VALID_PRIORITIES.includes(
            priority
        )
    ) {

        taskPriorityInput.setCustomValidity(
            "Please select a valid priority."
        );

        isValid = false;
    }


    if (
        !VALID_STATUSES.includes(
            status
        )
    ) {

        taskStatusInput.setCustomValidity(
            "Please select a valid status."
        );

        isValid = false;
    }


    if (!dueDate) {

        dateError.textContent =
            "Due date is required.";

        isValid = false;

    } else if (
        !isValidDate(dueDate)
    ) {

        dateError.textContent =
            "Please enter a valid date.";

        isValid = false;

    } else if (
        isDateInPast(dueDate)
    ) {

        dateError.textContent =
            "Due date cannot be in the past.";

        isValid = false;
    }


    return isValid;
}


/* =========================================
   11. CREATE TASK
========================================= */

function createTask() {

    const newTask = {

        id:
            generateTaskId(),

        title:
            taskTitleInput.value.trim(),

        description:
            taskDescriptionInput.value.trim(),

        priority:
            taskPriorityInput.value,

        status:
            taskStatusInput.value,

        dueDate:
            taskDueDateInput.value
    };


    tasks.unshift(newTask);

    saveTasks();

    renderTasks();

    updateStatistics();

    resetForm();

    closeTaskForm();
}


/* =========================================
   12. EDIT TASK
========================================= */

function editTask(taskId) {

    const task =
        tasks.find(function (task) {

            return task.id === taskId;

        });


    if (!task) {
        return;
    }


    editingTaskId =
        taskId;


    taskTitleInput.value =
        task.title;

    taskDescriptionInput.value =
        task.description;

    taskPriorityInput.value =
        task.priority;

    taskStatusInput.value =
        task.status;

    taskDueDateInput.value =
        task.dueDate;


    formTitle.textContent =
        "Edit Task";

    submitTaskButton.textContent =
        "Update Task";


    openTaskForm();

    taskTitleInput.focus();
}


/* =========================================
   13. UPDATE TASK
========================================= */

function updateTask() {

    const taskIndex =
        tasks.findIndex(
            function (task) {

                return (
                    task.id ===
                    editingTaskId
                );

            }
        );


    if (taskIndex === -1) {
        return;
    }


    tasks[taskIndex] = {

        id:
            editingTaskId,

        title:
            taskTitleInput.value.trim(),

        description:
            taskDescriptionInput.value.trim(),

        priority:
            taskPriorityInput.value,

        status:
            taskStatusInput.value,

        dueDate:
            taskDueDateInput.value
    };


    saveTasks();

    renderTasks();

    updateStatistics();

    resetForm();

    closeTaskForm();
}


/* =========================================
   14. DELETE TASK
========================================= */

function deleteTask(taskId) {

    const task =
        tasks.find(function (task) {

            return task.id === taskId;

        });


    if (!task) {
        return;
    }


    const confirmed =
        window.confirm(
            `Are you sure you want to delete "${task.title}"?`
        );


    if (!confirmed) {
        return;
    }


    tasks =
        tasks.filter(function (task) {

            return task.id !== taskId;

        });


    saveTasks();

    renderTasks();

    updateStatistics();


    if (
        editingTaskId === taskId
    ) {

        resetForm();

        closeTaskForm();

    }
}


/* =========================================
   15. UPDATE TASK STATUS
========================================= */

function updateTaskStatus(
    taskId,
    newStatus
) {

    if (
        !VALID_STATUSES.includes(
            newStatus
        )
    ) {
        return;
    }


    const task =
        tasks.find(function (task) {

            return task.id === taskId;

        });


    if (!task) {
        return;
    }


    task.status =
        newStatus;


    saveTasks();

    renderTasks();

    updateStatistics();
}


/* =========================================
   16. FILTER TASKS
========================================= */

function filterTasks(
    taskArray
) {

    const selectedStatus =
        statusFilter.value;

    const selectedPriority =
        priorityFilter.value;


    return taskArray.filter(
        function (task) {

            const matchesStatus =
                selectedStatus === "all" ||
                task.status ===
                    selectedStatus;


            const matchesPriority =
                selectedPriority === "all" ||
                task.priority ===
                    selectedPriority;


            return (
                matchesStatus &&
                matchesPriority
            );

        }
    );
}


/* =========================================
   17. SEARCH TASKS
========================================= */

function searchTasks(
    taskArray
) {

    const searchTerm =
        searchInput.value
            .trim()
            .toLowerCase();


    if (!searchTerm) {
        return taskArray;
    }


    return taskArray.filter(
        function (task) {

            return task.title
                .toLowerCase()
                .includes(searchTerm);

        }
    );
}


/* =========================================
   18. GET VISIBLE TASKS
========================================= */

function getVisibleTasks() {

    let visibleTasks =
        [...tasks];


    visibleTasks =
        filterTasks(
            visibleTasks
        );


    visibleTasks =
        searchTasks(
            visibleTasks
        );


    return visibleTasks;
}


/* =========================================
   19. RENDER TASKS
========================================= */

function renderTasks() {

    const visibleTasks =
        getVisibleTasks();


    taskList.innerHTML = "";


    if (
        visibleTasks.length === 0
    ) {

        showEmptyState();

        return;
    }


    visibleTasks.forEach(
        function (task) {

            const taskCard =
                createTaskCard(task);

            taskList.appendChild(
                taskCard
            );

        }
    );
}


/* =========================================
   20. CREATE TASK CARD
========================================= */

function createTaskCard(task) {

    const article =
        document.createElement(
            "article"
        );


    article.className =
        "task-card";


    const priorityClass =
        getPriorityClass(
            task.priority
        );


    article.innerHTML = `

        <div class="task-card-header">

            <div>

                <h3>
                    ${escapeHTML(task.title)}
                </h3>
           <span>
    Priority: <span class="${priorityClass}">${task.priority}</span>
</span>

               
            </div>

        </div>


        <p class="task-description">
            ${escapeHTML(task.description)}
        </p>


        <div class="task-status-control">

            <label>
                Status
            </label>

            <select
                class="task-status-selector"
                data-action="status"
                data-id="${task.id}"
            >

                ${VALID_STATUSES.map(
                    function (status) {

                        return `
                            <option
                                value="${status}"
                                ${
                                    status === task.status
                                        ? "selected"
                                        : ""
                                }
                            >
                                ${status}
                            </option>
                        `;

                    }
                ).join("")}

            </select>

        </div>


        <div class="task-meta">

            <span class="due-date">

                📅 Due:
                ${formatDate(task.dueDate)}

            </span>


            <div class="task-actions">

                <button
                    type="button"
                    class="edit-btn"
                    data-action="edit"
                    data-id="${task.id}"
                >
                    Edit
                </button>


                <button
                    type="button"
                    class="delete-btn"
                    data-action="delete"
                    data-id="${task.id}"
                >
                    Delete
                </button>

            </div>

        </div>

    `;


    return article;
}


/* =========================================
   21. PRIORITY CLASS
========================================= */

function getPriorityClass(
    priority
) {

    switch (priority) {

        case "Low":

            return "priority-low";


        case "Medium":

            return "priority-medium";


        case "High":

            return "priority-high";


        default:

            return "";
    }
}


/* =========================================
   22. FORMAT DATE
========================================= */

function formatDate(
    dateString
) {

    const date =
        new Date(
            `${dateString}T00:00:00`
        );


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return "Invalid date";
    }


    return date.toLocaleDateString(
        "en-US",
        {
            year: "numeric",
            month: "short",
            day: "numeric"
        }
    );
}


/* =========================================
   23. EMPTY STATE
========================================= */

function showEmptyState() {

    const searchTerm =
        searchInput.value.trim();


    const hasFilter =
        statusFilter.value !== "all" ||
        priorityFilter.value !== "all";


    let title =
        "No tasks yet";


    let message =
        "Create your first task to get started.";


    if (searchTerm) {

        title =
            "No tasks found";

        message =
            `No task matches "${searchTerm}".`;

    } else if (hasFilter) {

        title =
            "No matching tasks";

        message =
            "Try changing your filters.";
    }


    const emptyState =
        document.createElement(
            "div"
        );


    emptyState.className =
        "empty-state";


    emptyState.innerHTML = `

        <div class="empty-state-icon">
            📋
        </div>

        <h3>
            ${escapeHTML(title)}
        </h3>

        <p>
            ${escapeHTML(message)}
        </p>

    `;


    taskList.appendChild(
        emptyState
    );
}


/* =========================================
   24. ESCAPE HTML
========================================= */

function escapeHTML(value) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        value;


    return div.innerHTML;
}


/* =========================================
   25. UPDATE STATISTICS
========================================= */

function updateStatistics() {

    const total =
        tasks.length;


    const todo =
        tasks.filter(
            function (task) {

                return (
                    task.status ===
                    "Todo"
                );

            }
        ).length;


    const inProgress =
        tasks.filter(
            function (task) {

                return (
                    task.status ===
                    "In Progress"
                );

            }
        ).length;


    const completed =
        tasks.filter(
            function (task) {

                return (
                    task.status ===
                    "Completed"
                );

            }
        ).length;


    totalTasksElement.textContent =
        total;


    todoTasksElement.textContent =
        todo;


    progressTasksElement.textContent =
        inProgress;


    completedTasksElement.textContent =
        completed;
}


/* =========================================
   26. RESET FORM
========================================= */

function resetForm() {

    taskForm.reset();

    editingTaskId =
        null;


    formTitle.textContent =
        "Create New Task";


    submitTaskButton.textContent =
        "Submit";


    taskDescriptionInput.setCustomValidity(
        ""
    );


    taskPriorityInput.setCustomValidity(
        ""
    );


    taskStatusInput.setCustomValidity(
        ""
    );


    titleError.textContent =
        "";


    dateError.textContent =
        "";
}


/* =========================================
   27. DATE CHECK
========================================= */

function isDateInPast(
    dateString
) {

    if (
        !isValidDate(dateString)
    ) {

        return false;
    }


    const today =
        new Date();


    today.setHours(
        0,
        0,
        0,
        0
    );


    const selectedDate =
        new Date(
            `${dateString}T00:00:00`
        );


    return (
        selectedDate <
        today
    );
}


/* =========================================
   28. SET MINIMUM DATE
========================================= */

function setMinimumDueDate() {

    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");


    const day =
        String(
            today.getDate()
        ).padStart(2, "0");


    taskDueDateInput.min =
        `${year}-${month}-${day}`;
}


/* =========================================
   29. FORM SUBMISSION
========================================= */

taskForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        if (
            !validateForm()
        ) {

            taskForm.reportValidity();

            return;
        }


        if (editingTaskId) {

            updateTask();

        } else {

            createTask();

        }

    }
);


/* =========================================
   30. SEARCH
========================================= */

searchInput.addEventListener(
    "input",
    function () {

        renderTasks();

    }
);


/* =========================================
   31. STATUS FILTER
========================================= */

statusFilter.addEventListener(
    "change",
    function () {

        renderTasks();

    }
);


/* =========================================
   32. PRIORITY FILTER
========================================= */

priorityFilter.addEventListener(
    "change",
    function () {

        renderTasks();

    }
);


/* =========================================
   33. CLEAR FILTERS
========================================= */

clearFiltersButton.addEventListener(
    "click",
    function () {

        searchInput.value = "";

        statusFilter.value =
            "all";

        priorityFilter.value =
            "all";

        renderTasks();

    }
);


/* =========================================
   34. CANCEL BUTTON
========================================= */

cancelTaskButton.addEventListener(
    "click",
    function () {

        resetForm();

        closeTaskForm();

    }
);


/* =========================================
   35. TASK BUTTON ACTIONS
========================================= */

taskList.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(
                "button"
            );


        if (!button) {
            return;
        }


        const action =
            button.dataset.action;


        const taskId =
            button.dataset.id;


        if (!taskId) {
            return;
        }


        if (
            action === "edit"
        ) {

            editTask(taskId);

        }


        if (
            action === "delete"
        ) {

            deleteTask(taskId);

        }

    }
);


/* =========================================
   36. STATUS CHANGE
========================================= */

taskList.addEventListener(
    "change",
    function (event) {

        const selector =
            event.target.closest(
                ".task-status-selector"
            );


        if (!selector) {
            return;
        }


        const taskId =
            selector.dataset.id;


        const newStatus =
            selector.value;


        updateTaskStatus(
            taskId,
            newStatus
        );

    }
);


/* =========================================
   37. DATE CHANGE
========================================= */

taskDueDateInput.addEventListener(
    "change",
    function () {

        if (
            !taskDueDateInput.value
        ) {

            dateError.textContent =
                "Due date is required.";

            return;
        }


        if (
            isDateInPast(
                taskDueDateInput.value
            )
        ) {

            dateError.textContent =
                "Due date cannot be in the past.";

        } else {

            dateError.textContent =
                "";

        }

    }
);


/* =========================================
   38. INITIALIZE APPLICATION
========================================= */

function initializeApp() {

    loadTasks();

    setMinimumDueDate();

    renderTasks();

    updateStatistics();


    taskModal.classList.remove(
        "open"
    );


    taskModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "modal-open"
    );
}


initializeApp();