function updateDateTime() {
   // =================================================
   // 🕛 Formatting current date & time
   // =================================================
      const now = new Date();

      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const dayName = days[now.getDay()];

      const month = now.getMonth() + 1;
      const date = now.getDate();
      const year = now.getFullYear();

      // 12-hour format time
      let hour = now.getHours();
      const ampm = hour >= 12 ? "PM" : "AM";
      hour = hour % 12;
      if (hour === 0) hour = 12;
      const minute = String(now.getMinutes()).padStart(2, "0");
      const second = String(now.getSeconds()).padStart(2, "0");

   // =================================================
   // ✅ ➊ Display #mainText1: current date & time
   // =================================================
      // document.querySelector("#mainText1").textContent = `${dayName}`;
      // document.querySelector("#mainText1").textContent = `${dayName}, ${month}/${date}/${year}, ${hour}:${minute}:${second} ${ampm}`;


   // =================================================
   // ✅ ➋ Set your own rules
   // =================================================
      const rules = [
         {
            match: { day: 0 }, // Sunday
            text: "(^^)Sunday, do you think it's time to take a break?(^^)",
            image: "",
         },
         {
            match: { day: 1 }, // Monday
            text: "(^^)Monday, are you ready?(^^)",
            image: "",
         },
         {
            match: { day: 2 }, // Tuesday
            text: "(^^)Tuesday, everything just begin.(^^)",
            image: "",
         },
         {
            match: { day: 3 }, // Wednesday
            text: "(^^)Wednesday, you are half way there. (^^)",
            image: "",
         },
         {
            match: { day: 4 }, // Thursday
            text: "(^^)Thursday, you know ddl is coming soon!(^^)",
            image: "",
         },
         {
            match: { day: 5 }, // Friday
            text: "(^u^)Today is golden Friday, but you still need to work.(^u^)",
            image: "",
         },
         {
            match: { day: 6 }, // Saturday
            text: "(^^)Saturday, play with your After Effect.(^^)",
            image: "",
         },
         {
            match: {}, // Default
            text: "(^^)You know me(^^)",
            image: "",
         }
      ];

      // const rules = [
      //    {
      //       match: { day: 5 },
      //       text: "Relax, it's Friday",
      //       image: "",
      //       bgColor: ""
      //    },
      //    {
      //       match: {}, // 🔡 Default text
      //       text: "Have a nice day!",
      //       image: "",
      //       bgColor: ""
      //    }
      // ];

      // const rules = [
      //    {
      //       match: { hourRange: [6, 12] },
      //       text: "Good morning",
      //       image: "",
      //       bgColor: ""
      //    },
      //    {
      //       match: { hourRange: [12, 18] },
      //       text: "Good afternoon",
      //       image: "",
      //       bgColor: ""
      //    },
      //    {
      //       match: {}, // 🔡 Default text
      //       text: "Have a nice day!",
      //       image: "",
      //       bgColor: ""
      //    }
      // ];

   // =================================================
   // ✔️ Function to check if a rule matches
   // =================================================
      function matchRule(rule, now) {
         const m = rule.match;
         if (m.year && m.year !== now.getFullYear()) return false;
         if (m.month && m.month !== (now.getMonth() + 1)) return false;
         if (m.date && m.date !== now.getDate()) return false;
         if (m.day !== undefined && m.day !== now.getDay()) return false;
         if (m.hour !== undefined && m.hour !== now.getHours()) return false;
         if (m.hourRange) {
            const [start, end] = m.hourRange;
            if (!(now.getHours() >= start && now.getHours() < end)) return false;
         }
         return true;
      }

   // =================================================
   // ✔️ Check rules in order and apply the first match
   // =================================================
      for (let rule of rules) {
         if (matchRule(rule, now)) {

            // =================================================
            // ✅ ➌ Display #mainText2 & #image1: based on rules
            // =================================================
               if (rule.text) document.querySelector("#mainText2").textContent = rule.text;
               if (rule.image) document.querySelector("#image1").src = rule.image;
               if (rule.bgColor) document.body.style.backgroundColor = rule.bgColor;
               break;
            // =================================================
         }
      }
   // =================================================
}


// =================================================
// ✔️ Update every second
// =================================================
   updateDateTime();
   setInterval(updateDateTime, 1000);

// =================================================
// ✔️ Timer logic
// =================================================
const timerDisplay = document.getElementById('timer-display');
const tomatoButton = document.getElementById('tomato-button-container');
const blueVideo = document.getElementById('background-video-blue');
const redVideo = document.getElementById('background-video-red');
const tomatoOpenVideo = document.getElementById('tomato-open-video');
const claireMusic = document.getElementById('music-claire');
const sunMusic = document.getElementById('music-sun');

// New Beat Counter Elements
const countImages = [
  document.getElementById('count-img-1'),
  document.getElementById('count-img-2'),
  document.getElementById('count-img-3'),
  document.getElementById('count-img-4')
];
let beatIntervalId; // To hold the beat animation interval

let timer;
let timeLeft = 0; // Will be read from input
let isPaused = true;
let hideTomatoTimeout; // To hold the 5-minute timeout

// --- Helper Functions ---
function parseTimeToSeconds(timeString) {
  const parts = timeString.split(':');
  if (parts.length !== 2) return null;
  const minutes = parseInt(parts[0], 10);
  const seconds = parseInt(parts[1], 10);
  if (isNaN(minutes) || isNaN(seconds)) return null;
  return (minutes * 60) + seconds;
}

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// --- Beat Animation Logic ---
function startBeatAnimation() {
  let beatCount = 0;
  const beatDuration = 500; // 120 BPM
  const playBeat = () => {
    countImages.forEach(img => img.style.display = 'none');
    if (countImages[beatCount]) {
      countImages[beatCount].style.display = 'block';
    }
    beatCount = (beatCount + 1) % 4;
  };
  playBeat();
  beatIntervalId = setInterval(playBeat, beatDuration);
}

function stopBeatAnimation() {
  clearInterval(beatIntervalId);
  countImages.forEach(img => {
    if (img) img.style.display = 'none';
  });
}

// --- Event Listeners ---
tomatoOpenVideo.addEventListener('ended', () => {
  hideTomatoTimeout = setTimeout(() => {
    tomatoOpenVideo.style.display = 'none';
  }, 5 * 60 * 1000);
});

sunMusic.addEventListener('ended', () => {
  stopBeatAnimation();
});

// --- Main Timer Functions ---
function updateTimerDisplay() {
  timerDisplay.value = formatTime(timeLeft);
}

function startTimer() {
  // --- Parse time from input ---
  const totalSeconds = parseTimeToSeconds(timerDisplay.value);
  if (totalSeconds === null || totalSeconds < 0) {
    alert("Please enter a valid time in MM:SS format.");
    return;
  }
  timeLeft = totalSeconds;
  
  // --- Disable input and cleanup ---
  timerDisplay.disabled = true;
  clearTimeout(hideTomatoTimeout);
  stopBeatAnimation();
  tomatoOpenVideo.style.display = 'none';
  tomatoOpenVideo.currentTime = 0;

  // --- Set initial state ---
  blueVideo.style.opacity = 1;
  redVideo.style.opacity = 0;
  redVideo.pause();
  redVideo.currentTime = 0;
  blueVideo.play();

  sunMusic.pause();
  sunMusic.currentTime = 0;
  claireMusic.play();

  // --- Start the countdown ---
  isPaused = false;
  timer = setInterval(() => {
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timer);
      isPaused = true;
      timerDisplay.disabled = false;

      // --- Trigger end-state ---
      blueVideo.style.opacity = 0;
      redVideo.style.opacity = 1;
      blueVideo.pause();
      blueVideo.currentTime = 0;
      redVideo.play();

      claireMusic.pause();
      claireMusic.currentTime = 0;
      sunMusic.play();
      startBeatAnimation();

      tomatoOpenVideo.style.display = 'block';
      tomatoOpenVideo.play();
    }
    timeLeft--;
  }, 1000);
}

function pauseTimer() {
  isPaused = true;
  clearInterval(timer);
  timerDisplay.disabled = false;
  
  claireMusic.pause();
  sunMusic.pause();
  stopBeatAnimation();
}

tomatoButton.addEventListener('click', () => {
  if (isPaused) {
    startTimer();
  } else {
    pauseTimer();
  }
});


