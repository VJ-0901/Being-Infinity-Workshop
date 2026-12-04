var users=[
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]

var curid=0
function toggle(){
    curid=(curid+1) % users.length;
    var userImage=document.getElementById("user-image");
    var userGender=document.getElementById("user-gender");
    var userName=document.getElementById("user-name");
userImage.src=users[curid].image;
userName.innerHTML=users[curid].name;
userGender.innerHTML=users[curid].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        var userImage=document.getElementById("user-image");
        var userGender=document.getElementById("user-gender");
        var userName=document.getElementById("user-name");
        userImage.src=data.results[0].picture.large;
        userName.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;
        userGender.innerHTML=data.results[0].gender;
    })
    .catch(function(error){
        console.log("Error fetching user data:", error);
    });
}
function myRandomUser(){
    fetch("/api/users/random-user")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        var userImage=document.getElementById("user-image");
        var userGender=document.getElementById("user-gender");
        var userName=document.getElementById("user-name");
        userImage.src=data.image;
        userName.innerHTML=data.name;
        userGender.innerHTML=data.gender;
    })
    .catch(function(error){
        console.log("Error fetching user data:", error);
    });
}