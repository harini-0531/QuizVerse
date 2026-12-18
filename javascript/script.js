
// ========================================
// QUIZVERSE - MAIN JAVASCRIPT
// ========================================

const $ = (selector) => document.querySelector(selector);

const getElement = (...selectors) => {
    for (const selector of selectors) {
        const element = $(selector);
        if (element) return element;
    }
    return null;
};

// APPLICATION STATE
let currentTopic = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let correctAnswersCount = 0;
let incorrectAnswersCount = 0;
let selectedAnswer = null;
let timerInterval = null;
let timeLeft = 15;
let answerLocked = false;
let quizSaved = false;
let answerReview = [];
let activeDomain = "All";
let topicSearchTerm = "";
let activeDifficulty = "All";

// ========================================
// BROWSER STORAGE
// ========================================

function loadQuizHistory() {
    try {
        const savedHistory = localStorage.getItem("quizVerseHistory");
        const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];

        if (!Array.isArray(parsedHistory)) return [];

        return parsedHistory.filter(item =>
            item &&
            typeof item.topic === "string" &&
            typeof item.domain === "string" &&
            Number.isFinite(Number(item.percentage))
        );
    } catch (error) {
        console.error("Could not load QuizVerse history:", error);
        return [];
    }
}

function saveQuizHistory() {
    try {
        localStorage.setItem("quizVerseHistory", JSON.stringify(quizHistory));
        return true;
    } catch (error) {
        console.error("Could not save QuizVerse history:", error);
        return false;
    }
}

let learnerName = "";
let quizHistory = loadQuizHistory();

try {
    learnerName = sessionStorage.getItem("quizVerseName") || "";
} catch (error) {
    console.error("Could not load the learner name:", error);
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    setupWelcomeModal();
    setupButtons();
    setupExploreSearch();
    setupHistorySearch();

    updateProfile();
    renderDashboard();
    renderDomainFilters();
    renderTopics();
    renderHistory();
    showPage("dashboard");

    const modal = getElement(
        "#welcomeOverlay",
        "#welcomeModal",
        "#nameModal",
        ".welcome-overlay"
    );

    if (modal) {
        if (learnerName && learnerName.trim() !== "") {
            modal.classList.add("hidden");
        } else {
            modal.classList.remove("hidden");
        }
    }
});

// ========================================
// NAVIGATION
// ========================================

function showPage(pageName) {

    const pages = {
        dashboard: ["#dashboardPage", "#dashboard-page", "#dashboard"],
        explore: ["#explorePage", "#explore-page", "#explore"],
        history: ["#historyPage", "#history-page", "#history"],
        quiz: ["#quizPage", "#quiz-page", "#quiz"],
        result: ["#resultPage", "#result-page", "#result"]
    };

    document.querySelectorAll(".page-section, .page").forEach(page => {
        page.classList.remove("active");
    });

    const page = getElement(...(pages[pageName] || []));

    if (page) page.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.remove("active");

        const target =
            link.dataset.page ||
            link.getAttribute("href")?.replace("#", "");

        if (target === pageName) {
            link.classList.add("active");
        }
    });

    const headings = {
        dashboard: ["Dashboard", "Welcome to your learning dashboard"],
        explore: ["Explore Topics", "Choose a subject and test your knowledge"],
        history: ["Quiz History", "Review your previous quiz attempts"],
        quiz: ["Take a Quiz", "Answer each question before the timer ends"],
        result: ["Quiz Results", "See how you performed"]
    };

    const heading = getElement("#pageTitle", "#pageHeading");
    const subtitle = getElement("#pageSubtitle", "#pageDescription");

    if (heading) {
        heading.textContent = headings[pageName]?.[0] || "";
    }

    if (subtitle) {
        subtitle.textContent = headings[pageName]?.[1] || "";
    }

    window.location.hash = pageName;

    const sidebar = $(".sidebar");
    const overlay = getElement("#mobileOverlay", ".mobile-overlay");

    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.add("hidden");
}

function setupNavigation() {

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            const page =
                link.dataset.page ||
                link.getAttribute("href")?.replace("#", "");

            if (page) showPage(page);
        });
    });
}

// ========================================
// WELCOME MODAL AND PROFILE
// ========================================

function setupWelcomeModal() {

    const nameInput = document.querySelector("#learnerNameInput");
    const saveButton = document.querySelector("#saveNameBtn");
    const errorMessage = document.querySelector("#nameError");
    const modal = getElement(
        "#welcomeOverlay",
        "#welcomeModal",
        "#nameModal",
        ".welcome-overlay"
    );

    if (!nameInput || !saveButton || !modal) {
        console.error("Welcome modal elements not found.");
        return;
    }

    function saveLearnerName(event) {

        if (event) {
            event.preventDefault();
        }

        const name = nameInput.value.trim();

        if (name.length < 2) {

            if (errorMessage) {
                errorMessage.textContent =
                    "Please enter at least 2 characters.";
            }

            return;
        }

        learnerName = name;

        try {
            sessionStorage.setItem("quizVerseName", learnerName);
        } catch (error) {
            console.error("Could not save learner name:", error);
        }

        if (errorMessage) {
            errorMessage.textContent = "";
        }

        modal.classList.add("hidden");

        updateProfile();
        renderDashboard();
        showPage("dashboard");
    }

    saveButton.addEventListener("click", saveLearnerName);

    nameInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            saveLearnerName(event);
        }

    });
}

function updateProfile() {

    const name = learnerName || "Learner";

    const nameElements = document.querySelectorAll(
        "#profileName, #learnerName, .profile-name, .participant-name"
    );

    nameElements.forEach(element => {
        element.textContent = name;
    });

    const initials = name
        .split(" ")
        .map(part => part[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

    document.querySelectorAll(".avatar, #profileAvatar").forEach(element => {
        element.textContent = initials || "Q";
    });

    const greeting = getElement("#welcomeGreeting", "#heroGreeting");

    if (greeting) {
        greeting.textContent = `Welcome back, ${name}!`;
    }
}

// ========================================
// DASHBOARD
// ========================================

function getAllTopics() {

    return quizLibrary.flatMap(domain =>

        domain.topics.map(topic => ({

            ...topic,
            domain: domain.domain,
            domainIcon: domain.icon,
            domainColor: domain.color

        }))
    );
}

function renderDashboard() {

    const domainGrid = getElement(
        "#domainGrid",
        "#dashboardDomainGrid"
    );

    if (domainGrid) {

        domainGrid.innerHTML = quizLibrary.map(domain => `

            <div class="domain-card" data-domain="${escapeHTML(domain.domain)}">

                <div class="domain-icon ${getColorClass(domain.color)}">
                    <i class="bi ${escapeHTML(domain.icon)}"></i>
                </div>

                <h3>${escapeHTML(domain.domain)}</h3>

                <p>Explore topics and improve your skills.</p>

                <div class="domain-footer">
                    <span>${domain.topics.length} Topics</span>
                    <span>Explore <i class="bi bi-arrow-right"></i></span>
                </div>

            </div>

        `).join("");

        domainGrid.querySelectorAll(".domain-card").forEach(card => {

            card.addEventListener("click", () => {

                activeDomain = card.dataset.domain;

                renderDomainFilters();
                renderTopics();
                showPage("explore");

            });
        });
    }

    const allTopics = getAllTopics();
    const totalQuizzes = quizHistory.length;

    const average = totalQuizzes
        ? Math.round(
            quizHistory.reduce(
                (sum, item) => sum + item.percentage,
                0
            ) / totalQuizzes
        )
        : 0;

    const bestScore = totalQuizzes
        ? Math.max(...quizHistory.map(item => item.percentage))
        : 0;

    setText("#totalTopics, #statTopics", allTopics.length);
    setText("#totalQuizzes, #statQuizzes", totalQuizzes);

    setText(
        "#averageAccuracy, #statAccuracy",
        totalQuizzes ? `${average}%` : "—"
    );

    setText(
        "#bestScore, #statBest",
        totalQuizzes ? `${bestScore}%` : "—"
    );

    renderRecentActivity();
}

function getColorClass(color) {

    const colors = {
        violet: "purple-bg",
        blue: "blue-bg",
        green: "green-bg",
        orange: "orange-bg"
    };

    return colors[color] || "purple-bg";
}

function setText(selector, value) {

    const element = $(selector);

    if (element) {
        element.textContent = value;
    }
}

function renderRecentActivity() {

    const container = getElement(
        "#recentActivity",
        "#recentActivityList"
    );

    if (!container) return;

    if (quizHistory.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                No quiz activity yet. Start your first quiz!
            </div>
        `;

        return;
    }

    container.innerHTML = [...quizHistory].slice(0, 4).map(item => `

        <div class="activity-item">

            <div>
                <strong>${escapeHTML(item.topic)}</strong>
                <br>
                <span>
                    ${escapeHTML(item.domain)} · ${escapeHTML(item.date)}
                </span>
            </div>

            <strong>${item.percentage}%</strong>

        </div>

    `).join("");
}

// ========================================
// EXPLORE TOPICS
// ========================================

function renderDomainFilters() {

    const container = getElement(
        "#domainFilters",
        "#topicFilters"
    );

    if (!container) return;

    const domains = [
        "All",
        ...quizLibrary.map(domain => domain.domain)
    ];

    container.innerHTML = domains.map(domain => `

        <button
            class="filter-btn ${activeDomain === domain ? "active" : ""}"
            data-domain="${escapeHTML(domain)}"
        >
            ${escapeHTML(domain)}
        </button>

    `).join("");

    container.querySelectorAll(".filter-btn").forEach(button => {

        button.addEventListener("click", () => {

            activeDomain = button.dataset.domain;

            renderDomainFilters();
            renderTopics();

        });
    });
}

// ========================================
// SEARCH AND FILTER TOPICS
// ========================================

function setupExploreSearch() {

    const searchInput = getElement("#topicSearch");
    const clearButton = getElement("#clearSearchBtn");
    const difficultySelect = getElement("#difficultyFilter");
    const resetButton = getElement("#resetFiltersBtn");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            topicSearchTerm = searchInput.value.trim().toLowerCase();
            renderTopics();
        });
    }

    if (clearButton) {
        clearButton.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            topicSearchTerm = "";
            renderTopics();
        });
    }

    if (difficultySelect) {
        difficultySelect.addEventListener("change", () => {
            activeDifficulty = difficultySelect.value;
            renderTopics();
        });
    }

    if (resetButton) {
        resetButton.addEventListener("click", () => {

            activeDomain = "All";
            activeDifficulty = "All";
            topicSearchTerm = "";

            if (searchInput) searchInput.value = "";
            if (difficultySelect) difficultySelect.value = "All";

            renderDomainFilters();
            renderTopics();

        });
    }
}

function setupHistorySearch() {

    const searchInput = getElement("#historySearch");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            renderHistory();
        });
    }
}

function renderTopics() {

    const container = getElement(
        "#topicGrid",
        "#topicsGrid"
    );

    if (!container) return;

    let topics = getAllTopics();

    if (activeDomain !== "All") {
        topics = topics.filter(
            topic => topic.domain === activeDomain
        );
    }

    if (activeDifficulty !== "All") {
        topics = topics.filter(topic =>
            topic.level.toLowerCase() === activeDifficulty.toLowerCase()
        );
    }

    if (topicSearchTerm !== "") {
        topics = topics.filter(topic =>
            topic.name.toLowerCase().includes(topicSearchTerm) ||
            topic.domain.toLowerCase().includes(topicSearchTerm)
        );
    }

    const countElement = getElement("#topicCount");

    if (countElement) {
        countElement.textContent =
            `${topics.length} ${topics.length === 1 ? "topic" : "topics"} found`;
    }

    if (topics.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-search"></i>
                <strong>No topics found</strong>
                <span>Try another topic name or select a different domain.</span>
            </div>
        `;

        return;
    }

    container.innerHTML = topics.map(topic => `

        <div
            class="topic-card"
            data-topic="${escapeHTML(topic.name)}"
            data-domain="${escapeHTML(topic.domain)}"
        >

            <div class="topic-top">

                <div class="topic-icon">
                    <i class="bi ${escapeHTML(topic.icon || "bi-code-square")}"></i>
                </div>

                <span class="level-tag level-${topic.level.toLowerCase()}">
                    ${escapeHTML(topic.level)}
                </span>

            </div>

            <h3>${escapeHTML(topic.name)}</h3>

            <p>${escapeHTML(topic.domain)}</p>

            <div class="topic-footer">

                <span>${topic.questions.length} Questions</span>

                <strong>
                    Start Quiz <i class="bi bi-arrow-right"></i>
                </strong>

            </div>

        </div>

    `).join("");

    container.querySelectorAll(".topic-card").forEach(card => {

        card.addEventListener("click", () => {

            startQuiz(
                card.dataset.domain,
                card.dataset.topic
            );

        });

    });
}

// ========================================
// BUTTONS
// ========================================

function setupButtons() {

    const quickStart = getElement(
        "#quickStartBtn",
        "#startLearningBtn"
    );

    if (quickStart) {

        quickStart.addEventListener("click", () => {

            const topics = getAllTopics();

            const randomTopic =
                topics[Math.floor(Math.random() * topics.length)];

            startQuiz(randomTopic.domain, randomTopic.name);

        });
    }

    const nextButton = getElement(
        "#nextQuestionBtn",
        "#nextBtn"
    );

    if (nextButton) {
        nextButton.addEventListener("click", nextQuestion);
    }

    const quitButton = getElement(
        "#quitQuizBtn",
        "#quitBtn"
    );

    if (quitButton) {

        quitButton.addEventListener("click", () => {

            clearInterval(timerInterval);
            showPage("explore");

        });
    }

    const retryButton = getElement(
        "#retryBtn",
        "#retryQuizBtn"
    );

    if (retryButton) {

        retryButton.addEventListener("click", () => {

            if (currentTopic) {
                startQuiz(
                    currentTopic.domain,
                    currentTopic.name
                );
            }

        });
    }

    const homeButton = getElement(
        "#resultHomeBtn",
        "#backDashboardBtn"
    );

    if (homeButton) {

        homeButton.addEventListener("click", () => {

            renderDashboard();
            showPage("dashboard");

        });
    }

    const clearHistoryButton = getElement("#clearHistoryBtn");

    if (clearHistoryButton) {

        clearHistoryButton.addEventListener("click", () => {

            if (!confirm("Are you sure you want to clear your quiz history?")) {
                return;
            }

            quizHistory = [];
            saveQuizHistory();

            renderHistory();
            renderDashboard();

        });
    }

    const menuButton = getElement(
        "#menuToggle",
        ".menu-toggle"
    );

    const sidebar = $(".sidebar");

    const overlay = getElement(
        "#mobileOverlay",
        ".mobile-overlay"
    );

    if (menuButton && sidebar) {

        menuButton.addEventListener("click", () => {

            sidebar.classList.toggle("open");

            if (overlay) {
                overlay.classList.toggle("hidden");
            }

        });
    }

    if (overlay && sidebar) {

        overlay.addEventListener("click", () => {

            sidebar.classList.remove("open");
            overlay.classList.add("hidden");

        });
    }
}

// ========================================
// START QUIZ
// ========================================

function startQuiz(domainName, topicName) {

    const domain = quizLibrary.find(
        item => item.domain === domainName
    );

    if (!domain) return;

    const topic = domain.topics.find(
        item => item.name === topicName
    );

    if (!topic || !topic.questions.length) return;

    currentTopic = {
        domain: domainName,
        name: topicName
    };

    currentQuestions = [...topic.questions].sort(
        () => Math.random() - 0.5
    );

    currentQuestionIndex = 0;
    correctAnswersCount = 0;
    incorrectAnswersCount = 0;
    selectedAnswer = null;
    quizSaved = false;
    answerReview = [];

    setText(
        "#quizTopicName, #quizTopicPill",
        `${domainName} / ${topicName}`
    );

    setText(
        "#quizTitle, #quizTopicTitle",
        topicName
    );

    const nextButton = getElement(
        "#nextQuestionBtn",
        "#nextBtn"
    );

    if (nextButton) {

        nextButton.disabled = true;
        nextButton.textContent = "Next Question";

    }

    showPage("quiz");
    displayQuestion();
}

// ========================================
// DISPLAY QUESTION
// ========================================

function displayQuestion() {

    clearInterval(timerInterval);

    const question = currentQuestions[currentQuestionIndex];

    if (!question) return;

    answerLocked = false;
    selectedAnswer = null;
    timeLeft = 15;

    setText(
        "#questionCount, #quizQuestionCount",
        `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`
    );

    setText("#questionText", question.question);

    setText(
        "#timerValue, #timerText, #timer",
        timeLeft
    );

    setText(
        "#questionNumber",
        `QUESTION ${String(currentQuestionIndex + 1).padStart(2, "0")}`
    );

    setText(
        "#answeredCount",
        `${currentQuestionIndex} answered`
    );

    const progress =
        (currentQuestionIndex / currentQuestions.length) * 100;

    const progressBar = getElement(
        "#quizProgressBar",
        "#progressBar",
        "#quizProgress"
    );

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    const optionsContainer = getElement(
        "#answerOptions",
        "#optionsContainer"
    );

    if (!optionsContainer) return;

    optionsContainer.innerHTML = question.options.map(
        (option, index) => `

            <button
                class="answer-option"
                data-answer="${index}"
                type="button"
            >

                <span>${String.fromCharCode(65 + index)}.</span>

                ${escapeHTML(option)}

            </button>

        `
    ).join("");

    optionsContainer.querySelectorAll(".answer-option").forEach(button => {

        button.addEventListener("click", () => {

            chooseAnswer(Number(button.dataset.answer));

        });
    });

    const nextButton = getElement(
        "#nextQuestionBtn",
        "#nextBtn"
    );

    if (nextButton) {
        nextButton.disabled = true;
    }

    setText(
        "#quizFeedback, #answerFeedback",
        "Choose the correct answer before time runs out."
    );

    startTimer();
}

// ========================================
// TIMER
// ========================================

function startTimer() {

    clearInterval(timerInterval);
    updateTimerDisplay();

    timerInterval = setInterval(() => {

        if (answerLocked) {
            clearInterval(timerInterval);
            return;
        }

        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            if (!answerLocked) {

                incorrectAnswersCount++;

                const question =
                    currentQuestions[currentQuestionIndex];

                answerReview[currentQuestionIndex] = {

                    question: question.question,
                    options: [...question.options],
                    selected: null,
                    correct: question.answer,
                    timedOut: true,
                    isCorrect: false

                };

                revealAnswer(null, true);
            }
        }

    }, 1000);
}

function updateTimerDisplay() {

    const timer = getElement(
        "#timerValue",
        "#timerText",
        "#timer"
    );

    if (timer) {
        timer.textContent = timeLeft;
    }

    const timerRing = getElement(
        "#timerRing",
        ".timer-box"
    );

    if (timerRing) {

        timerRing.style.color =
            timeLeft <= 5 ? "#ff8293" : "";

        timerRing.classList.toggle(
            "timer-warning",
            timeLeft <= 5
        );
    }
}

// ========================================
// ANSWER CHECKING
// ========================================

function chooseAnswer(answerIndex) {

    if (answerLocked) return;

    clearInterval(timerInterval);

    const question = currentQuestions[currentQuestionIndex];
    const correctAnswer = question.answer;

    selectedAnswer = answerIndex;

    if (answerIndex === correctAnswer) {
        correctAnswersCount++;
    } else {
        incorrectAnswersCount++;
    }

    answerReview[currentQuestionIndex] = {

        question: question.question,
        options: [...question.options],
        selected: answerIndex,
        correct: correctAnswer,
        timedOut: false,
        isCorrect: answerIndex === correctAnswer

    };

    revealAnswer(answerIndex, false);
}

function revealAnswer(selected, timedOut) {

    answerLocked = true;

    const question = currentQuestions[currentQuestionIndex];
    const correctAnswer = question.answer;

    const optionsContainer = getElement(
        "#answerOptions",
        "#optionsContainer"
    );

    if (optionsContainer) {

        optionsContainer.querySelectorAll(".answer-option").forEach(
            (button, index) => {

                button.disabled = true;

                if (index === correctAnswer) {
                    button.classList.add("correct");
                } else if (index === selected) {
                    button.classList.add("incorrect");
                }

            }
        );
    }

    let feedback = "";

    if (timedOut) {
        feedback = "Time is up! The correct answer is highlighted.";
    } else if (selected === correctAnswer) {
        feedback = "Correct! Well done!";
    } else {
        feedback = "Not quite! The correct answer is highlighted.";
    }

    setText(
        "#quizFeedback, #answerFeedback",
        feedback
    );

    setText(
        "#answeredCount",
        `${currentQuestionIndex + 1} answered`
    );

    const nextButton = getElement(
        "#nextQuestionBtn",
        "#nextBtn"
    );

    if (nextButton) {

        nextButton.disabled = false;

        nextButton.textContent =
            currentQuestionIndex === currentQuestions.length - 1
                ? "View Results"
                : "Next Question";

    }
}

// ========================================
// NEXT QUESTION
// ========================================

function nextQuestion() {

    if (!answerLocked) return;

    if (currentQuestionIndex < currentQuestions.length - 1) {

        currentQuestionIndex++;
        displayQuestion();

    } else {

        showQuizResult();

    }
}

// ========================================
// RESULTS
// ========================================

function showQuizResult() {

    clearInterval(timerInterval);

    const total = currentQuestions.length;

    const percentage = total
        ? Math.round((correctAnswersCount / total) * 100)
        : 0;

    setText("#resultPercentage", `${percentage}%`);

    setText(
        "#correctCount, #resultCorrect",
        correctAnswersCount
    );

    setText(
        "#incorrectCount, #resultIncorrect",
        incorrectAnswersCount
    );

    setText(
        "#totalQuestions, #resultTotal",
        total
    );

    const resultTitle = getElement(
        "#resultTitle",
        "#resultHeading",
        ".result-title"
    );

    if (resultTitle) {

        if (percentage >= 80) {
            resultTitle.textContent = "Excellent Work!";
        } else if (percentage >= 60) {
            resultTitle.textContent = "Good Job!";
        } else if (percentage >= 40) {
            resultTitle.textContent = "Keep Practicing!";
        } else {
            resultTitle.textContent = "Don't Give Up!";
        }
    }

    const resultMessage = getElement(
        "#resultMessage",
        "#resultDescription",
        "#resultFeedback"
    );

    if (resultMessage) {

        resultMessage.textContent =
            percentage >= 80
                ? "Amazing! You have a strong understanding of this topic."
                : percentage >= 60
                    ? "Nice effort! A little more practice will make you even better."
                    : "Every attempt helps you learn. Try again and improve your score!";
    }

    const progressBar = getElement(
        "#quizProgressBar",
        "#progressBar",
        "#quizProgress"
    );

    if (progressBar) {
        progressBar.style.width = "100%";
    }

    renderAnswerReview();

    if (!quizSaved) {

        const historyItem = {

            topic: currentTopic.name,
            domain: currentTopic.domain,
            correct: correctAnswersCount,
            incorrect: incorrectAnswersCount,
            total: total,
            percentage: percentage,
            date: new Date().toLocaleDateString()

        };

        quizHistory.unshift(historyItem);
        saveQuizHistory();

        quizSaved = true;
    }

    renderHistory();
    renderDashboard();
    showPage("result");
}

// ========================================
// QUIZ HISTORY
// ========================================

function renderHistory() {

    const searchInput = getElement("#historySearch");
    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const container = getElement("#historyTableBody", "#historyList");

    const totalAttempts = quizHistory.length;
    const scores = quizHistory.map(item => Number(item.percentage) || 0);

    const averageAccuracy = totalAttempts > 0
        ? Math.round(scores.reduce((sum, score) => sum + score, 0) / totalAttempts)
        : 0;

    const bestScore = totalAttempts > 0 ? Math.max(...scores) : 0;

    const totalElement = getElement("#historyTotal");
    const averageElement = getElement("#historyAverage");
    const bestElement = getElement("#historyBest");

    if (totalElement) totalElement.textContent = totalAttempts;

    if (averageElement) {
        averageElement.textContent = totalAttempts > 0 ? `${averageAccuracy}%` : "—";
    }

    if (bestElement) {
        bestElement.textContent = totalAttempts > 0 ? `${bestScore}%` : "—";
    }

    if (!container) return;

    const filteredHistory = quizHistory.filter(item => {

        const topic = String(item.topic || "").toLowerCase();
        const domain = String(item.domain || "").toLowerCase();

        return topic.includes(searchTerm) || domain.includes(searchTerm);

    });

    if (filteredHistory.length === 0) {

        container.innerHTML = searchTerm
            ? `
                <div class="empty-state">
                    <i class="bi bi-search"></i>
                    <strong>No matching attempts</strong>
                    <span>Try another topic or domain name.</span>
                </div>
            `
            : `
                <div class="empty-state">
                    <i class="bi bi-clipboard2-check"></i>
                    <strong>No quiz attempts yet</strong>
                    <span>Start learning and your completed quizzes will appear here.</span>
                </div>
            `;

        return;
    }

    container.innerHTML = filteredHistory.map(item => `

        <div class="activity-item history-item">

            <div>
                <strong>${escapeHTML(item.topic)}</strong>
                <br>
                <span>${escapeHTML(item.domain)} · ${escapeHTML(item.date || "")}</span>
            </div>

            <div class="history-score">
                <strong>${Number(item.percentage) || 0}%</strong>
                <small>${Number(item.correct) || 0}/${Number(item.total) || 0} correct</small>
            </div>

        </div>

    `).join("");
}

// ========================================
// ANSWER REVIEW
// ========================================

function renderAnswerReview() {

    const resultCard = getElement(".result-card");

    if (!resultCard) return;

    let reviewContainer = getElement("#answerReview");

    if (!reviewContainer) {

        reviewContainer = document.createElement("section");

        reviewContainer.id = "answerReview";
        reviewContainer.className = "answer-review";

        const actions = getElement(".result-actions");

        if (actions) {

            resultCard.insertBefore(
                reviewContainer,
                actions
            );

        } else {

            resultCard.appendChild(reviewContainer);

        }
    }

    reviewContainer.innerHTML = `

        <h3>Answer Review</h3>

        <p class="review-subtitle">
            Check your answers and learn from each question.
        </p>

        ${answerReview.map((item, index) => {

            if (!item) return "";

            const selectedText = item.selected === null
                ? "Not answered (time ran out)"
                : item.options[item.selected];

            const correctText = item.options[item.correct];

            return `

                <article class="review-item ${
                    item.isCorrect
                        ? "review-correct"
                        : "review-incorrect"
                }">

                    <div class="review-heading">

                        <strong>
                            Question ${index + 1}
                        </strong>

                        <span>
                            ${item.isCorrect ? "Correct" : "Incorrect"}
                        </span>

                    </div>

                    <p class="review-question">
                        ${escapeHTML(item.question)}
                    </p>

                    <p class="review-answer">
                        <b>Your answer:</b>
                        ${escapeHTML(selectedText)}
                    </p>

                    <p class="review-answer">
                        <b>Correct answer:</b>
                        ${escapeHTML(correctText)}
                    </p>

                </article>

            `;

        }).join("")}

    `;
}

// ========================================
// SECURITY HELPER
// ========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[character]);

}
