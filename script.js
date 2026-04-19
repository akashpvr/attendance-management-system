const API = "http://localhost:5000";

// LOAD
function loadStudents(){

    fetch(API + "/students")
    .then(res => res.json())
    .then(data => {

        const search = document.getElementById("search").value.toLowerCase();

        const table = document.getElementById("table");
        table.innerHTML = "";

        data
        .filter(s =>
            s.name.toLowerCase().includes(search) ||
            s.dept.toLowerCase().includes(search)
        )
        .forEach(s => {

            table.innerHTML += `
            <tr>
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>${s.dept}</td>
                <td>${s.year}</td>
                <td>
                    <button onclick="editStudent(${s.id},'${s.name}','${s.dept}','${s.year}')">Edit</button>
                    <button onclick="deleteStudent(${s.id})">Delete</button>
                </td>
            </tr>`;
        });
    });
}

// ADD
function addStudent(){

    const name = document.getElementById("name").value;
    const dept = document.getElementById("dept").value;
    const year = document.getElementById("year").value;

    if(!name || !dept || !year){
        alert("Fill all fields");
        return;
    }

    fetch("http://localhost:5000/addStudent", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({name, dept, year})
    })
    .then(res => res.text())
    .then(data => {
        console.log(data);
        alert("Added Successfully");
        loadStudents();
    })
    .catch(err => console.log(err));
}

// DELETE
function deleteStudent(id){

    fetch("http://localhost:5000/deleteStudent/" + id, {
        method:"DELETE"
    })
    .then(() => {
        alert("Deleted Successfully");
        loadStudents();
    });
}

// EDIT
function editStudent(id,name,dept,year){

    const newName = prompt("Edit Name", name);
    const newDept = prompt("Edit Dept", dept);
    const newYear = prompt("Edit Year", year);

    fetch(API + "/updateStudent/" + id, {
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
            name:newName,
            dept:newDept,
            year:newYear
        })
    })
    .then(() => loadStudents());
}

// INIT
loadStudents();