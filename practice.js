

var panirbotol = "pani"
console.log(typeof panirbotol);

var number = 45463468
console.log(typeof number);

var ami =
console.log(typeof ami);


var tk = true 
console.log(typeof tk);


var student = ["sifat", "saad", "rifat", "jerin", "sinthiya","rabbi","akash"]
   console.log(student);


   var student = ["sifat", "saad", "rifat", "jerin", "sinthiya","rabbi","akash"]
     for( var i = 0; i<student.length; i++){
        console.log(i,student[i]);
        
     }

     
     var student = ["sifat", "saad", "rifat", "jerin", "sinthiya","rabbi","akash"]
       student.push("ali")
       console.log(student);
       
 var student = ["sifat", "saad", "rifat", "jerin", "sinthiya","rabbi","akash"]
       student.pop()
       console.log(student);


       var student = ["sifat", "saad", "rifat", "jerin", "sinthiya","rabbi","akash"]
           student.shift()
       console.log(student);

       var student = ["sifat", "saad", "rifat", "jerin", "sinthiya","rabbi","akash"]
          student.unshift("saad")
       



const Product =(num,num1) => {
    return num + num1
}
console.log(Product(30,30));




const color1 = ["red", "blue", "orange", "stovery", "green", "yellow"]
const foods= ["apple", "orange", "mango","painapel" ]

// const join =color.concat(foods)

const result = [ ...color1 , ...foods]


console.log(result);



const pocketMoney = 5000
if(pocketMoney >= 4000){
    console.log("ami jabo");
    
}
else{
   console.log("ami jabo na");
   
}



const studnetMarks = 90
if(studnetMarks > 60){
  console.log("good result");
  
}
else{
  console.log("bed result");
  
}


const studnetMarks1 = 30

studnetMarks1 > 50 ? console.log("good tesult") : console.log("bed result")




const color = "red" 
switch(color){

 case "red" :
  console.log("car off");
    break;

 case "yellow":
   console.log("car slow");
    break;

 case "green":
    console.log("car start");
      break;

  default:
     console.log("sorry");
     
     
      


} 




const StudentDetelis =[

{Name :"saad", class :"12", address :"uttara-1", roll :"60"},
{Name :"mehwdi", class :"11", address :"uttara-2", roll :"70"},
{Name :"alif", class :"10", address :"uttara-3", roll :"80"},
{Name :"jakir", class :"9", address :"uttara-4", roll :"90"},
{Name :"naime", class :"8", address :"uttara-5", roll :"100"},


]



const prodect1 = StudentDetelis.filter((nam) => nam.Name=== "naime") 
  console.log(prodect1);



  


const arr =[45,44,4,5456,54,]

arr.forEach((el) => {
    console.log(el);
    
})



try {
  
    console.log(lk);
    

} catch  {

    console.log("try later");
    
  
}



const foods1= ["apple", "orange", "mango","painapel" ]
   for(i of foods1){
    console.log(i);
    
   }




   const Productone =()=>{
     console.log("js one");
     
   }

   const ProductTWo = () => {
       console.log("js two");
   }

    Productone()
    ProductTWo()

    function hasina (){
      console.log("joy bangla");
      
    }


    function sum  (number1 , number2){
       console.log(number1 + number2);
       
    }

    sum(90,90)




    for(var i=0; i< 100; i++){
       console.log(i,);
       
    }

    var i=0
    while(i<120){
      console.log(i,);
       i++
      
    }

    for(var i=0; i< 20; i++ )
      for( j=0; j<5; j++){
         console.log(i,"ami");
         
      }



      const Name = " saad "
       const saad = Name.repeat(10)
       console.log(saad);
       



 var amarname = "said"

  var reapt = amarname.replace( "i" , "a" )
  console.log(reapt);
  

  setTimeout(() => {
    console.log("apple");
    
  },1000)



setInterval(() =>{

  console.log("saad");
  

},1000)




const Hello = "Hello saad??"


   const UpperCase = Hello.toLocaleLowerCase()
   const upper = Hello.toLocaleUpperCase()

   console.log(upper);
   



























































































