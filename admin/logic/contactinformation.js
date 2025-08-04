// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getDatabase, ref, set, onChildAdded, remove } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
// import { getStorage, ref as sRef , uploadBytes, getDownloadURL} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAlLdN1gLy3LlEJakxiUMFwDmlQ_s8XvXg",
    authDomain: "fmp-project-1e24b.firebaseapp.com",
    projectId: "fmp-project-1e24b",
    // storageBucket: "fmp-project-1e24b.firebasestorage.app",
    storageBucket: "fmp-project-1e24b.appspot.com",
    messagingSenderId: "22498569138",
    appId: "1:22498569138:web:1e9ab28ca79e0c73e152ab",
    measurementId: "G-FCX4B9HDGE"
  };
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
//   const analytics = getAnalytics(app);
  const db = getDatabase(app);
  // Firebase config/init...
//  const storage = getStorage(app);
  getAnalytics(app);

  // create reference for data send to db.

var conatctListRef = ref(db,"contactListDb");
var conatctArray=[];
// --end varriable
// data ka mtlab hai todoListRef sy jo data save huga wo data ma ay ga.
onChildAdded(conatctListRef, (data)=>{
  // jo data  database sy ay ga wo todo ma save huga
  var contact = data.val(); 
 conatctArray.push(contact);      
  var CreatetrElement = document.createElement('tr');
  // ISt td data
  var IsttdElement = document.createElement('td');
  IsttdElement.textContent = "info";
  CreatetrElement.appendChild(IsttdElement);

//   path td

var path_td = document.createElement('td');
path_td.textContent = menu.page_path;
CreatetrElement.appendChild(path_td);

//  2nd TD: Edit Button
    var tdEdit = document.createElement('td');
    var editBtn = document.createElement('button');
    var text_content_edit = document.createTextNode('Edit');
    editBtn.setAttribute('onclick', 'editbtn(this)');
    editBtn.onclick = () => Editbuttonn(menu.id,CreatetrElement);
    editBtn.setAttribute('class','data-mdb-button-init data-mdb-ripple-init btn btn-success');
    editBtn.appendChild(text_content_edit);
    tdEdit.appendChild(editBtn);
    CreatetrElement.appendChild(tdEdit);
  
    // 3rd TD Delete Button
    var tdDelete = document.createElement('td');
    var deleteBtn = document.createElement('button');
    var deleteBtn_Text = document.createTextNode('Delete');
    deleteBtn.setAttribute('onclick', 'deletebtn(this)');
    deleteBtn.setAttribute('data-id', data.key);
    deleteBtn.setAttribute('class','data-mdb-button-init data-mdb-ripple-init btn btn-danger');
    deleteBtn.appendChild(deleteBtn_Text);
    tdDelete.appendChild(deleteBtn);
    CreatetrElement.appendChild(tdDelete);
    // get id jahan pay hmnay data show krwana hai
    var table_head=document.getElementById('table_head');
    table_head.appendChild(CreatetrElement); 
});

// add data to firsebase database



// search todo from UI

window.findItem = () => {
  var input_item = document.getElementById('find-item');
  var find_item =input_item.value.trim().toLowerCase();

  // Check if todoArray is not empty

  if (!find_item.trim()) {
    alert("Please enter the todo");
    return;
  }

  // Search if any item matches

  var  found = menuArray.some(menu => 
    menu.val.toLowerCase().includes(find_item)
  )
  if (found) {
    alert(find_item +" is available.");
  } else {
    alert("Item is NOT available.");
  }
  input_item.value="";
}

// End Todo Application