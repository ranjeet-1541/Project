
//const arr=[23,56,89,56,"alice","bob","rohit"];
//const arr1=[32,67,89,54,24,"mom","prachi","shradha"];

//const arr3=arr.concat(arr,arr1);
//console.log(arr3);


//const arr4=arr1.slice(arr1[1,2,4,6]);
//console.log(arr4);


//const arr5=[...arr,...arr1];
//console.log(arr5);


//const names=["annia","john","mona","annia","neha","dependita"];
//names.sort();
//names.reverse();
//console.log(names);

//a=["10","45","101","rohit"];
//a.sort();
//console.log(a);

//arr=[32,56,898,90,36,[23,56,[3,45,89],23],35];
//console.log(arr[5][2][1]);

//OBJECT
//KEY VVALUE

const user={
    name:"ranjeet",
    age:21,
    school:"aps",
    id:"ranjeet05022005@gmail.com",


}
//console.log(user);
//console.log(typeof user);

//console.log(user.age);
//console.log(user.school);

//user.school="kvs";
//console.log(user.school);


//user.age=24;
//console.log(user.age);


//delete

//delete user.id;
//console.log(user);

//console.log(Object.keys(user));
//console.log(Object.values(user));
//console.log(Object.entries(user));

// for loop in
//for(let key in user){
  //  console.log(key,user[keys]);

//}

const user1={
    name:"ranjeet",
    age:21,
    school:"aps",
    id:"ranjeet05022005@gmail.com",


}

//const {name,age,school} =user;
// objecct ki de structuring 

//console.log(name,age,school);

// same array ki bhi kr sakte h ham


//const aar=[21,56,89,45,34,22,11];

//const [first,second]=arr;
//console.log(first,second);


//const user2={
  //  name:"ranjeet",
   // age:21,
    //school:"aps",
   // id:"ranjeet05022005@gmail.com",


//}

//for of loop arr ke

//const temparr= Object.keys(user2);
//for(let keys of temparr)                                   // values bhi hojayega
//{                                                          //keys = values
  //   console.log(temparr);                                 // for both put entries 
   // console.log(keys);



//}


const user9={
    name:"ranjeet",
    school:"army public school",
    age:21,
    status:"single",
    hobby:" playing batminton",
    amount:1600000,
    greeting: function(){
        console.log('placement toh le kr hi rahunga wo bhi ${this.amount}');
         return 20;
    }

    
 
 
}
