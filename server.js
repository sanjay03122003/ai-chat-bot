const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

/* conversation memory */
let chatHistory = [
{
role: "system",
content: "You are a helpful AI assistant. Always remember the conversation."
}
];

app.post("/chat", async (req,res)=>{

const userMessage = req.body.message;

/* save user message */
chatHistory.push({
role:"user",
content:userMessage
});

try{

const response = await fetch("http://localhost:11434/api/chat",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
model:"phi3",
messages:chatHistory,
stream:false
})

});

const data = await response.json();

const reply = data.message.content;

/* save bot reply */
chatHistory.push({
role:"assistant",
content:reply
});

res.json({reply:reply});

}catch(error){

res.json({reply:"AI connection error"});

}

});

app.listen(3000,()=>{
console.log("Server running on http://localhost:3000");
});