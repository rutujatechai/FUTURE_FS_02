let addButton = document.querySelector("#addLead");

let leadTable = document.querySelector("#leadTable");

addButton.addEventListener("click", function(){

    let name = document.querySelector("#name").value;
    let email = document.querySelector("#email").value;
    let source = document.querySelector("#source").value;
    let status = document.querySelector("#status").value;

    if(name === "" || email === "" || source === ""){

        alert("Please fill all fields");
        return;
    }

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td>${source}</td>
        <td class="status">${status}</td>
        <td>
            <button class="delete-btn">Delete</button>
        </td>
    `;

leadTable.appendChild(row);
let statusCell = row.querySelector(".status");

if(status === "New"){
    statusCell.style.color = "orange";
}
else if(status === "Contacted"){
    statusCell.style.color = "skyblue";
}
else if(status === "Converted"){
    statusCell.style.color = "lightgreen";
}

 row.querySelector(".delete-btn").addEventListener("click", function(){
     row.remove();
});

document.querySelector("#name").value = "";
document.querySelector("#email").value = "";
document.querySelector("#source").value = "";
});