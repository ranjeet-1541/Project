// function

//function greeting(){
  //  console.log("hello guys god morning to all");
    //return 10;
//}

//function addnumber(num1,num2,num3=0,num4=0){
  //  const sum=num1 +num2+num3+num4;
//console.log(sum);
//}

//greeting();
//addnumber(250,25);
//addnumber(2,56,78,8);
//console.log(greeting());

// rest operator 

//function addNumber(...num){

  //  let sum=0;
    //for(let n of sum){
      //  sum+=n;
    //}
    //console.log(sum);
//}

 //addNumber(5,2);
//addNumber(5,5,8,6,9,9,98,55);
//addNumber(78,255,26,25);


//const addNumber =function(num1,num2){
  //  return num1+num2;

//}

//console.log(addNumber(45,25));



//arrow functioin 

//const addNumber =(num1,num2)=>{
  //  return num1+num2;

//}
//console.log(addNumber(5,7));

//const addNumber =(num1 ,num2)=>num1+num2;
//console.log(addNumber(4,8));

// let appplied in arry sorting

//let arr =[45,587,5,8,56,4];
//arr.sort((a,b)=>a-b);
//console.log(arr);

// for single parameter no need of braket

//const sqaureNumber =num=> num*num;
//console.log(sqaureNumber(58,5));



//const greeting=()=>({name:"ranjeet",age:21});

//console.log(greeting());


function blinkitOrderPlaced(){
    console.log("we have started packing your order");
}

function zomatoOrderPlaced(){
   console.log("we have started preparing your order");
}

//function railwaytickets(){
  //  console.log("thank you for visiting Rail India");


//}

function payments(amount,callback){
    console.log(`${amount} payments has initilized`);
    console.log("payment is recived ");
    callback();

}

payments(500 , zomatoOrderPlaced);
payments(5000,blinkitOrderPlaced);
payments(250,railwaytickets);