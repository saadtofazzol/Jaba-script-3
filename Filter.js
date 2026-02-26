

const Studentmarks = [
    {name :"saad", class:"10", address : "Uttara ", roll : "23"},
    {name :"sifat", class:"2", address : "Tongi ", roll : "25"},
    {name :"rifat", class:"5", address : "Gazipur ", roll : "21"},
    {name :"akash", class:"6", address : "Azompur ", roll : "23"},
    {name :"chompa", class:"1", address : "Rajlokkhi ", roll : "22"},
    {name :"rani", class:"2", address : "saudia ", roll : "25"},
]


const FilterProduct = Studentmarks.filter((nam) => nam.name==="saad")

console.log(FilterProduct)






const studnetMarks1 =[

  {Name :"saad", class :"10", address :"uttara-1", roll :"60"},
  {Name :"mehedi", class :"6", address :"uttara-6", roll :"10"},
  {Name :"sadi", class :"2", address :"uttara-5", roll :"70"},
  {Name :"alif", class :"6", address :"uttara-6", roll :"30"},
  {Name :"rakib", class :"11", address :"uttara-8", roll :"40"},
  

]


const prodect =  studnetMarks1.filter((nam) => nam.Name==="alif")
 console.log(prodect);
 