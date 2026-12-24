const arr=[1,2,3];
const arr2=[...arr,4,5];
function sum(...nums){
    return nums.reduce((a,b)=> a+b,0);
}
console.log(sum(1,2,3,4));