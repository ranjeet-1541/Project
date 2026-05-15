
/* let a =10;
const  b=40;

const addNumber =function(num1,num2){
    const sum=num1+num2;
    return sum; */

//}

//const result =addNumber(a,b);
//console.log(result);

//scope nad closure

//global scope
//functioal scope
//block level scope


/* let w = 10;
const m = 20;

if(true){
    let d = 30;

}

 function greeting (){
    let n =39;
    const h =47;

    console.log(h);
} */

/*     let global = 40;

    function greet(){
        //let global =40;
        console.log(global);
        function meet(){
            let global =50;
            console.log(global);

        }
        meet();
    }

    
    greet(); */


    let balance= 500;
    let user={
        deposite:function(amount){
            if(typeof amount==="number" && amount>0){
            balance+=amount;
            return balance;
        }
          },

        withdraw:function(amount){
            if(typeof amount==="number" && amount>0 && this.balance>=amount){
            balance+=amount;
            return balance;
        }
          },

        getbalance:function(){
            return balance;

          }

    }

    console.log(user.deposite(300));




    // for balance pravicy

    function CreateBankAccount(){

        let balance= 500;
        let user={
        deposite:function(amount){
            if(typeof amount==="number" && amount>0){
            balance+=amount;
            return balance;
        }
          },

        withdraw:function(amount){
            if(typeof amount==="number" && amount>0 && balance>=amount){
            balance+=amount;
            return balance;
        }
          },

        getbalance:function(){
            return balance;

          }

    }

    return user;

    }

    const customer=CreateBankAccount();
    //console.log(customer.deposite(50000));
    //console.log(customer.getbalance());

    console.log(customer.withdraw(200));





    