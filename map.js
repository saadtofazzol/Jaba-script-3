var product  = [

 { Name : "T-shirt " , price : 500 , Image :"image " , title : "this product is good "},

 { Name : " Shirt "  , price : 600 , Image :"images " , title : "this is good "},

 { Name : " panjabhi " , price : 700 , Image :"image " , title : "this product is good "},


]

// for( var i = 0 ; i<product.length; i++){

//     console.log(product[i].Name);
    
// }

product.map ((item)=> {
    console.log(item.price);
    
})


