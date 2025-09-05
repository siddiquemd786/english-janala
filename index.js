// index.js
const loadLesson=()=>{fetch ("https://openapi.programming-hero.com/api/levels/all")
.then((res)=>res.json())
.then((json)=>displayLesson(json.data))}

const displayLesson=(lessons)=>{
   const lessonContainer=document.getElementById("lesson-container")
   lessonContainer.innerHTML="";
   for(let lesson of lessons){
const divBtn=document.createElement(`div`)
divBtn.innerHTML=`<button class="btn border-[#422ad5]  text-[#422ad5] bg-white"> <img src="./assets/fa-book-open.png" alt="">Lesson:${lesson.
level_no}</button>`

lessonContainer.appendChild(divBtn)
console.log(lesson)

   }
}





loadLesson()