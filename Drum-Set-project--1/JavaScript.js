const boxes = document.querySelectorAll('.box');
const audio = document.getElementById("sound");

window.addEventListener("keydown", (e) => {
  if (e.repeat) return; 
  const key = e.key.toUpperCase();

  boxes.forEach(box => {
    if (box.innerText.includes(key)) {
      box.classList.add('active',);
      playAudio(`${key}.mp3`, box,false);
    }
  });
});

window.addEventListener("keyup", () => {
  audio.pause();
  boxes.forEach(box => box.classList.remove('active'));
});

function playAudio(src,e,isclick) {
  console.log(e,isclick);
  e.classList.add('active');
  audio.src = src;
  audio.currentTime = 0;
  audio.play();
  if (isclick == undefined) {
    setTimeout(()=>{
    e.classList.remove('active');
    audio.pause();
  },500)
  }

}
