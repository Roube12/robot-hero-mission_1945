// Quiz Questions Database and Engine for Robot Hero Mission

const QUIZ_DATABASE = {
    1: [ // Level 1: Dull Factory (Dull Jobs)
        {
            question: "What defines a 'Dull' job in the context of robotics?",
            options: [
                "Repetitive, monotonous, and predictable tasks.",
                "Extremely costly operations in remote locations.",
                "Jobs performed in high-risk or toxic environments.",
                "Tasks requiring microscopic surgical accuracy."
            ],
            correct: 0,
            explanation: "'Dull' jobs are repetitive, monotonous, and predictable tasks that cause mental fatigue and reduced attention in humans when done continuously."
        },
        {
            question: "Which of the following is an example of a Dull job?",
            options: [
                "Sewage pipe inspection.",
                "Warehouse picking and mail sorting.",
                "Space exploration.",
                "Laparoscopic surgery."
            ],
            correct: 1,
            explanation: "Dull jobs include assembly line packing, mail sorting, data entry, and warehouse picking, which are highly repetitive and predictable."
        },
        {
            question: "What human limitation is a primary reason for automating Dull jobs?",
            options: [
                "High body temperature.",
                "Tremors and need for sterile fields.",
                "Mental fatigue and reduced attention.",
                "Inability to work in deep sea pressure."
            ],
            correct: 2,
            explanation: "Performing repetitive, boring tasks causes mental fatigue, boredom, and reduced attention in humans, which leads to safety risks and errors."
        },
        {
            question: "Which robot is a real-world example of automating Dull item sorting in fulfillment centers?",
            options: [
                "Spot by Boston Dynamics.",
                "Saab Seaeye Sabertooth.",
                "Amazon's Sparrow robotic arm.",
                "da Vinci 5 Surgical System."
            ],
            correct: 2,
            explanation: "Amazon's Sparrow robotic arm is a prime example of an industrial robot designed to automate repetitive item sorting in fulfillment centers."
        },
        {
            question: "What task does Amazon's Sparrow robot automate?",
            options: [
                "Scraping manure on dairy farms.",
                "Repetitive item sorting in fulfillment centers.",
                "Nuclear power plant radiation sensing.",
                "Performing minimally invasive surgeries."
            ],
            correct: 1,
            explanation: "Sparrow automates repetitive item sorting, detecting and handling millions of items safely and efficiently."
        }
    ],
    2: [ // Level 2: Dirty Sewer (Dirty Jobs)
        {
            question: "What characterizes a 'Dirty' job in robotics?",
            options: [
                "Jobs that are done in outer space or deep water.",
                "Jobs occurring in unsanitary or contaminated environments.",
                "Tasks that require expensive life-support systems.",
                "Micro-soldering and precision assembly."
            ],
            correct: 1,
            explanation: "Dirty jobs occur in unsanitary, messy, or contaminated environments that are undesirable or hazardous for humans."
        },
        {
            question: "Which of the following is considered a Dirty job?",
            options: [
                "Volcano exploration.",
                "Assembly line packing.",
                "Sewage inspection and waste sorting.",
                "Robotic eye surgery."
            ],
            correct: 2,
            explanation: "Sewage inspection, harvesting, waste sorting, and spray painting are examples of dirty jobs because they involve exposure to waste or toxins."
        },
        {
            question: "Why do Dirty jobs present a concern for human workers?",
            options: [
                "They require expensive life-support suits.",
                "They involve high mathematical complexity.",
                "They expose humans to significant health risks.",
                "They cannot be performed during the daytime."
            ],
            correct: 2,
            explanation: "Dirty jobs expose human workers to unsanitary conditions, harmful bacteria, toxic fumes, and other biological health risks."
        },
        {
            question: "Why are robots uniquely suited to work in Dirty sewer or waste environments?",
            options: [
                "They do not have biological vulnerabilities to contamination.",
                "They can run without any electrical power source.",
                "They are immune to physical damage from falling rocks.",
                "They can repair themselves without human intervention."
            ],
            correct: 0,
            explanation: "Robots can work without concern for contamination, foul odors, or health risks because they lack biological systems."
        },
        {
            question: "Which robot is used to keep dairy farm floors clean and hygienic?",
            options: [
                "Spot by Boston Dynamics.",
                "Lely Discovery autonomous manure-cleaning robot.",
                "Saab Seaeye Sabertooth.",
                "Amazon's Sparrow arm."
            ],
            correct: 1,
            explanation: "The Lely Discovery is an autonomous manure-cleaning robot that travels across dairy farm floors to scrape manure, keeping the environment hygienic."
        }
    ],
    3: [ // Level 3: Dangerous Volcano (Dangerous Jobs)
        {
            question: "What defines a 'Dangerous' job in robotics?",
            options: [
                "Tasks that are boring and cause mental fatigue.",
                "Tasks that place human life and health at direct risk.",
                "Tasks that are highly expensive to fund.",
                "Intricate medical procedures."
            ],
            correct: 1,
            explanation: "Dangerous jobs place human life, safety, and health at extreme risk due to hazards like radiation, heat, explosions, or collapses."
        },
        {
            question: "Which of the following is an example of a Dangerous job?",
            options: [
                "Mail sorting and data entry.",
                "Bomb disposal and nuclear plant maintenance.",
                "Warehouse picking and item packing.",
                "Laparoscopic medical operations."
            ],
            correct: 1,
            explanation: "Bomb disposal, mining, volcano exploration, disaster response, and nuclear maintenance are all dangerous jobs that risk human life."
        },
        {
            question: "What kind of dangers do humans face when doing these jobs?",
            options: [
                "Only financial loss.",
                "Extreme physical and psychological hazards.",
                "Loss of precision due to hand tremors.",
                "Reduced attention due to boredom."
            ],
            correct: 1,
            explanation: "Humans in dangerous jobs face extreme physical risks (explosions, heat, radiation) and high psychological stress."
        },
        {
            question: "Which famous quadruped robot is used to inspect hazardous locations?",
            options: [
                "Lely Discovery.",
                "Spot by Boston Dynamics.",
                "Saab Seaeye Sabertooth.",
                "Amazon's Sparrow."
            ],
            correct: 1,
            explanation: "Spot, the dog-like quadruped robot by Boston Dynamics, is widely used for inspections in hazardous environments."
        },
        {
            question: "Where is Boston Dynamics' Spot robot deployed to protect engineers?",
            options: [
                "In fulfillment warehouses sorting envelopes.",
                "In hazardous locations such as nuclear facilities.",
                "In hospital operating rooms doing surgery.",
                "In subsea trenches inspecting pipelines."
            ],
            correct: 1,
            explanation: "Spot is deployed to inspect nuclear facilities, construction sites, and disaster zones, collecting data while keeping human engineers out of harm's way."
        }
    ],
    4: [ // Level 4: Difficult Surgery Lab (Difficult Jobs)
        {
            question: "What defines a 'Difficult' job in the context of robotics?",
            options: [
                "Jobs that require exceptional physical precision and endurance.",
                "Jobs in highly dirty and unsanitary environments.",
                "Repetitive tasks like sorting packages.",
                "Jobs requiring expensive deep-sea life support."
            ],
            correct: 0,
            explanation: "'Difficult' jobs require high precision, fine motor control, stability, or extreme physical endurance that stretch human biological limits."
        },
        {
            question: "Which of the following is classified as a Difficult job?",
            options: [
                "Bomb disposal and mining.",
                "Data entry and assembly line packing.",
                "Micro-soldering and robotic surgery.",
                "Deep-sea and space exploration."
            ],
            correct: 2,
            explanation: "Micro-soldering, high-precision manufacturing, heavy lifting, and robotic surgery are difficult jobs requiring extreme dexterity or strength."
        },
        {
            question: "What human biological limitations affect performance in Difficult jobs?",
            options: [
                "Inability to work in dirty sewage water.",
                "Fatigue and natural hand tremors.",
                "High vulnerability to radioactive contamination.",
                "Difficulty breathing under high pressure."
            ],
            correct: 1,
            explanation: "Humans suffer from natural physical fatigue and involuntary hand tremors, which limit precision during delicate tasks like surgery or micro-assembly."
        },
        {
            question: "Which robot is a leading system used to perform high-precision, minimally invasive surgery?",
            options: [
                "da Vinci 5 Surgical System.",
                "Saab Seaeye Sabertooth.",
                "Spot Quadruped.",
                "Lely Discovery."
            ],
            correct: 0,
            explanation: "The da Vinci 5 Surgical System is an advanced robotic surgery platform that translates a surgeon's hand movements into highly precise micro-movements."
        },
        {
            question: "How does the da Vinci 5 Surgical System improve surgical outcomes?",
            options: [
                "It performs the entire surgery completely without any surgeon.",
                "It enables highly precise minimally invasive surgery, reducing tremors.",
                "It cleans the operating room floor automatically using a scraper.",
                "It reduces the financial cost of space travel life support."
            ],
            correct: 1,
            explanation: "It scales down the surgeon's movements, filters out natural hand tremors, and operates through tiny incisions for faster healing."
        }
    ],
    5: [ // Level 5: Dear Deep Sea (Dear Jobs)
        {
            question: "What does the term 'Dear' mean in 5D robotics jobs?",
            options: [
                "Jobs that involve working with friendly domestic animals.",
                "Extremely costly in terms of time, money, or specialized expertise.",
                "Tasks that are highly repetitive and simple to code.",
                "Surgical procedures performed in a sterile laboratory."
            ],
            correct: 1,
            explanation: "In robotics terminology, 'Dear' refers to jobs that are extremely expensive, time-consuming, or require highly scarce and costly specialized expertise."
        },
        {
            question: "Which fields are typical examples of Dear jobs?",
            options: [
                "Assembly line packing and waste sorting.",
                "Deep-sea exploration, space missions, and large-scale science research.",
                "Sewage pipe cleaning and paint spraying.",
                "Micro-soldering and surgical assistance."
            ],
            correct: 1,
            explanation: "Deep-sea exploration, space exploration, and massive scientific research operations are classic 'Dear' jobs because they require enormous funding and resources."
        },
        {
            question: "Why are human operations in Dear environments like the deep ocean so expensive?",
            options: [
                "Because they require expensive life-support systems and safety measures.",
                "Because human workers demand gold coins for salary.",
                "Because communication signals travel faster than light there.",
                "Because the environments require constant vacuum cleaning."
            ],
            correct: 0,
            explanation: "Human missions require complex life-support, habitats, massive transport vessels, liability coverage, and backup safety mechanisms, which drastically increases costs."
        },
        {
            question: "Which robotic vehicle is used for deep-sea inspection and exploration?",
            options: [
                "Amazon's Sparrow.",
                "Lely Discovery.",
                "Saab Seaeye Sabertooth.",
                "Spot Explorer."
            ],
            correct: 2,
            explanation: "The Saab Seaeye Sabertooth is a hybrid autonomous underwater vehicle (AUV) capable of performing deep-sea inspections and mapping operations."
        },
        {
            question: "How does the Saab Seaeye Sabertooth make ocean exploration less 'Dear'?",
            options: [
                "It eliminates the need for expensive human crewed support ships.",
                "It discovers gold and diamonds on the ocean bed to pay for itself.",
                "It converts ocean water directly into clean rocket fuel.",
                "It is built out of cheap recyclable plastic bags."
            ],
            correct: 0,
            explanation: "By operating autonomously and residing underwater for long periods, it performs inspection and exploration more efficiently, reducing the need for costly surface support vessels and human crews."
        }
    ]
};

class QuizEngine {
    constructor() {
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.level = 1;
        this.correctCount = 0;
        this.onCompleteCallback = null;
    }

    // Initialize a quiz for a specific level
    startQuiz(levelNum, onComplete) {
        this.level = levelNum;
        this.onCompleteCallback = onComplete;
        this.currentQuestionIndex = 0;
        this.correctCount = 0;
        
        // Get all questions for level
        const allQuestions = QUIZ_DATABASE[levelNum];
        
        // Use all 5 questions, shuffled
        this.currentQuestions = this.shuffleArray([...allQuestions]);
        
        // Render first question
        this.renderQuestion();
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    renderQuestion() {
        const modal = document.getElementById("quiz-modal");
        const container = document.getElementById("quiz-container");
        if (!modal || !container) return;

        // Make sure modal is visible
        modal.classList.remove("hidden");

        const q = this.currentQuestions[this.currentQuestionIndex];
        const progressPercent = (this.currentQuestionIndex / 5) * 100;

        container.innerHTML = `
            <div class="quiz-header">
                <h3>Sector ${this.level} Quiz: Question ${this.currentQuestionIndex + 1} of 5</h3>
                <div class="progress-bar-container">
                    <div class="progress-bar-fill" style="width: ${progressPercent}%"></div>
                </div>
            </div>
            <div class="quiz-question">${this.escapeHTML(q.question)}</div>
            <div class="quiz-options">
                ${q.options.map((opt, idx) => `
                    <button class="quiz-opt-btn" onclick="quizEngine.selectAnswer(${idx})">
                        <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
                        <span class="opt-text">${this.escapeHTML(opt)}</span>
                    </button>
                `).join("")}
            </div>
            <div id="quiz-feedback" class="quiz-feedback hidden"></div>
        `;
    }

    selectAnswer(selectedIndex) {
        const q = this.currentQuestions[this.currentQuestionIndex];
        const feedbackDiv = document.getElementById("quiz-feedback");
        const optionBtns = document.querySelectorAll(".quiz-opt-btn");
        if (!feedbackDiv) return;

        // Disable options
        optionBtns.forEach(btn => btn.disabled = true);

        const isCorrect = selectedIndex === q.correct;
        if (isCorrect) {
            this.correctCount++;
            if (window.sounds) window.sounds.playCollect(); // Positive chime
            optionBtns[selectedIndex].classList.add("correct-choice");
            feedbackDiv.className = "quiz-feedback correct-feedback";
            feedbackDiv.innerHTML = `
                <div class="feedback-title">🏆 Correct! (+100 pts)</div>
                <p class="feedback-explanation">${this.escapeHTML(q.explanation)}</p>
                <button class="primary-btn quiz-next-btn" onclick="quizEngine.nextQuestion()">Next Question</button>
            `;
        } else {
            if (window.sounds) window.sounds.playDamage(); // Negative sound
            optionBtns[selectedIndex].classList.add("wrong-choice");
            optionBtns[q.correct].classList.add("correct-choice"); // Show correct answer
            feedbackDiv.className = "quiz-feedback wrong-feedback";
            feedbackDiv.innerHTML = `
                <div class="feedback-title">❌ Incorrect</div>
                <p class="feedback-explanation">${this.escapeHTML(q.explanation)}</p>
                <button class="primary-btn quiz-next-btn" onclick="quizEngine.nextQuestion()">Next Question</button>
            `;
        }

        feedbackDiv.classList.remove("hidden");
    }

    nextQuestion() {
        if (window.sounds) window.sounds.playClick();
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex < 5) {
            this.renderQuestion();
        } else {
            this.finishQuiz();
        }
    }

    finishQuiz() {
        const modal = document.getElementById("quiz-modal");
        const container = document.getElementById("quiz-container");
        if (!modal || !container) return;

        const pointsEarned = this.correctCount * 100;
        let bonusPoints = 0;
        let scoreText = `${this.correctCount} / 5 Correct! You earned +${pointsEarned} points.`;
        
        if (this.correctCount === 5) {
            bonusPoints = 250;
            scoreText = `🎉 Perfect Score! 5 / 5 Correct! You earned +${pointsEarned} points + a +${bonusPoints} Perfect Score Bonus!`;
            if (window.sounds && window.sounds.playVictoryFanfare) window.sounds.playVictoryFanfare();
        } else {
            if (window.sounds && window.sounds.playLevelComplete) window.sounds.playLevelComplete();
        }

        container.innerHTML = `
            <div class="quiz-results">
                <h2>Quiz Completed!</h2>
                <div class="results-badge">${this.correctCount} / 5</div>
                <p class="results-text">${scoreText}</p>
                <button class="primary-btn" onclick="quizEngine.complete(${pointsEarned + bonusPoints}, ${this.correctCount})">Claim Rewards & Upgrades</button>
            </div>
        `;
    }

    complete(totalPointsGained, correctAnswersCount) {
        const modal = document.getElementById("quiz-modal");
        if (modal) {
            modal.classList.add("hidden");
        }
        if (this.onCompleteCallback) {
            this.onCompleteCallback(totalPointsGained, correctAnswersCount);
        }
    }

    escapeHTML(str) {
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
}

const quizEngine = new QuizEngine();
window.quizEngine = quizEngine;
