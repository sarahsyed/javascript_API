const randomFolks = document.querySelector(".random-peeps");
const divUsers = document.querySelector(".num-users");
const selectUserNumber = document.querySelector("#users")
const heading = document.querySelector("h1")

//Exercise 1
const getData = async function(numUsers){
    const usersRequest = await fetch(`https://randomuser.me/api?results=${numUsers}`);
    //console.log(numUsers);
    const data = await usersRequest.json();
    const userResults = data.results;
    //console.log(userResults);
    displayUsers(userResults);
 } 
 getData();

const displayUsers = function(userResults){
    randomFolks.innerText = "";
    for (var user of userResults ){
        const country = user.location.country;
        const name = user.name.first;
        const imageUrl = user.picture.medium; 
        const userDiv = document.createElement("div");
        userDiv.innerHTML = `
        <h3>My name is ${name}</h3>
        <p>${country}</p>
        <img src=${imageUrl} alt="User avatar" />`;
        randomFolks.append(userDiv);
    }
 }
//Exercise 2
divUsers.classList.remove("hide");
selectUserNumber.addEventListener("change", function(e){
   const numUsers = e.target.value;
   console.log(numUsers);    
   getData(numUsers);
})