const nums=[1,2,3,4,5,6];
const arr=nums.filter(n=>n%2===0);
const sum=arr.reduce((a,x)=>{
    return a+x;
},0);
console.log(sum);
console.log(nums.filter(n=>n%2===0).reduce((a,x)=>a+x,0))