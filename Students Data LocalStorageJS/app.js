//DOM 
const studentForm = document.querySelector("#studentForm");
const studentsContainer = document.querySelector(".students");

const nameInput = studentForm["name"];
const ageInput = studentForm["age"];
const rollInput = studentForm["roll"];

const btn = document.querySelector("button");

// data ko fetch kr ke screen pr show

students = JSON.parse(localStorage.getItem("studentData")) || [];

// UI pr data Show 

function showData(student){
    const div = document.createElement("div");

    const nameEl = document.createElement("h2");
    const ageEl = document.createElement("p");
    const rollEl = document.createElement("p");

    nameEl.innerText = "Student name: " + student.name;
    ageEl.innerText = "Student age: " + student.age;
    rollEl.innerText = "Student roll: " + student.roll;

    div.append(nameEl, ageEl, rollEl);

    studentsContainer.appendChild(div);
}

students.forEach(showData);

// button pe action or data fetch 

btn.addEventListener("click", function(e){

const name = nameInput.value
const age = ageInput.value
const roll = rollInput.value

if(name===""|| age==="" || roll ===""){
      alert("All fields required!");
        return;
}
    e.preventDefault();

// console.log(name,age,roll);// check data aa raha hai ya nahi 


const newStudent = {name,age,roll};// new student mai data dalna 

// array mai add 

students.push(newStudent)

// local strorage mai data save 
localStorage.setItem("studentData", JSON.stringify(students));

 showData(newStudent);

nameInput.value = "";
ageInput.value="";
rollInput.value= "";

})

