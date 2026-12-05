let is24h = false;

const timeEl = document.getElementById("time")
const dateEl = document.getElementById("date")
const toggleBtn = document.getElementById("toggle")
const hourHand = document.getElementById("hour-hand")
const minuteHand = document.getElementById("minute-hand")
const secondHand = document.getElementById("second-hand")


function updateClock() {
    const now = new Date();

    timeEl.textContent = now.toLocaleTimeString("en-IN", { hour12: !is24h });
    dateEl.textContent = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hr = now.getHours();

    secondHand.style.transform = `rotate(${sec * 6}deg)`;
    minuteHand.style.transform = `rotate(${min * 6 + sec * 0.1}deg)`;
    hourHand.style.transform = `rotate(${(hr %12) * 30 + min * 0.5}deg)`;
}


toggleBtn.addEventListener("click", () => {
    is24h = !is24h;
    toggleBtn.textContent = is24h ? "Switch to 12h" : "Switch to 24h";
    updateClock();
});

const numbersEl = document.getElementById("numbers");

for (let i = 1; i <=12; i++){
    const num = document.createElement("span");
    num.textContent = i;
    num.className ="num";
    num.style.transform = `rotate(${i * 30}deg) translateY(-82px) rotate(${-i * 30}deg)`;
    numbersEl.appendChild(num);
}

updateClock();
setInterval(updateClock, 1000);