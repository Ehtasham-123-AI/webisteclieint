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
  //  initialize gloval varriable;
  var editSlider_id =  null;
  var sliderRef = ref(db,'sliderdb');
  //  data deatch in table
  onChildAdded(sliderRef,(data)=>{
    // jb data db sy ay ga wo slider_fashion ma save huga
    var slider_fashion = data.val();
   var createSliderTRElement = document.createElement('tr');
  //  ist td serial wali
   var seriol_td = document.createElement('td');
   createSliderTRElement.appendChild(seriol_td);
  //  2nd td logo wali
   var td_logo = document.createElement('td');
   var img_td = document.createElement('img');
   img_td.src = slider_fashion.logo_img;
   img_td.width = 30;
    img_td.height = 30;
  img_td.alt = "logo_image";
  td_logo.appendChild(img_td);
  createSliderTRElement.appendChild(td_logo);

  // 3rd td slider 1 wali
  var slider_1_td = document.createElement('td');
  var slider_1_img = document.createElement('img');
  slider_1_img.src = slider_fashion.slider_1_img;
  slider_1_img.width = 150,
  slider_1_img.height = 150,
  slider_1_img.alt = "slider image 1",
  slider_1_td.appendChild(slider_1_img);
  createSliderTRElement.appendChild(slider_1_td);

  // 4th td slider 2 wali

  var slider_2_td = document.createElement('td');
  var slider_2_img = document.createElement('img');
  slider_2_img.src = slider_fashion.slider_2_img,
  slider_2_img.width = 150,
  slider_2_img.height = 150,
  slider_2_img.alt = "slider image 2",
  slider_2_td.appendChild(slider_2_img);
  createSliderTRElement.appendChild(slider_2_td);

    // 5th td slider 2 wali

  var slider_3_td = document.createElement('td');
  var slider_3_img = document.createElement('img');
  slider_3_img.src = slider_fashion.slider_3_img,
  slider_3_img.width = 150,
  slider_3_img.height = 150,
  slider_3_img.alt = "slider image 3",
  slider_3_td.appendChild(slider_3_img);
  createSliderTRElement.appendChild(slider_3_td);

  // 6th td edit button

  var edit_btn_td = document.createElement('td');
   var edit_btn = document.createElement('button');
  var edit_btn_td_text = document.createTextNode("Edit");
  // edit_btn.setAttribute("onclick","Edit(this)");
  // edit_btn.setAttribute('edit-id',slider_fashion.slider_id);
  // edit_btn.setAttribute('access-all-tr',createSliderTRElement);
  edit_btn.onclick = () => Edit(slider_fashion.slider_id,createSliderTRElement);
  edit_btn.setAttribute("class","data-mdb-button-init data-mdb-ripple-init btn btn-success");
  edit_btn.appendChild(edit_btn_td_text);
  edit_btn_td.appendChild(edit_btn);
  createSliderTRElement.appendChild(edit_btn_td);

  // 7th td delete button

  var delete_btn_td = document.createElement('td');
   var delete_btn = document.createElement('button');
  var delete_btn_text = document.createTextNode("Delete");
  delete_btn.setAttribute("onclick","Delete(this)");
  delete_btn.setAttribute('id',slider_fashion.slider_id)
  delete_btn.setAttribute("class","data-mdb-button-init data-mdb-ripple-init btn btn-danger");
  delete_btn.appendChild(delete_btn_text);
  delete_btn_td.appendChild(delete_btn);
  createSliderTRElement.appendChild(delete_btn_td);


  // show  data on table
   var slider_data = document.getElementById('slider-data');
   slider_data.appendChild(createSliderTRElement);
  });

  // add logo or slider images

  window.addslider = ()=>{
    var logo = document.getElementById('logo-image-address');
    var slider_1 = document.getElementById('silder-1-address');
    var slider_2 = document.getElementById('silder-2-address');
    var slider_3 = document.getElementById('silder-3-address');
    if(!(logo.value && slider_1.value && slider_2.value && slider_3.value.trim() )){
      alert("please enter logo and slider images link");
      return
    }
    var slider_id = editSlider_id ||  Date.now();
    var sliderObj = {
      logo_img : logo.value,
      slider_1_img : slider_1.value,
      slider_2_img : slider_2.value,
      slider_3_img : slider_3.value,
      slider_id :slider_id
    }
    set (ref(db,`sliderdb/${slider_id}`),sliderObj);
    logo.value ="",
    slider_1.value = "",
    slider_2.value ="",
    slider_3.value = "",
    editSlider_id = null;
    document.getElementById('submit-button').textContent = 'submit';

  }

  window.Delete=(id)=>{
    var row = id.parentElement.parentElement;
    var row_delete_id = row.querySelector('[id]')?.getAttribute('id');
    if(confirm("Are you confirm delete this row")){
     remove(ref(db, `sliderdb/${row_delete_id}`))
      .then(()=>{
          row.remove();
      }).cath((error)=>{
          console.log("Error deleting row:", error);
    });
    }
    }
    window.Edit =(slider_id,trElemet)=>{
      var tr_element = trElemet.closest('tr');
      var allTDS = tr_element.querySelectorAll('td');
      if(allTDS.length>=6){
        var logo = allTDS[1].querySelector('img')?.getAttribute('src');
        var slider_1 = allTDS[2].querySelector('img')?.getAttribute('src');
        var slider_2 = allTDS[3].querySelector('img')?.getAttribute('src');
         var slider_3 = allTDS[4].querySelector('img')?.getAttribute('src');
        document.getElementById('logo-image-address').value = logo;
        document.getElementById('silder-1-address').value = slider_1;
         document.getElementById('silder-2-address').value = slider_2;
          document.getElementById('silder-3-address').value = slider_3;
         editSlider_id = slider_id;
          var  btn = document.getElementById("submit-button");
         btn.textContent = "Update Product";
      }
    }
  