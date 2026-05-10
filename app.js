const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    if (!taskList) {
        return;
    }

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        const taskContent = document.createElement("div");
        taskContent.className = "task-content";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        checkbox.addEventListener("change", function() {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Видалити";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        taskContent.appendChild(checkbox);
        taskContent.appendChild(taskText);

        li.appendChild(taskContent);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Введіть текст задачі.");
        return;
    }

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    taskInput.value = "";

    saveTasks();
    renderTasks();
}

function clearCompletedTasks() {
    tasks = tasks.filter(function(task) {
        return task.completed === false;
    });

    saveTasks();
    renderTasks();
}

if (addTaskBtn) {
    addTaskBtn.addEventListener("click", addTask);
}

if (taskInput) {
    taskInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            addTask();
        }
    });
}

if (clearCompletedBtn) {
    clearCompletedBtn.addEventListener("click", clearCompletedTasks);
}

renderTasks();























// Генератор паролів


const lengthInput = document.getElementById("lengthInput");
const lengthValue = document.getElementById("lengthValue");
const lowercaseCheck = document.getElementById("lowercaseCheck");
const uppercaseCheck = document.getElementById("uppercaseCheck");
const numbersCheck = document.getElementById("numbersCheck");
const symbolsCheck = document.getElementById("symbolsCheck");
const generatePasswordBtn = document.getElementById("generatePasswordBtn");
const passwordOutput = document.getElementById("passwordOutput");
const copyPasswordBtn = document.getElementById("copyPasswordBtn");
const strengthText = document.getElementById("strengthText");

const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-=[]{};:,.<>?";

function getRandomCharacter(characters) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    return characters[randomIndex];
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        const temp = array[i];
        array[i] = array[randomIndex];
        array[randomIndex] = temp;
    }

    return array;
}

function generatePassword() {
    const passwordLength = Number(lengthInput.value);

    let selectedCharacters = "";
    let requiredCharacters = [];

    if (lowercaseCheck.checked) {
        selectedCharacters += lowercaseChars;
        requiredCharacters.push(getRandomCharacter(lowercaseChars));
    }

    if (uppercaseCheck.checked) {
        selectedCharacters += uppercaseChars;
        requiredCharacters.push(getRandomCharacter(uppercaseChars));
    }

    if (numbersCheck.checked) {
        selectedCharacters += numberChars;
        requiredCharacters.push(getRandomCharacter(numberChars));
    }

    if (symbolsCheck.checked) {
        selectedCharacters += symbolChars;
        requiredCharacters.push(getRandomCharacter(symbolChars));
    }

    if (selectedCharacters === "") {
        alert("Оберіть хоча б один тип символів.");
        return;
    }

    let passwordArray = requiredCharacters;

    for (let i = passwordArray.length; i < passwordLength; i++) {
        passwordArray.push(getRandomCharacter(selectedCharacters));
    }

    passwordArray = shuffleArray(passwordArray);

    const password = passwordArray.join("");

    passwordOutput.value = password;
    checkPasswordStrength(passwordLength);
}

function checkPasswordStrength(length) {
    let selectedTypes = 0;

    if (lowercaseCheck.checked) {
        selectedTypes++;
    }

    if (uppercaseCheck.checked) {
        selectedTypes++;
    }

    if (numbersCheck.checked) {
        selectedTypes++;
    }

    if (symbolsCheck.checked) {
        selectedTypes++;
    }

    strengthText.classList.remove("strength-weak", "strength-medium", "strength-strong");

    if (length < 10 || selectedTypes <= 1) {
        strengthText.textContent = "Надійність пароля: слабкий пароль.";
        strengthText.classList.add("strength-weak");
    } else if (length < 16 || selectedTypes === 2) {
        strengthText.textContent = "Надійність пароля: середній пароль.";
        strengthText.classList.add("strength-medium");
    } else {
        strengthText.textContent = "Надійність пароля: надійний пароль.";
        strengthText.classList.add("strength-strong");
    }
}

function copyPassword() {
    if (passwordOutput.value === "") {
        alert("Спочатку згенеруйте пароль.");
        return;
    }

    passwordOutput.select();
    document.execCommand("copy");

    alert("Пароль скопійовано.");
}

if (lengthInput) {
    lengthInput.addEventListener("input", function() {
        lengthValue.textContent = lengthInput.value;
    });
}

if (generatePasswordBtn) {
    generatePasswordBtn.addEventListener("click", generatePassword);
}

if (copyPasswordBtn) {
    copyPasswordBtn.addEventListener("click", copyPassword);
}