import {catsData} from "./catsData.js"

const emotionRadios = document.getElementById("emotion-radios")
const getImageBtn = document.getElementById("get-image-btn")
const gifsOnlyOption = document.getElementById("gifs-only-option")
const memeModalCloseBtn = document.getElementById("meme-modal-close-btn")
const memeModalInner = document.getElementById("meme-modal-inner")
const memeModal = document.getElementById("meme-modal")


getImageBtn.addEventListener("click", function(){
    const catObject = getSingleCatObject()
    memeModalInner.innerHTML =  `<img 
        class="cat-img" 
        src="./images/${catObject.image}"
        alt="${catObject.alt}"
        >`
    memeModal.style.display = "flex"
})


function getSingleCatObject(){
    const catsArray = getMatchingCatsArray()

    if(catsArray.length === 1){
        return catsArray[0]
    }else{
        const randomCat = Math.floor(Math.random()*catsArray.length)
        return catsArray[randomCat]
    }
}

function getMatchingCatsArray(){
    if(document.querySelector("input[type='radio']:checked")){
        const checked = document.querySelector("input[type='radio']:checked").value

        const isGif = gifsOnlyOption.checked

        const matchingCatsArray = catsData.filter(function(cat){
            if(isGif){
                return cat.emotionTags.includes(checked) && cat.isGif
            }else{
                return cat.emotionTags.includes(checked)
            }
        })

        return matchingCatsArray
    }
}


function getEmotionsArray(cats){
    const emotionsArray = []

    for(let cat of cats){
        for (let emotion of cat.emotionTags){
            if(!emotionsArray.includes(emotion)){
                emotionsArray.push(emotion)
            }
        }
    }
    
    return emotionsArray
}


function renderEmotions(cats){
    let emotions = getEmotionsArray(catsData)
    
    let emotionText = ""
    
    for(let emotion of emotions){
        emotionText += `<div class="radio">
        <label for="${emotion}">${emotion}</label>
        <input type="radio" id="${emotion}" value ="${emotion}" name="radio-choice"/>
        </div>`
    }
    
    emotionRadios.innerHTML = emotionText
    
}

renderEmotions(catsData)


emotionRadios.addEventListener("change", function(e){
    const radioClass = document.getElementsByClassName('radio')
    
    for(let radio of radioClass){
        radio.classList.remove('highlight')
    }
    
    document.getElementById(e.target.id).parentElement.classList.add('highlight')
})


memeModalCloseBtn.addEventListener("click", function(){
    memeModal.style.display = "none"
})




