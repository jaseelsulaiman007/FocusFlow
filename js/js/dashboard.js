
// ===============================
// FocusFlow - Task Manager
// ===============================

// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
// ===============================
const totalTasksElement = document.getElementById("totalTasks");
const completedTasksElement = document.getElementById("completedTasks");
const streakElement = document.getElementById("streak");
// Local Storage
// ===============================

// ===============================
// Habit Tracker
// ===============================

const habitInput = document.getElementById("habitInput");
const addHabitBtn = document.getElementById("addHabitBtn");
const habitList = document.getElementById("habitList");
const habitFill = document.getElementById("habitFill");
const habitPercent = document.getElementById("habitPercent");

// ===============================
// Daily Planner
// ===============================
const achievementTask = document.getElementById("achievementTask");
const achievementHabit = document.getElementById("achievementHabit");
const achievementFocus = document.getElementById("achievementFocus");
const achievementProductivity = document.getElementById("achievementProductivity");

const plannerDate = document.getElementById("plannerDate");
const plannerInput = document.getElementById("plannerInput");
const addPlannerBtn = document.getElementById("addPlannerBtn");
const plannerList = document.getElementById("plannerList");

const toast = document.getElementById("toast");

const productivityScore = document.getElementById("productivityScore");
const productivityText = document.getElementById("productivityText");
function saveTasks() {

    const tasks = [];

    document.querySelectorAll("#taskList li").forEach((li) => {

        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.querySelector(".task-check").checked
        });

    });

    localStorage.setItem("focusflowTasks", JSON.stringify(tasks));

}
function saveHabits() {

    const habits = [];

    document.querySelectorAll("#habitList li").forEach((li) => {

        habits.push({
            text: li.querySelector("span").textContent,
            completed: li.querySelector("input").checked
        });

    });

    localStorage.setItem(
        "focusflowHabits",
        JSON.stringify(habits)
    );

}

function loadTasks() {

    const tasks =
        JSON.parse(localStorage.getItem("focusflowTasks")) || [];

    tasks.forEach(task => {
        createTask(task.text, task.completed);
    });
}
function loadHabits() {
    const habits = JSON.parse(
        localStorage.getItem("focusflowHabits")
    ) || [];

    habits.forEach(habit => {
        createHabit(habit.text, habit.completed);
    });

}
    function updateStats() {

    const tasks = document.querySelectorAll("#taskList li");
    const completed = document.querySelectorAll("#taskList .task-check:checked");

    totalTasksElement.textContent = tasks.length;
    completedTasksElement.textContent = completed.length;

    // Analytics Progress Bar
    const percent =
        tasks.length === 0
            ? 0
            : Math.round((completed.length / tasks.length) * 100);

    document.getElementById("taskBar").style.width = percent + "%";
updateProductivity();
updateAchievements();

}
function updateProductivity() {

    const totalTasks =
        document.querySelectorAll("#taskList li").length;

    const completedTasks =
        document.querySelectorAll("#taskList .task-check:checked").length;

    const taskPercent =
        totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

    const habits =
        document.querySelectorAll("#habitList li").length;

    const completedHabits =
        document.querySelectorAll("#habitList input:checked").length;

    const habitPercent =
        habits === 0 ? 0 : (completedHabits / habits) * 100;

    // Focus progress
    const focusPercent =
        ((25 * 60 - timeLeft) / (25 * 60)) * 100;

    // Final Score
    const score = Math.round(
        taskPercent * 0.4 +
        habitPercent * 0.3 +
        focusPercent * 0.3
    );

    productivityScore.textContent = score + "%";

    if (score >= 80) {
        productivityText.textContent = "Excellent 🔥";
    } else if (score >= 60) {
        productivityText.textContent = "Great Work 💪";
    } else if (score >= 40) {
        productivityText.textContent = "Keep Going 🚀";
    } else {
        productivityText.textContent = "Let's Get Started 🌱";
    }
}
// Function to create a task
function createTask(taskText, completed = false) {

    const li = document.createElement("li");

    li.innerHTML = `
        <input type="checkbox" class="task-check">
        <span>${taskText}</span>
        <button class="delete-btn">🗑️</button>
    `;
    const checkbox = li.querySelector(".task-check");

checkbox.checked = completed;

if (completed) {

    const text = li.querySelector("span");

    text.style.textDecoration = "line-through";
    text.style.opacity = "0.6";

}

    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", function () {

    li.remove();

    saveTasks();
    updateStats();

});

    // Complete task
    li.querySelector(".task-check").addEventListener("change", function () {

        const text = li.querySelector("span");

        if (this.checked) {
            text.style.textDecoration = "line-through";
            text.style.opacity = "0.6";
        } else {
            text.style.textDecoration = "none";
            text.style.opacity = "1";
        }
        saveTasks();
        updateStats();

    });

    taskList.appendChild(li);

saveTasks();
updateStats();

}
// Add task button
addTaskBtn.addEventListener("click", function () {

    const task = taskInput.value.trim();

    if (task === "") {
        showToast("⚠️ Please enter a task.");
        return;
    }

    createTask(task);

    taskInput.value = "";
    taskInput.focus();

});

// Press Enter
taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTaskBtn.click();
    }

});
// ===============================
// Pomodoro Timer
// ===============================

let timeLeft = 25 * 60; // 25 minutes
let timer;
let isRunning = false;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
updateProductivity();
}
function showToast(message){

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

}
function updateAchievements() {

    const completedTasks =
        document.querySelectorAll("#taskList .task-check:checked").length;

    const completedHabits =
        document.querySelectorAll("#habitList input:checked").length;

    const score = parseInt(productivityScore.textContent) || 0;

    console.log({
        completedTasks,
        completedHabits,
        score,
        timeLeft
    });

    achievementTask.textContent =
        completedTasks >= 1
            ? "🏆 First Task Completed"
            : "🔒 First Task Completed";

    achievementHabit.textContent =
        completedHabits >= 3
            ? "🏆 Habit Master"
            : "🔒 Habit Master";

    achievementFocus.textContent =
        timeLeft <= 0
            ? "🏆 Focus Champion"
            : "🔒 Focus Champion";

    achievementProductivity.textContent =
        score >= 80
            ? "🏆 Productivity Pro"
            : "🔒 Productivity Pro";
}
function startTimer() {

    if (isRunning) return;

    isRunning = true;

    timer = setInterval(() => {

        if (timeLeft > 0) {

            timeLeft--;
            const progress = ((25 * 60 - timeLeft) / (25 * 60)) * 100;
focusBar.style.width = progress + "%";
            updateTimer();

        } else {

            clearInterval(timer);

            isRunning = false;

            showToast("🎉 Pomodoro Completed!");

        }

    }, 1000);

}

function pauseTimer() {

    clearInterval(timer);

    isRunning = false;

}

function resetTimer() {

    clearInterval(timer);

    isRunning = false;

    timeLeft = 25 * 60;

    updateTimer();

}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateTimer();

loadTasks();
loadHabits();
loadPlanner();

updateStats();
updateHabitProgress();
updateAchievements();

// ===============================
// Analytics
// =============================

// ===============================
// Dark Mode
// ===============================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    }else{
        localStorage.setItem("theme","light");
    }

});
    // ===============================
// Habit Tracker
// ===============================

function updateHabitProgress() {

    const habits = document.querySelectorAll("#habitList li");
    const completed = document.querySelectorAll("#habitList input:checked");

    const total = habits.length;
    const done = completed.length;

    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    habitFill.style.width = percent + "%";
    habitPercent.textContent = percent + "%";
    habitBar.style.width = percent + "%";
updateProductivity();
}
function createPlannerItem(text) {

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">🗑️</button>
    `;

    li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
    savePlanner();
});

    plannerList.appendChild(li);
    savePlanner();

}
addPlannerBtn.addEventListener("click", () => {

    const text = plannerInput.value.trim();

    if (text === "") {
        showToast("📅 Enter your schedule.");

        return;
    }

    createPlannerItem(text);

    plannerInput.value = "";
    plannerInput.focus();

});
plannerInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        addPlannerBtn.click();
    }

});

function savePlanner() {

    const date = plannerDate.value;

    if (date === "") return;

    const plans = [];

    document.querySelectorAll("#plannerList li").forEach((li) => {

        plans.push(
            li.querySelector("span").textContent
        );

    });

    localStorage.setItem(
        "planner_" + date,
        JSON.stringify(plans)
    );

}

function loadPlanner() {

    plannerList.innerHTML = "";

    const date = plannerDate.value;

    if (date === "") return;

    const plans = JSON.parse(
        localStorage.getItem("planner_" + date)
    ) || [];

    plans.forEach(plan => {
        createPlannerItem(plan);
    });
}
    plannerDate.addEventListener("change", loadPlanner);
    plannerDate.valueAsDate = new Date();

loadPlanner();

 function createHabit(text, completed = false) {

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="habit-left">
            <input type="checkbox">
            <span>${text}</span>
        </div>
        <button class="delete-btn">🗑️</button>
    `;

    const checkbox = li.querySelector("input");
    const textSpan = li.querySelector("span");

    checkbox.checked = completed;

    if (completed) {
        textSpan.style.textDecoration = "line-through";
        textSpan.style.opacity = "0.6";
    }

    checkbox.addEventListener("change", () => {

        if (checkbox.checked) {
            textSpan.style.textDecoration = "line-through";
            textSpan.style.opacity = "0.6";
        } else {
            textSpan.style.textDecoration = "none";
            textSpan.style.opacity = "1";
        }

        saveHabits();
        updateHabitProgress();
        updateAchievements();

    });

    li.querySelector(".delete-btn").addEventListener("click", () => {

        li.remove();

        saveHabits();
        updateHabitProgress();
        updateAchievements();

    });

    habitList.appendChild(li);

    saveHabits();
    updateHabitProgress();
    updateAchievements();

}
    
addHabitBtn.addEventListener("click", () => {

    const text = habitInput.value.trim();

    if (text === "") {
        showToast("⚠️ Enter a habit.");
        return;
    }

    createHabit(text);

    habitInput.value = "";
    habitInput.focus();

});

habitInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        addHabitBtn.click();
    }

});
// ===============================
// Quick Actions
// ===============================
const quickTask = document.getElementById("quickTask");
const quickTimer = document.getElementById("quickTimer");
const quickHabit = document.getElementById("quickHabit");
const quickAnalytics = document.getElementById("quickAnalytics");
// New Task

// Start Focus Timer
quickTimer.addEventListener("click", () => {
    startTimer();
});

// Add Habit
quickHabit.addEventListener("click", () => {
    habitInput.focus();
});

// View Analytics
quickAnalytics.addEventListener("click", () => {

    const analyticsCard = document.querySelector(".analytics-card");

    analyticsCard.scrollIntoView({
        behavior: "smooth"
    });

});
// Start Focus Timer
quickTimer.addEventListener("click", () => {

    const timerCard = document.querySelector(".timer-card");

    timerCard.scrollIntoView({
        behavior: "smooth"
    });

    startTimer();

});


// View Analytics
quickAnalytics.addEventListener("click", () => {

    const analyticsCard = document.querySelector(".analytics-card");

    analyticsCard.scrollIntoView({
        behavior: "smooth"
    });

});
// New Task
// Start Focus Timer
quickTimer.addEventListener("click", () => {
    startTimer();
});

// Add Habit
quickHabit.addEventListener("click", () => {
    habitInput.focus();
});

// View Analytics
quickAnalytics.addEventListener("click", () => {

    const analyticsCard = document.querySelector(".analytics-card");

    analyticsCard.scrollIntoView({
        behavior: "smooth"
    });

});
// ===============================
// Sidebar Navigation
// ===============================

const navItems = document.querySelectorAll(".menu li");

function setActive(item) {
    navItems.forEach(nav => nav.classList.remove("active"));
    item.classList.add("active");
}

document.getElementById("navDashboard").addEventListener("click", () => {
    document.getElementById("dashboard").scrollIntoView({ behavior: "smooth" });
    setActive(document.getElementById("navDashboard"));
});

document.getElementById("navTasks").addEventListener("click", () => {
    document.getElementById("tasks").scrollIntoView({ behavior: "smooth" });
    setActive(document.getElementById("navTasks"));
});

document.getElementById("navFocus").addEventListener("click", () => {
    document.getElementById("focus").scrollIntoView({ behavior: "smooth" });
    setActive(document.getElementById("navFocus"));
});

document.getElementById("navHabits").addEventListener("click", () => {
    document.getElementById("habits").scrollIntoView({ behavior: "smooth" });
    setActive(document.getElementById("navHabits"));
});
// ===========================
// QUICK ACTION BUTTONS
// New Task
quickTask.addEventListener("click", () => {

    document.getElementById("tasks").scrollIntoView({
        behavior: "smooth"
    });

    document.getElementById("taskInput").focus();

});
// Add Habit
quickHabit.addEventListener("click", () => {

    document.getElementById("habits").scrollIntoView({
        behavior: "smooth"
    });

    document.getElementById("habitInput").focus();

});
// Analytics
quickAnalytics.addEventListener("click", () => {

    document.getElementById("productivity").scrollIntoView({
        behavior: "smooth"
    });

});
// Start Focus
quickTimer.addEventListener("click", () => {

    document.getElementById("focus").scrollIntoView({
        behavior: "smooth"
    });

    startBtn.click();

});
showToast("🎉 Toast System Ready!");
// ===============================
// LOGOUT
// ===============================
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("focusflowUser");

        window.location.href = "login.html";

    });

}