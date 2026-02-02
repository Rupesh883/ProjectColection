const passWord=document.querySelector('.passWord')
const length=document.querySelector('.length')
const securevalue=document.querySelector('.securevalue')
const displayLangth =document.querySelector('.displayLangth')
const upercase=document.querySelector('.upercase')
const lowercase=document.querySelector('.lowercase')
const number=document.querySelector('.number')
const symbole=document.querySelector('.symbole')
const Generate=document.querySelector('.Generate')
const rating = document.querySelector('.rating')
const copybtn=document.querySelector('.copy')

var chart="ABCDEFGHIJKLMNOPQRSTUVWXYZ"+"abcdefghijklmnopqrstuvwxyz"+"0123456789"+"!@#$%^&*()_+-=[]{}|;:,.<>?"

   
 length.addEventListener('input',function(){
    displayLangth.innerHTML=this.value
 })

const generatePassword=()=>{
    let pwlength=length.value
    let lowrcase=lowercase.checked
    let uprcase=upercase.checked
    let num =number.checked
    let sym=symbole.checked
    
    if (!uprcase) {
     chart = chart.replace(/[A-Z]/g, "");
       
    }
     if (!lowrcase) {
            chart = chart.replace(/[a-z]/g, "");
        }
     if(!num){
             chart = chart.replace(/[0-9]/g, "");       
     }
       if(!sym){
             chart = chart.replace(/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/g, "");
             console.log(chart)      
     }
     if(  pwlength <=10){
        securevalue.style.width="20%"
        securevalue.style.background="red"
        rating.innerHTML=`<i class="fa-solid fa-ranking-star text-red-600"></i> Weak`
        rating.style.color='red'
     }
     else if(pwlength >11 && pwlength <=20 ){
        securevalue.style.width="50%"
        securevalue.style.background="orange"
        rating.innerHTML=`<i class="fa-solid fa-ranking-star text-yellow-800"></i> Avrage`
        rating.style.color='#a18f17ff'
     }else if(pwlength>=21){
         securevalue.style.width="100%"
        securevalue.style.background="green"
        rating.innerHTML=`<i class="fa-solid fa-ranking-star text-green-600"></i> Strong`
        rating.style.color='green'
     }
    // !upercase?chart = chart = chart.replace(/[A-Z]/g, ""):null
    // !lowercase? chart = chart.replace(/[a-z]/g, ""):null
    // !lowercase?chart=chart.replace(/[0-9]/g,''):null
       console.log(chart)    
   let result='';

    for (let i = 0; i < pwlength; i++) {
       let pass=chart[Math.round(Math.random()*chart.length)]
        result +=pass
        // console.log(pass)
    }

   
        passWord.value=result
    
     displayLangth.innerHTML=pwlength
      chart="ABCDEFGHIJKLMNOPQRSTUVWXYZ"+"abcdefghijklmnopqrstuvwxyz"+"0123456789"+"!@#$%^&*()_+-=[]{}|;:,.<>?"

    // console.log('langthvalue:',,'lowercase value:',lowercase.checked,,number.checked,symbole.checked)
}
copybtn.addEventListener('click',function(){
   
  // Select the text field
  passWord.select();
  passWord.setSelectionRange(0, 99999); // For mobile devices

   // Copy the text inside the text field
  navigator.clipboard.writeText(passWord.value);
   const msg=document.querySelector('.msg')
              msg.style.display='flex'
  // Alert the copied text
 setTimeout(() => {
    msg.style.display = "none";
  }, 2000); // 2000ms = 2 seconds

})


Generate.addEventListener('click',generatePassword)