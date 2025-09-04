// Menunggu hingga seluruh konten DOM dimuat sebelum menjalankan skrip
document.addEventListener('DOMContentLoaded', () => {
    // Mengambil elemen-elemen dari DOM
    const scoreAElement = document.getElementById('score-a');
    const scoreBElement = document.getElementById('score-b');
    const teamANameElement = document.getElementById('team-a-name');
    const teamBNameElement = document.getElementById('team-b-name');
    const addGoalAButton = document.getElementById('add-goal-a');
    const addGoalBButton = document.getElementById('add-goal-b');
    const resetScoreButton = document.getElementById('reset-score');
    const notificationElement = document.getElementById('notification');
    const timerElement = document.getElementById('timer');
    const startTimerButton = document.getElementById('start-timer');
    const pauseTimerButton = document.getElementById('pause-timer');
    const resetTimerButton = document.getElementById('reset-timer');

    // Inisialisasi skor
    let scoreA = 0;
    let scoreB = 0;

    // Inisialisasi timer
    let timer;
    let seconds = 0;
    let minutes = 0;
    let isTimerRunning = false;

    // Fungsi untuk memperbarui tampilan skor
    const updateScores = () => {
        scoreAElement.textContent = scoreA;
        scoreBElement.textContent = scoreB;
    };

    // Fungsi untuk menampilkan notifikasi
    const showNotification = (message) => {
        notificationElement.textContent = message;
        notificationElement.classList.add('show');
        // Sembunyikan notifikasi setelah 3 detik
        setTimeout(() => {
            notificationElement.classList.remove('show');
        }, 3000);
    };

    // Event listener untuk tombol tambah gol Tim A
    addGoalAButton.addEventListener('click', () => {
        scoreA++;
        updateScores();
        const teamAName = teamANameElement.value || 'Tim A';
        showNotification(`Gol untuk ${teamAName}!`);
    });

    // Event listener untuk tombol tambah gol Tim B
    addGoalBButton.addEventListener('click', () => {
        scoreB++;
        updateScores();
        const teamBName = teamBNameElement.value || 'Tim B';
        showNotification(`Gol untuk ${teamBName}!`);
    });

    // Event listener untuk tombol reset skor
    resetScoreButton.addEventListener('click', () => {
        scoreA = 0;
        scoreB = 0;
        updateScores();
        showNotification('Skor telah direset.');
    });

    // Fungsi untuk format waktu (misal: 01:05)
    const formatTime = () => {
        const displayMinutes = String(minutes).padStart(2, '0');
        const displaySeconds = String(seconds).padStart(2, '0');
        return `${displayMinutes}:${displaySeconds}`;
    };

    // Fungsi untuk menjalankan timer
    const runTimer = () => {
        seconds++;
        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }
        timerElement.textContent = formatTime();
    };

    // Event listener untuk tombol mulai timer
    startTimerButton.addEventListener('click', () => {
        if (!isTimerRunning) {
            isTimerRunning = true;
            timer = setInterval(runTimer, 1000);
            startTimerButton.disabled = true;
            pauseTimerButton.disabled = false;
        }
    });

    // Event listener untuk tombol jeda timer
    pauseTimerButton.addEventListener('click', () => {
        if (isTimerRunning) {
            isTimerRunning = false;
            clearInterval(timer);
            startTimerButton.disabled = false;
            pauseTimerButton.disabled = true;
        }
    });

    // Event listener untuk tombol reset timer
    resetTimerButton.addEventListener('click', () => {
        isTimerRunning = false;
        clearInterval(timer);
        seconds = 0;
        minutes = 0;
        timerElement.textContent = formatTime();
        startTimerButton.disabled = false;
        pauseTimerButton.disabled = true;
    });

    // Inisialisasi tampilan awal
    updateScores();
    timerElement.textContent = formatTime();
    pauseTimerButton.disabled = true;
});
