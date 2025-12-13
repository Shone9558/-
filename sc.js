// 情緒文字
const emotionText = {
    happy: "今天的你閃閃發光！保持開心～",
    sad: "慢慢來，沒關係，我在陪你。",
    relax: "深呼吸～讓自己慢慢放鬆下來。",
    angry: "生氣也沒關係，我們一起冷靜一下。"
};

// 各情緒背景
const emotionBg = {
    happy: "linear-gradient(135deg, #ffeb99, #ffd84d)",
    sad: "linear-gradient(135deg, #6fa8dc, #9fc5e8)",
    relax: "linear-gradient(135deg, #b7e1a1, #93c47d)",
    angry: "linear-gradient(135deg, #f4b3b3, #e06666)"
};

// 對應音樂（請換成你們有的 mp3）
const emotionMusic = {
    happy: "music/happy.mp3",
    sad: "music/sad.mp3",
    relax: "music/relax.mp3",
    angry: "music/angry.mp3"
};

const buttons = document.querySelectorAll(".emotion-btn");
const body = document.body;
const musicPlayer = document.getElementById("musicPlayer");
const musicSource = document.getElementById("musicSource");
const text = document.getElementById("emotionText");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const emotion = btn.dataset.emotion;

        // 換背景
        body.style.background = emotionBg[emotion];

        // 換音樂
        musicSource.src = emotionMusic[emotion];
        musicPlayer.load();
        musicPlayer.play();

        // 換文字
        text.textContent = emotionText[emotion];
    });
});
