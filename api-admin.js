let signupEnabled = true

export default function handler(req,res){

if(req.method !== "POST"){
return res.status(405).json({message:"Method not allowed"})
}

const {status} = req.body

signupEnabled = status

res.json({
message:"Signup status updated",
signupEnabled
})

}