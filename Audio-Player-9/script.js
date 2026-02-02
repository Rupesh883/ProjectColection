        const list=document.querySelector('.list')
        const more=document.querySelector('.more')
        const roundimage=document.querySelector('.roundimage')
        const text1=document.querySelector('.text1')
        const text2=document.querySelector('.text2')
        const text=document.querySelector('.text')
        const progressbar=document.querySelector('.progress-bar')
        const progress=document.querySelector('.progress')
        const curentTime=document.querySelector('.curentTime')
        const songduration=document.querySelector('.songduration')
        const loopbtn=document.querySelector('.loopbtn')
        const backbtn=document.querySelector('.backbtn')
        const playbtn=document.querySelector('.playbtn')
        const playclick=document.querySelector('.playclick')
        const nextbtn=document.querySelector('.nextbtn')
        const shufflebtn=document.querySelector('.shufflebtn')
        const playlistCard=document.querySelector('.playlistCard')
        const deletefromlist=document.querySelector('.deletefromlist')
        const playformlist=document.querySelector('.playformlist')
        const playlist=document.querySelector('.playlist')
        const duration=document.querySelector('.duration')
        const hoveroption=document.querySelector('.hoveroption')
        const musicImage = document.querySelector(".musicimage");
        

         const audio= new Audio()
         const songList=[{
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"Old Hindi Song",
            subtext:"Source:youtube"
        },
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"ham sa sanam kya parda Hindi Song",
            subtext:"Source:youtube"
        },
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"aabhe na jaao Hindi Song",
            subtext:"Source:youtube"
        }
        ,
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"2lekarh thuja Hindi Song",
            subtext:"Source:youtube"
        },
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"kuchbhe Hindi Song",
            subtext:"Source:youtube"
        },
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"kuch na bol Hindi Song",
            subtext:"Source:youtube"
        },
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"shanti Hindi Song",
            subtext:"Source:youtube"
        },
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"older then you Hindi Song",
            subtext:"Source:youtube"
        },
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"chal chala Hindi Song",
            subtext:"Source:youtube"
        },
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"kuch to bolona Hindi Song",
            subtext:"Source:youtube"
        },
        {
            audio:"audio.mp3",
            img:"brain-music-health-memory.jpg",
            text:"aabhe na jawo chod kar Hindi Song",
            subtext:"Source:youtube"
        },
        {
                text:"6 Short",
                subtext:"NEFFEX",
                img:"images/neffex.jpg",
                audio:"songs/6 Short - NEFFEX.mp3"
            },
            {
                text:"Dreams",
                subtext:"Joakim Karud",
                img:"images/joakim.jpg",
                audio:"songs/Dreams - Joakim Karud.mp3"
            },
            {
                text:"Energy",
                subtext:"Bensound",
                img:"images/bensound.jpg",
                audio:"songs/Energy - Bensound.mp3"
            }
    ]
         var isplaying=false
         var index=0
         var isshuffle=false
         var isplaylist=false

         audio.src=songList[0].audio
         audio.load()
        
         window.addEventListener("load",function(){
            audio.src=songList[index].audio;
            audio.load()
            text1.textContent=songList[index].text
            text2.textContent=songList[index].subtext
            roundimage.style.backgroundImage = `url("${songList[index].img}")`

            // add list items in playlist
            
         })

         progressbar.addEventListener('click',function(e){
          dud=(e.offsetX / 348)*100
         console.log( Math.floor(audio.duration/100)*dud,"itsdud:",dud)
         audio.currentTime=(audio.duration/100)*dud
         })
       
       
             
         const PlayNext=()=>{
            if (isshuffle===true) {
                console.log(Math.floor(Math.random()*songList.length),"hey yes it is me")
               index= Math.floor(Math.random()*songList.length)
            }
            else if(index+1 == songList.length){
                index=0
            }
            else{index=index+1}
          
            document.querySelector('.text').dataset.index=index;
            audio.src=songList[index].audio
            console.log(index)
            audio.load()
            audio.play()
            playbtn.classList.replace("fa-play","fa-pause")
            isplaying=true
            text1.textContent=songList[index].text
            text2.textContent=songList[index].subtext
            roundimage.style.backgroundImage = `url("${songList[index].img}")`
         }
         const playpause=()=>{
            if (!isplaying) {
                audio.play()
                playbtn.classList.replace("fa-play","fa-pause")
                isplaying=true
             } 
             else if(isplaying) {
                audio.pause()
                playbtn.classList.replace("fa-pause","fa-play")
                isplaying=false
             }
        }
         const loopFunction=()=>{
           if (audio.loop===false) {
                audio.loop=true
                loopbtn.style.backgroundColor='gray'
                console.log("audio")
            }
            else{
                 audio.loop=false
                 loopbtn.style.backgroundColor='white'
                 console.log("audio loop")
            }
         }
         const prevsong=()=>{
          if (index>=1) {
              index= index-1
            }
            audio.src=songList[index].audio
            audio.load()
            audio.play()
            text1.textContent=songList[index].text
            text2.textContent=songList[index].subtext
            roundimage.style.backgroundImage = `url("${songList[index].img}")`
         }
         const timeupdate=()=>{
          let value=Math.floor((audio.currentTime/audio.duration)*100)
            if (audio.currentTime == audio.duration) {
                PlayNext()
            }
            progress.style.width=`${value}%`
           
            finalval=audio.currentTime/60
            finalval2=audio.duration/60
            curentTime.textContent = Math.floor(finalval * 100) / 100; 
            songduration.textContent=Math.floor(finalval2 * 100) / 100; 
         }
         const shuffle=()=>{
            if (isshuffle) {
                isshuffle=false
                 shufflebtn.style.backgroundColor='white'
            }
            else {
                isshuffle=true
                 shufflebtn.style.backgroundColor='gray'
                
            }
         }
         const listonclick=()=>{
          playlistCard.innerHTML="" // clear previous items
          if (songList.length==0) {
            playlistCard.innerHTML="<h4 class='text-center text-white mt-4'>No songs in the playlist</h4>"
          }
          else{          
         songList.map((song, index) => {

           const element = document.createElement("div");
             element.className = "playlist";
              element.dataset.index = index;

                element.innerHTML = `
                  <div class="imagediv">
                    <div class="image" style="background-image:url('${song.img}')"></div>
                  </div>

                  <div class="titeldiv">
                    <div class="titel">titel: <span>${song.text.length>=14?song.text.slice(0,10)+"...":song.text}</span></div>
                    <div class="subtitel">sub: <span>${song.subtext.length>=16?song.subtext.slice(0,10)+"...":song.subtext}</span></div>
                    <div class="duration">duration: <span>4.5 minutes</span></div>
                  </div>

                  <div class="playdeletediv">
                    <button class="playformlist text-sky-600">Play</button>
                    <button class="deletefromlist text-rose-600">Delete</button>
                  </div>
                `;

                  
                  const playBtn2 = element.querySelector(".playformlist");
                  const deleteBtn = element.querySelector(".deletefromlist");

                  playBtn2.addEventListener("click", () => {
                    console.log("Play clicked:", song.text);
                    audio.src=song.audio
                    audio.load
                    audio.play()
                    list.click()
                    text1.textContent=song.text;
                    text2.textContent=song.subtext
                      document.querySelector('.playbtn').classList.replace("fa-play","fa-pause")
                                     isplaying=true

                  });

                  deleteBtn.addEventListener("click", () => {
                    console.log("Delete clicked:", index);
                    element.remove(); // card delete
                  });

                   document.querySelector(".playlistCard").appendChild(element);
});

            if (!isplaylist) {
                isplaylist=true
                playlistCard.classList.add("showplaylistCard"); 

                  // show with transition
            }
            else{ isplaylist=false    // show with transition
                playlistCard.classList.remove("showplaylistCard")
             } 
         }
         
         }
        
         playclick.addEventListener('click',playpause)

         nextbtn.addEventListener('click',PlayNext)
       
         backbtn.addEventListener('click',prevsong)
          
         loopbtn.addEventListener('click',loopFunction)
        
         audio.addEventListener('timeupdate',timeupdate);
         
         shufflebtn.addEventListener('click',shuffle)

         list.addEventListener('click',listonclick)

         window.addEventListener("keydown",function(e){
           if (e.key==' ') {
            playpause()
           }
        })

         more.addEventListener('mouseenter',function(){
         hoveroption.classList.add("hoveroptionactiv")
        })
         more.addEventListener('mouseleave',function(){
         hoveroption.classList.remove("hoveroptionactiv")
        })
         hoveroption.addEventListener("mouseenter",function(){
           hoveroption.classList.add("hoveroptionactiv")
        })
         hoveroption.addEventListener('mouseleave',function(){
         hoveroption.classList.remove("hoveroptionactiv")
        })
         document.querySelector('.delete').addEventListener("click",function(){
                console.log(document.querySelector('.text').dataset.index)
                let deletindex=document.querySelector('.text').dataset.index
                 songList.splice(deletindex-1,1)
                 PlayNext()
       })



      

