import { processMessage } from "./engine.js/MainEng.js";

let idleTimer;
let idleTriggered = false;

// 🔹 BOT MESSAGE (helper)
function sendBotMessage(input) {

  let chatBox = document.getElementById("chat-box");

  let response = processMessage(input);

  let botMessage = document.createElement("div");
  botMessage.className = "message bot";
  botMessage.innerText = response;

  chatBox.appendChild(botMessage);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// 🔹 RESET IDLE TIMER
function resetIdleTimer() {
  clearTimeout(idleTimer);

  idleTimer = setTimeout(() => {

    if (idleTriggered) return; // avoid repeating

    idleTriggered = true;

    sendBotMessage("__idle_help__");

  }, 60000); // 60 seconds (you had 6000 = 6s)
}

// 🔹 SEND USER MESSAGE
function sendMessage(){

  let inputField = document.getElementById("user-input");
  let input = inputField.value;

  let chatBox = document.getElementById("chat-box");

  if(input.trim() === "") return;

  // USER MESSAGE
  let userMessage = document.createElement("div");
  userMessage.className = "message user";
  userMessage.innerText = input;

  chatBox.appendChild(userMessage);

  let response = processMessage(input);

  // BOT MESSAGE
  let botMessage = document.createElement("div");
  botMessage.className = "message bot";
  botMessage.innerText = response;

  chatBox.appendChild(botMessage);

  inputField.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // 🔹 IMPORTANT: reset idle after user interaction
  idleTriggered = false;
  resetIdleTimer();
}

window.sendMessage = sendMessage;

// 🔹 INIT
document.addEventListener("DOMContentLoaded", () => {

  let input = document.getElementById("user-input");

  input.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
      sendMessage();
    }
  });

  // 🔹 reset timer on ANY activity
  document.addEventListener("click", resetIdleTimer);
  document.addEventListener("keypress", resetIdleTimer);

  // 🔹 start timer
  resetIdleTimer();
});