const quizData = [
    {
        text: "1. Что тебя привлекает больше всего?",
        options: ["Писать код и видеть результат в браузере", "Настраивать серверы, сети и автоматизацию", "Искать уязвимости и защищать данные", "Создавать удобные и красивые интерфейсы", "Анализировать данные, строить графики"],
    },
    {
        text: "2. Какую задачу ты бы выбрал для проекта?",
        options: ["Разработать интерактивный сайт", "Обеспечить бесперебойную работу инфраструктуры", "Провести аудит безопасности", "Продумать UX/UI и прототип", "Собрать и визуализировать метрики"],
    },
    {
        text: "3. Твой стиль решения проблем:",
        options: ["Создаю инструмент с нуля", "Оптимизирую процессы и системы", "Ищу слабые места и укрепляю защиту", "Делаю сложное понятным и эстетичным", "Исследую, вычисляю закономерности"],
    },
    {
        text: "4. Что важнее для старта в IT?",
        options: ["Глубокое знание языков программирования", "Понимание работы ОС и сетей", "Навыки кибергигиены и защиты", "Чувство стиля и эмпатия к пользователю", "Работа с базами данных и SQL"],
    },
    {
        text: "5. Какая фраза про тебя?",
        options: ["Создаю digital-продукты", "Я — инженер надежности", "Не пройдут!", "Делаю мир удобнее", "Рассказываю истории через данные"],
    }
];

const directions = [
    { name: "Веб-разработка", desc: "Создание сайтов и приложений — твой конёк. Изучай React, Node.js и становись fullstack-разработчиком." },
    { name: "Системный администратор / DevOps", desc: "Ты любишь стабильность, автоматизацию и серверы. Двигайся в DevOps и облачные технологии." },
    { name: "Информационная безопасность", desc: "Пентест, мониторинг угроз, безопасность кода — отличный выбор для защитника цифрового мира." },
    { name: "Дизайн в IT (UI/UX)", desc: "Сочетаешь креатив и логику. Стань продуктовым дизайнером или UI-спецом в топ-компании." },
    { name: "Data Science / Аналитика", desc: "Данные — твоя сила. Осваивай Python, Pandas, BI-инструменты и машинное обучение." }
];

let currentStep = 0;
let answers = [];

function renderQuiz() {
    const root = document.getElementById("quizRoot");
    if (!root) return;

    if (currentStep < quizData.length) {
        const q = quizData[currentStep];
        const selectedIndex = answers[currentStep] !== undefined ? answers[currentStep] : -1;

        let optionsHtml = "";
        q.options.forEach((opt, idx) => {
            const selectedClass = selectedIndex === idx ? "selected" : "";
            optionsHtml += `<div class="quiz-opt ${selectedClass}" data-opt-index="${idx}">${opt}</div>`;
        });

        const isLast = currentStep === quizData.length - 1;
        const nextDisabled = answers[currentStep] === undefined ? "disabled style='opacity:0.5;'" : "";

        const html = `
            <div class="quiz-question">${q.text}</div>
            <div class="quiz-options" id="quizOptions">${optionsHtml}</div>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                <button class="quiz-next" id="quizNextBtn" ${nextDisabled}>${isLast ? "Показать результат →" : "Дальше →"}</button>
                <button class="quiz-restart" id="quizRestartBtn">⟳ Пройти заново</button>
            </div>
            <div id="quizResultArea"></div>
        `;
        root.innerHTML = html;

        const opts = document.querySelectorAll(".quiz-opt");
        opts.forEach(opt => {
            opt.addEventListener("click", (e) => {
                const idx = parseInt(opt.dataset.optIndex);
                if (!isNaN(idx)) {
                    answers[currentStep] = idx;
                    renderQuiz();
                }
            });
        });

        const nextBtn = document.getElementById("quizNextBtn");
        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                if (answers[currentStep] !== undefined) {
                    if (currentStep + 1 < quizData.length) {
                        currentStep++;
                        renderQuiz();
                    } else {
                        showFinalResult();
                    }
                }
            });
        }

        const restartBtn = document.getElementById("quizRestartBtn");
        if (restartBtn) {
            restartBtn.addEventListener("click", () => resetQuiz());
        }
    } else {
        showFinalResult();
    }
}

function showFinalResult() {
    let freq = [0, 0, 0, 0, 0];
    for (let i = 0; i < answers.length; i++) {
        if (answers[i] !== undefined && answers[i] >= 0 && answers[i] <= 4) {
            freq[answers[i]]++;
        }
    }

    let maxVal = -1, bestIdx = 0;
    for (let i = 0; i < freq.length; i++) {
        if (freq[i] > maxVal) {
            maxVal = freq[i];
            bestIdx = i;
        }
    }

    const dir = directions[bestIdx];
    const resultHtml = `
        <div class="quiz-result">
            <strong>Твоё направление: ${dir.name}</strong><br/>
            <span style="display: inline-block; margin: 15px 0;">${dir.desc}</span><br/>
            <button class="quiz-restart" id="finalRestartBtn">Пройти тест ещё раз</button>
        </div>
    `;
    const root = document.getElementById("quizRoot");
    if (root) {
        root.innerHTML = resultHtml;
        const restartFinal = document.getElementById("finalRestartBtn");
        if (restartFinal) restartFinal.addEventListener("click", () => resetQuiz());
    }
}

function resetQuiz() {
    currentStep = 0;
    answers = [];
    renderQuiz();
}

document.addEventListener("DOMContentLoaded", () => {
    renderQuiz();
});