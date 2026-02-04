import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      document.getElementById("login-box").style.display = "none";
      document.getElementById("content").style.display = "block";
      startTyping();
    })
    .catch((error) => {
      alert("Login failed. Only us 💔");
      console.error(error);
    });
};

const text = "You are my peace, my chaos, my forever person 💖";
let index = 0;

function startTyping() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(startTyping, 60);
  }
}

// Messages (local for now)
function sendMessage() {
  let msg = document.getElementById("msgInput").value;
  let list = document.getElementById("msgList");

  let p = document.createElement("p");
  p.innerText = msg;
  list.appendChild(p);

  document.getElementById("msgInput").value = "";
}

// No button run
const noBtn = document.getElementById("no");
noBtn.addEventListener("mouseover", () => {
  noBtn.style.left = Math.random() * 300 + "px";
  noBtn.style.top = Math.random() * 100 + "px";
});

document.getElementById("yes").onclick = () => {
  alert("I knew it 💖");
};
