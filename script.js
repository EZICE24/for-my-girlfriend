const intro = document.getElementById("intro");
const heart = document.getElementById("heart");
const main = document.getElementById("main");

const text = document.getElementById("text");
const title = document.getElementById("title");

const photo = document.getElementById("photo");

const next = document.getElementById("next");
const music = document.getElementById("music");

const messages = [

"ถึง ที่รัก ❤️",

"สุขสันต์วันครบรอบ 1 ปีนะอ้วน",

"365 วันที่ผ่านมา...",

"ขอบคุณที่อยู่กับเค้าทุกช่วงเวลา",

"ขอบคุณที่คอยยิ้มให้",

"ขอบคุณที่คอยเป็นกำลังใจ",

"ถึงบางครั้งจะงอแง",

"ถึงบางครั้งจะดื้อ",

"แต่ที่รักก็ยังอยู่กับเค้า",

"เค้าโชคดีที่สุด",

"ที่ได้เจอที่รัก",

"เค้าสัญญาว่า",

"จะรักเธอ",

"ดูแลเธอ",

"และเลือกเธอ",

"ทุกวัน",

"ทุกครั้ง",

"และตลอดไป ❤️"

];

const images = [

"images/sunflower.jpg",

"images/pinkflower.jpg",

"images/lotso.png",

"images/stitch.png"

];

let msg = 0;

let img = 0;

heart.onclick = ()=>{

heart.style.transform="scale(25)";
heart.style.opacity="0";

setTimeout(()=>{

intro.style.display="none";

main.style.display="flex";

createStars();

showMessage();

changeImage();

setInterval(createHeart,180);

},900);

}

function showMessage(){

text.innerHTML="";

let str=messages[msg];

let i=0;

let typing=setInterval(()=>{

text.innerHTML+=str.charAt(i);

i++;

if(i>=str.length){

clearInterval(typing);

}

},60);

}
// ==========================
// ปุ่ม Next
// ==========================

next.onclick = () => {

    msg++;

    if (msg >= messages.length) {

        msg = messages.length - 1;

        ending();

        return;

    }

    showMessage();

}

// ==========================
// เปลี่ยนรูป
// ==========================

function changeImage(){

    setInterval(()=>{

        img++;

        if(img >= images.length){

            img = 0;

        }

        photo.style.opacity = 0;

        setTimeout(()=>{

            photo.src = images[img];

            photo.style.opacity = 1;

        },500);

    },4000);

}

// ==========================
// ดาวบนท้องฟ้า
// ==========================

function createStars(){

    const stars = document.getElementById("stars");

    for(let i=0;i<180;i++){

        let star = document.createElement("div");

        star.className = "star";

        star.style.left = Math.random()*100+"vw";

        star.style.top = Math.random()*100+"vh";

        star.style.animationDelay = Math.random()*3+"s";

        star.style.animationDuration = (Math.random()*3+2)+"s";

        stars.appendChild(star);

    }

}

// ==========================
// หัวใจลอย
// ==========================

function createHeart(){

    let heart = document.createElement("div");

    heart.className="floatHeart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(Math.random()*25+20)+"px";

    heart.style.animationDuration=(Math.random()*4+4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },7000);

}

// ==========================
// เปิดเพลง
// ==========================

music.onclick=()=>{

window.open(

"https://www.youtube.com/results?search_query=ฝันลำเอียง",

"_blank"

);

}
// ==========================
// Fireworks
// ==========================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];

function randomColor() {

    const colors = [
        "#ff4d6d",
        "#ff85a2",
        "#ffd166",
        "#ffffff",
        "#ff99cc"
    ];

    return colors[Math.floor(Math.random()*colors.length)];

}

function explode(x,y){

    for(let i=0;i<120;i++){

        particles.push({

            x:x,
            y:y,

            dx:(Math.random()-0.5)*10,
            dy:(Math.random()-0.5)*10,

            life:100,

            color:randomColor()

        });

    }

}

function animateFireworks(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{

        p.x+=p.dx;

        p.y+=p.dy;

        p.life--;

        ctx.beginPath();

        ctx.arc(p.x,p.y,3,0,Math.PI*2);

        ctx.fillStyle=p.color;

        ctx.fill();

        if(p.life<=0){

            particles.splice(index,1);

        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


// ==========================
// Ending
// ==========================

function ending(){

    explode(canvas.width/2,canvas.height/2);

    explode(canvas.width/3,canvas.height/3);

    explode(canvas.width*0.7,canvas.height*0.4);

    title.innerHTML="❤️ Happy 1st Anniversary ❤️";

    text.innerHTML=`

    <h2 style="line-height:2.2">

    ถึง ปลายฟ้า ❤️<br><br>

    ขอบคุณที่อยู่กับเค้ามา 1 ปีนะ<br>

    ขอบคุณที่ทำให้ทุกวันของเค้าเต็มไปด้วยรอยยิ้ม<br><br>

    ไม่ว่าอนาคตจะเป็นยังไง...<br>

    คนที่เค้าเลือก ก็ยังเป็นเธอเสมอ ❤️<br><br>

    I Love You Forever ♾️

    </h2>

    `;

    next.style.display="none";

    setInterval(()=>{

        explode(

            Math.random()*canvas.width,

            Math.random()*canvas.height*0.8

        );

    },700);

}