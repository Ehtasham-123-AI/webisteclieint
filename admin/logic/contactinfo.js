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

var infoListRef = ref(db,"infoListDb");
// --end varriable
// data ka mtlab hai todoListRef sy jo data save huga wo data ma ay ga.
onChildAdded(infoListRef, (data)=>{
  // jo data  database sy ay ga wo todo ma save huga
  var info = data.val();      
  var CreatetrElement = document.createElement('tr');
  // ISt td data
  var IsttdElement = document.createElement('td');
  IsttdElement.textContent = info.val;
  CreatetrElement.appendChild(IsttdElement);

//   phone td

var phone_td = document.createElement('td');
phone_td.textContent = info.phone_no;
CreatetrElement.appendChild(phone_td);

//  2nd TD: Edit Button
    var tdEdit = document.createElement('td');
    var editBtn = document.createElement('button');
    var text_content_edit = document.createTextNode('Edit');
    // editBtn.setAttribute('onclick', 'editbtn(this)');
    editBtn.onclick = () => Editbuttonn(info.id,CreatetrElement);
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
    var table_body=document.getElementById('table_body');
    table_body.appendChild(CreatetrElement); 
});

// add data to firsebase database
window.addinfo = ()=>{
  var email_item = document.getElementById('email-item');
  var phone_no = document.getElementById('phone-no');
  if(!(email_item.value && phone_no.value.trim() )){
    alert("enter contact info  and email and phone");
    return
  }
  
  var id = Date.now().toString();
  var obj = {
    val : email_item.value,
    phone_no : phone_no.value,
    id : id,     
}
  set(ref(db,`infoListDb/${id}`),obj);
  email_item.value="";
  phone_no.value="";
}
// clear All data from database
  window.clearButton = () =>{
  document.getElementById('table_body').innerHTML = "";
  remove(ref(db,`infoListDb`));
}    
// delete single todo from database
  window.deletebtn = (btnElement) => {
  // gets the <tr>
    var row = btnElement.parentElement.parentElement; 
    var infoId = row.querySelector('[data-id]')?.getAttribute("data-id");
    if (confirm("Are you sure you want to delete this todo?")) {
        remove(ref(db, `infoListDb/${infoId}`))
            .then(() => {
              // UI se delete kr do.
                row.remove(); 
            })
            .catch((error) => {
                console.error("Error deleting todo:", error);
            });
    }
}
        // edit logic
window.Editbuttonn = (id,trElement)=>{
    var row = trElement.closest('tr');
   var allTDS = row.querySelectorAll('td');
   var td1 = allTDS[0];
   var td2 = allTDS[1];
   var newValue1 = prompt("Edit Email:", td1.textContent);
    if (newValue1 !== null) {
    td1.textContent = newValue1;
    }
    var newValue2 = prompt("Edit phone no:", td2.textContent);
    if (newValue2 !== null) {
    td2.textContent = newValue2;
    }
}


// End contact info 