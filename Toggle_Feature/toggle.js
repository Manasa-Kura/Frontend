// let div =document.querySelector("div");
// console.log(div);

// let val=div.getAttribute("class");
// console.log(val);
// let id=div.setAttribute("class","new class");
// console.log(id);

// let para=document.querySelector("p");
// console.log(para.getAttribute("class"));

// let newp=document.querySelector("p");
// console.log(newp.setAttribute("class","new class"));

// let pa=document.querySelector("p")
// console.log(pa.getAttribute("class"));

// let box=document.querySelector("div");
// console.log(box);
// box.style.backgroundColor="red";
// box.style.backgroundColor="blue";
// box.style.textAlign="left";
// box.style.margin="10px";
// box.innerText="hello";


// let newb=document.createElement("button");
// newb.innerText="click me!";
// console.log(newb);

// let div=document.querySelector("div");
// div.removeChild(newb);


// let newh=document.createElement("p");
// newh.innerText="hello!!!!";
// console.log(newh);

// let h2=document.querySelector("h2");
// h2.style.backgroundColor="red";
// h2.style.color="white";
// h2.prepend(newh);



// let para=document.querySelector("p");
// console.log(para);

// document.addEventListener("DOMContentLoaded", function () {

// let btn1=document.querySelector("#btn1");
// let btn2=document.querySelector("#btn2");
// let div=document.querySelector("div");
// btn1.addEventListener("click",()=>{
//     console.log("hello");
// });

// btn2.addEventListener("dblclick",()=>{
//     console.log("double click");
// });

// div.addEventListener("mouseout",()=>{
//     console.log("mouse event")
// });

// });




// { 
// id:1 , role: admin , active :true
// id:1 , role: hr, active :false
// }





let modebt=document.querySelector("#mode");
let currmode="light";
let body=document.querySelector("body");
modebt.addEventListener("click",()=>{
    if(currmode==="light")
    {
        currmode="dark";
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else{
        currmode="light";
        body.classList.add("light"); 
        body.classList.remove("dark");
    }
    console.log(currmode);
});