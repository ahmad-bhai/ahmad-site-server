function signup(){

let username=document.getElementById("username").value
let email=document.getElementById("email").value
let password=document.getElementById("password").value

fetch("/api/signup",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
username,
email,
password
})

})

.then(res=>res.json())
.then(data=>{

document.getElementById("msg").innerText=data.message

if(data.status){
window.location.href=data.redirect
}

})

}