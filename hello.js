const student = { name: "Rupesh", marks: [85, 90, 78], passed: true };
const str=JSON.stringify(student);
console.log(str);
console.log(typeof str);
const obj=JSON.parse(str);
console.log(obj);
console.log(typeof obj);

