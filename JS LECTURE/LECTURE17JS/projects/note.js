  const form =document.querySelector('form');
  const allTask =document.querySelector('#allTask');
  const input =document.querySelector('input');


  form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const text=input.value.trim();

    if(text=="")
        return;

    

      const parent =document.createElement('div');
     parent.style.marginTop ="20px";


    const task =document.createElement('span');
    task.textContent =text;

    const deletebutton =document.createElement('button');
    deletebutton.textContent="delete";
    deletebutton.style.width="60px";


    const donebutton =document.createElement('button');
    donebutton.textContent="Done";
    donebutton.style.width="60px";
    donebutton.style.marginRight="20px";
    donebutton.style.marginLeft="20px";
    //donebutton.style.backgroundColor="pink";

    parent.append(task,donebutton,deletebutton);

    allTask.append(parent);

    deletebutton.addEventListener('click',()=>{
        parent.remove();
    });

    donebutton.addEventListener('click',()=>{
        task.style.textDecoration='line-through';
        task.style.color='grey';
       // task.style.backgroundColor='pink';
       donebutton.style.backgroundColor='pink';

    });


    form.reset();



  });