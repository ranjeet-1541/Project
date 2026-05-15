

setInterval(()=>{



const result =document.getElementById('result');
const currenttime=Date.now();

const Nextbirthday=new Date(2027,2,5).getTime();
let timer = Nextbirthday-currenttime;


// millsecond 
const day =Math.floor((timer)/(1000*60*60*24));
timer%=1000*60*60*24;

const hour =Math.floor((timer)/(1000*60*60));
timer%=1000*60*60;

const minute =Math.floor((timer)/(1000*60));
timer%=1000*60;

const second =Math.floor((timer)/(1000));
timer%=1000;

//To display the relsut 

 result.textContent=` ${day}:days  ${hour}:hour  ${minute}:minute  ${second}: second`;

 },1000);