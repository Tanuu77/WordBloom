// ========================================
// WORD DATABASE
// ========================================

let words = [];
let todayWords = [];
let currentIndex = 0;


// ========================================
// SAVED WORDS
// ========================================

let savedWords =
    JSON.parse(localStorage.getItem("savedWords")) || [];


// ========================================
// START AFTER HTML LOADS
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const wordCard =
        document.querySelector(".word-card");

    if (!wordCard) {
        console.error("❌ .word-card not found in HTML");
        return;
    }


    // ========================================
    // LOAD WORDS FROM JSON
    // ========================================

    fetch("words.json")

        .then(function (response) {

            if (!response.ok) {
                throw new Error(
                    "words.json could not be loaded"
                );
            }

            return response.json();

        })

        .then(function (data) {

            console.log("✅ JSON loaded:");
            console.log(data);


            // Make sure JSON is an array

            if (!Array.isArray(data)) {

                throw new Error(
                    "words.json must contain an array"
                );

            }


            words = data;


            console.log(
                "Total words:",
                words.length
            );


            startWordBloom();

            updateProgress();

        })

        .catch(function (error) {

            console.error(
                "❌ Error loading words:",
                error
            );

            wordCard.innerHTML = `
                <p>Unable to load words.</p>
                <p>Check the browser console.</p>
            `;

        });


    // ========================================
    // START WORD BLOOM
    // ========================================

    function startWordBloom() {

        const today =
            new Date().toDateString();


        const savedDate =
            localStorage.getItem(
                "wordBloomDate"
            );


        let storedTodayWords =
            JSON.parse(
                localStorage.getItem(
                    "todayWords"
                )
            );


        // ====================================
        // CREATE NEW TODAY'S WORDS
        // ====================================

        if (
            savedDate !== today ||
            !Array.isArray(storedTodayWords) ||
            storedTodayWords.length !== 5
        ) {

            todayWords =
                [...words]
                    .sort(
                        () =>
                            Math.random() - 0.5
                    )
                    .slice(0, 5);


            localStorage.setItem(
                "wordBloomDate",
                today
            );


            localStorage.setItem(
                "todayWords",
                JSON.stringify(todayWords)
            );

        }

        else {

            todayWords =
                storedTodayWords;

        }


        console.log(
            "Today's words:",
            todayWords
        );


        currentIndex = 0;

        displayWord();

        displaySavedWords();

    }


    // ========================================
    // DISPLAY TODAY'S WORD
    // ========================================

    function displayWord() {

        const wordData =
            todayWords[currentIndex];


        if (!wordData) {

            wordCard.innerHTML = `
                <p>No word available.</p>
            `;

            return;

        }


        wordCard.innerHTML = `

            <p>✨ WORD OF THE DAY</p>

            <p class="word-number">
                ${currentIndex + 1} /
                ${todayWords.length}
            </p>

            <h1>
                ${wordData.word}
            </h1>

            <p>
                🔊 ${wordData.pronunciation}

                <button id="listenButton">
                    🔊 Listen
                </button>
            </p>

            <p>
                <strong>
                    ${wordData.partOfSpeech}
                </strong>

                • ${wordData.difficulty}
            </p>

            <p>
                📂 ${wordData.category}
            </p>

            <h3>
                Meaning
            </h3>

            <p>
                ${wordData.meaning}
            </p>

            <h3>
                Example
            </h3>

            <p>
                "${wordData.example}"
            </p>

            <button id="saveButton">
                Save Word ❤️
            </button>

            <div class="word-navigation">

                <button id="previousButton">
                    ← Previous
                </button>

                <button id="nextButton">
                    Next →
                </button>

            </div>

        `;


        // ====================================
        // LISTEN
        // ====================================

        document
            .getElementById("listenButton")
            .addEventListener(
                "click",
                function () {

                    const speech =
                        new SpeechSynthesisUtterance(
                            wordData.word
                        );

                    speech.lang = "en-US";

                    window.speechSynthesis.speak(
                        speech
                    );

                }
            );


        // ====================================
        // SAVE
        // ====================================

        const saveButton =
            document.getElementById(
                "saveButton"
            );


        if (
            savedWords.includes(
                wordData.word
            )
        ) {

            saveButton.innerText =
                "Saved ✓";

        }


        saveButton.addEventListener(
            "click",
            function () {

                if (
                    !savedWords.includes(
                        wordData.word
                    )
                ) {

                    savedWords.push(
                        wordData.word
                    );


                    localStorage.setItem(
                        "savedWords",
                        JSON.stringify(savedWords)
                    );


                    saveButton.innerText =
                        "Saved ✓";


                    displaySavedWords();

                    updateProgress();

                }

            }
        );


        // ====================================
        // PREVIOUS
        // ====================================

        const previousButton =
            document.getElementById(
                "previousButton"
            );


        previousButton.addEventListener(
            "click",
            function () {

                if (currentIndex > 0) {

                    currentIndex--;

                    displayWord();

                }

            }
        );


        // ====================================
        // NEXT
        // ====================================

        const nextButton =
            document.getElementById(
                "nextButton"
            );


        nextButton.addEventListener(
            "click",
            function () {

                if (
                    currentIndex <
                    todayWords.length - 1
                ) {

                    currentIndex++;

                    displayWord();

                }

            }
        );


        // ====================================
        // DISABLE BUTTONS
        // ====================================

        previousButton.disabled =
            currentIndex === 0;


        nextButton.disabled =
            currentIndex ===
            todayWords.length - 1;

    }


    // ========================================
    // DISPLAY SAVED WORDS
    // ========================================

    function displaySavedWords() {

        const container =
            document.getElementById(
                "savedWordsContainer"
            );


        if (!container) {
            return;
        }


        container.innerHTML = "";


        if (savedWords.length === 0) {

            container.innerHTML =
                "<p>No saved words yet. Start learning! 🌱</p>";

            return;

        }


        savedWords.forEach(
            function (savedWord) {

                const card =
                    document.createElement("div");


                card.classList.add(
                    "saved-card"
                );


                card.innerHTML = `

                    <h3 class="saved-word-name">
                        🌱 ${savedWord}
                    </h3>

                    <button class="remove-button">
                        Remove 🗑️
                    </button>

                `;


                // Open saved word

                card.querySelector(
                    ".saved-word-name"
                ).addEventListener(
                    "click",
                    function () {

                        openSavedWord(
                            savedWord
                        );

                    }
                );


                // Remove saved word

                card.querySelector(
                    ".remove-button"
                ).addEventListener(
                    "click",
                    function () {

                        removeWord(
                            savedWord
                        );

                    }
                );


                container.appendChild(card);

            }
        );

    }


    // ========================================
    // OPEN SAVED WORD
    // ========================================

    function openSavedWord(savedWord) {

        const selectedWord =
            words.find(
                function (word) {

                    return (
                        word.word === savedWord
                    );

                }
            );


        if (!selectedWord) {

            console.error(
                "❌ Word not found:",
                savedWord
            );

            return;

        }


        displaySpecificWord(
            selectedWord
        );


        wordCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    // ========================================
    // DISPLAY SAVED WORD CARD
    // ========================================

    function displaySpecificWord(wordData) {

        wordCard.innerHTML = `

            <p>🌸 SAVED WORD</p>

            <h1>
                ${wordData.word}
            </h1>

            <p>
                🔊 ${wordData.pronunciation}

                <button id="listenButton">
                    🔊 Listen
                </button>
            </p>

            <p>
                <strong>
                    ${wordData.partOfSpeech}
                </strong>

                • ${wordData.difficulty}
            </p>

            <p>
                📂 ${wordData.category}
            </p>

            <h3>
                Meaning
            </h3>

            <p>
                ${wordData.meaning}
            </p>

            <h3>
                Example
            </h3>

            <p>
                "${wordData.example}"
            </p>

            <button id="backToTodayButton">
                🌱 Back to Today's Words
            </button>

        `;


        // Listen

        document
            .getElementById("listenButton")
            .addEventListener(
                "click",
                function () {

                    const speech =
                        new SpeechSynthesisUtterance(
                            wordData.word
                        );

                    speech.lang = "en-US";

                    window.speechSynthesis.speak(
                        speech
                    );

                }
            );


        // Back to today's words

        document
            .getElementById(
                "backToTodayButton"
            )
            .addEventListener(
                "click",
                function () {

                    currentIndex = 0;

                    displayWord();

                    wordCard.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                }
            );

    }


    // ========================================
    // REMOVE SAVED WORD
    // ========================================

    function removeWord(wordToRemove) {

        savedWords =
            savedWords.filter(
                function (word) {

                    return (
                        word !== wordToRemove
                    );

                }
            );


        localStorage.setItem(
            "savedWords",
            JSON.stringify(savedWords)
        );


        displaySavedWords();

        updateProgress();

    }


    // ========================================
    // PROGRESS
    // ========================================

    function updateProgress() {

        const savedCount =
            document.getElementById(
                "savedCount"
            );


        if (savedCount) {

            savedCount.innerText =
                savedWords.length;

        }


        const totalWords =
            document.getElementById(
                "totalWords"
            );


        if (totalWords) {

            totalWords.innerText =
                words.length;

        }


        const wordsToday =
            document.getElementById(
                "wordsToday"
            );


        if (wordsToday) {

            wordsToday.innerText =
                "5 / 5";

        }


        const bestScore =
            document.getElementById(
                "bestScore"
            );


        if (bestScore) {

            const best =
                localStorage.getItem(
                    "bestQuizScore"
                ) || 0;


            bestScore.innerText =
                `${best} / 5`;

        }

    }

});
// ========================================
// WORD BLOOM DAILY NOTIFICATION
// Reminder time: 8:00 AM
// ========================================

const notificationBtn =
    document.getElementById("notificationBtn");


// Check if browser supports notifications
if (!("Notification" in window)) {

    notificationBtn.textContent =
        "❌ Notifications not supported";

    notificationBtn.disabled = true;

} else {

    // Check if notifications are already allowed
    if (Notification.permission === "granted") {

        notificationBtn.textContent =
            "🔔 Daily Reminder Enabled ✓";
    }
}


// ========================================
// ENABLE NOTIFICATION
// ========================================

notificationBtn.addEventListener(
    "click",
    async function () {

        const permission =
            await Notification.requestPermission();

        if (permission === "granted") {

            notificationBtn.textContent =
                "🔔 Daily Reminder Enabled ✓";

            localStorage.setItem(
                "wordBloomNotifications",
                "enabled"
            );

            alert(
                "🌱 Daily reminder set for 8:00 AM!"
            );

        } else {

            notificationBtn.textContent =
                "🔕 Notifications Blocked";

            localStorage.setItem(
                "wordBloomNotifications",
                "disabled"
            );
        }
    }
);


// ========================================
// CHECK DAILY REMINDER
// ========================================

function checkDailyReminder() {

    if (Notification.permission !== "granted") {
        return;
    }

    if (
        localStorage.getItem(
            "wordBloomNotifications"
        ) !== "enabled"
    ) {
        return;
    }

    const now = new Date();

    const hour = now.getHours();
    const minute = now.getMinutes();

    // 8:00 AM
    
    if (hour === 8 && minute === 0){

        const today =
            now.toDateString();

        const lastNotification =
            localStorage.getItem(
                "lastWordBloomNotification"
            );

        // Only notify once per day
        if (lastNotification !== today) {

            new Notification(
                "🌱 WordBloom - Today's Word",
                {
                    body:
                        "Good morning! Your word of the day is waiting. 📚🌸"
                }
            );

            localStorage.setItem(
                "lastWordBloomNotification",
                today
            );
        }
    }
}


// ========================================
// CHECK EVERY MINUTE
// ========================================

setInterval(
    checkDailyReminder,
    60000
);