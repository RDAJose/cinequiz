const API_URL = "http://localhost:8080/api/preguntas";
const POINTS_PER_ANSWER = 10;
const PLACEHOLDER_IMAGE = "img/placeholder.jpg";
const LOCAL_HOSTNAMES = ["localhost", "127.0.0.1"];

const startScreen = document.querySelector("#startScreen");
const quizScreen = document.querySelector("#quizScreen");
const resultScreen = document.querySelector("#resultScreen");

const startButton = document.querySelector("#startButton");
const nextButton = document.querySelector("#nextButton");
const restartButton = document.querySelector("#restartButton");

const scoreLabel = document.querySelector("#scoreLabel");
const questionLabel = document.querySelector("#questionLabel");
const progressLabel = document.querySelector("#progressLabel");
const categoryLabel = document.querySelector("#categoryLabel");
const questionText = document.querySelector("#questionText");
const imageFrame = document.querySelector("#imageFrame");
const questionImage = document.querySelector("#questionImage");
const answersList = document.querySelector("#answersList");

const correctCount = document.querySelector("#correctCount");
const wrongCount = document.querySelector("#wrongCount");
const finalScore = document.querySelector("#finalScore");
const percentageScore = document.querySelector("#percentageScore");

const serverErrorMessage = document.createElement("p");
serverErrorMessage.textContent = "No se pudo conectar con el servidor Java. Asegúrate de que el backend está arrancado.";
serverErrorMessage.style.cssText = `
  position: fixed;
  top: 84px;
  left: 50%;
  z-index: 20;
  width: min(calc(100% - 32px), 520px);
  margin: 0;
  padding: 12px 14px;
  transform: translateX(-50%);
  color: #7d1d2b;
  background: #ffe3e8;
  border: 1px solid rgba(217, 75, 92, 0.45);
  border-radius: 8px;
  box-shadow: 0 12px 28px rgba(36, 32, 56, 0.16);
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.4;
`;
serverErrorMessage.hidden = true;
startButton.insertAdjacentElement("beforebegin", serverErrorMessage);

let gameQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let hasAnswered = false;

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((item) => {
    item.classList.remove("screen--active");
  });

  screen.classList.add("screen--active");
}

function showServerError() {
  serverErrorMessage.hidden = false;
}

function hideServerError() {
  serverErrorMessage.hidden = true;
}

function getLocalQuestions() {
  if (typeof preguntas !== "undefined" && Array.isArray(preguntas)) {
    return preguntas;
  }

  return [];
}

function shuffleQuestions(questions) {
  const shuffledQuestions = [...questions];

  for (let index = shuffledQuestions.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledQuestions[index], shuffledQuestions[randomIndex]] = [shuffledQuestions[randomIndex], shuffledQuestions[index]];
  }

  return shuffledQuestions;
}

function hasValidQuestions(questions) {
  return Array.isArray(questions) && questions.length > 0;
}

function isLocalMode() {
  return LOCAL_HOSTNAMES.includes(window.location.hostname);
}

async function loadQuestionsFromJava() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Respuesta no válida del servidor Java: ${response.status}`);
  }

  const javaQuestions = await response.json();

  if (!hasValidQuestions(javaQuestions)) {
    throw new Error("El servidor Java no devolvió preguntas.");
  }

  return javaQuestions;
}

async function prepareQuestions() {
  const localQuestions = getLocalQuestions();

  if (!isLocalMode()) {
    console.log("Modo GitHub Pages: usando preguntas locales");
    hideServerError();
    return shuffleQuestions(localQuestions);
  }

  console.log("Modo local: intentando cargar preguntas desde backend Java");

  try {
    const javaQuestions = await loadQuestionsFromJava();
    hideServerError();
    return shuffleQuestions(javaQuestions);
  } catch (error) {
    console.warn(error);
    showServerError();

    if (hasValidQuestions(localQuestions)) {
      return shuffleQuestions(localQuestions);
    }

    return [];
  }
}

function updateTopbar() {
  const totalQuestions = gameQuestions.length || getLocalQuestions().length;
  const gameIsVisible = quizScreen.classList.contains("screen--active");
  const displayedQuestion = gameIsVisible ? currentQuestionIndex + 1 : currentQuestionIndex;

  scoreLabel.textContent = `${score} pts`;
  questionLabel.textContent = `${Math.min(displayedQuestion, totalQuestions)}/${totalQuestions}`;
}

async function startGame() {
  startButton.disabled = true;
  restartButton.disabled = true;
  startButton.textContent = "Cargando...";

  gameQuestions = await prepareQuestions();

  startButton.disabled = false;
  restartButton.disabled = false;
  startButton.textContent = "Empezar partida";

  if (!hasValidQuestions(gameQuestions)) {
    updateTopbar();
    return;
  }

  currentQuestionIndex = 0;
  score = 0;
  correctAnswers = 0;
  wrongAnswers = 0;
  hasAnswered = false;

  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const currentQuestion = gameQuestions[currentQuestionIndex];

  hasAnswered = false;
  answersList.innerHTML = "";
  nextButton.hidden = true;

  imageFrame.hidden = false;
  questionImage.hidden = false;
  questionImage.dataset.fallbackTried = "false";
  questionImage.removeAttribute("src");
  questionImage.src = currentQuestion.imagen;
  questionImage.alt = `Imagen de ${currentQuestion.opciones[currentQuestion.correcta]}`;

  categoryLabel.textContent = currentQuestion.categoria;
  progressLabel.textContent = `Pregunta ${currentQuestionIndex + 1} de ${gameQuestions.length}`;
  questionText.textContent = currentQuestion.pregunta;

  currentQuestion.opciones.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(index));
    answersList.appendChild(button);
  });

  updateTopbar();
}

function selectAnswer(selectedIndex) {
  if (hasAnswered) {
    return;
  }

  hasAnswered = true;

  const currentQuestion = gameQuestions[currentQuestionIndex];
  const answerButtons = document.querySelectorAll(".answer-button");
  const isCorrect = selectedIndex === currentQuestion.correcta;

  answerButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === currentQuestion.correcta) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && !isCorrect) {
      button.classList.add("wrong");
    }
  });

  if (isCorrect) {
    score += POINTS_PER_ANSWER;
    correctAnswers += 1;
  } else {
    wrongAnswers += 1;
  }

  nextButton.hidden = false;
  updateTopbar();
}

function goToNextQuestion() {
  currentQuestionIndex += 1;

  if (currentQuestionIndex >= gameQuestions.length) {
    showResults();
    return;
  }

  renderQuestion();
}

function showResults() {
  const percentage = Math.round((correctAnswers / gameQuestions.length) * 100);

  correctCount.textContent = correctAnswers;
  wrongCount.textContent = wrongAnswers;
  finalScore.textContent = score;
  percentageScore.textContent = `${percentage}%`;
  questionLabel.textContent = `${gameQuestions.length}/${gameQuestions.length}`;

  showScreen(resultScreen);
}

function handleMissingImage() {
  if (questionImage.dataset.fallbackTried !== "true") {
    questionImage.dataset.fallbackTried = "true";
    questionImage.src = PLACEHOLDER_IMAGE;
    questionImage.alt = "Imagen de respaldo de CineQuiz";
    return;
  }

  questionImage.hidden = true;
  imageFrame.hidden = true;
}

startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", startGame);
questionImage.addEventListener("error", handleMissingImage);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {
      console.info("Service worker no registrado en este entorno.");
    });
  });
}

updateTopbar();
