

//console.log("Hello World start");


//const p1 =fetch("https://api.github.com/users");

// reject  or fulfilled 

//const p2 =p1.then((response)=>{
  //  return response.json();

//})


//p2.then((data)=>{
//    console.log(data);

//})

// creating the promises

const p1 =new Promise((resolve,reject)=>{
    resolve("helloo");


})

p1.then((response)=>{
console.log(response);


}).catch((error)=>{
    console.log(error);
})






/*
// promise chaining 

 fetch("https://api.github.com/users")
.then((response)=>{
    return response.json();

    if(!response.ok){
        throw new Error("data is not presnt in server");

    }
})  
.then((data)=>{
  //  console.log(data);


  const parent=document.getElementById("first");

  for(let i=0; i<data.lenght; i++){
  const image = document.createElement('img');
  image.scr=data[0].avatar_url;
  image.style.height="50px";
  image.style.width="50px";

  parent.append(image);
  }


})

.catch((error)=>{
    const parent = document.getElementById("first");
    parent.textContent= error.message;

})


console.log("hello World End");



const ji={
    name:"ranjeet",
    age:30,
    address:"naraina vihar",
}


// convert to the json

const jsonformat = JSON.stringify(j1);

console.log(jsonformat);

const JsonFormat =`{
    name:"ranjeet",
    age:30,
    address:"naraina vihar",
}`;


// java script object 


const JsObject = JSON.parse(jsonformat);
console.log(JsObject);
*/