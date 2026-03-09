function enable(){

fetch("/api/admin",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({status:true})

})
.then(res=>res.json())
.then(data=>{
document.getElementById("msg").innerText="Signup Enabled"
})

}

function disable(){

fetch("/api/admin",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({status:false})

})
.then(res=>res.json())
.then(data=>{
document.getElementById("msg").innerText="Signup Disabled"
})

}