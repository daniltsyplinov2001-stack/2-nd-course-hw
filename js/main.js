const quiz = [
    {
        question: "Какой цвет небо?",
        options: ["1. Красный", "2. Синий", "3. Зеленый"],
        correctAnswer: 2
    },
    {
        question: "Сколько дней в неделе?",
        options: ["1. Шесть", "2. Семь", "3. Восемь"],
        correctAnswer: 2
    },
    {
        question: "Сколько у человека пальцев на одной руке?",
        options: ["1. Четыре", "2. Пять", "3. Шесть"],
        correctAnswer: 2
    }
];

function quizAnswer() {
    let count = 0;

    for (let item of quiz) {
        let popup = Number(
            prompt(`${item.question}
${item.options.join("\n")}`)
        );

        if (popup === item.correctAnswer) {
            count++;
        }
    }

    alert(`Количество правильных ответов: ${count}`);
}



const randomNum = Math.floor(Math.random() * 100) + 1

function randomUserNumber() {

    let userNumber = Number(prompt('Угадайте число от 1 до 100'))

    while (userNumber !== randomNum) {
        randomNum > userNumber
            ? alert('Загаданное число больше')
            : alert('Загаданное число меньше')

        userNumber = Number(prompt('Попробуйте еще раз'))
    }

    alert('Поздравляю, ты угадал число!')
}

function mathGame() {
    const num1 = Math.floor(Math.random() * 10) + 1
    const num2 = Math.floor(Math.random() * 10) + 1

    const operators = ['+', '-', '/', '*']
    const randomOperators = Math.floor(Math.random() * operators.length)
    const operator = operators[randomOperators]

    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '/':
            result = num1 / num2;
            break
        case '*':
            result = num1 * num2;
            break;
    }

    const userAnswer = Number(prompt(`Сколько будет ${num1} ${operator} ${num2} ?`))

    userAnswer === result
        ? alert('Правильно')
        : alert(`Не прввильно, ответ ${result}`)
}

function reverText() {
    const userText = String(prompt('Введите текст'))
    const reverUserText = userText.split('').reverse().join('')
    alert(reverUserText)
}



function rockPaperScissors() {
  const choices = ["камень", "ножницы", "бумага"];

  const userChoice = prompt(
    "Выберите: камень, ножницы или бумага"
  );

  if (userChoice === null) {
    return;
  }

  const user = userChoice.toLowerCase().trim();

  if (!choices.includes(user)) {
    alert("Некорректный выбор!");
    return;
  }

  const randomIndex = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomIndex];

  let result;

  if (user === computerChoice) {
    result = "Ничья!";
  } else if (
    (user === "камень" && computerChoice === "ножницы") ||
    (user === "ножницы" && computerChoice === "бумага") ||
    (user === "бумага" && computerChoice === "камень")
  ) {
    result = "Вы победили!";
  } else {
    result = "Компьютер победил!";
  }

  alert(
    `Ваш выбор: ${user}\n` +
    `Выбор компьютера: ${computerChoice}\n` +
    `Результат: ${result}`
  );
}


const mainColor = document.querySelector('.center');

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}

function changeBackground() {
    mainColor.style.backgroundColor = getRandomColor();
}