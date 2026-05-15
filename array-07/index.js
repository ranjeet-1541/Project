///let marks1 = 23;
//let marks2 = 35;
//let marks3 = 90;


//to avoid this we use array

//let marks =[100,48,89,47,39];
//console.log(marks);

// particular word

//console.log(marks[3]);
//console.log(marks[0]);

// to insert element

//marks.push(90);
//console.log(marks);

// to delete element from the end 

//marks.pop();
//console.log(marks);

// To add in the starting

//marks.unshift(121);
//console.log(marks);


// To print element of arr

//arr=[18,49,85,68,48,96];
//for(let i=0; i<arr.length; i++){
//console.log(arr[i]);
//}

//for(let num of arr){
  //  console.log(num);
//}

//const arr = [64,66,45,76,78,98];
//const arr1=[67,87,89,34,55];
//const arr3 =["rohit",58,68];


// to solve this we use spread operator

//const arr4=[...aar,...arr1,...arr3];
//console.log(arr4);


//const arr = [49,46,67,97,868,5,];
//console.log(arr.slice(1,5));

//console.log(arr.splice(1,3));


//const arr = [19,678,97,64,87,61];
//const arr1 = ["hello","hii" ,22];

//const arr3 =[...arr,...arr1];

//const arr3 = arr.concat(arr1);
/*console.log(arr3);


 const names = ["anna","amrita","ranjeet"];
 console.log(names.toString());
 console.log(names.join("--")); 

 const arr5 =[39,56,89,65,44,22];
 const arr6 =[39,566,88,88,43,22,5];                   
 arr5.sort();
 console.log(arr6);


// const arr = [34,57,87,35,67,21];
 arr.sort((a,b)=> a-b);
 console.log(arr);

 const arr =[47,78,99,34,56];
 arr.sort((arr));
 console.log(arr);
 

 const arr =[34,56,77,99,90,[56,78,66,44],[44,23,12,46],99];
 console.log(arr);
 console.log(arr[5][0]);
 console.log(arr[6][3]);
 const a =arr.flat(Infinity);

 console.log(a);

 


 const user ={
  name:"ranjit",
  age:20,
  emailid:"ranjeet@05022005",
  amount:56100,

 }
 console.log(user);

 console.log(user.age);
 console.log(user.amount);

 // CRUD Operation  create read update delete

 //update 
 user.age=21;
 user.amount=4500;


 console.log(user)

 //delete

 delete user.amount;
 console.log(user);
 */

 // keys or values

 const user ={
  name : "ranjit",
  age:21,
  school:"aps",
  amount: 56100,
  company:"google",

 }

 console.log(Object.keys(user));
 console.log(Object.values(user));
 console.log(Object.entries(user));

 //loops

 for(let keys in user){
  console.log(keys,user[keys]);             // To print key and key value
 }


  const user1 ={
  name : "ranjit",
  age:21,
  school:"aps",
  amount: 56100,
  company:"google",

 }

 //const name = user.name;
 //const age = user.age;

 // object ko ddestructing karna

 const {name,age} = user1;

 // for exapmle
 const arr =[37,67,89,65,23];
 const [first ,second ]=arr;    // used array braket
 console.log (first ,second);

// console.log(name,age);

// for loop for arry
const temp =Object.keys(user);
console.log(temp);

for(let keys of temp){
  console.log(keys);
}

for(let values of Object.values(user)){
  console.log(values);
  
}




















