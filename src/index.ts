//PICK

interface user {
    id: string,
    name: string,
    age: number,
    email: string,
    password: string
}

//PICK SYNTAX
type updateUser = Pick < user , 'id' | 'age' | 'password'>

const displayProfile = (user: updateUser) => {
    return [user.age , user.password];
}

const res = displayProfile  ({
    id: "asthakur",
    age: 12,
    password: '123455'
})

console.log(res);
// ---------------------------------------------------------------------------------------------

//PARTIAL

interface user2 {
 id: string,
    name: string,
    age: number,
    email: string,
    password: string
}

type updateUser2 = Pick < user , 'name' | 'age' | 'password' >

//PARTIAL SYNTAX
type updateUserOptional2 = Partial<updateUser2>

const displayProfile2 = (user: updateUserOptional2) => {
    return [user.age , user.password];
}

const res2 = displayProfile2  ({
    age: 22,
    password: '1232222455'
})

console.log(res2);

//--------------------------------------------------------------------------------------------

//READONLY

interface readwala {
   name: string,
    age: number,
   }
//READONLY SYNTAX
const config: Readonly<readwala> = {
    name: 'sasasas',
    age: 34
}

//--------------------------------------------------------------------------------------------

//RECORD AND MAP

// type Users = {
//     [key: string] : string;
// }

// const user : Users = {
//    "as@assdsad" : "saad",
//    "weweew@fdf" : "dddd"
// }


// RECORD 

interface User {
  id: string;
  name: string;
}

// Using Record to type an object with string keys and User values
//RECORD SYNTAX

type Users = Record<string, User>;

const users: Users = {
  'abc123': { id: 'abc123', name: 'John Doe' },
  'xyz789': { id: 'xyz789', name: 'Jane Doe' },
};

console.log(users['abc123']); // Output: { id: 'abc123', name: 'John Doe' }

//MAP
type userMap = {
    username: string,
    email: string,
    age: number
}
// MAP SYNTAX

const uuser = new Map<string, userMap>();
uuser.set("sasas@d", {username: "asthakur" , email: "ssaas@.com" , age: 23})
uuser.set("yftgvf@d", {username: "astha23" , email: "ssa45as@.com" , age: 93})

console.log (uuser.get("sasaa@d"));

//---------------------------------------------------------------------------------------------

//EXCLUDE

type Event = 'scroll' | 'click' | 'mousemove';

type ExcludeEvent = Exclude<Event, 'scroll'>

const handleEvent = (event: ExcludeEvent) => {
    console.log('Handling Event = ${Event}');
}

handleEvent('click');

//----------------------------------------------------------------------------------------------

//TYPE INTERFERANCE IN ZOD

import {string, z}  from 'zod';
import express from "express";

const app = express();
app.use(express.json()); // Middleware to parse JSON bodies

// Define the schema for profile update
const userProfileSchema = z.object({
  name: z.string().min(1, { message: "Name cannot be empty" }),
  email: z.string().email({ message: "Invalid email format" }),
  age: z.number().min(18, { message: "You must be at least 18 years old" }).optional(),
});
 
//SYNTAX 

type schemaType = z.infer<typeof userProfileSchema> 

app.put("/user", (req, res) => {
  const result = userProfileSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ error: result.error });
    return;
  }

  // Type of updateBody is inferred from userProfileSchema
  const updateBody:schemaType = req.body;

  // update database here
  res.json({
    message: "User updated",
    updateBody
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));

//---------------------------------------------------------------------------------------------