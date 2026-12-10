//Vill ha quiz frågorna och svaren i JavaScript kod och ha mitt script att automatisk generera quiz appen. 
//Det blir lättare att ta bort eller redigare frågor då. 


//En array med alla mina frågor (lord of the rings).
//Nedan är en array med objects(frågor), där varje objekt (fråga) har flera egenskaper (properties).
//Egenskapen answers innehåller ett objekt med svarsalternativen.

//---------------------------------1. Frågedata ------------------------------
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
        question: "Fråga 2: Vad är J.R.R. Tolkiens fullständiga namn?",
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
        question: "Fråga 3: Vilka tre av nedanstående karaktärer är med i the Fellowship?",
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
        question: "Fråga 4: Filmen The Return of the King vann alla Oscars som filmen var nominerad till.",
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
        question: "Fråga 6: Vilka flagga är detta:",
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
        question: "Fråga 7: Vem vann tävlingen att döda flest fiender vid Helm's Deep?",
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
        question: "Fråga 10: Vilket av nedanstående citat är från Gandalf?",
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
        question: "Bonusfråga: Vilket av nedanstående alternativ är Gandalf?",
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

//---------------------------------2. DOM-element ------------------------------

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
const scoreContainer = document.querySelector("#score-container");
const resultBtn = document.querySelector("#result-btn");
const inputAnswer = document.querySelector("#input-answer");
const answerFeedback = document.querySelector("#answer-feedback");

//---------------------------------3. Globala variabler ------------------------------

const maxScore = 13;
let currentQuestionIndex = 0;
let score = 0;

//---------------------------------4. Initiering ------------------------------

title.classList.remove("hide");
image.src = "images/shire.jpg";

//Kan ändra till dark mode med knappen:
function changeToDarkMode(){
    darkModeBtn.addEventListener("click", () => {
        mainContainer.classList.toggle("dark");
    });
}

changeToDarkMode();

//När man klickar på "Börja quiz" knappen körs funktionen startQuiz:
startBtn.addEventListener("click", startQuiz) 

//När man klickar på nästa fråga:
nextBtn.addEventListener("click", () => {
    nextBtn.disabled = true;

    if (currentQuestionIndex !==4) {
        checkAnswers();
    }
    setTimeout(() => {
        currentQuestionIndex++; //adderar en så att det blir nästa index (nästa fråga i arrayen)
        nextQuestion();
    }, 1000);     
})

//---------------------------------5. Starta och navigera i quizet ------------------------------

//En funktion som startar quizet och visar frågorna:
function startQuiz(){
    currentQuestionIndex = 0; //Återställer dess värde för när quizet börjas om, därav viktig att ha här.
    title.classList.add("hide");
    image.classList.add("hide");
    startBtn.classList.add("hide"); //När Börja quiz-knappen har klickats på ska knappen försvinna. 
    questionContainer.classList.remove("hide"); //Efteråt ska frågorna visas och eftersom det är en hide-klass redan runt frågorna med display:none ska klassen 
    //försvinna när quizet startas så frågorna kan visas.  
    resetScore();
    nextQuestion();  
}

function nextQuestion(){
    nextBtn.disabled = false;
    resetState();
    showQuestion(); //hämtar och visar rätt fråga från min array. 
}

//---------------------------------6. Visa frågor och svarsalternativ ------------------------------

function showQuestion() {
    const currentQuestion = myQuestions[currentQuestionIndex];

    questionElement.textContent = currentQuestion.question; //hämtar question från det aktuella frågeobjektet.

    //kontrollerar om frågan har en bild:
    if (currentQuestion.image) {
        const img = document.createElement("img");
        img.src = currentQuestion.image; //anger bildens sökväg, hämtar det från frågeobjektets image. 
        questionImage.appendChild(img); //lägger till bildelementet som ett barn till questionImage.             
    }

    //kontrollerar om frågan innehåller fritextsvar:
    if (currentQuestionIndex === 4) {
        showTextAnswer();
    } else {
        //Skapar svarsalternativen för alla andra frågor.
        //Använder in for ... in loop som är en loop som går igenom egenskaperna (keys) i ett objekt:
        for (const letter in currentQuestion.answers) { //loopen går igenom varje egenskap i mitt objekt (svarsalternativen) och tilldelar letter värdet av varje bokstav, en i taget (A, B, C, D).
            const button = document.createElement("button");
            button.textContent = currentQuestion.answers[letter]; //hämtar svarstexten från mitt objekt med hjälp av letter (A, B, C, D) så att varje knapp får ett eget svarsalternativ istället för hela objektet. 
            button.classList.add("btn");
            //dataset gör det möjligt att spara egen information direkt på ett HTML-element genom JavaScript:
            button.dataset.answer = letter; //Sparar bokstaven för svarsalternativet som ett data-attribut på knappen så att jag kan komma åt informationen senare. Data-attribut låter mig spara information på HTML som jag sedan kan använda i min kod.
            
            //Efter att ha sparat letter med dataset vill jag koppla informationen om rätt svar till själva knappen. Detta sker på två sätt.
            //1. Kontrollerar att correctAnswer är samma som letter, gäller för frågor med ett rätt svar.
            //2. Använder include till de frågor där de rätta svaren är flera och är därför en array, kontrollerar om correctAnswer innehåller letter.
            if (currentQuestion.correctAnswer === letter || currentQuestion.correctAnswer.includes(letter)) {
                button.dataset.correctAnswer = currentQuestion.correctAnswer; //sparar informationen om vilket svar som är rätt direkt på knappen.
            }           

            button.addEventListener("click", selectAnswer);
            answerBtns.appendChild(button);
        }  
    }               
}

function showTextAnswer() {
    inputAnswer.classList.remove("hide");    
}

//---------------------------------7. Återställ quizet ------------------------------

function resetState(){
    nextBtn.classList.add("hide");
    //tar bort knapparna
    while (answerBtns.firstChild) { //Ny loop, om det finns ett barn (firstChild) i answerBtn vill vi ta bort dem. 
        answerBtns.removeChild(answerBtns.firstChild);
    }
    //tar bort bilderna:
    if (questionImage.firstChild) {
        questionImage.removeChild(questionImage.firstChild);
    }

    inputAnswer.classList.add("hide");
    inputAnswer.disabled = false;
    inputAnswer.value = "";
    answerFeedback.textContent = "";
}

// Funktionen återställer poängen till 0, döljer scorecontainern och återställer resultatknappens färg inför ett nytt quiz:
function resetScore(){
    score = 0;
    scoreContainer.classList.add("hide");
    resultBtn.textContent = "Se resultat";
    resultBtn.style.backgroundColor = "";
}

//---------------------------------8. Hantera och kontrollera svar ------------------------------

function selectAnswer(e){
    const answerElements = getAnswerElements();
    const selectedButton = e.target //targetar knappen som klickas på


    if(currentQuestionIndex === 2){
        selectedButton.classList.toggle("selected");
    } else {
        answerElements.forEach(button => {
            button.classList.remove("selected")
        })
        selectedButton.classList.add("selected");
    }

    if (myQuestions.length > currentQuestionIndex + 1) {
        nextBtn.classList.remove("hide");
    } else {
        disableAnswerButtons();
        checkAnswers();
        startBtn.textContent = "Börja om";
        startBtn.classList.remove("hide");
        scoreContainer.classList.remove("hide");
    }
}

//Kontrollerar användarens valda svar mot de korrekta svaren.
function checkAnswers() {
    const answerElements = getAnswerElements();

    // Kontrollerar för varje knapp om den är vald (selected) och om svaret är korrekt (correct) genom att jämföra med rätt svar i frågearrayen.
    answerElements.forEach(button => {
        const selected = button.classList.contains("selected"); //kontrollerar nedan om knappen har klassen Selected
        const correct = myQuestions[currentQuestionIndex].correctAnswer.includes(button.dataset.answer); //jämför knappens dataset.answer med korrekta svaret som hämtas från min array för den aktuella frågan
        setStatusClass(button, correct);

        // Kontrollerar om användaren har valt rätt svar och lägger i så fall till poäng i quizet:
        if (selected && correct) {
            score++;
            console.log(score);
        };
    });
}

// Funktionen kontrollerar användarens fritextsvar på fråga 5.
// Svaret jämförs med det korrekta svaret utan att ta hänsyn till stora och små bokstäver.
// Beroende på om svaret är rätt eller fel visas feedback och poängen uppdateras.
// Slutligen inaktiveras textfältet och nästa-knappen visas igen.
function checkTextAnswer(e){   

    //kontrollerar att om det inte handlar om fråga 5 ska koden inte köras:
    if (currentQuestionIndex !==4) {
        return;
    }

    if (e.key === "Enter") {
        e.preventDefault();
        const correct = myQuestions[currentQuestionIndex].correctAnswer;
        let result = inputAnswer.value.trim().toLowerCase();
        let resultMessage = "";
        let resultColor = "";
                
        if (result === correct) {
            score++;
            resultMessage = "Rätt svar!"
            resultColor = "green";
        } else {
            resultMessage = `Fel svar! Rätt svar är ${correct}.`
            resultColor = "red";
        }
        answerFeedback.textContent = resultMessage;
        answerFeedback.style.color = resultColor;
        inputAnswer.disabled = true;
        nextBtn.classList.remove("hide");
    }
}

// Lyssnar efter tangenttryckningar i textfältet och kör checkTextAnswer när användaren trycker på en tangent.
inputAnswer.addEventListener("keydown", checkTextAnswer);

//---------------------------------9. Hjälpfunktioner ------------------------------

//hämtar knapparna och returnerar dem som en array
function getAnswerElements() {
    const answerElements = Array.from(answerBtns.children)
    return answerElements;
}

// Funktionen loopar igenom alla svarsknappar och inaktiverar dem så att användaren inte kan ändra sina svar.
// Använder samma array från getAnswerElements för att inaktivera knapparna. 
function disableAnswerButtons() {
    const answerElements = getAnswerElements();

    answerElements.forEach(button => {
        button.disabled = true;
    });
}

// Funktionen återställer först eventuell tidigare status och ändrar sedan utseendet på elementet(knapparna) beroende på om svaret är rätt eller fel.
function setStatusClass(button, correct) {
    clearStatusClass(button)
    if (correct) {
        button.classList.add("correct");
    } else {
        button.classList.add("incorrect");
    }
}

function clearStatusClass(button) {
    button.classList.remove("correct");
    button.classList.remove("incorrect");
}

//---------------------------------10. Visa resultat ------------------------------

// Funktionen visar resultatet genom att ta bort hide-klassen från resultatelementet.
// När användaren klickar på resultatknappen visas en text som anpassas efter hur många poäng användaren fått.
function showScore(){
    scoreContainer.classList.remove("hide");

    const scoreMessage = `Du fick ${score} rätt av ${maxScore} möjliga!`;
    let resultMessage = "";

    if (maxScore * 0.75 < score) {
           resultMessage = `Riktigt bra jobbat! ` 
           resultBtn.style.backgroundColor = "green";
        } else if (maxScore * 0.50 <= score){
            resultMessage = `Bra! `
            resultBtn.style.backgroundColor = "orange";
        } else {
           resultMessage = `Underkänt, `
           resultBtn.style.backgroundColor = "red"; 
        }
        resultBtn.textContent = resultMessage + scoreMessage;
}

resultBtn.addEventListener("click", showScore);






