function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value.trim();

    if (message === "") return;

    addMessage(message, "user");

    let response = getBotResponse(message);
    setTimeout(() => addMessage(response, "bot"), 500);

    input.value = "";
}

function addMessage(text, sender) {
    let chatBox = document.getElementById("chat-box");
    let msg = document.createElement("div");

    msg.classList.add("message", sender);
    msg.innerText = text;

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Basic AI logic (rule-based)
function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.includes("fever")) {
        return "You may have a viral infection. Stay hydrated and rest.";
    } 
    else if (input.includes("headache")) {
        return "It could be due to stress or dehydration. Try resting.";
    } 
    else if (input.includes("cough")) {
        return "You might have a cold. If persistent, consult a doctor.";
    } 
    else if (input.includes("pain")) {
        return "Please specify the location of pain for better assistance.";
    } 
    else {
        return "I'm not sure. Please consult a healthcare professional.";
    }
}