import {a,b} from "./math.js";
const btn=document.querySelector("#mybutt");
document.body.addEventListener("click",(event)=>{
    console.log(event.target);
})
btn.addEventListener("click",()=>{
    btn.textContent="Hello";
    btn.style.backgroundColor="lightgreen";
});
console.log(a(3,4));
console.log(b(4,5));
