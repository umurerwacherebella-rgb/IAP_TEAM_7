
import fs from 'fs'

export const Signup  = (req,res) => {
const { name ,password, email} =req.body;
const users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));
const user =users.find((u)=> u.email===email );

if (user) {
    return res.status(404).json({ message: "users had already existed" });
}


const userdata = {
    id: users.length + 1,
    name: name,
    password: password,
    email: email
}

users.push(userdata);
const newUsers = JSON.parse(fs.writeFileSync("./users.json", "utf-8"));

 if(!newUsers){
    return res.status(500).json({ message: "Failed to Save User" });
 }

res.json({
    message: "Signup successful",
    user,
  });

};

