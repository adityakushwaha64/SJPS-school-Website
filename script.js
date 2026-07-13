// Language toggle
let lang = 'en';
function toggleLang(){
  lang = lang === 'en' ? 'hi' : 'en';
  document.querySelectorAll('[data-en]').forEach(el=>{
    el.innerText = el.dataset[lang];
  });
}

// Gallery popup
function openImg(img){
  popup.style.display = 'flex';
  popupImg.src = img.src;
}
function closeImg(){
  popup.style.display = 'none';
}

// Load gallery
function loadGallery(){
  const gallery = document.getElementById('gallery');
  if(!gallery) return;

  const images = JSON.parse(localStorage.getItem('gallery')) || [
    'images/g1.jpg','images/g2.jpg','images/g3.jpg'
  ];

  gallery.innerHTML='';
  images.forEach(src=>{
    const img=document.createElement('img');
    img.src=src;
    img.onclick=()=>openImg(img);
    gallery.appendChild(img);
  });
}

// Admin login
function login(){
  if(user.value==='admin' && pass.value==='1234'){
    adminPanel.style.display='block';
  } else {
    alert('Wrong login');
  }
}

// Upload image
function uploadImg(e){
  const reader=new FileReader();
  reader.onload=()=>{
    let imgs=JSON.parse(localStorage.getItem('gallery'))||[];
    imgs.push(reader.result);
    localStorage.setItem('gallery',JSON.stringify(imgs));
    alert('Image uploaded');
  }
  reader.readAsDataURL(e.target.files[0]);
}

// Admission form
document.getElementById('admissionForm')?.addEventListener('submit',e=>{
  e.preventDefault();
  alert('Admission enquiry submitted');
  e.target.reset();
});

window.onload = loadGallery;
