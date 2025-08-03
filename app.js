document.addEventListener("DOMContentLoaded", function () {
  let tasks = [
    {
      id: 1,
      title: "Conduct user feedback session",
      dueDate: "2023-11-03",
      priority: "high",
      completed: false,
    },
    {
      id: 2,
      title: "Draft social media content for November",
      dueDate: "2023-11-07",
      priority: "medium",
      completed: false,
    },
    {
      id: 3,
      title: "Order new office supplies",
      dueDate: "2023-11-07",
      priority: "medium",
      completed: false,
    },
    {
      id: 4,
      title: "Plan next sprint meeting agenda",
      dueDate: "2023-11-07",
      priority: "medium",
      completed: true,
    },
    {
      id: 5,
      title: "Update expense report",
      dueDate: "2023-11-20",
      priority: "medium",
      completed: false,
    },
    {
      id: 6,
      title: "Research competitive landscape",
      dueDate: "2023-10-30",
      priority: "high",
      completed: true,
    },
    {
      id: 7,
      title: "Follow up on pending invoices",
      dueDate: "2023-10-20",
      priority: "low",
      completed: false,
    },
    {
      id: 8,
      title: "Review project proposal for client A",
      dueDate: "2023-10-27",
      priority: "medium",
      completed: false,
    },
    {
      id: 9,
      title: "Outline blog post on new feature releases",
      dueDate: "2023-07-31",
      priority: "high",
      completed: true,
    },
    {
      id: 10,
      title: "Schedule 1-on-1 with John Doe",
      dueDate: "2025-07-13",
      priority: "low",
      completed: false,
    },
    {
      id: 11,
      title: "Respond to team emails and slack messages",
      dueDate: "2025-07-19",
      priority: "medium",
      completed: false,
    },
    {
      id: 12,
      title: "Prepare presentation for Q3 review",
      dueDate: "2025-07-16",
      priority: "high",
      completed: false,
    },
  ];

  const taskList = document.getElementById("taskList");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const addTaskForm = document.getElementById("addTaskForm");
  const saveTaskBtn = document.getElementById("saveTaskBtn");
  const clearCompletedBtn = document.getElementById("clearCompletedLink");
  const sortSelect = document.getElementById("customSortSelect");
  const searchInput = document.getElementById("globalSearchInput");
  const modeToggle = document.getElementById("modeToggle");
  const filterButtons = document.querySelectorAll(".filter-btn");

  let currentFilter = "all";
  let currentSort = "";
  let currentSortOrder = "";
  let currentSearchQuery = "";

  function init() {
    renderTasks();
    setupEventListeners();
  }

  function setupEventListeners() {
    if (addTaskBtn) addTaskBtn.addEventListener("click", toggleAddTaskForm);
    if (saveTaskBtn) saveTaskBtn.addEventListener("click", saveTask);
    if (clearCompletedBtn)
      clearCompletedBtn.addEventListener("click", clearCompletedTasks);

    if (filterButtons.length > 0) {
      filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
          filterButtons.forEach((btn) => btn.classList.remove("active"));
          button.classList.add("active");
          currentFilter = button.dataset.filter;
          renderTasks();
        });
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        const [sort, order] = sortSelect.value.split("-");
        currentSort = sort;
        currentSortOrder = order;
        renderTasks();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        currentSearchQuery = searchInput.value.toLowerCase();
        renderTasks();
      });
    }

    if (modeToggle) {
      modeToggle.addEventListener("click", toggleDarkMode);
    }
  }

  function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const icon = modeToggle.querySelector("i");
    if (document.body.classList.contains("dark-mode")) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
    }
  }

  function toggleAddTaskForm() {
    addTaskForm.classList.toggle("active");
    if (addTaskForm.classList.contains("active")) {
      document.getElementById("taskTitle").focus();
    }
  }

  function saveTask() {
    const title = document.getElementById("taskTitle").value.trim();
    const dueDate = document.getElementById("taskDueDate").value;
    const priority = document.getElementById("taskPriority").value;

    if (!title) {
      alert("Please enter a task title");
      return;
    }

    if (!dueDate) {
      alert("Please select a due date");
      return;
    }

    if (!priority) {
      alert("Please select a priority");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      dueDate,
      priority,
      completed: false,
    };

    tasks.unshift(newTask);
    renderTasks();
    toggleAddTaskForm();

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDueDate").value = "";
    document.getElementById("taskPriority").value = "";
  }

  function clearCompletedTasks(e) {
    e.preventDefault();
    tasks = tasks.filter((task) => !task.completed);
    renderTasks();
  }

  function toggleTaskCompletion(taskId) {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      renderTasks();
    }
  }

  function formatDisplayDate(dateString) {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "No date";
    const options = { month: "short", day: "2-digit", year: "numeric" };
    return date.toLocaleDateString("en-US", options);
  }

  function isOverdue(dueDate) {
    if (!dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const taskDate = new Date(dueDate);
    return taskDate < today;
  }

  function sortTasks(filteredTasks) {
    if (!currentSort) return filteredTasks;

    return [...filteredTasks].sort((a, b) => {
      let comparison = 0;

      if (currentSort === "dueDate") {
        const dateA = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
        const dateB = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
        comparison = dateA - dateB;
      } else if (currentSort === "priority") {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
      } else if (currentSort === "title") {
        comparison = a.title.localeCompare(b.title);
      }

      return currentSortOrder === "asc" ? comparison : -comparison;
    });
  }

  function filterTasks() {
    let filteredTasks = tasks;

    if (currentFilter === "active") {
      filteredTasks = filteredTasks.filter((task) => !task.completed);
    } else if (currentFilter === "completed") {
      filteredTasks = filteredTasks.filter((task) => task.completed);
    }

    if (currentSearchQuery) {
      filteredTasks = filteredTasks.filter((task) =>
        task.title.toLowerCase().includes(currentSearchQuery)
      );
    }

    return sortTasks(filteredTasks);
  }

  function renderTasks() {
    taskList.innerHTML = "";
    const filteredTasks = filterTasks();

    if (filteredTasks.length === 0) {
      taskList.innerHTML =
        '<li style="text-align: center; padding: 2rem; color: #6c757d;">No tasks found</li>';
      return;
    }

    filteredTasks.forEach((task) => {
      const taskItem = document.createElement("li");
      taskItem.className = `task-item ${task.completed ? "completed" : ""}`;
      const dueDateDisplay = formatDisplayDate(task.dueDate);
      const isTaskOverdue = !task.completed && isOverdue(task.dueDate);

      taskItem.innerHTML = `
          <label class="task-container">
            <input type="checkbox" class="task-checkbox" ${
              task.completed ? "checked" : ""
            } data-id="${task.id}">
            <div class="task-content">
              <div class="task-title">${task.title}</div>
              <div class="task-meta">
                <span class="${isTaskOverdue ? "date-overdue" : ""}">
                  <strong>Date:</strong> ${dueDateDisplay}
                  <span class="priority-dot priority-${task.priority}">●</span>
                  <span class="priority-text">${task.priority}</span>
                </span>
              </div>
            </div>
          </label>
        `;

      taskItem
        .querySelector(".task-checkbox")
        .addEventListener("change", () => {
          toggleTaskCompletion(task.id);
        });

      taskList.appendChild(taskItem);
    });
  }

  init();
});
