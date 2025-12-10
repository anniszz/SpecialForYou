// images
const images = [
    "img1.jpg","img1.jpg",
    "img2.jpg","img2.jpg",
    "img3.jpg","img3.jpg",
    "img4.jpg","img4.jpg"
];

images.sort(() => Math.random() - 0.5);

const board = document.getElementById("gameBoard");

let first = null;
let second = null;
let lock = false;
let matchCount = 0;

// create cards
images.forEach(src => {
    let card = document.createElement("div");
    card.className = "card";
    card.dataset.img = src;

    let img = document.createElement("img");
    img.src = src;

    card.appendChild(img);
    board.appendChild(card);

    card.addEventListener("click", () => flip(card));
});

function flip(card){
    if(lock || card === first) return;

    card.classList.add("flipped");

    if(!first){
        first = card;
    } else {
        second = card;
        lock = true;

       if(first.dataset.img === second.dataset.img){
    const popAudio = document.getElementById("popSound");
    popAudio.currentTime = 0; // reset ke mula
    popAudio.play();

    first.classList.add("matched");
    second.classList.add("matched");

    matchCount++;

    setTimeout(() => {
        first = null;
        second = null;
        lock = false;

        if(matchCount === 4){
            showBigLove();
        }
    }, 500);

        } else {
            setTimeout(() => {
                first.classList.remove("flipped");
                second.classList.remove("flipped");
                first = null;
                second = null;
                lock = false;
            }, 800);
        }
    }
}

// ---------------------
// BIG LOVE POPUP
// ---------------------
const bigLove = document.getElementById("bigLove");
let loveScale = 1;

function showBigLove(){
    bigLove.style.opacity = 1;
    bigLove.style.transform = "translate(-50%,-50%) scale(1)";
    bigLove.addEventListener("click", growLove);
}

function growLove(){
    loveScale += 0.25;
    bigLove.style.transform = `translate(-50%,-50%) scale(${loveScale})`;

    if(loveScale >= 3){
        explodeHearts();  // effect love meletup
        bigLove.removeEventListener("click", growLove);
        bigLove.style.display = "none";

        // hide play again button kalau tak nak muncul
        document.getElementById("playAgain").classList.add("hidden");

        // REDIRECT ke Bear Hug game selepas meletup
        setTimeout(() => {
            window.location.href = "hugbear.html"; // <-- letak link page Bear Hug awak
        }, 1500); // delay 1.5s supaya efek letup nampak dulu
    }

}

// ---------------------
// HEART EXPLOSION
// ---------------------
function explodeHearts(){
    document.getElementById("sparkleSound").play();

    for(let i=0;i<30;i++){
        let h = document.createElement("span");
        h.innerHTML = "💗";
        h.style.position = "fixed";
        h.style.left = window.innerWidth/2 + (Math.random()*200-100) + "px";
        h.style.top = window.innerHeight/2 + "px";
        h.style.fontSize = "25px";
        h.style.animation = "float 3s linear forwards";
        document.body.appendChild(h);

        setTimeout(()=>h.remove(),3000);
    }
}



// ---------------------
// FLOATING HEART BG
// ---------------------
setInterval(() => {
    let h = document.createElement("span");
    h.innerHTML = "💖";
    h.style.left = Math.random()*window.innerWidth + "px";
    h.style.fontSize = (15 + Math.random()*20) + "px";
    h.style.animationDuration = (4 + Math.random()*4) + "s";

    document.getElementById("floatingHearts").appendChild(h);

    setTimeout(()=>h.remove(),8000);
}, 600);


