 
 // foreach , filter , map ,reducer etc

 //const arr =[10,28,35,90,37];
 /* let sum = 0;

 //arr.forEach((number)=>{
    sum+=number;
 })

 console.log(sum); */

/* 
 let object ={
   name:"rahul",
   depositor:function(amount){
      console.log(amount);
   }
 }

 object.depositor(200); */


 // filter

 //const arr =[23,68,90,36,7,78];
 /*const newarr =arr1.filter((number)=>number>35);

 console.log(newarr);
 */
  /* 
 const compare=(number)=>(number>25);
 compare(20); */

/*  Array.prototype.filtering=function(compare){                // add prototype
   const ans=[];

   for(let num of this){
      if(compare(num)){
         ans.push(num);
      }
   }
   return ans;
 }

 const newarr =arr.filtering((num)=>num>25);
 console.log(newarr); */

 // for general mothed to acces any array making new array

/*  const a=[80,46,78,99,23,24,56,11];
 const newArr=a.filtering((num)=>num>25);
 console.log(newArr);  */



 const products=[
   // electronics
   { id: 1, name: "Laptop", category: "Electronics", price: 1200, inStock: true}, 
   { id: 2, name: "Headphones", category: "Electronics", price: 200, inStock: true },
   { id: 3, name: "Smartphone", category: "Electronics", price: 800, inStock: false },
   { id: 4, name: "Monitor", category: "Electronics", price: 300, inStock: true },

   { id: 5, name: "Keyboard", category: "Electronics", price: 75, inStock: true },
   { id: 6, name: "Headphones", category: "Electronics", price: 200, inStock: true },
   { id: 7, name: "Smartphone", category: "Electronics", price: 800, inStock: false},


// Books

 { id: 8, name: "The Hobbit", category: "Books", price: 25, inStock: true },
 { id: 9, name: "A Brief History of Time", category: "Books", price: 30, inStock: true },
 { id: 10, name: "Dune", category: "Books", price: 28, inStock: false },


// Appliances

{ id: 11, name: "Coffee Maker", category: "Appliances", price: 150, inStock: false},
{id: 12, name: "Blender", category: "Appliances", price: 80, inStock: true }


 ];

/* const newProduct=products.filter((product)=>product.price>50).sort((a,b)=>b.price-a.price).map((product)=>({name:product.name , price:product.price}));
console.log(newProduct);  */

/* const ans=products.map((product)=>({name:product.name , price:product.price}));
console.log(ans); */

// reduce
/* 
const newProduct=products.reduce((accumulator,currentValue)=>{
   if(currentValue.inStock)
   return accumulator+currentValue.price;
else
   return accumulator;


},0);

console.log(newProduct);

// data structure : set

const arr=[34,67,89,97,54,23];

const s1 = new Set(arr);
//console.log(arr);
s1.add(28);

s1.delete(34);

console.log(s1.size); */


/* const email =["ro@gm","ra@gm","na@gm","ra@gm"];
const s1 = new Set(email);
console.log(s1);
 */


//const email =["ro@gm","ra@gm","na@gm","ra@gm"];
//const uniqueEmail=[...new Set(email)];
//console.log(uniqueEmail);
/* 
const s1 = new Set (email);
for(let num of s1){
   console.log(num); */
//}


/// map: data structure

const m1 = new Map([
   ["rahit",10],
   [2 , "cat"],
   [true , 10],
   [[12,567,89], "not"]
]);

m1.set({name:"mohit",age:20}, false)
   for(let [keys,value] of m1){
      console.log(keys, value);
   }

//console.log(m1.size);

