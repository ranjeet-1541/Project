const newElement =document.createElement("h2");
newElement.textcontent="HAVE A LOOK WHAT WE CAN DO";
newElement.id="second";

console.log("print");

// select element 
const element = document.getElementById("first");
element.after(newElement);

//adding new element

const newElement1=document.createElement("h3");
newElement1.textContent="let's show the power of kabir dev ji";
 newElement1.id="third";
 newElement1.classList.add("diwali");
 newElement1.classList.add("kabir");
//newElement1.classList.remove("diwali");

newElement1.style.background="pink";
newElement1.style.fontSize="60px";

element.before(newElement1);


//const list = document.createElement("li");
//list.textcontent="Milk";
//const list2 = document.createElement("li");
//list2.textcontent="powder";

//const unorderElement= document.getElementById("listing");
//unorderElement.append(list);
//unorderElement.append(list2);

//list.style.background="pink";
//list2.style.background="black";



 //console.log(unorderElement);

const unorderElement= document.getElementById("listing");
const fragment=document.createDocumentFragment();


 const arr=["milk","paneer","Halwa","Tea","Shoes","Chloth","Market"];

 for(let food of arr){
    const list =document.createElement("li");
    list.textContent=food;
    fragment.append(list);
    
 }
  unorderElement.append(fragment);

const s1 = document.getElementById("first");
s1.remove();
