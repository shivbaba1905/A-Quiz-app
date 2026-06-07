// 1. Local Quiz Ka Data (No API Needed)
    const quizData = [
        {
            question: "HTML ka poora naam (Full Form) kya hai?",
            options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Text Meaning Language", "Hyperlink Text Mark Language"],
            correct: "Hyper Text Markup Language"
        },
        {
            question: "CSS ka use website mein kis liye kiya jata hai?",
            options: ["Logic banane ke liye", "Database save karne ke liye", "Design aur Style ke liye", "Server chalane ke liye"],
            correct: "Design aur Style ke liye"
        },
        {
            question: "JavaScript mein variable banane ke liye kya use hota hai?",
            options: ["v", "var/let/const", "variable", "int"],
            correct: "var/let/const"
        }
    ];

    let currentQuestionIndex = 0; // Abhi kaunsa ques chal raha hai
    let score = 0; // Total marks kitne aaye
    let selectedAnswer = null; // User ne kis option par click kiya

    // Page khulte hi pehla question dikhana
    loadQuestion();

    // 2. Question aur Options ko screen par load karne ka function
    function loadQuestion() {
        selectedAnswer = null; // Purana selected answer saaf kiya
        
        const currentData = quizData[currentQuestionIndex];
        
        // Question set kiya
        document.getElementById("question-text").innerText = currentData.question;
        document.getElementById("question-counter").innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;

        // Options ke buttons banana
        const optionsBox = document.getElementById("options-box");
        optionsBox.innerHTML = ""; // Purane buttons delete kiye

        currentData.options.forEach(option => {
            const button = document.createElement("button");
            button.className = "option-btn";
            button.innerText = option;
            
            // Option click hone par select function chalega
            button.onclick = function() {
                selectOption(button, option);
            };
            
            optionsBox.appendChild(button);
        });
    }

    // 3. Option Select karne par blue background karne ka logic
    function selectOption(clickedButton, optionText) {
        // Pehle baaki saare buttons se 'selected' class hatao
        const allButtons = document.querySelectorAll(".option-btn");
        allButtons.forEach(btn => btn.classList.remove("selected"));

        // Sirf click kiye huye button par 'selected' class lagao
        clickedButton.classList.add("selected");
        selectedAnswer = optionText; // Answer save kar liya temporary
    }

    // 4. Next button daba kar score badhane aur agla ques laane ka logic
    function nextQuestion() {
        if (selectedAnswer === null) {
            alert("Kripya aage badhne se pehle koi ek option chunein!");
            return;
        }

        // Score Check: Agar answer sahi hai toh score badao
        if (selectedAnswer === quizData[currentQuestionIndex].correct) {
            score++;
        }

        // Agle question par jao ya result dikhao
        if (currentQuestionIndex < quizData.length - 1) {
            currentQuestionIndex++;
            loadQuestion();
        } else {
            showResult(); // Agar saare questions khatam ho gaye
        }
    }

    // 5. Final Result dikhane ka function
    function showResult() {
        const quizBox = document.getElementById("quizBox");
        quizBox.innerHTML = `
            <div class="result-view">
                <h2>🎉 Quiz Complete Ho Gaya!</h2>
                <p>Aapka total score hai:</p>
                <div class="score-text">${score} / ${quizData.length}</div>
                <button class="btn-restart" onclick="location.reload()">Restart Quiz</button>
            </div>
        `;
    }
