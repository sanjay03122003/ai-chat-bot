const input = document.getElementById("userInput");
const chatbox = document.getElementById("chatbox");

/* send message on Enter */
input.addEventListener("keypress", function(e){
if(e.key === "Enter"){
sendMessage();
}
});

async function sendMessage(){

let message = input.value.trim();
if(message === "") return;

chatbox.innerHTML += `<div class="message user">${message}</div>`;

input.value="";

const loadingId = "loading-"+Date.now();

chatbox.innerHTML += `<div class="message bot" id="${loadingId}">Thinking...</div>`;

chatbox.scrollTop = chatbox.scrollHeight;

try{

const response = await fetch("/chat",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({message:message})
});

const data = await response.json();

document.getElementById(loadingId).innerText = data.reply;

}catch(error){

document.getElementById(loadingId).innerText = "Error contacting AI.";

}

chatbox.scrollTop = chatbox.scrollHeight;

}