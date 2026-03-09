let users = []
let signupEnabled = true

export default function handler(req,res){

if(req.method !== "POST"){
return res.status(405).json({message:"Method not allowed"})
}

if(!signupEnabled){
return res.json({
status:false,
message:"Signup disabled by admin"
})
}

const {username,email,password} = req.body

if(!username || !email || !password){
return res.json({
status:false,
message:"Fill all fields"
})
}

users.push({username,email,password})

res.json({
status:true,
message:"Signup successful",
redirect:"https://ahmad-bhai-bot.vercel.app/"
})

}