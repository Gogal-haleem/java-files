let name="yie";

if(name=="Pashtun"){
console.log("is from balochistan");
}

else if(name!="Pashtun"){
   console.log("not from balochistan");
}
else{
   console.log("error");
}

let i=3;
do{
   console.log(i);
   i++;
}while(i<=12);

let str="Gogal haleem";
let length=0;

for(let i of str){
   console.log("i=",i);
   length++;
}
console.log(length);


let Student={
   name:"gogal haleem",
   age:19,
   cgpa:3.5,
   department:"CS"
}

for(let i in Student){
   console.log("key=",i,"value=",Student[i]);
}

for(let num=0;num<=100;num++){
   if(num%2==0){
      console.log("number printed is even",num); 
   }
}

let g_num=3;
let u_num=prompt("Guees a number");
while(g_num!=u_num){
   u_num=prompt("Guess agian");
}
console.log("congruglation you gussed right number");

let string="Gogal haleem";
console.log(string.length);
console.log(string[0]);

let obj={
   item:"pencil",
   price:20,
}

let output=`the item is ${obj.item} and price is ${obj.price}`;
console.log(output);

let name=" my name is ";
console.log(name.charAt(3));

let user_name=prompt("enter your name");

console.log("@",user_name,user_name.length);
console.log("@"+user_name+user_name.length);

alert("tell me");

let hero=["hulk","iron","spider","ant"];
console.log(hero,"the length of array="+hero.length);