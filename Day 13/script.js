const url = "https://v2.jokeapi.dev/joke/Programming";
let per=document.querySelector("#pera");
let button=document.querySelector("button");
let pr=document.querySelector("#pr");


const getData = async () => {
  console.log("Getting data ....");
  let response = await fetch(url);
  let data = await response.json();
  
  console.log(data); 
  console.log(data.setup); 
  console.log(data.delivery);
  pr.innerText=data.setup;
  per.innerText=data.delivery;
};

button.addEventListener("click",getData);
