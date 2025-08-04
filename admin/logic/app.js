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
  // create global varriable
  var editingid = null;
// create reference
var FMPref = ref(db,"FMPdb");
// data ka mtlab hai FMPref sy jo data save huga wo data ma ay ga
onChildAdded(FMPref, (data)=>{
    // jb data database sy ay ga wo zeeFashion ma save huga.
    var zeeFasion = data.val();
    // now create element name of <tr>
    var create_element = document.createElement('tr');
    // now create element name of ISt <td>
    var title_td = document.createElement('td');
    // show data in <td> product title
    title_td.textContent = zeeFasion.title_val;
     create_element.appendChild(title_td);
    //  now create element name 2nd <td>
    var description_td = document.createElement('td');
    // show data in <td> product description
    description_td.textContent = zeeFasion.description_val;
    create_element.appendChild(description_td);
    // now create element name of 3rd  <td>
    var price_td = document.createElement('td');
    // show data in <td> product price
    price_td.textContent = zeeFasion.price_val;
    create_element.appendChild(price_td);
    // image <td>
    var image_td = document.createElement('td');
    var img = document.createElement('img');
    img.src = zeeFasion.image_address;
    img.width = 30;
    img.height = 30;
    img.alt = "Product Image";
    image_td.appendChild(img);
    create_element.appendChild(image_td);

     // edit button <td>
     var Editbutton_td = document.createElement('td');
    var editBtn = document.createElement('button');
    var editBTnText = document.createTextNode("Edit");
    editBtn.onclick = () => editbuttonn(zeeFasion.id,create_element);
    editBtn.setAttribute('class','data-mdb-button-init data-mdb-ripple-init btn btn-success');
    editBtn.appendChild(editBTnText);
    Editbutton_td.appendChild(editBtn);
    create_element.appendChild(Editbutton_td);
  
    // delete button <td>
    var deleteBtn_td = document.createElement('td');
    var delteBtn = document.createElement('button');
    var deleteBtnText = document.createTextNode('Delete');
    // delteBtn.onclick = ()=> deleteButton (zeeFasion.id,create_element);
     delteBtn.setAttribute('onclick', 'deleteButton(this)');
    delteBtn.setAttribute('data-id', data.key);
    delteBtn.setAttribute('class','data-mdb-button-init data-mdb-ripple-init btn btn-danger');
    delteBtn.appendChild(deleteBtnText);
    deleteBtn_td.appendChild(delteBtn);
    create_element.appendChild(deleteBtn_td);
    var table_data = document.getElementById('table-data');
    table_data.appendChild(create_element); 
});
//   add product from database
window.addproduct = async ()=>{
    var product_title = document.getElementById('product-title');
    var product_description = document.getElementById('product-description');
    var product_price = document.getElementById('product-price');
    var image_address = document.getElementById('image-address');
    if(!(product_title.value && product_description.value && product_price.value && image_address.value.trim())){
        alert("PLease enter the data");
        return
    }
      var id =editingid || Date.now().toString();
    try {
  var obj = {
    title_val : product_title.value,
    description_val :product_description.value,
    price_val : product_price.value,
    image_address: image_address.value,
    id : id,
  }  
  await set(ref(db,`FMPdb/${id}`),obj);
  product_title.value="";
  product_description.value="";
  product_price.value="";
  image_address.value="";
  editingid = null;
  document.getElementById("submit-button").textContent = "Submit";
}catch (err) {
    console.error(err);
    alert("Error uploading product!");
  }
};
// edit function logic
window.editbuttonn =  (id,trElement)=>{
  var allTds = trElement.querySelectorAll('td');
  if(allTds.length>=4){
    // get data from table
    var title = allTds[0].textContent;
    var description = allTds[1].textContent;
    var price = allTds[2].textContent;
    var image = allTds[3].querySelector('img')?.getAttribute('src');
    // fill in the form;
    document.getElementById('product-title').value = title;
    document.getElementById('product-description').value = description;
    document.getElementById('product-price').value = price;
    document.getElementById('image-address').value = image;
    // set editing id
     editingid = id;
    var  btn = document.getElementById("submit-button");
    btn.textContent = "Update Product";
  }
}
// Delete function logic
window.deleteButton =  (btnElement)=>{
   var row = btnElement.parentElement.parentElement;
  console.log(row);
   var zeeFashion_id = row.querySelector('[data-id]')?.getAttribute("data-id");
   if (confirm("Are you sure you want to delete this todo?")) {
        remove(ref(db, `FMPdb/${zeeFashion_id}`))
            .then(() => {
              // UI se delete kr do.
                row.remove(); 
            })
            .catch((error) => {
                console.error("Error deleting row:", error);
            });
        }
      }

// document.getElementById("image-address").addEventListener("input", function () {
//   const url = this.value.trim();
//   const preview = document.getElementById("preview-image");
//   if (url) {
//     preview.src = url;
//     preview.style.display = "block";
//   } else {
//     preview.style.display = "none";
//   }
// });

window.addAbout = ()=>{
   var about_para = document.getElementById('about-para');
  var about_image = document.getElementById('about-image-address');
  var about_text = document.getElementById('about-us');
  var about_title = document.getElementById('about-title');
  if(!(about_para.value && about_title.value && about_image.value && about_text.value.trim())){
    alert("please enter data");
    return
  }
  var about_id = Date.now();
  var aboutobj = {
    para : about_para.value,
    title : about_title.value,
    image : about_image.value,
    text :  about_text.value,
    about_id : about_id,
  }
  about_para.value = "",
  about_title.value = "",
  about_image.value = "",
  about_text.value ="",
   set(ref(db,`FMPdbAbout/${about_id}`),aboutobj);
   alert("Record saveed sucesfully");
}

