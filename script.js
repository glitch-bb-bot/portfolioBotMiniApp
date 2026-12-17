const button = document.querySelector('.btn-cvg');
const home = document.querySelector('.home');
const goals = document.querySelector('.goals');

button.addEventListener('click', () => {
    home.classList.add('hidden');
    goals.classList.remove('hidden');
});

const back1 = document.querySelector('.back1');

back1.addEventListener('click', () => {
    goals.classList.add('hidden');
    home.classList.remove('hidden');
});

const button2 = document.querySelector('.cvg');
const examples = document.querySelector('.examples');

button2.addEventListener('click', () => {
    examples.classList.remove('hidden');
    home.classList.add('hidden');
});

const back2 = document.querySelector('.back2');

back2.addEventListener('click', () => {
    examples.classList.add('hidden');
    home.classList.remove('hidden');
});

const button3 = document.querySelector('.game-cvg');
const game = document.querySelector('.game');

button3.addEventListener('click', () => {
    home.classList.add('hidden');
    game.classList.remove('hidden');
});


const back3 = document.querySelector('.back3');

back3.addEventListener('click', () => {
    game.classList.add('hidden');
    home.classList.remove('hidden');
});

const btn = document.querySelector('.btn-contacts');

btn.addEventListener('click', () => {
    window.open('https://t.me/dumpik_dump', '_blank');
});

const btnBug = document.querySelector('.btn-bug');
const bugGame = document.querySelector('.bug-game');
const bugLayer = bugGame.querySelector('.bug-layer')
const gameArea = bugGame.querySelector('.game-area');

let completedBugs = 0;
let movementSpeed = 2000;
let bugLifetime = 10000;

const boom = new Audio('sounds/boom.mp3')
const error = new Audio('sounds/error.mp3');
const points = new Audio('sounds/points.mp3');
const gameOverMusic = new Audio('sounds/game_over2.mp3');

error.volume = 0.3;
points.volume = 0.2;
boom.volume = 0.3;

gameOverMusic.loop = true;
gameOverMusic.volume = 0.3;

let lives = 5;
let score = 0;
let bestScore = Number(localStorage.getItem('virusRecord')) || 0;
let isPaused = false;

const livesContainer = document.querySelector('.lives');
const scoreValue = document.querySelector('.score-value');
const pauseBtn = document.querySelector('.pause-btn');

const gameTimers = [];
const gameSounds = [boom, error, points, gameOverMusic];
const pausedSounds = [];

const pauseOverlay = document.querySelector('.pause-overlay');
const resumeBtn = document.querySelector('.resume-btn');
const bestScoreValue = document.querySelector('.best-score');

function togglePause() {
    if (lives === 0) {
        return;
    };

    isPaused = !isPaused;

    if (isPaused) {
        pauseGameTimers();
        pauseGameAnimations();
        pauseGameSounds();

        bestScoreValue.textContent = bestScore;
        pauseOverlay.classList.remove('hidden');
    } else {
        resumeGameTimers();
        resumeGameAnimations();
        resumeGameSounds();

        pauseOverlay.classList.add('hidden');
    }
}

pauseBtn.addEventListener('click', togglePause);
resumeBtn.addEventListener('click', togglePause);

const soundBtn = document.querySelector('.sound-btn');
const soundIcon = soundBtn.querySelector('img');
const soundText = soundBtn.querySelector('span');

let isMuted = false;

soundBtn.addEventListener('click', () => {
    isMuted = !isMuted;

    gameSounds.forEach(sound => {
        sound.muted = isMuted;
    });

    if (isMuted) {
        soundIcon.src = 'svg/volume-x.svg';
        soundText.textContent = 'Звук: вимкнено';
    } else {
        soundIcon.src = 'svg/volume-2.svg';
        soundText.textContent = 'Звук: увімкнено';
    }
})

function resetGame() {
    randomDateTime();

    gameTimers.forEach(timer => {
        clearTimeout(timer.id);
    });

    gameTimers.length = 0;

    bugLayer.innerHTML = '';

    lives = 5;
    score = 0;

    createHearts();
    scoreValue.textContent = score;

    completedBugs = 0;
    completedAntivirus = 0;

    movementSpeed = 2000;
    antivirusSpeed = 2000;

    bugLifetime = 10000;

    gameSounds.forEach(sound => {
        sound.pause();
        sound.currentTime = 0;
    });

    pausedSounds.length = 0;

    isPaused = false;
    pauseOverlay.classList.add('hidden');
    gameOverOverlay.classList.add('hidden');
    gameOverMusic.pause();
    gameOverMusic.currentTime = 0;
}

const restartBtn = document.querySelector('.restart-btn');

restartBtn.addEventListener('click', () => {
    resetGame();

    createBug();
    createAntivirus();
});

const exitBtn = document.querySelector('.exit-btn');

exitBtn.addEventListener('click', () => {
    resetGame();

    bugGame.classList.add('hidden');
    game.classList.remove('hidden');
});

const gameOverOverlay = document.querySelector('.game-over-overlay');
const finalScore = document.querySelector('.final-score');
const retryBtn = document.querySelector('.retry-btn');
const gameOverExitBtn = document.querySelector('.game-over-exit-btn');

retryBtn.addEventListener('click', () => {
    resetGame();
    createBug();
    createAntivirus();
});

gameOverExitBtn.addEventListener('click', () => {
    resetGame();
    bugGame.classList.add('hidden');
    game.classList.remove('hidden');
});

function pauseGameSounds() {
    gameSounds.forEach(sound => {
        if (!sound.paused) {
            pausedSounds.push(sound);
            sound.pause();
        }
    });
};

function resumeGameSounds() {
    pausedSounds.forEach(sound => {
        sound.play();
    });

    pausedSounds.length = 0;
};


function pauseGameAnimations() {
    gameArea.getAnimations({ subtree: true }).forEach(animation => {
        animation.pause();
    });
}

function resumeGameAnimations() {
    gameArea.getAnimations({ subtree: true }).forEach(animation => {
        animation.play();
    });
}

function createGameInterval(callback, delay) {
    const interval = {
        timer: null,
        active: true
    };

    function repeat() {
        if (!interval.active) {
            return;
        }

        callback();

        interval.timer = createGameTimer(repeat, delay);
    }

    interval.timer = createGameTimer(repeat, delay);

    return interval;
}

function cancelGameInterval(interval) {
    interval.active = false;
    cancelGameTimer(interval.timer);
}

function createGameTimer(callback, delay) {
    const timer = {
        id: null,
        start: performance.now(),
        remaining: delay,
        callback: callback
    };

    gameTimers.push(timer);
    timer.id = setTimeout(() => {
        removeGameTimer(timer);
        callback();
    }, delay);
    return timer;
}

function pauseGameTimers() {
    gameTimers.forEach(timer => {
        clearTimeout(timer.id);

        const elapsed = performance.now() - timer.start;

        timer.remaining = Math.max(timer.remaining - elapsed, 0);
    });
}

function resumeGameTimers() {
    gameTimers.forEach(timer => {
        timer.start = performance.now();

        timer.id = setTimeout(() => {
            removeGameTimer(timer);
            timer.callback();
        }, timer.remaining);
    });
}

function removeGameTimer(timer) {
    const index = gameTimers.indexOf(timer);

    if (index !== -1) {
        gameTimers.splice(index, 1);
    }
}
function cancelGameTimer(timer) {
    clearTimeout(timer.id);
    removeGameTimer(timer);
}

function addScore() {
    score++;
    scoreValue.textContent = score;

    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('virusRecord', bestScore);
    }
}

function createHearts() {
    livesContainer.innerHTML = '';
    for (let i = 0; i < lives; i++) {
        const heart = document.createElement('img');
        heart.src = 'svg/heart.svg';
        livesContainer.appendChild(heart);
    }
}

function loseLife() {
    lives = Math.max(lives - 1, 0);
    createHearts();

    if (lives === 0) {
        gameOver();
    }
}

function gameOver() {
    isPaused = true;

    pauseGameTimers();
    pauseGameAnimations();
    pauseGameSounds();
    
    finalScore.textContent = score;
    gameOverOverlay.classList.remove('hidden');

    gameOverMusic.currentTime = 0;
    gameOverMusic.play();
}

function increaseDifficulty() {
    if (completedBugs % 5 === 0) {
        movementSpeed = Math.max(movementSpeed - 200, 1000);
        bugLifetime = Math.max(bugLifetime - 800, 2000);
        console.log(movementSpeed, bugLifetime);
    }
}

function createObject(image) {
    const object = document.createElement('img');
    object.src = image;
    object.draggable = false;
    object.classList.add('bug');
    bugLayer.appendChild(object);

    return object;
}

function moveObject(object) {
    const maxX = gameArea.clientWidth - object.clientWidth;
    const maxY = gameArea.clientHeight - object.clientHeight;

    const x = Math.floor(Math.random() * (maxX + 1));
    const y = Math.floor(Math.random() * (maxY + 1));

    object.style.top = `${y}px`;
    object.style.left = `${x}px`;
}

function spawnPosition(object) {
    object.style.transition = 'none';
    moveObject(object);
    object.getBoundingClientRect();
    object.style.transition = '';
}

function removeObject(object, delay) {
    createGameTimer(() => {
        object.remove();
    }, delay);
}

function createParticles(object, color) {
    for (let i = 0; i < 21; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        bugLayer.appendChild(particle);

        particle.style.top = object.style.top;
        particle.style.left = object.style.left;
        particle.style.backgroundColor = color;

        const moveX = Math.floor(Math.random() * 201) - 100;
        const moveY = Math.floor(Math.random() * 201) - 100;

        particle.style.setProperty('--move-x', `${moveX}px`);
        particle.style.setProperty('--move-y', `${moveY}px`);

        removeObject(particle, 850);
    }
}

function explodeObject(object, color) {
    object.classList.add('bug-preparation');
    createParticles(object, color);
    removeObject(object, 500);
    createGameTimer(() => {
        boom.currentTime = 0;
        boom.play();
    }, 250);
    createGameTimer(() => {
        error.currentTime = 0;
        error.play();
    }, 300);
}

function hideObject(object) {
    object.classList.add('bug-move');
    removeObject(object, 500);
}

function nextBug() {
    const delay = Math.floor(Math.random() * 6501) + 1500;
    createGameTimer(createBug, delay);
}

function nextAntivirus() {
    const delay = Math.floor(Math.random() * 6501) + 1500;
    createGameTimer(createAntivirus, delay);
}

let completedAntivirus = 0;
let antivirusSpeed = 2000;

function increaseAntivirusDifficulty() {
    if (completedAntivirus % 5 === 0) {
        antivirusSpeed = Math.max(antivirusSpeed - 100, 1000);
    }
}

function createAntivirus() {
    const antivirus = createObject('svg/antivirus.svg');
    spawnPosition(antivirus);

    antivirus.style.setProperty('--speed', `${movementSpeed * 0.8}ms`);

    moveObject(antivirus);

    const antivirusRun = createGameInterval(() => {
        moveObject(antivirus);
    }, antivirusSpeed);

    const antivirusPause = createGameTimer(() => {
        cancelGameInterval(antivirusRun);
        hideObject(antivirus)
        completedAntivirus++;
        increaseAntivirusDifficulty();
        nextAntivirus();
    }, 9000);

    antivirus.addEventListener('pointerdown', () => {
        if (isPaused) {
            return;
        }
        cancelGameTimer(antivirusPause);
        cancelGameInterval(antivirusRun);
        explodeObject(antivirus, '#7029c9');
        completedAntivirus++;
        increaseAntivirusDifficulty();
        createGameTimer(() => {
            loseLife();
        },700);
        nextAntivirus();
    })
}

function createBug() {
    const bug = createObject('svg/bug.svg');
    spawnPosition(bug);

    bug.style.setProperty('--speed', `${movementSpeed * 0.8}ms`);

    moveObject(bug);

    const bugRun = createGameInterval(() => {
        moveObject(bug);
    }, movementSpeed);

    const bugPause = createGameTimer(() => {
        cancelGameInterval(bugRun);
        explodeObject(bug, '#ff4757');
        completedBugs++;
        console.log(completedBugs);
        increaseDifficulty();
        createGameTimer(() => {
            loseLife();
        },700);
        nextBug();
    }, bugLifetime);

    bug.addEventListener('pointerdown', () => {
        if (isPaused) {
            return;
        }
        cancelGameTimer(bugPause);
        cancelGameInterval(bugRun);
        hideObject(bug);
        points.currentTime = 0;
        points.play();
        completedBugs++;
        console.log(completedBugs);
        increaseDifficulty();
        addScore()
        nextBug();
    });
}

btnBug.addEventListener('click', () => {
    game.classList.add('hidden');
    bugGame.classList.remove('hidden');

    randomDateTime();
    
    createHearts();
    createBug();
    createAntivirus();
});





const btnKazik = document.querySelector('.btn-kazik');
const kazik = document.querySelector('.kazik');

btnKazik.addEventListener('click', () => {
    kazik.classList.remove('hidden');
    game.classList.add('hidden');
});

const arcadeBack = document.querySelector('.arcade-back');

arcadeBack.addEventListener('click', () => {
    game.classList.remove('hidden');
    kazik.classList.add('hidden');
});

const arcadeStart = document.querySelector('.arcade-start');
const symbolPanels = document.querySelectorAll('.symbol-panel');
const resultSpan = document.querySelector('.arcade-score span');
const coinsContainer = document.querySelector('.coins-container');

const fruits = [
    'svg/cherry.svg',
    'svg/lemon.svg',
    'svg/grapes.svg',
    'svg/watermelon.svg'
];

let scoreKazik = Number(localStorage.getItem('kazikScore')) || 0;
resultSpan.textContent = scoreKazik;

let isSpinning = false;

const win2 = new Audio('sounds/win2.mp3');
const spin = new Audio('sounds/spin.mp3');
const coinsSound = new Audio('sounds/coins.mp3');

function showFruit(panel, fruit) {
    panel.innerHTML = '';
    const img = document.createElement('img');
    img.src = fruit;
    img.style.animation = 'dropIn 0.08s ease-out';
    panel.appendChild(img);
}

symbolPanels.forEach(panel => {
    showFruit(panel, getRandomFruit());
});

function getRandomFruit() {
    const index = Math.floor(Math.random() * fruits.length);
    return fruits[index];
}

function checkWin(currentFruits) {
    return currentFruits.every(fruit => fruit === currentFruits[0]);
}

// Допоміжна функція паузи
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Відтворення звуку перемоги з очікуванням його завершення
function playWinSound() {
    return new Promise((resolve) => {
        win2.currentTime = 0;
        win2.onended = resolve;
        win2.play().catch(err => {
            console.log('Помилка відтворення звуку перемоги:', err);
            resolve();
        });
    });
}

// Створення монет, які залишаються в лотку
function dropCoins(amount = 16) {
    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            const coin = document.createElement('div');
            coin.classList.add('coin');
            
            // Розкид за шириною та глибиною купки
            const randomLeft = 20 + Math.random() * 55;
            const randomLandY = 74 + Math.random() * 12;
            
            coin.style.left = `${randomLeft}%`;
            coin.style.setProperty('--land-y', `${randomLandY}px`);
            coin.style.zIndex = i + 1;
            
            coinsContainer.appendChild(coin);
        }, i * 35); // Усі 16 монет вилітають за ~560 мс і встигають упасти за 1,1 с
    }
}

function spinReel(panel, fastDuration, slowDuration) {
    return new Promise((resolve) => {
        const startTime = Date.now();
        const totalDuration = fastDuration + slowDuration;
        let currentFruit = getRandomFruit();

        function tick() {
            const elapsed = Date.now() - startTime;
            currentFruit = getRandomFruit();
            showFruit(panel, currentFruit);

            if (elapsed >= totalDuration) {
                resolve(currentFruit);
                return;
            }

            let nextDelay = 60;

            if (elapsed > fastDuration) {
                const slowProgress = (elapsed - fastDuration) / slowDuration;
                nextDelay = 60 + Math.pow(slowProgress, 2) * 260;
            }

            setTimeout(tick, nextDelay);
        }

        tick();
    });
}

async function startRound() {
    if (isSpinning) return;

    isSpinning = true;
    arcadeStart.disabled = true;

    // Прибираємо старі монети з лотка під час нового запуску
    coinsContainer.innerHTML = '';

    spin.currentTime = 0;
    spin.play().catch(err => console.log('Помилка відтворення звуку прокручування:', err));

    const reelPromises = Array.from(symbolPanels).map((panel, index) => {
        const extraDelay = index * 300;
        return spinReel(panel, 2000 + extraDelay, 1000);
    });

    const finalFruits = await Promise.all(reelPromises);
    spin.pause();

    if (checkWin(finalFruits)) {
        scoreKazik += 1;
        resultSpan.textContent = scoreKazik;
        localStorage.setItem('kazikScore', scoreKazik);

        symbolPanels.forEach(panel => {
            panel.style.transition = 'transform 0.3s ease';
            panel.style.transform = 'scale(1.1)';
            setTimeout(() => {
                panel.style.transform = 'scale(1)';
            }, 300);
        });

        // 1. Чекаємо завершення звуку перемоги
        await playWinSound();

        // 2. Запускаємо звук монет та їх падіння
        coinsSound.currentTime = 0;
        coinsSound.play().catch(err => console.log('Помилка відтворення звуку монет:', err));
        dropCoins(16);

        // 3. Тримаємо кнопку заблокованою рівно 1,1 секунди, поки падають монети
        await wait(1100);
    }

    // Розблоковуємо кнопку лише після завершення всіх звуків та анімацій
    arcadeStart.disabled = false;
    isSpinning = false;
}

arcadeStart.addEventListener('click', startRound);








function randomDateTime() {
    const hours = Math.floor(Math.random() * 24);
    const minutes = Math.floor(Math.random() * 60);

    const h = String(hours).padStart(2, '0');
    const m = String(minutes).padStart(2, '0');

    const time = gameArea.querySelector('.phone-clock');
    time.textContent = `${h}:${m}`;

    const months = [
        'січня', 'лютого', 'березня',
        'квітня', 'травня', 'червня',
        'липня', 'серпня', 'вересня',
        'жовтня', 'листопада', 'грудня'
    ];

    const month = Math.floor(Math.random() * 12);

    const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    const day = Math.floor(Math.random() * days[month]) + 1;

    const date = gameArea.querySelector('.phone-date');
    date.textContent = `${day} ${months[month]}`;
}


const screenshots = [
    "screenshots/school/menu.jpg",
    "screenshots/school/teacher.jpg",
    "screenshots/school/schedule.jpg",
    "screenshots/school/account.jpg",
    "screenshots/school/ai.jpg",
    "screenshots/school/faq.jpg"
];

let currentSlide = 0;

const projectImage = document.querySelector(".project-image");
const sliderPrev = document.querySelector(".slider-prev");
const sliderNext = document.querySelector(".slider-next");
const sliderCounter = document.querySelector(".slider-counter");

function updateSlide() {
    projectImage.src = screenshots[currentSlide];

    sliderCounter.textContent =
        `${currentSlide + 1} / ${screenshots.length}`;
}

sliderNext.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % screenshots.length;

    updateSlide();
});

sliderPrev.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + screenshots.length) % screenshots.length;

    updateSlide();
});

const cinemaScreenshots = [
    "screenshots/cinema/home.jpg",
    "screenshots/cinema/category.jpg",
    "screenshots/cinema/movie.jpg",
    "screenshots/cinema/similar.jpg"
];

let cinemaIndex = 0;

const cinemaImage = document.querySelector(".cinema-image");
const cinemaPrev = document.querySelector(".cinema-prev");
const cinemaNext = document.querySelector(".cinema-next");
const cinemaCounter = document.querySelector(".cinema-counter");

function updateCinemaSlide() {
    cinemaImage.src = cinemaScreenshots[cinemaIndex];

    cinemaCounter.textContent =
        `${cinemaIndex + 1} / ${cinemaScreenshots.length}`;
}

cinemaNext.addEventListener("click", () => {
    cinemaIndex = (cinemaIndex + 1) % cinemaScreenshots.length;

    updateCinemaSlide();
});

cinemaPrev.addEventListener("click", () => {
    cinemaIndex = (cinemaIndex - 1 + cinemaScreenshots.length)
        % cinemaScreenshots.length;

    updateCinemaSlide();
});

updateCinemaSlide();

