

 
 const newElement = document.createElement("h2");
 newElement.textContent="ranjeeet is coming back";
 newElement.id="second";

 console.log(newElement);

 const Element = document.getElementById("first");
 Element.after(newElement);
 //Element.before(newElement);


 const newElement1 = document.createElement("h3");
 newElement1.textContent="I LIKE BMW NOT GIRLS";
 newElement1.id="third";

 //for multiple class to be given

 newElement.classlist.add("holi");
 newElement.classlist.add("diwali");
 newElement.classlist.remove("holi");
 console.log(newElement1);

 

 const newElement1=document.getElementById("third");
 Element.after(newElement1);
 newElement1.classList.add("winter");
 newElement1.classList.add("summar");

 newElement1.style.backgroundColor="pink";

 Element.before(newElement1);

 console.log(newElement1);

  document.querySelector("h1")



   

