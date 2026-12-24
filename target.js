let str="racecar";
function reverseString(str){
    let result="";
    for(let c=str.length-1;c>=0;c--){
        result+=str[c];
    }
    return result;
}
const ans=(str)=>{
    const rev=reverseString(str);
    return rev===str;
}
function check(str){
    let l=0,r=str.length-1;
    while(l<=r){
        if(str[l]!==str[r]) return false;
        l++;
        r--;
    }
    return true;
}
console.log(reverseString(str));
if(ans(str)) console.log("Yes "+str+" is the palindrome");
else console.log("No "+str+" is not a palindrome"); 
if(check(str)) console.log("Yes "+str+" is the palindrome");
else console.log("No "+str+" is not a palindrome"); 

const call=(n)=>{
    for(let i=1;i<=n;i++){
        if(i%15===0){
            console.log("FizzBuzz"); 
        }
        else if(i%5==0) console.log("Buzz"); 
        else if(i%3==0) console.log("Fizz"); 
        else console.log(i); 
    }
}
call(56);