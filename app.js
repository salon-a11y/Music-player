const imagetag = document.getElementById("displayTag")
const playbtn = document.getElementById("play")
const nextbtn =document.getElementById("next")
const prebtn = document.getElementById("pre")
const nametag = document.getElementById("displayName")
const slider = document.getElementById("slider")
const volumeSlider = document.getElementById("volume-slider")
const songsList = document.getElementById("right")
const playlist =[

    {
        displayName : "Saiyaara",
        trackName : "audio0",
        img : "Saiyaara.jpg"
    
    },
    {
     displayName : "Desi kalakar",
     trackName : "audio1",
     img : "desikalakaar.jpg"

    },
    {
        displayName : "Tumko-dekha",
         trackName : "audio2",
        img : "Saath-Saath.jpg"
    },
    {
        displayName : "Laal-Pari",
        trackName : "audio3",
        img : "laalpari.webp"
    },
    {
        displayName : "O Saki Saki",
        trackName : "audio4",
        img : "sakisaki.webp"
    },
    {
        displayName : "Hoswalo-ko-khabar-kya",
        trackName : "audio5",
        img : "jagjit1.webp"
    },
    {
        displayName : "Dilbar-Dilbar",
        trackName :"audio6",
        img : "Dilbar.jpeg"
    },
]

let currIdx = 0
let currObj = playlist[currIdx]
let currSong = new Audio(`./Media/${currObj.trackName}.mp3`)
// currSong.volume = 0.2

function updateslider(){
currSong.addEventListener("timeupdate", () => {
    if(!isNaN(currSong.duration)){
    slider.value = (currSong.currentTime / currSong.duration) * 100
    }
});
}
playbtn.addEventListener("click", () => {
    if(playbtn.classList.contains("fa-circle-play"))
    {
        playbtn.classList.remove("fa-circle-play")
        playbtn.classList.add("fa-circle-pause")
        currSong.play()
        imagetag.src = "./Media/" + currObj.img;
        nametag.innerText = currObj.displayName;
        updateslider();
    }
    else
    {
        currSong.pause()
        playbtn.classList.remove("fa-circle-pause")
        playbtn.classList.add("fa-circle-play")
    }



    // currSong.addEventListener("timeupdate", () => {
        // slider.value = (currSong.currentTime / currSong.duration) * 100
    // })
});

for(let item of playlist)
{
    const pTag = document.createElement("p")
    pTag.innerText = item.displayName
    songsList.appendChild(pTag)

    pTag.addEventListener("click", () => {
        let clickedSong = playlist.find((item) => {
            return item.displayName == pTag.innerText
        })
        // console.log(clickedSong)
        currObj = clickedSong
        currSong.pause()
        currSong = new Audio(`./Media/${clickedSong.trackName}.mp3`)
        currSong.play();
         imagetag.src = "./Media/" + clickedSong.img
        nametag.innerText = clickedSong.displayName
      playbtn.classList.remove("fa-circle-play")
        playbtn.classList.add("fa-circle-pause")
        updateslider();
    
    // currSong.addEventListener("timeupdate", () => {
        // slider.value = (currSong.currentTime / currSong.duration) * 100
    // })
    });
}


volumeSlider.addEventListener("change", () => {
    currSong.volume = volumeSlider.value / 100;
});


nextbtn.addEventListener("click", () => {
    currSong.pause();
    currIdx++
    if(currIdx == playlist.length)
    {
        currIdx = 0
    }
    //   playbtn.classList.remove("fa-circle-play")
        // playbtn.classList.add("fa-circle-pause")
    currObj = playlist[currIdx]
    currSong = new Audio(`./Media/${currObj.trackName}.mp3`)
     currSong.volume = volumeSlider.value / 100;
    currSong.play();
    imagetag.src = "./Media/" + currObj.img
    nametag.innerText = currObj.displayName
    playbtn.classList.remove("fa-circle-play")
    playbtn.classList.add("fa-circle-pause")
    updateslider();
    // currSong.addEventListener("timeupdate", () => {
        // slider.value = (currSong.currentTime / currSong.duration) * 100
    // })
});

prebtn.addEventListener("click", () => {
    currSong.pause()
    currIdx--
    if(currIdx == -1)
    {
        currIdx = playlist.length - 1
    }
    //   playbtn.classList.remove("fa-circle-play")
        // playbtn.classList.add("fa-circle-pause")
    currObj = playlist[currIdx]
    currSong = new Audio(`./Media/${currObj.trackName}.mp3`)
     currSong.volume = volumeSlider.value / 100;
    currSong.play();
    imagetag.src = "./Media/" + currObj.img
    nametag.innerText = currObj.displayName
    playbtn.classList.remove("fa-circle-play")
   playbtn.classList.add("fa-circle-pause")
    updateslider();



    // currSong.addEventListener("timeupdate", () => {
        // slider.value = (currSong.currentTime / currSong.duration) * 100
    //   
});




slider.addEventListener("input", () => {
    const seekTime = (slider.value * currSong.duration) / 100;
    currSong.currentTime = seekTime
});
