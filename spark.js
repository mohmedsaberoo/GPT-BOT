const canvas = document.getElementById("spark-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let sparks = [];

function random(min,max){ return Math.random()*(max-min)+min; }

class Spark {
  constructor() {
    this.x = random(0, canvas.width);
    this.y = random(0, canvas.height);
    this.vx = random(-1,1);
    this.vy = random(-2,2);
    this.alpha = 1;
    this.radius = random(1,3);
    this.color = `hsl(${Math.random()*360},100%,75%)`;
  }
  update(){
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 0.005;
    if(this.alpha<=0){ this.reset(); }
  }
  reset(){
    this.x = random(0, canvas.width);
    this.y = random(0, canvas.height);
    this.alpha = 1;
    this.vx = random(-1,1);
    this.vy = random(-2,2);
  }
  draw(){
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);
    ctx.fillStyle = `hsla(${Math.random()*360},100%,75%,${this.alpha})`;
    ctx.fill();
  }
}

for(let i=0;i<100;i++){ sparks.push(new Spark()); }

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  sparks.forEach(s=>{ s.update(); s.draw(); });
  requestAnimationFrame(animate);
}

animate();