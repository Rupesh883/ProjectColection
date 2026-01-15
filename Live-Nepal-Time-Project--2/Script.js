const handels = document.querySelectorAll('.hand');

function setTime(){
  const DateNow= new Date()
  
  console.log( DateNow.getHours());
    const seconds = DateNow.getSeconds();
     const secondDegress= (seconds /60)*360 
      handels[2].style.transform = `rotate(${secondDegress}deg)`

    const minutes = DateNow.getMinutes();
     const minutesDegress= (minutes/60)*360
      handels[1].style.transform=`rotate(${minutesDegress}deg)`

       const hours = DateNow.getHours();
        const houresDegress= (hours/12)*360
          handels[0].style.transform=`rotate(${houresDegress}deg)`


}
setInterval(setTime,1000);