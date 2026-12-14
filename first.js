function findMax(arr){
    let maxi=arr[0];
    for(const a of arr){
        if(a>maxi){
            maxi=a; 
        }
    }
    return maxi;
}
const ans=findMax([2,4,5,6,7]);
console.log(ans); 