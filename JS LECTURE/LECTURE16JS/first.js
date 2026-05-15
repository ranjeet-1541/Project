function handleClick(){
    const element =document.getElementById("first");
    element.textContent="WELCOME TO IET Lucknow ";

}

const element =document.getElementById("first");
element.onclick = function handleclick(){
    element.textContent="Welcome to my collage tour";
    element.style.background="pink";


}

// other way we will do this 

element.addEventListener('click',()=>{
    element.style.background="pink";

})


const child1 = document.getElementById("child");
child1.addEventListener('click',()=>{
    child1.textContent="Web Design";
    child1.style.font="60px";
    child1.style.alignContent; 

})
    const parent=document.getElementById("parent");
  //  console.log(parent.children);
    parent.addEventListener('click',(e)=>{
        e.target.textContent="I am Clicking";
    })

    //for(let child of parent.children){
      //  console.log(child);
        //child.addEventListener('click',()=>{
          //  child.textContent="WEB DESIGN";

//        })
   //
    //}
