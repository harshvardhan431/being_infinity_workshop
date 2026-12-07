const express=require("express");
const app= express();
const port= process.env.PORT || 3000;
 console.log("testing nodemon");
app.use(express.static("frontend"));
app.use(express.json());

const users=[
   {   "id":1,
        "name":"john doe",
        "image":"john.png",
        "gender":"male"
    },
    {    "id":2,
        "name":"jane doe",
        "image":"jane.png",
        "gender":"female"
    },
]
 var newid=3;
app.get("/api/users",function(req,res){
    if(users.length == 0){
       //check this part of console log
        res.status(200).json({
            "message":"0 users found"
        })
    }
     res.status(200).json(users)
});

app.post("/api/users",function(req,res){
   
    if(!req.body.name){
        res.status(400).json({"message":"name must be written"})
    }
    if(!req.body.image){
        res.status(400).json({"message":"image must be written"})
    }
    if(!req.body.gender){
        res.status(400).json({"message":"gender must be written"})
    }
    var newUser={
        id:newid++,
        name:req.body.name,
        image:req.body.image,
        gender:req.body.gender
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"user created succuesfully",
        newUser
    })
});
function findIndex(id){
    
    for(var i=0;i<users.length;i++){
    if(users[i].id==id){
        return i;
    }
    }
    return -1;
}

app.get("/api/users/randomuser",function(req,res){
    if(users.length==0){
        return res.status(400).json({
            "message":"there are no users"
        })
    }
    var index=Math.floor(Math.random()*users.length);
    return res.status(200).json(users[index])
    
});
app.get("/api/users/:id",function(req,res)
{
     var id=Number(req.params.id);
     var index=findIndex(id);
     if(index==-1){
       return  res.status(400).json({
            "message":"id  not founds"
        });
     }
     
        return res.status(200).json(users[index]);
      
});

app.patch("/api/users/:id",function(req,res)
{
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        return res.status(400).json({
            "message":"user not found"
        });
    }
    if(req.body.name){
        users[index].name=req.body.name
    }
    if(req.body.gender){
        users[index].gender=req.body.gender
    }
    return res.status(200).json({
        "message":"successfully updated"
    })
}
)

app.put("/api/users/:id",function(req,res)
{
     var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        return res.status(400).json({
            "message":"user not found"
        });
    }
    if(!req.body.name||!req.body.gender||!req.body.image){
        return res.status(400).json({
            "message":"you have give name ,gdner, image"
        })
    }
    users[index].name=req.body.name
    users[index].gender=req.body.gender
    users[index].image=req.body.image

    return res.status(200).json({
        "message":"user updated successfully"
    })

})

app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        return res.status(400).json({
            "message":"user not found"
        });
    }
    users.splice(index,1);
    return res.status(200).json({
        "message":"user delted successfully"
    })
})


app.listen(port,function(){
    console.log("server is running on port http://localhost:"+port);
});