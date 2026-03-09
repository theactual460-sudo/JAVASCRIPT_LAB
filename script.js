
window.onload=function(){
console.log("Welcome to CryptoTrade");
}

function toggleTheme(){
let body=document.body;
if(body.style.background=="white"){
body.style.background="#0f172a"
body.style.color="white"
}else{
body.style.background="white"
body.style.color="black"
}
}

function generatePrices(){
let btc=(60000+Math.random()*10000).toFixed(0)
let eth=(2500+Math.random()*1000).toFixed(0)
let sol=(120+Math.random()*50).toFixed(0)

document.getElementById("btc").innerHTML="$"+btc
document.getElementById("eth").innerHTML="$"+eth
document.getElementById("sol").innerHTML="$"+sol
}

function validateForm(){
let name=document.getElementById("name").value
let email=document.getElementById("email").value
let message=document.getElementById("message").value

if(name==""||email==""||message==""){
alert("Please fill all fields")
return false
}

alert("Message sent")
return true
}

function calculateProfit(){
let buy=document.getElementById("buy").value
let sell=document.getElementById("sell").value
let amount=document.getElementById("amount").value

let profit=(sell-buy)*amount

document.getElementById("result").innerHTML="Estimated Profit: $"+profit.toFixed(2)
}
