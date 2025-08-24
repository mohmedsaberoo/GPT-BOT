const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

let currentQuestion = 0;
let answers = [];

const questions = [
  { text: "هل تحب العمل الجماعي أم الفردي؟", type: "choice", options: ["جماعي", "فردي", "كلاهما"] },
  { text: "كيف تتصرف عند مواجهة مشكلة صعبة؟", type: "choice", options: ["أحلها مباشرة", "أطلب مساعدة", "أتركها لحين لاحق"] },
  { text: "اكتب صفة تصف نفسك باختصار:", type: "text" },
  { text: "هل تفضل التخطيط أم الارتجال؟", type: "choice", options: ["تخطيط", "ارتجال"] },
  { text: "هل أنت شخص هادئ أم متحمس غالباً؟", type: "choice", options: ["هادئ", "متحمس"] }
];

function appendMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// رسالة الترحيب التلقائية
function welcomeMessage() {
  const welcomeText = "مرحباً! أنا مارو، مساعدك الذكي 💖. طورني محمد صابر عبدالتواب من الجيزة، مصر، عمري 15 عام لأساعدك على معرفة شخصيتك 😎";
  appendMessage(welcomeText, "bot");

  setTimeout(() => {
    askQuestion(currentQuestion);
  }, 2000);
}

function askQuestion(index) {
  const q = questions[index];
  if (q.type === "choice") {
    appendMessage(q.text + " (اختر: " + q.options.join(" / ") + ")", "bot");
  } else {
    appendMessage(q.text, "bot");
  }
}

function analyzePersonality(answers) {
  let result = "";
  if (answers.includes("جماعي")) result += "أنت شخص اجتماعي، ";
  if (answers.includes("فردي")) result += "تميل للاستقلالية، ";
  if (answers.includes("تخطيط")) result += "تحب التخطيط والتنظيم، ";
  if (answers.includes("ارتجال")) result += "تميل للمغامرة والارتجال، ";
  if (answers.includes("هادئ")) result += "تميل للهدوء والتفكير العميق، ";
  if (answers.includes("متحمس")) result += "تميل للطاقة والحماس، ";
  result += "شكراً لمشاركتك! 💖";
  return result;
}

function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  const currentQ = questions[currentQuestion];

  if (currentQ.type === "choice" && !currentQ.options.includes(text)) {
    appendMessage("⚠️ الرجاء اختيار إجابة صحيحة من الخيارات: " + currentQ.options.join(" / "), "bot");
    userInput.value = "";
    return;
  }

  appendMessage(text, "user");
  answers.push(text);
  userInput.value = "";

  currentQuestion++;
  if (currentQuestion < questions.length) {
    setTimeout(() => { askQuestion(currentQuestion); }, 700);
  } else {
    setTimeout(() => {
      const result = analyzePersonality(answers);
      appendMessage("تحليل شخصيتك: " + result, "bot");
    }, 700);
  }
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => { if (e.key === "Enter") sendMessage(); });

window.onload = welcomeMessage;