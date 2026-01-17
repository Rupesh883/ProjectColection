
   const video=document.querySelector('.videoPlayer')
   const play=document.querySelector('.play')
   const sound=document.querySelector('.sound')
   const pause=document.querySelector('.pause')
   const progressBar=document.getElementById('progressBar')
   const controllers=document.querySelector('.controlers')
   const VideovideoContainer=document.querySelector('.videoContainer')
   const playpouse=document.querySelector('.playpouse') 
   const progressBar1=document.querySelector('.progressBar1')
   const secondControlers=document.querySelector('.secondControlers')
   const select=document.querySelector('.speedControler')
   const selectedText = document.querySelector('#selectedText')

  let isplay=false;
  let isDraging=false

    const selectValue=(value)=>{
     video.playbackRate=value;
    selectedText.innerHTML=`${value}`;
    }

    const ShowControles=()=>{
      console.log('im working')
      secondControlers.style.transform= "translateY(0)"
      secondControlers.style.opacity ="10"
    }
    
    playpouse.addEventListener('click',function(){
      if (isplay) {
        playpouse.innerHTML='<i class="fa-solid fa-play "></i>'
        play.innerHTML='<i class="fa-solid fa-play "></i>'
         video.pause()
        isplay=false
      }
      else {playpouse.innerHTML='<i class="fa-solid fa-pause"/>'
      play.innerHTML='<i class="fa-solid fa-pause"/>'
        isplay=true
        video.play()
      }
        // setInterval(()=>{
        
        // },2000)
    }) 

    window.addEventListener('load',function(){
    // select.value=1
    sound.value=1
   })

    video.ontimeupdate= function(){
      progressValue= (video.currentTime /video.duration)*100
      progressBar.value=progressValue
        progressBar1.style.width=`${progressValue}%`
    }

    progressBar.addEventListener('input', function () {
    const time = (progressBar.value / 100) * video.duration;
    video.currentTime = time;
    progressBar1.style.width=`${progressBar.value}%`
    isDraging=false
}) 
   
    play.addEventListener('click',function(){
        if(isplay){
            video.pause()
            isplay=false
           play.innerHTML='<i class="fa-solid fa-play"></i>'
           playpouse.innerHTML='<i class="fa-solid fa-play"></i>'
        }
        else{
              video.play()
              isplay=true
             play.innerHTML='<i class="fa-solid fa-pause"/>'
             playpouse.innerHTML='<i class="fa-solid fa-pause"/>'

           
           
        }
   
   })
   
   sound.addEventListener('input',function(){
    isDraging=true
    video.volume=sound.value;

      if (sound.value > 0) {
      document.querySelector('.fullsound').classList.remove('force-hide')
      document.querySelector('.mute').classList.add('force-hide')
     }
     else if (sound.value==0) {
       document.querySelector('.fullsound').classList.add('force-hide')
      document.querySelector('.mute').classList.remove('force-hide')
     }
   })

   document.addEventListener('keydown',function(e){
   if (e.key==" ") {
     if(isplay){
           video.pause()
           isplay=false
           play.innerHTML='<i class="fa-solid fa-play"></i>'
           playpouse.innerHTML='<i class="fa-solid fa-play"></i>'
           console.log(isplay)
        }
        else{
             video.play()
             isplay=true
             play.innerHTML='<i class="fa-solid fa-pause"/>',
             playpouse.innerHTML='<i class="fa-solid fa-pause"/>'
             console.log(isplay)
        }
   }
    
   else if(e.key =="ArrowRight" && !isDraging){
      video.currentTime = video.currentTime + 10
     }
    
   else if(e.key=="ArrowLeft" && !isDraging){
       video.currentTime = video.currentTime - 10
     }
  })
 
   VideovideoContainer.addEventListener('mouseenter',ShowControles)

   VideovideoContainer.addEventListener('mouseleave',function(){
           console.log('im working form mouseleave')
           secondControlers.style.transform= "translateY(7px)"
           secondControlers.style.opacity ="0"
           playpouse.innerHTML=""
   })
 