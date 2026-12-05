const users=[
    {
        "name":"john doe",
        "image":"john.png",
        "gender":"male"
    },
    {
        "name":"jane doe",
        "image":"jane.png",
        "gender":"female"
    },
]

var curid=0;

function toggleUser(){
     if(curid==0) curid=1;
     else curid=0;

     const name=document.getElementById("user_name");
     name.innerText=users[curid].name;
     const gender=document.getElementById("gender");
     gender.innerText=users[curid].gender;
     const userimg=document.getElementById("user-image");
     userimg.src=users[curid].image;
}

function randomuser(){

    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        const userGender=document.getElementById("gender");
        userGender.innerText=data.results[0].gender;
        const username=document.getElementById("user_name");
        username.innerText=data.results[0].name.first + "" + data.results[0].name.last;
        const img=document.getElementById("user-image");
        img.src=data.results[0].picture.large;
    })

}