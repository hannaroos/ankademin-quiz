//Vill ha quiz frågorna och svaren i JavaScript kod och ha mitt script att automatisk generera quiz appen. 
//Det blir lättare att ta bort eller redigare frågor då. 


//En array med alla mina frågor (lord of the rings).
//Nedan är en array med objects(frågor), där varje objekt (fråga) har flera egenskaper (properties).
//Egenskapen answer har ett objekt och dessa objekt innehåller i sin tur fyra egenskaper (svarsalternativ).

const myQuestions = [
    {
        question: "Fråga 1: Vem spelar Legolas i filmerna?",
        image: "images/fellowship.jpg",
        answers: { //nästlat objekt, där jag har ett objekt i ett objekt.
            A: "Rupert Friend",
            B: "Leonardo DiCaprio",
            C: "Orlando Bloom",
            D: "Viggo Mortensen",
        },
        correctAnswer: "C",
    },
    {
        question: "Fråga 2: Vad är J.R.R. Tolkiens fulla namn?",
        image: "images/tolkien.jpg",
        answers: {
            A: "John Robert Raymond Tolkien",
            B: "John Ronald Reuel Tolkien",
            C: "James Richard Russell Tolkien",
            D: "Jacob Roosevelt Rufus Tolkien",
        },
        correctAnswer: "B",
    },
    {
        question: "Fråga 3: Vilka tre av nedanstående karaktärer är med i the fellowship?",
        image: "images/characters.jpg",
        answers: {
            A: "Frodo Baggins",
            B: "Boromir",
            C: "Saradoc Brandybuck",
            D: "Paladin Took",
            E: "Gandalf",
            F: "Faramir",
        },
        correctAnswer: ["A", "B", "E"], //eftersom det är flera rätta svar gör jag en array.
    },
    {
        question: "Fråga 4: Filmen The Return of The King vann alla Oscars som filmen var nominerad till.",
        image: "images/oscars.jpg",
        answers: {
            A: "Sant",
            B: "Falskt",
        },
        correctAnswer: "A",
    },
    {
        question: "Fråga 5: Vad heter vän på alviska?",
        image: "images/friend.jpg",
        correctAnswer: "mellon", //ingen fråga här eftersom jag tänkte det skulle vara frisvar här.
    },
    {
        question: "Fråga 6: Vems flagga tillhör:",
        image: "images/gondor.png",
        answers: {
            A: "Gondor",
            B: "Rohan",
            C: "Minas Tirith",
            D: "Bree",
        },
        correctAnswer: "A",
    },
    {
        question: "Fråga 7: Vem vann tävlingen att döda flest fiender vid Helm's deep?",
        image: "images/helms.jpg",
        answers: {
            A: "Legolas",
            B: "Gandalf",
            C: "Aragorn",
            D: "Gimli",
        },
        correctAnswer: "D",
    },
    {
        question: "Fråga 8: Vilket folkslag tillhör Aragorn?",
        image: "images/aragorn.jpg",
        answers: {
            A: "Dúnedain",
            B: "Rohirrim",
            C: "Númenor",
            D: "Haradrim",
        },
        correctAnswer: "A",
    },
    {
        question: "Fråga 9: Vem är huvudfienden i Lord of the Rings?",
        image: "images/balrog.jpg",
        answers: {
            A: "Saruman",
            B: "Sauron",
            C: "Gollum",
            D: "Shelob",
        },
        correctAnswer: "B",
    },
    {
        question: "Fråga 10: Vilken av nedanstående citat är från Gandalf?",
        image: "images/gandalf.jpg",
        answers: {
            A: "Not all those who wander are lost.",
            B: "Even the smallest person can change the course of the future.",
            C: "There’s some good in this world, Mr. Frodo … and it’s worth fighting for.",
            D: "A wizard is never late, Frodo Baggins. Nor is he early; he arrives precisely when he means to.",
        },
        correctAnswer: "D",
    },
    {
        question: "Bonusfråga: Vilken av nedanstående alternativ är Gandalf?",
        image: "images/maiar.jpg",
        answers: {
            A: "Människa",
            B: "Alv",
            C: "Maiar",
            D: "Valar",
        },
        correctAnswer: "C",
    },    
]

const title = document.querySelector("#title");
const image = document.querySelector("img");
const darkModeBtn = document.querySelector("#dark-mode-btn");
const startBtn = document.querySelector("#start-btn");
const nextBtn = document.querySelector("#next-btn");
const mainContainer = document.querySelector(".container");
const questionContainer = document.querySelector("#question-container");
const questionElement = document.querySelector("#question");
const questionImage = document.querySelector("#question-image");
const answerBtns = document.querySelector("#answer-btns");
const btn = document.querySelector(".btn");
const scoreContainer = document.querySelector("#score-container");
const resultBtn = document.querySelector("#result-btn");
const inputAnswer = document.querySelector("#input-answer");
const answerFeedback = document.querySelector("#answer-feedback");
let currentQuestionIndex = 0;
let selectedAnswer = 0;
let score = 0;

function setTitle() {
    title.classList.remove("hide");
}

setTitle();

function startingImage() {
    image.src = "images/shire.jpg";
}

startingImage();

//Kan ändra till dark mode med knappen:
function changeToDarkMode(){
    darkModeBtn.addEventListener("click", () => {
        mainContainer.classList.toggle("dark");
    });
}

changeToDarkMode();

//När man klickar på "Börja quiz" knappen körs funktionen startQuiz:
startBtn.addEventListener("click", startQuiz) 
nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex !==4) {
        checkMultipleAnswers();
    }
    setTimeout(() => {
        currentQuestionIndex++; //adderar en så att det blir nästa index (nästa fråga i arrayen)
        nextQuestion();
    }, 1000);     
})

//En funktion som startar quizet och visar frågorna:
function startQuiz(){
    currentQuestionIndex = 0;
    title.classList.add("hide");
    image.classList.add("hide");
    startBtn.classList.add("hide"); //När Börja quiz-knappen har klickats på ska knappen försvinna. 
    questionContainer.classList.remove("hide"); //Efteråt ska frågorna visas och eftersom det är en hide-klass redan runt frågorna med display:none ska klassen 
    //försvinna när quizet startas så frågorna kan visas.  
    resetScore();
    nextQuestion();  
}

function nextQuestion(){
    resetState();
    showQuestion([currentQuestionIndex])
}

function showQuestion() {
    questionElement.textContent = myQuestions[currentQuestionIndex].question;

    //kontrollerar om frågan har en bild:
    if (myQuestions[currentQuestionIndex].image) {
            const img = document.createElement("img");
            img.src = myQuestions[currentQuestionIndex].image;
            questionImage.appendChild(img);            
        }

    //kontrollerar om frågan innehåller fritextsvar:
    if (currentQuestionIndex === 4) {
        showTextAnswer();
    } else {
    //Skapar svarsalternativen för alla andra frågor:
    for (letter in myQuestions[currentQuestionIndex].answers) { //for in loop går igenom varje egenskap i ett objekt. Svarsalternativen är ett objekt i min array.
        const button = document.createElement("button");
        button.textContent = myQuestions[currentQuestionIndex].answers[letter]; 
        button.classList.add("btn");
        button.dataset.answer = letter; //sparar informationen
        if (myQuestions[currentQuestionIndex].correctAnswer === letter) {
            button.dataset.correctAnswer = myQuestions[currentQuestionIndex].correctAnswer; //dataset tillåter tillgång till data attributen 
        } else if (myQuestions[currentQuestionIndex].correctAnswer.includes(letter)) { //använder include till de frågor där de rätta svaren är flera och är därför en array
            button.dataset.correctAnswer = myQuestions[currentQuestionIndex].correctAnswer;
        };

        button.addEventListener("click", selectAnswer);
        answerBtns.appendChild(button);
    }  
    }               
}

function resetState(){
    nextBtn.classList.add("hide");
    //tar bort knapparna
    while (answerBtns.firstChild) { //Ny loop, om det finns ett barn (firstChild) i answerBtn vill vi ta bort dem. 
        answerBtns.removeChild(answerBtns.firstChild);
    }
    //tar bort bilderna:
    while (questionImage.firstChild) {
        questionImage.removeChild(questionImage.firstChild);
    }

    inputAnswer.classList.add("hide");
    inputAnswer.disabled = false;
    inputAnswer.value = "";
    answerFeedback.textContent = "";
}

function selectAnswer(e){
    const selectedButton = e.target //targetar knappen som klickas på
    selectedButton.classList.toggle("selected");
    
    nextBtn.classList.remove("hide");
    if (myQuestions.length > currentQuestionIndex + 1) {
        nextBtn.classList.remove("hide");
    } else {
        checkMultipleAnswers();
        disableAnswerButtons();
        startBtn.textContent = "Börja om";
        startBtn.classList.remove("hide");
        nextBtn.classList.add("hide");
        showScore();
    }
}

// function checkAnswer (answer) {
//     if (myQuestions[currentQuestionIndex].correctAnswer === answer) {
//         score++;
//         console.log(score);
//     }
// }

function setStatusClass(element, correct) {
    clearStatusClass(element)
    if (correct) {
        element.classList.add("correct");
    } else {
        element.classList.add("incorrect");
    }
}

function clearStatusClass(element) {
    element.classList.remove("correct");
    element.classList.remove("incorrect");
}

function showScore(){
    scoreContainer.classList.remove("hide");
    
    resultBtn.addEventListener("click", () => {
        if (myQuestions.length * 0.75 < score) {
           resultBtn.textContent = `Riktigt bra jobbat! Du fick ${score} rätt av 13 möjliga!` 
           resultBtn.style.backgroundColor = "green";
        } else if (myQuestions.length * 0.50 <= score){
            resultBtn.textContent = `Bra! Du fick ${score} rätt av 13 möjliga!`
            resultBtn.style.backgroundColor = "orange";
        } else {
           resultBtn.textContent = `Underkänt, du fick ${score} rätt av 13 möjliga!`
           resultBtn.style.backgroundColor = "red"; 
        }
    });
}

function resetScore(){
    score = 0;
    scoreContainer.classList.add("hide");
    resultBtn.textContent = "Se resultat";
    resultBtn.style.backgroundColor = "";
}

function checkMultipleAnswers() {
    const answerElements = Array.from(answerBtns.children)

    answerElements.forEach(button => {
        const selected = button.classList.contains("selected");
        const correct = myQuestions[currentQuestionIndex].correctAnswer.includes(button.dataset.answer);
        setStatusClass(button, correct);

        if (selected && correct) {
            score++;
        };
    });
}

function disableAnswerButtons() {
    const answerElements = Array.from(answerBtns.children)

    answerElements.forEach(button => {
        button.disabled = true;
    });
}


function showTextAnswer() {
    inputAnswer.classList.remove("hide");    
}

function checkTextAnswer(e){   

    //kontrollerar att om det inte handlar om fråga 5 ska koden inte köras:
    if (currentQuestionIndex !==4) {
        return;
    }

    if (e.key === "Enter") {
        e.preventDefault();
        const correct = myQuestions[currentQuestionIndex].correctAnswer;
        let text = inputAnswer.value.trim();
        let result = text.toLowerCase();
                
        if (result === correct) {
            score++;
            answerFeedback.textContent = "Rätt svar!"
            answerFeedback.style.color = "green";
        } else {
            answerFeedback.textContent = `Fel svar! Rätt svar är ${correct}.`
            answerFeedback.style.color = "red";
        }
        inputAnswer.disabled = true;
        nextBtn.classList.remove("hide");
    }
}

inputAnswer.addEventListener("keydown", checkTextAnswer);

