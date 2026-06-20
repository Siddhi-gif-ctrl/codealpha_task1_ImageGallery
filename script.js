const mainGallery = document.querySelector(".main-gallery");
let lightbox = document.querySelector(".lightbox");
let lightboxImg = document.querySelector(".lightbox-content");
const closeBtn = document.querySelector(".close-btn");
const imgArr = document.querySelectorAll(".gallery-items");
let selectedImg,selectedImgidx;
const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");

const lightboxEffect = (selectedImg,imgSrc) => {
    lightbox.style.display = "flex";
    lightboxImg.src = imgSrc;
    mainGallery.style.display = "none";
    if(selectedImgidx===0){
        prevBtn.style.display="none";
    }
    else if(selectedImgidx===(imgArr.length)-1){
        nextBtn.style.display="none";
    }
}


imgArr.forEach((img,idx) => {
    img.addEventListener("click",()=>{
        selectedImg = img.getAttribute("id");
        selectedImgidx = idx;
        let imgSrc = img.children[0].src;
        lightboxEffect(selectedImg,imgSrc);
    });
});


const reshowGallery = () =>{
   lightbox.style.display = "none";
    mainGallery.style.display = "grid";
 }
closeBtn.addEventListener("click",reshowGallery);


const prevImg = () => {
   if(selectedImgidx===(imgArr.length)-1){
    nextBtn.style.display="flex";
   }
   previousImgidx = selectedImgidx - 1;
   selectedImgidx = previousImgidx;
   if(selectedImgidx===0){
    prevBtn.style.display="none";
   }
   previousImg = imgArr[previousImgidx];
   previousImgSrc = previousImg.children[0].src;
   lightboxImg.src = previousImgSrc;
}
prevBtn.addEventListener("click",prevImg);


const nextImg = () => {
    if(selectedImgidx===0){
        prevBtn.style.display="flex";
    }
    nextImgidx = selectedImgidx + 1;
    selectedImgidx = nextImgidx;
    if(selectedImgidx===(imgArr.length)-1){
        nextBtn.style.display="none";
    }
    next_img = imgArr[nextImgidx];
    nextImgSrc = next_img.children[0].src;
    lightboxImg.src = nextImgSrc;
}
nextBtn.addEventListener("click",nextImg);

