/* Soli Deo Gloria*/

let canvas = document.getElementById("canvas");
window.addEventListener("resize", resizeCanvas);
resizeCanvas()
function resizeCanvas() {
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
}

let ctx = canvas.getContext("2d");

document.addEventListener("keydown", abaixaTecla)
document.addEventListener("keyup", sobeTecla)

let w = false;
let a = false;
let s = false;
let d = false;




class Player {
    constructor() {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.height = 20;
        this.width = 20;
        this.vel = 3;
        this.pontos = 0;
    }

    setX(x) { this.x = x }
    setY(y) { this.y = y }
    setHeight(height) { this.height = height }
    setWidth(width) { this.width = width }
    setVel(vel) { this.vel = vel }

    clone(player) {
        let newPlayer = new Player();
        newPlayer.x = player.x
        newPlayer.y = player.y
        newPlayer.height = player.height
        newPlayer.width = player.width
        newPlayer.vel = player.vel
        return newPlayer;
    }

    move(player) {
        let simulacaoMovimento = this.clone(player)

        if (w) {
            simulacaoMovimento.y -= simulacaoMovimento.vel
            if (colisaoparede(simulacaoMovimento) === false) {
                this.y -= this.vel
            }
        }
        if (a) {
            simulacaoMovimento.x -= simulacaoMovimento.vel
            if (colisaoparede(simulacaoMovimento) === false) {
                this.x -= this.vel
            }
        }
        if (s) {
            simulacaoMovimento.y += simulacaoMovimento.vel
            if (colisaoparede(simulacaoMovimento) === false) {
                this.y += this.vel
            }
        }
        if (d) {
            simulacaoMovimento.x += simulacaoMovimento.vel
            if (colisaoparede(simulacaoMovimento) === false) {
                this.x += this.vel
            }
        }

        for (let i = 0; i < meloes.length; i++) {
            if (colisaoCubos(player, meloes[i])) {
                this.pontos += 1;
                removeMelao(meloes[i].id)
            }
        }
    }

    draw() {
        ctx.fillStyle = "red";
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.fillStyle = "black";
        ctx.font = "20px Arial";
        ctx.fillText("Pontos: " + jogador.pontos, 10, 40);
    }
}
class Melao {
    constructor(x, y, id) {
        this.x = x;
        this.y = y;
        this.width = 10;
        this.height = 10
        this.id = id;
    }
    draw() {
        ctx.fillStyle = "blue";
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}
class Enemy {
    constructor(x, y, player) {
        this.x = x
        this.y = y
        this.width = 35
        this.height = 35
        this.player = player;
        this.rotacao = 0;
        this.vel = 3
    }
    perseguirPlayer() {
        this.rotacao = pointDirection(this, this.player)
        this.x += this.vel * Math.cos(this.rotacao)
        this.y += this.vel * Math.sin(this.rotacao)
        if(colisaoCubos(this, this.player)) {
            location.reload();
        }
    }
    draw() {
        ctx.fillStyle = "purple";
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}


let jogador = new Player();

let meloes = [];
let inimigo = new Enemy(
    (Math.random()*canvas.width),
    (Math.random()*canvas.height),
    jogador
 )

setInterval(gameloop, 16)

function gameloop() {

    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    jogador.move(jogador);
    jogador.draw();
    for (let m of meloes) {
        m.draw()
    }
    inimigo.perseguirPlayer();
    inimigo.draw();
}



setInterval(spawnMelao, 3000);

function spawnMelao() {
    let x = Math.random() * canvas.width;
    if (x > canvas.width - 10) {
        x = x - 10
    }
    let y = Math.random() * canvas.height;
    if (y > canvas.height - 10) {
        y = y - 10
    }
    let letras = [
        'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j',
        'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't',
        'u', 'v', 'w', 'x', 'y', 'z'
    ];
    let id = letras[Math.round(Math.random() * letras.length)]
     + letras[Math.round(Math.random() * letras.length)]
     + letras[Math.round(Math.random() * letras.length)]
     + letras[Math.round(Math.random() * letras.length)]
     + letras[Math.round(Math.random() * letras.length)]
     + letras[Math.round(Math.random() * letras.length)]
     + letras[Math.round(Math.random() * letras.length)]

    meloes.push(new Melao(x, y, id));
}
function removeMelao(id) {
    console.log(id)
    for (let i = 0; i < meloes.length; i++) {
        console.log(meloes[i].id)
        if (meloes[i].id == id) {
            console.log("Removeu")
            meloes.splice(i, 1);
        }
    }
}























function pointDirection(ponto1, ponto2) {
    return    Math.atan2(
        (ponto2.y + (ponto2.height/2)) - (ponto1.y + (ponto1.height/2)),
        (ponto2.x + (ponto2.width/2)) - (ponto1.x + (ponto1.width/2))
    );
}

function abaixaTecla(event) {
    switch (event.key.toLowerCase()) {
        case "w":
            w = true;
            break;
        case "a":
            a = true;
            break;
        case "s":
            s = true;
            break;
        case "d":
            d = true;
            break;
    }
}

function sobeTecla(event) {
    switch (event.key.toLowerCase()) {
        case "w":
            w = false;
            break;
        case "a":
            a = false;
            break;
        case "s":
            s = false;
            break;
        case "d":
            d = false;
            break;
    }
}
function colisaoparede(cubo) {
    if (cubo.x < 0 || cubo.x + cubo.width > canvas.width ||
        cubo.y < 0 || cubo.y + cubo.height > canvas.height) {
        return true; // colidiu com a parede
    } else {
        return false; // não colidiu
    }
}
function colisaoCubos(cubo1, cubo2) {
    if (
        cubo1.x < cubo2.x + cubo2.width &&
        cubo1.x + cubo1.width > cubo2.x &&
        cubo1.y < cubo2.y + cubo2.height &&
        cubo1.y + cubo1.height > cubo2.y
    ) {
        return true;
    } else {
        return false;
    }
}