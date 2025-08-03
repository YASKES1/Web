const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const playerForm = document.getElementById("player-form");
const playerNameInput = document.getElementById("player-name");
const restartButton = document.getElementById("restart-button");
const leaderboardList = document.getElementById("leaderboard-list");

const box = 20; // Размер клетки
let snake = [];
snake[0] = { x: 10 * box, y: 10 * box };

let food = {
    x: Math.floor(Math.random() * (canvas.width / box)) * box,
    y: Math.floor(Math.random() * (canvas.height / box)) * box,
};

let direction = "";
let score = 0;
let playerName = ""; // Имя игрока

// Лидеры
const MAX_LEADERS = 5; // Максимум 5 записей
let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

// Обновление таблицы лидеров
function updateLeaderboard() {
    leaderboardList.innerHTML = "";
    leaderboard.forEach(entry => {
        const listItem = document.createElement("li");
        listItem.textContent = `${entry.name}: ${entry.score}`;
        leaderboardList.appendChild(listItem);
    });
}

// Добавляем игрока в таблицу лидеров
function saveScore(name, score) {
    leaderboard.push({ name, score });
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, MAX_LEADERS); // Оставляем только топ-5
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
    updateLeaderboard();
}

// Управление с клавиатуры
document.addEventListener("keydown", event => {
    if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

// Рисуем змейку
function drawSnake() {
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "green" : "lightgreen";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "darkgreen";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }
}

// Рисуем еду
function drawFood() {
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);
}

// Конец игры
function gameOver() {
    clearInterval(game); // Останавливаем игру
    saveScore(playerName, score); // Сохраняем результат
    alert(`Game Over! Your score is ${score}`);

    // Показываем кнопку перезапуска
    restartButton.style.display = "block";
    canvas.style.display = "none";
    updateLeaderboard();
}

// Главная функция игры
function drawGame() {
    // Проверяем, врезалась ли змея в саму себя
    if (snake.slice(1).some(segment => segment.x === snake[0].x && segment.y === snake[0].y)) {
        gameOver();
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSnake();
    drawFood();

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Направление движения змеи
    if (direction === "UP") snakeY -= box;
    if (direction === "DOWN") snakeY += box;
    if (direction === "LEFT") snakeX -= box;
    if (direction === "RIGHT") snakeX += box;

    // Перемещение змеи через границы игрового поля
    if (snakeX < 0) snakeX = canvas.width - box; // Если вышла слева — появится справа
    if (snakeX >= canvas.width) snakeX = 0;      // Если вышла справа — появится слева
    if (snakeY < 0) snakeY = canvas.height - box; // Если вышла сверху — появится снизу
    if (snakeY >= canvas.height) snakeY = 0;      // Если вышла снизу — появится сверху

    // Если змея съела еду
    if (snakeX === food.x && snakeY === food.y) {
        score++;
        document.getElementById("score").textContent = `Score: ${score}`;
        food = {
            x: Math.floor(Math.random() * (canvas.width / box)) * box,
            y: Math.floor(Math.random() * (canvas.height / box)) * box,
        };
    } else {
        snake.pop(); // Убираем последний сегмент, если еда не съедена
    }

    // Добавляем новый сегмент (голову)
    let newHead = { x: snakeX, y: snakeY };
    snake.unshift(newHead);
}


// Перезапуск игры
function restartGame() {
    score = 0;
    snake = [{ x: 10 * box, y: 10 * box }];
    direction = "";
    document.getElementById("score").textContent = `Score: 0`;

    restartButton.style.display = "none"; // Прячем кнопку перезапуска
    canvas.style.display = "block"; // Показываем игровое поле

    game = setInterval(drawGame, 100); // Запускаем новую игру
}


function gameOver() {
    clearInterval(game); // Останавливаем игру
    saveScore(playerName, score); // Сохраняем результат
    alert(`Game Over! Your score is ${score}`);

    // Показываем кнопку перезапуска и центруем ее
    restartButton.style.display = "block";
    restartButton.style.margin = "20px auto"; // Центрируем кнопку
    canvas.style.display = "none"; // Прячем игровое поле
    updateLeaderboard();
}


// Обработка клика по кнопке "Restart"
restartButton.addEventListener("click", restartGame);

// Обработка отправки формы
playerForm.addEventListener("submit", event => {
    event.preventDefault();
    playerName = playerNameInput.value.trim();
    if (!playerName) return;

    score = 0;
    snake = [{ x: 10 * box, y: 10 * box }];
    direction = "";
    document.getElementById("score").textContent = `Score: 0`;

    canvas.style.display = "block";
    playerForm.style.display = "none";

    game = setInterval(drawGame, 100);
});

// Инициализация
updateLeaderboard();
canvas.style.display = "none";



















