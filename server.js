
const express=require("express") 
const server=express() //cereat server
server.listen(8080)
server.use((request,response,next)=>{
    response.setHeader("Access-control-Allow-Origin","*")
    response.setHeader("Access-control-Allow-Methods","*")
    response.setHeader("Access-control-Allow-Headers","*")
    next()
})
server.use(express.urlencoded({extended:false}))
server.use(express.json())




/////////////////////////////



const data=require("mysql") //calling the module
const db=data.createConnection({"host":"localhost","user":"root","database":"sport"}) //give it data to connect
db.connect((err)=>{
    if (err)
    console.log(err)
    else
    console.log("database is connected")
})



server.post("/login", (req, res) => {
    const { username, password } = req.body;

    // Query to fetch user from database
    const query = `SELECT * FROM sign_up WHERE username = ? AND password = ?`;
    db.query(query, [username, password], (err, results) => {
        if (err) {
            console.error('Error executing MySQL query:', err);
            res.status(500).json({ success: false, message: 'Internal server error' });
            return;
        }

        if (results.length > 0) {
            // Send JSON response indicating successful login and redirect URL
            res.status(200).json({ success: true, message: 'Login successful!', redirectTo: '/Mal3by/Front-end/index.html' });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials. Please try again.' });
        }
    });
});



///////////////////////////////////////////////



server.post('/login_admin', (req, res) => {
    const mobile = req.body.mobile;
  
    db.query('SELECT * FROM admin WHERE mobile = ?', [mobile], (error, results, fields) => {
      if (error) {
        console.error('Error executing MySQL query:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
        return;
      }
  
      if (results.length > 0) {
        // Admin found, redirect to dashboard page
        res.status(200).json({ success: true, message: 'Login successful!', redirectTo: '/Mal3by/Front-end/dashbord.html' });
      } else {
        // Admin not found
        res.status(401).json({ success: false, message: 'Invalid mobile number. Please try again.' });
      }
    });
  });
  









server.post("/save_object_sign",(request,response)=>{
    const savequery="INSERT INTO sign_up SET ?"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
})  



server.post("/save_object_complements",(request,response)=>{
    const savequery="INSERT INTO complements SET ?"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
})  



server.post("/save_object_football",(request,response)=>{
    const savequery="INSERT INTO football_booking SET ?"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 

server.post("/save_admin_football",(request,response)=>{
    const savequery="INSERT INTO admin_football SET ?"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 

server.post("/save_admin_padel",(request,response)=>{
    const savequery="INSERT INTO admin_padel SET ?"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 

server.post("/save_admin_ps",(request,response)=>{
    const savequery="INSERT INTO admin_playstation SET ?"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 

server.post("/save_object_padel",(request,response)=>{
    const savequery="INSERT INTO padel_booking SET ?"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 

server.post("/save_object_ps",(request,response)=>{
    const savequery="INSERT INTO playstation_boking SET ?"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 

server.delete("/delete_object_football",(request,response)=>{
    const savequery="DELETE FROM football_booking"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 

server.delete("/delete_object_padel",(request,response)=>{
    const savequery="DELETE FROM padel_booking"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 
  

server.delete("/delete_object_ps",(request,response)=>{
    const savequery="DELETE FROM playstation_boking"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 
  


server.delete("/delete_object_com",(request,response)=>{
    const savequery="DELETE FROM Complements"
    db.query(savequery,request.body, (err,data)=>{
        console.log(err)
    })
}) 
  
server.delete("/cancel_football", (request, response) => {
    const deleteQuery = "DELETE FROM football_booking WHERE Mobile = ?";
    const mobile = request.body.Mobile;
  
    // Execute the DELETE query
    db.query(deleteQuery, [mobile], (err, result) => {
      if (err) {
        console.error("Error deleting football booking: " + err);
        response.status(500).json({ error: "Internal Server Error" });
        return;
      }
      console.log("Football booking cancelled for mobile: " + mobile);
      response.sendStatus(200);
    });
});

server.delete("/cancel_padel", (request, response) => {
    const deleteQuery = "DELETE FROM padel_booking WHERE Mobile = ?";
    const mobile = request.body.Mobile;
  
    // Execute the DELETE query
    db.query(deleteQuery, [mobile], (err, result) => {
      if (err) {
        console.error("Error deleting padel_booking: " + err);
        response.status(500).json({ error: "Internal Server Error" });
        return;
      }
      console.log("padel_booking cancelled for mobile: " + mobile);
      response.sendStatus(200);
    });
});

server.delete("/cancel_ps", (request, response) => {
    const deleteQuery = "DELETE FROM playstation_boking WHERE Mobile = ?";
    const mobile = request.body.Mobile;
  
    // Execute the DELETE query
    db.query(deleteQuery, [mobile], (err, result) => {
      if (err) {
        console.error("Error deleting playstation_boking: " + err);
        response.status(500).json({ error: "Internal Server Error" });
        return;
      }
      console.log("playstation_boking cancelled for mobile: " + mobile);
      response.sendStatus(200);
    });
});

server.get("/data-complements",(request,response)=>{
    db.query("select*from complements",
(err,data)=>
{if (err)
console.log(err)
else
response.json(data)
})})




server.get("/data-football",(request,response)=>{
    db.query("select*from football_booking",
(err,data)=>
{if (err)
console.log(err)
else
response.json(data)
})})



server.get("/data-padel",(request,response)=>{
    db.query("select*from padel_booking",
(err,data)=>
{if (err)
console.log(err)
else
response.json(data)
})})



server.get("/data-padel-admin",(request,response)=>{
    db.query("select*from padel_booking",
(err,data)=>
{if (err)
console.log(err)
else
response.json(data)
})})



server.get("/data-ps",(request,response)=>{
    db.query("select*from playstation_boking",
(err,data)=>
{if (err)
console.log(err)
else
response.json(data)
})})


server.get("/data-admin_football",(request,response)=>{
    db.query("select*from admin_football",
(err,data)=>
{if (err)
console.log(err)
else
response.json(data)
})})

server.get("/data-admin_padel",(request,response)=>{
    db.query("select*from admin_padel",
(err,data)=>
{if (err)
console.log(err)
else
response.json(data)
})})

server.get("/data-admin_ps",(request,response)=>{
    db.query("select*from admin_playstation",
(err,data)=>
{if (err)
console.log(err)
else
response.json(data)
})})