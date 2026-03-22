window.onload = function () {

const btn = document.getElementById("startBtn");
const screen = document.getElementById("screen");
const gallery = document.getElementById("gallery");
const music = document.getElementById("music");
const loveBox = document.getElementById("loveBox");
const textEl = document.getElementById("loveText");
const gif = document.getElementById("danceGif");

/* 💬 الجمل */
let messages = [
"انتي أجمل حاجة في حياتي ❤️",
"ضحكتك بتغير يومي 😚",
"بحبك أكتر من أي حاجة 🥹",
"وجودك أمان ليا 💗",
"أنا محظوظ بيكي جدًا 💖",
"عيونك عالم لوحدها 🫦",
"كل لحظة معاكي بتفرق ❤️",
"انتي قلبي حرفيًا 💓",
"مش شايف غيرك 😚",
"بحب تفاصيلك كلها 💞",
"انتي اختياري الصح ❤️",
"وهنفضل سوا دايمًا 🥹"
];

/* ⭐ النجوم */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = Array(200).fill().map(()=>({
  x:Math.random()*canvas.width,
  y:Math.random()*canvas.height,
  r:Math.random()*2
}));

function drawStars(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="hotpink";

  stars.forEach(s=>{
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
  });

  requestAnimationFrame(drawStars);
}
drawStars();

/* 🎬 الزرار */
btn.addEventListener("click", async function () {

  btn.style.display="none";
  music.play();



  await showHeart();
  startGallery();
});

/* 🎬 عرض النص */
function showText(text, time) {
  return new Promise(res => {
    screen.innerHTML = `<div style="
      font-size: clamp(3rem, 8vw, 7rem);
      font-weight: 900;
      color: hotpink;
      text-shadow: 0 0 18px hotpink, 0 0 45px hotpink;
      display: inline-block;
      opacity: 0;
      transform: scale(0.5);
      transition: transform 0.8s ease, opacity 0.8s ease;
    ">${text}</div>`;

    screen.classList.remove("hidden");

    const el = screen.querySelector("div");
    setTimeout(()=>{
      el.style.opacity = 1;
      el.style.transform = "scale(1)";
    }, 50);

    setTimeout(()=>{
      el.style.opacity = 0;
      el.style.transform = "scale(0.8)";
      setTimeout(res, 700);
    }, time);
  });
}

/* ❤️ القلب + GIF */
function showHeart(){
  return new Promise(res=>{
    screen.innerHTML = "❤️";
    screen.classList.add("show");

    gif.classList.remove("hidden");

    setTimeout(()=>{
      gif.classList.add("hidden");
      screen.classList.remove("show");
      setTimeout(res,1000);
    },2000);
  });
}

/* ✍️ الكتابة */
function typeText(text){
  textEl.innerHTML = "";
  let i=0;

  let interval = setInterval(()=>{
    textEl.innerHTML += text[i];
    i++;
    if(i >= text.length) clearInterval(interval);
  },40);
}

/* ❤️ شكل القلب */
function heartShape(t){
  let x = 16*Math.pow(Math.sin(t),3);
  let y = -(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
  return {x,y};
}

/* 📸 الصور */
function startGallery(){

  gallery.classList.remove("hidden");
  loveBox.classList.remove("hidden");

  let images = [
    "p1.jpg","p2.jpg","p3.jpg","p4.jpg",
    "p5.jpg","p6.jpg","p7.jpg","p8.jpg",
    "p9.jpg","p10.jpg","p11.jpg","p12.jpg"
  ];

  let elements = [];

  images.forEach((src,i)=>{
    let img = document.createElement("img");
    img.src = src;
    img.className = "photo";

    let col = i % 4;
    let row = Math.floor(i/4);

    img.style.left = (window.innerWidth/2 - 170 + col*90)+"px";
    img.style.top = (window.innerHeight/2 - 170 + row*90)+"px";

    gallery.appendChild(img);
    elements.push(img);
  });

  elements.forEach((img,i)=>{
    img.style.opacity=0;

    setTimeout(()=>{
      img.style.opacity=1;
      typeText(messages[i]);
    }, i*700);
  });

  setTimeout(()=>{
    elements.forEach((img,i)=>{
      let t = (i/elements.length)*Math.PI*2;
      let pos = heartShape(t);

      let x = window.innerWidth/2 + pos.x*18;
      let y = window.innerHeight/2 + pos.y*18;

      img.style.left = x+"px";
      img.style.top = y+"px";

      img.style.width="110px";
      img.style.height="110px";
    });
  }, images.length*700 + 2000);
}

};