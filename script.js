//getting all elements from html
const form = document.getElementById("form");
const textInput = document.getElementById("text-input");
const dateInput = document.getElementById("date-input");
const textarea = document.getElementById("textarea");
const msg = document.getElementById("msg");
const add = document.getElementById("add");
const tasks = document.getElementById("tasks");

//form validation
const formValidation = () => {
  if (
    textInput.value === "" ||
    dateInput.value === "" ||
    textarea.value === ""
  ) {
    msg.innerHTML = "input feilds cannont be empty 😞";
  } else {
    msg.innerHTML = "";
    //  console.log("data found");
    getData();
    add.setAttribute("data-bs-dismiss", "modal");
    add.click();
    (() => {
      add.setAttribute("data-bs-dismiss", "");
    })();
  }
};   

// submit logic

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formValidation();
});

//getting details from the form input and storing it in data variable

let data = [{}];

const getData = () => {
  data.push({
    text: textInput.value,
    date: dateInput.value,
    task: textarea.value,
  });
  // to sve the data to local strage
  localStorage.setItem("data", JSON.stringify(data));
};

//create function used to  create the data from local storage display it in my todo's
const createTask = () => {
  tasks.innerHTML = "";
  data.map((ele, index) => {
    return (tasks.innerHTML += `
            <div key=${index}> 
               <span class="fw-bolder">${ele.text}</span>
                <span class="fw-bolder">${ele.date}</span>
                <p class="fw-bold">${ele.task}</p>
                <span class="options">
                  <i onclick="editTask(this)" data-bs-toggle="modal"  data-bs-target ="#form" class="fa-solid fa-pen-to-square fa-beat" style="color: #FFD43B;"></i>
                  <i  onclick="deleteTask(this); createTask()" class="fa-solid fa-trash-can fa-shake" style="color: #FFD43B;"></i>
                </span>
            </div>
            
            `);
  });
  resetForm();
};

//restarting  the form after displaying the task

const resetForm = () => {
  textInput.value = "";
  dateInput.value = "";
  textarea.value = "";
};

(() => {
  data = JSON.parse(localStorage.getItem("data")) || [];
  createTask();
})();

//edit function for  created todo's
const editTask = (e) => {
  let result = e.parentElement.parentElement;
  //console.log(result);
  textInput.value = result.children[0].innerHTML;
  dateInput.value = result.children[1].innerHTML;
  textarea.value = result.children[2].innerHTML;

  //to remove the old task after edited
  deleteTask(e);
};


// delete function for created todo's
const deleteTask = (e) => {
  e.parentElement.parentElement.remove();
  data.splice(e.parentElement.parentElement.id, 1);
  localStorage.setItem("data", JSON.stringify(data));
};