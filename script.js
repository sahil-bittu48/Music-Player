let play = document.querySelector(".play");
let audioelement = document.querySelector(".ae");
let songname = document.querySelector("h3");
let pause = document.getElementById("pause");
let seekbar = document.querySelector(".seekbar");
let animation=document.querySelector(".container")
let prev=document.querySelector(".prev")
let next=document.querySelector(".next")

play.addEventListener("click", () => {
  if(songname.innerText ==""){
    alert("Please Choose Song From The List To Play")
  }
  if (pause.classList.contains("fa-play") && songname.innerText !="") {
     audioelement.play();
     pause.classList.remove("fa-play");
     pause.classList.add("fa-pause");
     animation.classList.add("container-dup")
  } else {
    audioelement.pause();
    pause.classList.remove("fa-pause");
    pause.classList.add("fa-play");
     animation.classList.remove("container-dup")
  }
});

audioelement.addEventListener("timeupdate", () => {
  progress = parseInt((audioelement.currentTime / audioelement.duration) * 100);
  seekbar.value = progress;
  if (seekbar.value == 100) {
    pause.classList.remove("fa-pause");
    pause.classList.add("fa-play");
      animation.classList.remove("container-dup")
  }
});
seekbar.addEventListener("change", () => {
  audioelement.currentTime = (seekbar.value * audioelement.duration) / 100;
});


let slicon=document.querySelector(".slicon");
let songlist=document.querySelector(".songlist")

slicon.addEventListener("click",(event)=>{
  event.stopPropagation();
  songlist.classList.toggle("songlist-dup")
})


let songalist=document.querySelectorAll("li");
 for(let i=0;i<songalist.length;i++){
  songalist[i].addEventListener("click",()=>{
    audioelement.src=audiosrc[i].src;
    audioelement.play();
     songname.innerText=songalist[i].innerText;
     pause.classList.remove("fa-play");
     pause.classList.add("fa-pause");
     animation.classList.add("container-dup")

     prev.addEventListener("click",()=>{
      if(i==0){
      return;
      }
       audioelement.src=audiosrc[--i].src;
       audioelement.play();
      songname.innerText=songalist[i].innerText;
     pause.classList.remove("fa-play");
     pause.classList.add("fa-pause");
     animation.classList.add("container-dup")
     })
     next.addEventListener("click",()=>{
      if(i==8){
        return;
      }
       audioelement.src=audiosrc[++i].src;
       audioelement.play();
        songname.innerText=songalist[i].innerText;
     pause.classList.remove("fa-play");
     pause.classList.add("fa-pause");
     animation.classList.add("container-dup")
     })

  })
}

animation.addEventListener("click",()=>{
    songlist.classList.remove("songlist-dup")
})



let audiosrc=[
  {
    src:"Songs/Dhun Saiyaara 128 Kbps.mp3"
  },
  {
    src:"Songs/Barbaad Saiyaara 128 Kbps.mp3"
  },
  {
    src:"Songs/Tum Ho Toh Saiyaara 128 Kbps.mp3"
  },
  {
    src:"Songs/Humsafar Saiyaara 128 Kbps.mp3"
  },
  {
    src:"Songs/Title Track Saiyaara 128 Kbps.mp3"
  },
  {
    src:"Songs/Aaj Bhi Vishal Mishra 128 Kbps.mp3"
  },
  {
    src:"Songs/Tera Ban Jaunga - Kabir Singh-(Mr-Jat.in).mp3"
  },
  {
    src:"Songs/Pehla Pyaar - Kabir Singh-(Mr-Jat.in).mp3"
  },
  {
   src:"Songs/Tujhe Kitna Chahne Lage Kabir Singh 128 Kbps.mp3"
  }
]