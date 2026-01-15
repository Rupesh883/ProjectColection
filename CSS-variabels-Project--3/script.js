const inputs = document.querySelectorAll('.input');
const root = document.documentElement;
 console.log(inputs[0]);
 
 const handelChange=(e)=>{
    console.log(e.target.value);
     const name = e.target.name;
     const value = e.target.value;
     root.style.setProperty(`--${name}`,name != "bgcolour" ? value + "px" : value);
       console.log(root); 
    }
inputs.forEach(input=>{
    input.addEventListener('change',handelChange)
    input.addEventListener('mousemove',handelChange)
})
