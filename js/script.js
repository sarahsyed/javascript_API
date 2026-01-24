const randomFolks = document.querySelector(".random-peeps");

const getData = async function(){
    const usersRequest = await fetch("https://randomuser.me/api?results=5");
    const data = await usersRequest.json();
    //console.log(data);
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

