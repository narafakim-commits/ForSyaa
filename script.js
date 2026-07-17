// ===============================
// ELEMENT
// ===============================

const scenes = document.querySelectorAll(".scene");

const startBtn = document.getElementById("startBtn");

const envelope = document.querySelector(".envelope");

const typingText = document.getElementById("typingText");
const nextToRomanceBtn = document.getElementById("nextToRomanceBtn");
const continueEndingBtn = document.getElementById("continueEndingBtn");
const romanceScroll = document.getElementById("romanceScroll");
const romancePhotos = document.getElementById("romancePhotos");
const romanceStage = document.getElementById("romanceStage");

const romanceMessages = [
    "proud of u",
    "bangga sama kamu",
    "makasih sayanggg",
    "semangat bey",
    "aku gamau kamu kecapean besoknya pagi",
    "GAKADA POKOKNA KAMU TIDUR YAH",
    "aku bakal suka kok anything what u made for me",
    "jejak digitalnya banyak di x jir",
    "btw ayo kita couple pp emel mw gak",
    "gift waktu itu terakhir aku ngirim apa yah ke lampu tidur gitu gak sih",
    "WOI JANTUNGKU TURUN NI",
    "mamah beneran suka kan",
    "nanti aku orderin lagi",
    "sialan lu (empty tear)",
    "kamu tuh ditanyain 'ngerepotin banget Syakira aduhh, MW Tante kasih apa'"
];

const romancePhotoIcons = ["📷", "💌", "✨", "🌙", "❤️"];

const music = document.getElementById("bgMusic");
music.loop = true;





// ===============================
// FLOWER GENERATOR
// ===============================


const flowerBox = document.querySelector(".flower-container");


const flowerList = [

    "🌸",
    "🌷",
    "🌹",
    "🌺",
    "🌼"

];



for(let i = 0; i < 80; i++){


    let flower = document.createElement("div");


    flower.className = "flower";


    flower.innerHTML =
    flowerList[
        Math.floor(Math.random()*flowerList.length)
    ];



    flower.style.left =
    Math.random()*100 + "%";



    flower.style.animationDuration =
    (4 + Math.random()*5) + "s";



    flower.style.animationDelay =
    Math.random()*5 + "s";



    flower.style.fontSize =
    (20 + Math.random()*30) + "px";



    flowerBox.appendChild(flower);


}






// ===============================
// SCENE SWITCH
// ===============================


function changeScene(number){


    scenes.forEach(scene=>{

        scene.classList.remove("active");

    });



    scenes[number].classList.add("active");


}







// ===============================
// START BUTTON
// ===============================


startBtn.addEventListener("click",()=>{


    changeScene(1);



    setTimeout(()=>{


        changeScene(2);



    },3000);



});








// ===============================
// ENVELOPE OPEN
// ===============================


envelope.addEventListener("click",()=>{


    changeScene(3);



    startTyping();



});








// ===============================
// LOVE LETTER TEXT
// ===============================



const message = `

Bey, kadang aku masih mikir… kenapa kamu masih milih aku? ❤️

Setelah semua yang pernah kita lewatin, setelah kita sempat jauh, sempat lost contact, dan sempat nggak sebaik dulu, aku masih nggak nyangka kalau akhirnya kamu masih mau ada di sini sama aku lagi.

Padahal aku tahu, di luar sana masih banyak orang lain. Banyak yang mungkin bisa lebih sering ada buat kamu, mungkin bisa lebih mudah bikin kamu senang, atau mungkin punya hal-hal yang belum tentu aku punya. Tapi kamu tetap milih aku. Kamu tetap kasih aku kesempatan.

Dan jujur Bey… aku bener-bener bersyukur buat itu.

Thank you for still choosing me, even when you had so many other choices.

Aku tahu aku bukan orang yang sempurna. Aku masih sering salah, masih kadang kurang peka, masih banyak hal yang harus aku perbaiki. Tapi aku mau kamu tahu satu hal… aku nggak pernah berhenti buat berusaha jadi lebih baik buat kamu.

Aku bakal terus belajar ngerti kamu. Ngerti hal-hal kecil tentang kamu yang mungkin orang lain nggak perhatiin. Ngerti apa yang bikin kamu senang, apa yang bikin kamu sedih, apa yang kamu suka, dan apa yang sebenernya kamu butuhin.

Karena buat aku, bikin kamu bahagia itu bukan sesuatu yang aku lakuin karena terpaksa. Aku lakuin karena aku emang mau. Aku senang kalau bisa lihat kamu senyum, aku senang kalau aku bisa jadi alasan kamu ngerasa lebih baik.

Bey, I will always try my best for you.

Aku mungkin nggak selalu bisa kasih semua yang kamu mau sekarang, aku mungkin masih banyak kurangnya. Tapi aku janji aku bakal terus usaha. Usaha buat ngerti kamu lebih jauh, usaha buat jadi seseorang yang bisa kamu banggain, dan usaha buat jadi orang yang pantas kamu pilih.

Aku nggak mau cuma jadi orang yang datang pas semuanya gampang. Aku mau jadi orang yang tetap ada waktu kamu lagi capek, waktu kamu butuh cerita, atau waktu kamu cuma butuh seseorang yang nemenin kamu.

Makasih ya Syaa, karena masih percaya sama aku. Makasih karena masih kasih aku ruang buat balik lagi di hidup kamu. Makasih karena walaupun kamu punya banyak pilihan, kamu tetap pilih aku.

I’m really lucky to have you, Bey.

Aku nggak tahu kedepannya bakal gimana, tapi selama aku masih dikasih kesempatan buat jalan sama kamu, aku bakal terus berusaha jagain itu. cuz kamu bukan cuma orang yang aku sayang, tapi karena tujuan hidup aku buat kamu yang aku perjuangin. ❤️


`;





let textIndex = 0;




function startTyping(){


    typingText.innerHTML = "";

    textIndex = 0;


    typing();


}




function typing(){


    if(textIndex < message.length){



        typingText.innerHTML +=
        message.charAt(textIndex);



        textIndex++;



        setTimeout(

            typing,

            45

        );


    } else {
        if (nextToRomanceBtn) nextToRomanceBtn.classList.remove("hidden");
    }

}









// ===============================
// HEART PARTICLE ENDING
// ===============================



function createHeart(){
    const heart =
    document.createElement("div");

            function populateRomanceScene(){
                if (!romanceScroll || !romancePhotos) return;

                romanceScroll.innerHTML = "";
                romancePhotos.innerHTML = "";

                romanceMessages.forEach((text) => {
                    const messageEl = document.createElement("div");
                    messageEl.className = "romance-message";
                    messageEl.textContent = text;
                    romanceScroll.appendChild(messageEl);
                });

                romancePhotoIcons.forEach((icon) => {
                    const photo = document.createElement("div");
                    photo.className = "romance-photo";
                    photo.textContent = icon;
                    photo.style.top = `${15 + Math.random() * 70}%`;
                    photo.style.left = `${10 + Math.random() * 80}%`;
                    photo.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 30 - 15}deg)`;
                    romancePhotos.appendChild(photo);
                });
            }

            function createLoveHeart(event){
                const heart = document.createElement("div");
                heart.className = "click-heart";
                heart.textContent = "❤️";
                heart.style.left = `${event.clientX}px`;
                heart.style.top = `${event.clientY}px`;
                document.body.appendChild(heart);
                setTimeout(() => heart.remove(), 1000);
            }

            if (nextToRomanceBtn) {
                nextToRomanceBtn.addEventListener("click", () => {
                    populateRomanceScene();
                    changeScene(4);
                });
            }

            if (continueEndingBtn) {
                continueEndingBtn.addEventListener("click", () => {
                    changeScene(5);
                });
            }

            if (romanceStage) {
                romanceStage.addEventListener("click", (event) => {
                    if (event.target === continueEndingBtn) return;
                    createLoveHeart(event);
                    if (continueEndingBtn) continueEndingBtn.classList.remove("hidden");
                });
            }
    heart.className =
    "heart-particle";
    heart.innerHTML =
    "❤️";
    heart.style.left =
    Math.random()*100+"%";
    heart.style.fontSize =
    (15 + Math.random()*25)+"px";
    heart.style.animationDuration =
    (3 + Math.random()*4)+"s";
    document
    .querySelector(".ending-scene")
    .appendChild(heart);

}
setInterval(createHeart,500);
// -------------------------------
// Romance scene helpers & events
// -------------------------------
function populateRomanceScene(){
    if (!romanceScroll || !romancePhotos) return;

    romanceScroll.innerHTML = "";
    romancePhotos.innerHTML = "";

    // add messages (they will be auto-scrolled by CSS)
    romanceMessages.forEach((text) => {
        const messageEl = document.createElement("div");
        messageEl.className = "romance-message";
        messageEl.textContent = text;
        romanceScroll.appendChild(messageEl);
    });

    // add scattered photo placeholders
    romancePhotoIcons.forEach((icon) => {
        const photo = document.createElement("div");
        photo.className = "romance-photo";
        photo.textContent = icon;
        photo.style.top = `${15 + Math.random() * 70}%`;
        photo.style.left = `${10 + Math.random() * 80}%`;
        photo.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 30 - 15}deg)`;
        romancePhotos.appendChild(photo);
    });
}

function createLoveHeart(event){
    const heart = document.createElement("div");
    heart.className = "click-heart";
    heart.textContent = "❤️";
    heart.style.left = `${event.clientX}px`;
    heart.style.top = `${event.clientY}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
}

// choose a random video and start romance scene
if (nextToRomanceBtn) {
    nextToRomanceBtn.addEventListener("click", () => {
        const videos = [
            "ssstik.io_@dovrsy_1784316353364.mp4",
            "ssstik.io_@illuminatingstardust_1784316805827.mp4",
            "ssstik.io_@milieven.11_1784316470319.mp4",
            "ssstik.io_@umizooms__1784307785065.mp4",
            "ssstik.io_@_partoffeelings_1784316635551.mp4"
        ];
        const romanceVideo = document.getElementById("romanceVideo");
        if (romanceVideo) {
            const choice = videos[Math.floor(Math.random()*videos.length)];
            romanceVideo.src = `assets/video/${choice}`;
            romanceVideo.play().catch(()=>{});
        }
        populateRomanceScene();
        changeScene(4);
    });
}

if (continueEndingBtn) {
    continueEndingBtn.addEventListener("click", () => {
        changeScene(5);
    });
}

if (romanceStage) {
    romanceStage.addEventListener("click", (event) => {
        if (event.target === continueEndingBtn) return;
        createLoveHeart(event);
        if (continueEndingBtn) continueEndingBtn.classList.remove("hidden");
    });
}
// ===============================
// MUSIC
// ===============================
document.addEventListener(
"click",
()=>{
    music.volume = 0.5;
    music.play()
    .catch(()=>{});
},
{
    once:true
}
);