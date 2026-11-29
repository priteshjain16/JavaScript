// function hello(){
//     console.log("Hello");
// }
// console.log("one");
// console.log("two")
// setTimeout(()=>{
//     console.log("Hello");
// },5000);
// console.log("Three");
// console.log("four");

// function sum(a,b){
//     console.log(a+b);
// }
// function calcu(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calcu(4,9,sum);

// function getDatat(dataId,getNextdata){
//     return new Promise ((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data",dataId);
//         resolve("success");
//         if(getNextdata){
//         getNextdata();
//         }
//         },4000);
//     }) ;
// }
// callback hell 
// getDatat(1,()=>{
//     console.log("Getting data 2..");
//     getDatat(2,()=>{
//         console.log("Getting data 3..");
//         getDatat(3,()=>{
//             console.log("Getting data 4..");
//             getDatat(4)
//         });
//     });
// })


// let promice=new Promise((resolve,reject)=>{
//     console.log("i am a promise");
//     reject("some error");
// })

// async function hello(){
//     console.log("Hello")
// }

function weatherData(dataId){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("weather data",dataId);
            resolve("Successfull")
        },4000)
    })
}

(async function () {
    await weatherData(1);
    await weatherData(2);
    await weatherData(3);
    await weatherData(4);
})();