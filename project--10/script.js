const CurentTime = new Date();
// clock div1 start
const clockDiv = document.querySelector(".displayClock");

setInterval(() => {
  const CurentTime = new Date();
//   const hours = CurentTime.getHours().toString().padStart(2, "0");
//   const minutes = CurentTime.getMinutes().toString().padStart(2, "0");
//   const seconds = CurentTime.getSeconds().toString().padStart(2, "0");
  clockDiv.textContent = `${CurentTime.toLocaleTimeString()}`;
}, 1000);

//  clock div1 end



// alaram list div3 start
const audio = new Audio();
audio.src = "funny-alarm-317531.mp3";
audio.load();
audio.loop = true;

let isEventWorking = false;

const curentTimeDisplay = document.querySelector(".time");
const Alramform = document.querySelector(".Alramform");
const alramList = document.querySelector(".alaramList");
let intervalId;
setInterval(() => {
  curentTimeDisplay.textContent = new Date().toLocaleTimeString();
}, 1000);

Alramform.addEventListener("submit", (e) => {
  e.preventDefault();
  if (isEventWorking) {
    alert("Alram is already set plese clare it first");
    return;
  }
  let alramTime = e.target[0].value;
  let hour = alramTime.split(":")[0];
  let munite = alramTime.split(":")[1];
  let ampm = hour >= 12 ? "PM" : "AM";
  // compare with current time
  // create alaram list item
  const alramItem = document.createElement("li");
  alramItem.classList.add("listli");
  alramItem.innerHTML = `
            <div class="timelist">${hour - 12}:${munite} ${ampm} <button class="list-Delete-btn">Delete</button></div>
            <div class="repete"><span>sun</span><span>mon</span><span>tue</span><span>wed</span><span>thu</span><span>fri</span><span>sat</span></div>
            `;
  alramList.appendChild(alramItem);
  // delete alaram item
  const deleteBtn = alramItem.querySelector(".list-Delete-btn");
  deleteBtn.addEventListener("click", () => {
    hour = "";
    munite = "";
    ampm = "";
    isEventWorking = false;
    audio.pause();
    audio.currentTime = 0;
    clearInterval(Alraminterval);
    alramList.removeChild(alramItem);
  });
  // set interval to check alaram time
  const Alraminterval = setInterval(() => {
    let currentTime = new Date();
    isEventWorking = true;
    let currentHours = currentTime.getHours();
    let currentMinutes = currentTime.getMinutes();
    if (hour == currentHours && munite == currentMinutes) {
      audio.play();

      cheackAlram(Alraminterval);
    }
  }, 1000);
});

const cheackAlram = (Alraminterval) => {
  clearInterval(Alraminterval);
  let userResponse = prompt("typr stop to stop alram");
  if (userResponse != null && userResponse.toLowerCase() === "stop") {
    audio.pause();
    audio.currentTime = 0;
  } else {
    cheackAlram(Alraminterval);
  }
};
//  alaram list div3 end

// stop watch div2 start
const display = document.querySelector(".StopWatch-Display");
const innerDisplay = document.querySelector(".inner-display");
const startBtn = document.querySelector(".Start-btn");
const stopBtn = document.querySelector(".Stop-btn");
const resetBtn = document.querySelector(".Reset-btn");

let counter = 0;
let seconds=0;                           
let munites=0;
let hour=0;
let stopwatchInterval;

startBtn.addEventListener("click", () => {
    startStopWatch()
})

stopBtn.addEventListener("click", () => {
    stopStopWatch()
})

resetBtn.addEventListener("click", () => {
    resetStopWatch()
})


let tik_tik_Audio= new Audio();
tik_tik_Audio.src="ticking-clock-412042.mp3"
tik_tik_Audio.load();
tik_tik_Audio.loop=true;
let stopwatchRunning=false;

function startStopWatch() {
  if (stopwatchRunning) {
    return; // Prevent multiple intervals
  }
  stopwatchRunning=true;
  tik_tik_Audio.play()
 stopwatchInterval = setInterval(() => {
    counter++;
    if (counter === 100) {
      counter = 0;
      seconds++;
      if (seconds === 60) {
        seconds = 0;
        munites++;
        if (munites === 60) {
          munites = 0;
          hour++;
        }
      }
    }
    innerDisplay.textContent = `${hour.toString().padStart(2, "0")}:${munites
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}:${counter
      .toString()
      .padStart(2, "0")}`;
  }, 10);

}


function stopStopWatch() {
   stopwatchRunning=false;
   tik_tik_Audio.pause()
   tik_tik_Audio.currentTime=0
  clearInterval(stopwatchInterval);
}

function resetStopWatch() {
   tik_tik_Audio.pause()
   tik_tik_Audio.currentTime=0
  clearInterval(stopwatchInterval);
   counter = 0;
   seconds=0;                           
   munites=0;
   hour=0;
    innerDisplay.textContent = `${hour.toString().padStart(2, "0")}:${munites
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}:${counter
      .toString()
      .padStart(2, "0")}`;
}



// timer div4 start



 const Timer_Display= document.querySelector(".Timer-Display");
 const Timer_form= document.querySelector(".Timer-input");
 const Timer_startBtn= document.querySelector(".Start-Timer");
 const Timer_stopBtn= document.querySelector(".Stop-Timer");
 const Timer_resetBtn= document.querySelector(".Reset-Timer");
 let timerInterval;
 let counterTimer=0;
 let totalHour=0;
 let totalMinutes=0;
  let totalSeconds=0;
  const Timer_Auido= new Audio();
  Timer_Auido.src="funny-alarm-317531.mp3"
  Timer_Auido.load();

  Timer_startBtn.addEventListener("click",()=>{
    let hours = totalHour === 0? parseInt(Timer_form[0].value):totalHour;
    let minutes = totalMinutes === 0 ? parseInt(Timer_form[1].value):totalMinutes ;
    let seconds = totalSeconds === 0 ? parseInt(Timer_form[2].value) :totalSeconds;
    totalSeconds= seconds;
    totalMinutes= minutes;
    totalHour= hours;
    console.log(totalHour,totalMinutes,totalSeconds);
    startTimer()
  })

  function startTimer(){
    timerInterval = setInterval(()=>{
      counterTimer++;
      if (totalHour === 0 && totalMinutes === 0 && totalSeconds === 0) {
        clearInterval(timerInterval);
        Timer_Auido.play();
        alert("Timer is up!");
        return;
      }
      if( counterTimer===100){
        counterTimer=0;
        totalSeconds--
      }
      if (totalSeconds < 0 ) {
         totalSeconds=59;
         totalMinutes--;
         if (totalMinutes <0) {
          totalMinutes=59;
          totalHour--;
         }
        
      }
       Timer_Display.textContent=`${totalHour.toString().padStart(2, "0")}:${totalMinutes.toString().padStart(2, "0")}:${totalSeconds.toString().padStart(2, "0")}`
    },10)
  }

  Timer_stopBtn.addEventListener("click",()=>{
    clearInterval(timerInterval);
  })
  Timer_resetBtn.addEventListener("click",()=>{
    clearInterval(timerInterval);
    counterTimer=0;
    totalHour=0;
    totalMinutes=0;
    totalSeconds=0;
     Timer_Display.textContent=`00:00:00`
  })


//tier div4 end


// analog clock div5 start
const analogClock=document.querySelector(".analog-clock");
const hourHand=document.createElement("div");
hourHand.className="hour-hand";
analogClock.appendChild(hourHand);

const minuteHand=document.createElement("div");
minuteHand.className="minute-hand";
analogClock.appendChild(minuteHand);

const secondHand=document.createElement("div");
secondHand.className="second-hand";
analogClock.appendChild(secondHand);

setInterval(()=>{
  let now = new Date();
  let curentHour=now.getHours();
  let curentMunites=now.getMinutes();
  let curentSeconds=now.getSeconds();
  let miliseconds=now.getMilliseconds();
   
  let hourdeg= (curentHour % 12) * 30 + (curentMunites / 60) * 30; // 30 degrees per hour
  let minutedeg= curentMunites * 6 + (curentSeconds / 60) * 6; // 6 degrees per minute
  let seconddeg= curentSeconds * 6 + (miliseconds /1000)* 6; // 6 degrees per second

  hourHand.style.transform=`rotate(${hourdeg}deg)`;
  minuteHand.style.transform=`rotate(${minutedeg}deg)`;
  secondHand.style.transform=`rotate(${seconddeg}deg)`;
},1000)


// Scroll-based ticking sound
const tickSound = new Audio();
tickSound.src = "ticking-clock-sound-effect-1-mp3-edition-264451.mp3";
tickSound.load();
tickSound.loop = true;
tickSound.volume = 1;

// Play after first user interaction
document.body.addEventListener("click", () => {
  tickSound.play();
}, { once: true });

// Scroll-based sound fading
function fadeOut() {
  let v = tickSound.volume;
  const fade = setInterval(() => {
    if (v > 0) { v -= 0.05; tickSound.volume = Math.max(v, 0); }
    else { tickSound.pause(); clearInterval(fade); }
  }, 50);
}

function fadeIn() {
  tickSound.play();
  let v = tickSound.volume;
  const fade = setInterval(() => {
    if (v < 1) { v += 0.05; tickSound.volume = Math.min(v, 1); }
    else { clearInterval(fade); }
  }, 50);
}

window.addEventListener("scroll", () => {
  const rect = document.querySelector(".box5").getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) fadeOut();
  else fadeIn();
});

// analog clock div5 end