const startBtn = document.getElementById("startBtn");
const againBtn = document.getElementById("againBtn");

const mainCard = document.getElementById("mainCard");
const loadingCard = document.getElementById("loadingCard");
const resultCard = document.getElementById("resultCard");

const nameInput = document.getElementById("nameInput");

const progressBar = document.getElementById("progressBar");
const loadingTitle = document.getElementById("loadingTitle");
const loadingText = document.getElementById("loadingText");
const terminal = document.getElementById("terminal");

const resultName = document.getElementById("resultName");
const iq = document.getElementById("iq");
const fake = document.getElementById("fake");
const phone = document.getElementById("phone");
const zank = document.getElementById("zank");
const finalMessage = document.getElementById("finalMessage");


const loadingMessages = [
    "الاتصال بقاعدة البيانات...",
    "تحليل النشاط المشبوه...",
    "فحص مستوى التركيز...",
    "مراجعة القرارات السابقة...",
    "تحليل آخر 47 قرار غبي...",
    "مقارنة الشخصية مع البشر...",
    "البحث عن نقطة قوة...",
    "لم يتم العثور عليها.",
    "إنهاء التحليل..."
];


const terminalLines = [
    "Connecting to secret_database...",
    "Scanning personality...",
    "Checking brain_activity...",
    "Analyzing decisions...",
    "Searching for intelligence...",
    "WARNING: unusual behavior detected",
    "Running final analysis..."
];


function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


startBtn.addEventListener("click", startAnalysis);


nameInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        startAnalysis();
    }
});


function startAnalysis() {

    let name = nameInput.value.trim();

    if (name === "") {
        name = "الشخص المجهول";
    }

    mainCard.classList.add("hidden");
    loadingCard.classList.remove("hidden");

    let progress = 0;
    let messageIndex = 0;
    let terminalIndex = 0;

    terminal.innerHTML = "";

    const interval = setInterval(() => {

        progress += random(5, 11);

        if (progress > 100) {
            progress = 100;
        }

        progressBar.style.width = progress + "%";

        if (messageIndex < loadingMessages.length) {

            loadingTitle.textContent =
                loadingMessages[messageIndex];

            loadingText.textContent =
                `جاري معالجة البيانات... ${progress}%`;

            messageIndex++;
        }

        if (terminalIndex < terminalLines.length) {

            terminal.innerHTML +=
                terminalLines[terminalIndex] + "<br>";

            terminalIndex++;
        }

        if (progress >= 100) {

            clearInterval(interval);

            setTimeout(() => {
                showResult(name);
            }, 1200);
        }

    }, 500);
}


function showResult(name) {

    loadingCard.classList.add("hidden");
    resultCard.classList.remove("hidden");

    resultName.textContent = name;

    const intelligence = random(40, 99);
    const fakeLevel = random(35, 100);
    const phoneHours = random(4, 17);
    const zankLevel = random(70, 100);

    iq.textContent = intelligence;

    fake.textContent = fakeLevel + "%";

    phone.textContent = phoneHours + " ساعة";

    zank.textContent = zankLevel + "%";


    if (intelligence >= 90) {

        finalMessage.innerHTML =
            "🧠 <b>النتيجة:</b><br>" +
            "الذكاء ممتاز... بس للأسف النظام اكتشف أنك تستعمله لأشياء ما إلها لزوم 😂";

    } else if (intelligence >= 70) {

        finalMessage.innerHTML =
            "😐 <b>النتيجة:</b><br>" +
            "ذكاء مقبول جدًا، لكن عندك قدرة غريبة على اتخاذ القرار الخطأ في الوقت المناسب.";

    } else {

        finalMessage.innerHTML =
            "💀 <b>النتيجة النهائية:</b><br>" +
            "النظام حاول يفهم كيف بتفكر... وبعد عدة محاولات قرر يستسلم.";
    }


    if (zankLevel >= 90) {

        finalMessage.innerHTML +=
            "<br><br>🚨 <b>ملاحظة أمنية:</b><br>" +
            "مستوى الزنخ مرتفع بشكل غير طبيعي. يُنصح بعدم ترك هذا الشخص وحده مع الإنترنت.";
    }
}


againBtn.addEventListener("click", function() {

    resultCard.classList.add("hidden");
    mainCard.classList.remove("hidden");

    nameInput.value = "";

    progressBar.style.width = "0%";

});