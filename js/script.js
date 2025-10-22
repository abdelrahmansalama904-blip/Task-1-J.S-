// var name =document.querySelector(".card-content h3")
// var price =document.querySelector(".card-content  p")
// var button =document.querySelector(".card-content  button")
// var card =document.querySelector(".card-content")
// var div =document.querySelector(".total")
// var show =document.querySelector("show-product")

// card.querySelector( function(button){
//     button.onclick = function () {
//         total += +(button.getAttribute(".card-content p"))
//         show.innerHTML += h3.textContent

//     }

// });

var button = document.querySelectorAll(".card-content  .product-btn")
var show =document.querySelector(".show")
var total =0;


button.forEach(function(button){
    button.onclick=function(){
var card = button.parentElement
var name = card.querySelector("h3").textContent
var price = card.querySelector(".product-price").textContent
show.style.display="block"
show.innerHTML += name + " - " +price + "<br>"
total += parseInt(price)

document.querySelector(".total").textContent=  "الإجمالي: " + total + " جنيه";
        // console.log(button)
    }
})




// button.forEach =(function(button)){
//     button.onclick= function(){
//         console.log()
//     }
    
// }


// var button=document.querySelectorAll(".product-btn")
// var div=document.querySelector(".show")
// var total=0;



  
// var card = document.querySelector(".card-content  h3")
// var show = document.querySelector(".show-product")
// var button = document.querySelectorAll(".product-btn") 
// var total = document.querySelector(".total")
// var div = document.querySelector(".show")
// // var total = 0



// button.forEach(function (){
//     button.onclick= function(){
//         var button = button.closest (".product-btn");
//         var card = document.querySelector("h3").textContent;
//         var div = document.querySelector(".price").textContent;

//            div.innerHTML  += h3.textContent

//         if (show.innerHTML !=""){
//                 show.style.display = "block";
//     show.innerHTML += div + price + "<br>";
//     total += parseInt(price);
//     document.querySelector(".show-product").textContent = "total:" +total + "L.E";
//         }

  
//     }
// });

// document.querySelector(".total").textContent= "الإجمالي: " +total + " جنيه";

// button.onclick=function(){
//     console.log(total)
// }
  


//   var total = 0;
//   var buttons = document.querySelectorAll(".product-btn");
//   var totalDisplay = document.getElementById("total");
//   var showProduct = document.querySelector(".show-product");
//   var div = document.getElementById(".show");

//   buttons.forEach((btn) => {
//     btn.addEventListener("click", function () {
//       // نجيب العنوان والسعر للمنتج اللي اتضغط عليه
//       var productName = this.parentElement.querySelector(".product-title").textContent;
//       var price = parseFloat(this.parentElement.querySelector(".product-price").textContent);

//       // أول ضغطة → نظهر السلة
      
//         // show.style.display = "block";

//       // نضيف المنتج للسلة (في div show-product)
//       var addedProduct = document.createElement("p");
//       addedProduct.textContent = `${productName} - ${price} جنيه`;
//       showProduct.appendChild(addedProduct);

//       // نحدّث الإجمالي
//       total += price;
//       totalDisplay.textContent = total;
//     });
//   });























// var addBtn = document.querySelectorAll(".Add");
// var show = document.querySelector(".show");
// var total = 0;

// addBtn.forEach(function (button) {
//   button.onclick = function () {
//     var card = button.closest(".product-card");
//     var name = card.querySelector("h3").textContent;
//     var price = card.querySelector(".price").textContent;

//     show.style.display = "block";
//     show.innerHTML += name + " - " + price + "<br>";
//     total += parseInt(price);
//     document.querySelector(".total").textContent = "الإجمالي: " +total + " جنيه";
//   };
// });




















// var div = document.querySelector(".card-content  h3")
// var div = document.querySelector(".show-product")
// var button = document.querySelector(".product-btn") 
// var div = document.querySelector(".total")
// var total = 0

// div.innerHTML += h3.textcontent

//  button.forEach(function(button) {
//     button.onclick=function({
//         div.innerHTML += h3 .textContent
//     })

//  });

 







