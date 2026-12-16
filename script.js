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
const student = { name: "Rupesh", marks: [85, 90, 78], passed: true };
localStorage.setItem("student", JSON.stringify(student));
const raw = localStorage.getItem("student");
console.log(raw);
const retrieved = JSON.parse(raw);
console.log(retrieved.name);                                                                                                                                                                                                    