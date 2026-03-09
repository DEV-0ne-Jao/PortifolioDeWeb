//Soli Deo Gloria

canvas = document.getElementById("canvas");
updateSizeCanvas();
function updateSizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
ctx = canvas.getContext("2d");

class Circle {
    constructor(x, y, velX, velY, radius, color, directionX, directionY) {
        this.x = x;
        this.y = y;
        this.velX = velX;
        this.velY = velY;
        this.radius = radius;
        this.color = color;
        this.directionX = directionX;
        this.directionY = directionY;
    }
    draw() {
        ctx.beginPath();
        ctx.strokeStyle = this.color;
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.stroke();
    }
    direcao() {
        if (this.x + this.radius > canvas.width) {
            this.direcaoX = false;
        } else if (this.x - this.radius < 0) {
            this.direcaoX = true;
        }
        if (this.y + this.radius > canvas.height) {
            this.direcaoY = false;
        } else if (this.y - this.radius < 0) {
            this.direcaoY = true;
        }
    }
    move() {
        this.direcao();
        if (this.direcaoX) {
            this.x += this.velX;
        } else {
            this.x -= this.velX;
        };
        if (this.direcaoY) {
            this.y += this.velY;
        } else {
            this.y -= this.velY;
        };
    }
}

let circles = [
    randomCircle(),
    randomCircle(),
    randomCircle(),
    randomCircle(),
    randomCircle(),
    randomCircle(),
    randomCircle(),
    randomCircle()
];

function randomCircle() {
    return new Circle(
        Math.random()*canvas.width,
        Math.random()*canvas.height,
        Math.random()*40,
        Math.random()*40,
        Math.random()*100,
        `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`,
        true, true
    )
}

function animar() {
    requestAnimationFrame(animar);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    updateSizeCanvas();

    for (let i = 0; i < circles.length; i++) {
        circles[i].draw();
        circles[i].move();
    }
}
animar();
