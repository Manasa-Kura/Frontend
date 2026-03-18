// let a=10;
// let b=20;
// console.log(a+b);
// const n=3.14;
// console.log(n);
// var str='mounika';
// console.log(str);

// const student={
//     name:'manasa',
//     age:20,
//     domain:'javascript'
// };

// let skills=['html','css','aiml']
// console.log(skills);

// function greet()
// {
//     console.log('hello world')
// };

// let sayHi=function()
// {
//     console.log('hello')
// };
 
// function dohw(s,callback)
// {
//     console.log(`started ${s} subjecct now`);
//     callback();
// }
// function done()
// {
//     console.log("finished")
// }
// dohw("maths",done);

// let i=1;
// while(i<=10)
// {
//     console.log("value of i is"+ i++);
//     i++;
// }



// const user=['man','van','c','d'];

// do
// {
//     console.log(user[index]);
//     index++;
// }while(index<user.length)



// for(i in user)
// {
//     console.log(user[i]);
//     i++;
// }


// for(let i=0;i<=10;i++)
// {
//     if(i==5 ||i==7)
//     {
//         break;
//     }
//     else{
//         console.log(i);
//     } 
// }



// let hi=()=>{
//     console.log("hello")
// }

// let a=10,b=20
// let sum=(a,b)=>add(a+b)



// const user={
//     name:"john",
//     yob:2005,
//     calage:function()
//     {
//         return 2025-this.yob
//     }
// };
// let name=user.name;
// let age=user.calage();
// console.log(age);


// let arr=['abc','def','ghi','jkl']
// console.log(arr);
// arr[1]='mou'
// console.log(arr);

// console.log(arr.length);
// arr.length=3;
// console.log(arr);
// // arr.push='man';
// console.log(arr);
// // arr.pop();
// console.log(arr);
// arr.unshift='hi';
// arr.pop();
// console.log(arr);



// a=[10,20,30,40,50]
// let sum=0;
// for(arr in a){
//     sum+=a[arr];
// }
// let avg=sum/a.length;
// console.log(avg);


// const mul=(a,b)=>{
//     console.log(a*b);
// }

// let c=0;
// function nov(str){
//     for(const ch of str){
//         if(ch==='a'||ch==='e'||ch==='i'||ch==='o'||ch==='u'){
//             c++;
//         }
//     }
//     console.log(c);
// }


// const cov=(str)=>{
//     for(const ch of str){
//         if(ch==='a'||ch==='e'||ch==='i'||ch==='o'||ch==='u'){
//             c++;
//         }
//     }
//     console.log(c);
// }


// function squarenum(num){
//     return num*num;
// }
// let res=squarenum(5);
// console.log(res);



// const even=(num)=>{
//     return num%2===0
// }
// let res=even(2);
// console.log(res);
// 


function user(name,callback){
    console.log("hello"+name);
    callback();
}
function workdone(){
    console.log("completed");
}
user('manasa',workdone);