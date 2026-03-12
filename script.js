const sentences = `The quick brown fox jumps over the lazy dog . Sphinx of black quartz, judge my vow . Pack my box with five dozen liquor jugs . How vexingly quick daft zebras jump !`;

const sentenceElement = document.getElementById("sentence");
const inputElement = document.getElementById("input");
const startButton = document.getElementById("start-btn");
const timerElement = document.getElementById("timer");
const speedElement = document.getElementById("speed");
const accuracyElement = document.getElementById("accuracy");
const resultElement = document.getElementById("result");
const retryButton = document.getElementById("retry-btn");

let timeLeft = 30;
let timer;
let timeout;

// Start Test
startButton.addEventListener("click", startTest);

function startTest() {

    // show sentence
    sentenceElement.textContent = sentences;

    // enable input
    inputElement.disabled = false;
    inputElement.focus();

    // disable start button
    startButton.disabled = true;

    // start timer
    timeLeft = 30;
    timerElement.textContent = `00:${timeLeft}`;

    timer = setInterval(() => {
        timeLeft--;

        if (timeLeft < 10) {
            timerElement.textContent = `00:0${timeLeft}`;
        } else {
            timerElement.textContent = `00:${timeLeft}`;
        }

        if (timeLeft === 0) {
            clearInterval(timer);
        }

    }, 1000);

    // stop test after 30 seconds
    timeout = setTimeout(endTest, 30000);
}


// End Test
function endTest() {

    clearInterval(timer);

    inputElement.disabled = true;
    startButton.disabled = true;

    const typedText = inputElement.value;
    const originalText = sentences;

    // Speed calculation
    const typedWords = typedText.trim().split(" ");
    const correctWords = typedWords.filter(word =>
        originalText.includes(word)
    );

    const wpm = Math.round((correctWords.length / 30) * 60);

    // Accuracy calculation
    let correctChars = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === originalText[i]) {
            correctChars++;
        }
    }

    const accuracy = Math.round((correctChars / originalText.length) * 100);

    // show results
    speedElement.textContent = wpm + " WPM";
    accuracyElement.textContent = accuracy + "%";

    resultElement.style.display = "block";
}


// Retry Test
retryButton.addEventListener("click", retryTest);

function retryTest() {

    clearInterval(timer);
    clearTimeout(timeout);

    // reset UI
    startButton.disabled = false;
    inputElement.disabled = true;
    inputElement.value = "";

    sentenceElement.textContent = "";

    timerElement.textContent = "00:30";

    resultElement.style.display = "none";
}