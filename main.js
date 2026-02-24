// إخفاء الرسالة الترحيبية بعد 4 ثوانٍ
window.onload = function() {
  setTimeout(function() {
    let welcome = document.getElementById("welcome-msg");
    if (welcome) welcome.classList.add("hidden");
  }, 4000);
};

function openNav() { document.getElementById("mySidebar").style.width = "250px"; }

function closeNav() { document.getElementById("mySidebar").style.width = "0"; }

function toggleChat() {
  let chat = document.getElementById("chat-box");
  chat.style.display = (chat.style.display === "block") ? "none" : "block";
}

function botAsk(type) {
  let msgArea = document.getElementById("chat-messages");
  let bubble = document.createElement("div");
  bubble.style.cssText = "background:#f4f4f4; padding:12px; border-radius:15px; margin-bottom:12px; border-right:4px solid #A36AB8; color:#333; font-weight:bold;";
  
  if (type === 'history') {
    bubble.innerHTML = "<b>طويق🤖:</b>اهلا وسهلا نورت منطقة الرياض ..الدرعية غنية بالتراث، لا تفوت زيارة حي الطريف بالدرعية .";
  } else {
    bubble.innerHTML = "<b>طويق🤖:</b> اتفق معاك الوناسه شيء اساسي في الرياض للترفيه، استمتع بفعاليات بوليفارد سيتي والقدية !";
  }
  msgArea.appendChild(bubble);
  msgArea.scrollTop = msgArea.scrollHeight;
}