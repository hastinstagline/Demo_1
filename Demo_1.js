//task:2
const defaultusers=[
  {
    name:"Hasti Panseriya",
    email:"hasti123@gmail.com",
    gender:"Female",
    hobbies:["Reading","Traveling"],
    age:21,
    state:"Gujarat",
    city:"Surat",
    created:new Date().toLocaleString()
  },
  {
    name:"Aatman Panseriya",
    email:"aatman123@gmail.com",
    gender:"Male",
    hobbies:["Dancing","Reading"],
    age:25,
    state:"Maharashtra",
    city:"Pune",
    created:new Date().toLocaleString()
  }
];
let editIndex=null;
let users=[];
let storedusers=JSON.parse(localStorage.getItem("users"));

if(storedusers && storedusers.length>0){
  users=storedusers;
} else{
  users=defaultusers;
  localStorage.setItem("users",JSON.stringify(users));
}


//task:3
const data={
    Gujarat:["Surat","Vadodara"],
    Maharashtra:["Pune"],
    Rajasthan:["Jaipur","Jodhpur"],
    MadhyaPradesh:["Bhopal"],
}

const state=document.getElementById("state");
const city=document.getElementById("city");

state.onchange=function(){
    city.innerHTML="<option>Select City:</option>"
    if(state.value!==" "){
        for(let c of data[state.value]){
            city.innerHTML+="<option required>"+ c +"</option>"
        }
    }
};

//task 2
function displaytable(arr=users){
  const tabledata=document.getElementById("tbody");
  tabledata.innerHTML="";

  arr.forEach((user,index)=>{
    const tr=document.createElement("tr");
    tr.innerHTML=`
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.gender}</td>
      <td>${user.hobbies}</td>
      <td>${user.age}</td>
      <td>${user.state}</td>
      <td>${user.city}</td>
   
      <td>
        <button type="button" onclick="editUser(${index})">Edit</button>
        <td>
        <button type="button" onclick="deleteUser(${index})">Delete</button>
      </td>
         <td>${user.createdTime||"-"}</td>
    `;
    tabledata.appendChild(tr);
  });
}

displaytable(users);

//task 4

document.getElementById("userform").onsubmit=function() {
    
    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const age=document.getElementById("age").value;
    const stateVal=state.value;
    const cityVal=city.value;
    const gender=document.querySelector('input[name="gender"]:checked');
    const hobbies=[...document.querySelectorAll('input[type="checkbox"]:checked')].map(x=>x.value);

    //task 6
    if(!name||name.length<3){
        return showError("name is required(minimum 3 characters.)")
    }
    if(!email.includes("@"&&".")){
        return showError("email is not valid.")
    }
    if(!gender){
        return showError("gender is required.")
    }
    if(hobbies.length===0){
        return showError("select atleast 1 hobby.")
    }
    if(!age){
        return showError("age is required.")
    }
    if(!stateVal){
        return showError("please select state.")
    }
    if(!cityVal){
        return showError("please select city.")
    }


    const obj={
        name,email,gender:gender.value,hobbies,age,state:stateVal,city:cityVal,createdTime:new Date().toLocaleString()
    };

    if(editIndex===null){
        users.push(obj);
    }
    else{
        users[editIndex]=obj;
        editIndex=null;
        document.getElementById("submit").innerText="Submit";
        document.getElementById("cancel").style.display="none";
    }
    localStorage.setItem("users",JSON.stringify(users));
    displaytable(users);
    this.reset();
};


//task 5
function editUser(index){
  editIndex=index;
  const user=users[index];

  document.getElementById("name").value=user.name;
  document.getElementById("email").value=user.email;
  document.getElementById("age").value=user.age;
  state.value=user.state;

  city.innerHTML="";    
  data[user.state].forEach(c=>{city.innerHTML+=`<option value="${c}" required>${c}</option>`;
  });
  city.value=user.city;

  document.querySelector(`input[name="gender"][value="${user.gender}"]`).checked=true;

  document.querySelectorAll('input[type="checkbox"]').forEach(x=>{
    x.checked=user.hobbies.includes(x.value);
  });

  document.getElementById("submit").innerText="Update";
  document.getElementById("cancel").style.display="inline-block";
}

function deleteUser(index) 
{
  if (confirm("Are you sure you want to delete?")) {
    users.splice(index,1);
    localStorage.setItem("users",JSON.stringify(users));
    displaytable(users);
  }
}


document.getElementById("cancel").onclick=function()    
{
  document.getElementById("userform").reset();
  editIndex=null;
  document.getElementById("submit").innerText="Submit";
  this.style.display="none";
};

//task 7
function searchData(){
  const y=search.value.toLowerCase();
  displaytable(users.filter(x=>x.name.toLowerCase().includes(y)));
}

function sortData(order){
  users.sort()
}

//task 8
function sortData(order){
    users.sort((a,b)=>order==="ascending"?a.name.localeCompare(b.name):b.name.localeCompare(a.name));
    displaytable();
}

//for print error at top page
function showError(msg){
    document.getElementById("erromsg").innerText=msg;
}






