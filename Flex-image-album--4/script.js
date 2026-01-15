const boxes= document.querySelectorAll('.box');
const upetexts= document.querySelectorAll('.uptext');
const downtexts= document.querySelectorAll('.downtext');
console.log(boxes);
function handelclick(e){
    console.log(e);
    this.classList.toggle('active');
    this.style.transition='all 0.5s ease-in-out';
     
    const upertext = this.querySelector('.uptext');
    const downtext = this.querySelector('.downtext');
    upertext.style.transition='all 0.5s ease-in-out';
    downtext.style.transition='all 0.5s ease-in-out';
    upertext.classList.toggle('activeuptext');
    downtext.classList.toggle('activedowntext');
   
}

boxes.forEach(box=>{
    box.addEventListener('click',handelclick)
})