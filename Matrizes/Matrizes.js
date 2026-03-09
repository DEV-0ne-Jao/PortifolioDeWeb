/* Soli Deo Gloria */

//Variáveis globais
let matriz = [];
let colorido = false;
let botaoColorido = document.getElementById("colorMatriz");


function gerarNovaMatriz() {

    /* Se for 0 ou menor que 0 ou não estiver preenchido, retorna true */
    if (invalido(document.getElementById('linha').value)) {
        alert('Preencha o campo "linha" ');
        return;
    } else if (invalido(document.getElementById('coluna').value)) {
        alert('Preencha o campo "coluna" ');
        return;
    } else {

        let totalColunas = parseInt(document.getElementById('coluna').value);
        let totalLinhas = parseInt(document.getElementById('linha').value);

        matriz.length = 0;
        matriz = [];
        for (let i = 0; i < totalLinhas; i++) {
            matriz[i] = [];
        }

        for (let linha = 0; linha < totalLinhas; linha++) {
            for (let coluna = 0; coluna < totalColunas; coluna++) {
                matriz[linha][coluna] = null;
            }
        }

        printarMatriz();
    }
}

function colocarValoresMatriz() {

    if (isNaN(document.getElementById('numero').value)) {
        return;
    } else {

        let valor = Number(document.getElementById('numero').value);

        for (let linha = 0; linha < quantasLinhas(matriz); linha++) {
            for (let coluna = 0; coluna < quantasColunas(matriz); coluna++) {
                if (matriz[linha][coluna] === null) {
                    matriz[linha][coluna] = valor;
                    printarMatriz();
                    return;
                }
            }
        }

        alert("A matriz já está cheia");

        /* O primeiro [] representa as linhas e o segundo [] representa as colunas */
    }
}

function printarMatriz() {

    let tabela = document.getElementById('tabela');
    tabela.innerHTML = "";

    if (colorido) {
        /* Se for colorido */

        /* Eu não quis escrever 100 hexadecimais por isso pedi para a IA fazer isso por mim */
        const cores = ["#000000", //index 0 Cor: Preto
            "#6b5757ff", //index 1 Cor: Branco
            "#FF0000", //index 2 Cor: Vermelho
            "#00FF00", //index 3 Cor: Verde
            "#0000FF", //index 4 Cor: Azul
            "#FFFF00", //index 5 Cor: Amarelo
            "#00FFFF", //index 6 Cor: Ciano
            "#FF00FF", //index 7 Cor: Magenta
            "#C0C0C0", //index 8 Cor: Prata
            "#808080", //index 9 Cor: Cinza
            "#800000", //index 10 Cor: Marrom escuro
            "#808000", //index 11 Cor: Oliva
            "#008000", //index 12 Cor: Verde escuro
            "#800080", //index 13 Cor: Roxo
            "#008080", //index 14 Cor: Verde-azulado
            "#000080", //index 15 Cor: Azul marinho
            "#FFA500", //index 16 Cor: Laranja
            "#A52A2A", //index 17 Cor: Marrom
            "#8A2BE2", //index 18 Cor: Azul violeta
            "#5F9EA0", //index 19 Cor: Azul cadete
            "#7FFF00", //index 20 Cor: Verde chartreuse
            "#D2691E", //index 21 Cor: Chocolate
            "#FF7F50", //index 22 Cor: Coral
            "#6495ED", //index 23 Cor: Azul cornflower
            "#DC143C", //index 24 Cor: Carmesim
            "#00CED1", //index 25 Cor: Turquesa escuro
            "#9400D3", //index 26 Cor: Violeta escuro
            "#FF1493", //index 27 Cor: Rosa profundo
            "#00BFFF", //index 28 Cor: Azul céu profundo
            "#696969", //index 29 Cor: Cinza fosco
            "#1E90FF", //index 30 Cor: Azul dodger
            "#B22222", //index 31 Cor: Vermelho tijolo
            "#FFFAF0", //index 32 Cor: Branco floral
            "#228B22", //index 33 Cor: Verde floresta
            "#FF00FF", //index 34 Cor: Fúcsia
            "#DCDCDC", //index 35 Cor: Cinza claro
            "#FFD700", //index 36 Cor: Dourado
            "#DAA520", //index 37 Cor: Dourado escuro
            "#ADFF2F", //index 38 Cor: Verde amarelado
            "#4B0082", //index 39 Cor: Índigo
            "#F0E68C", //index 40 Cor: Caqui
            "#E6E6FA", //index 41 Cor: Lavanda
            "#FFF0F5", //index 42 Cor: Rosa lavanda
            "#7CFC00", //index 43 Cor: Verde grama
            "#FFFACD", //index 44 Cor: Amarelo limão claro
            "#ADD8E6", //index 45 Cor: Azul claro
            "#F08080", //index 46 Cor: Coral claro
            "#90EE90", //index 47 Cor: Verde claro
            "#D3D3D3", //index 48 Cor: Cinza claro
            "#E9967A", //index 49 Cor: Salmão escuro
            "#20B2AA", //index 50 Cor: Verde mar claro
            "#87CEFA", //index 51 Cor: Azul céu claro
            "#778899", //index 52 Cor: Cinza ardósia claro
            "#B0C4DE", //index 53 Cor: Azul aço claro
            "#FFFFE0", //index 54 Cor: Amarelo claro
            "#32CD32", //index 55 Cor: Verde limão
            "#FAF0E6", //index 56 Cor: Linho
            "#FF00FF", //index 57 Cor: Magenta
            "#800000", //index 58 Cor: Marrom vinho
            "#66CDAA", //index 59 Cor: Água-marinha média
            "#0000CD", //index 60 Cor: Azul médio
            "#BA55D3", //index 61 Cor: Orquídea média
            "#9370DB", //index 62 Cor: Roxo médio
            "#3CB371", //index 63 Cor: Verde mar médio
            "#7B68EE", //index 64 Cor: Azul ardósia médio
            "#00FA9A", //index 65 Cor: Verde primavera médio
            "#48D1CC", //index 66 Cor: Turquesa médio
            "#C71585", //index 67 Cor: Violeta vermelho médio
            "#191970", //index 68 Cor: Azul meia-noite
            "#F5FFFA", //index 69 Cor: Creme menta
            "#FFE4E1", //index 70 Cor: Rosa névoa
            "#FFE4B5", //index 71 Cor: Moca
            "#FFDEAD", //index 72 Cor: Navajo branco
            "#000080", //index 73 Cor: Azul marinho
            "#FDF5E6", //index 74 Cor: Renda antiga
            "#808000", //index 75 Cor: Oliva
            "#6B8E23", //index 76 Cor: Verde oliva escuro
            "#FFA07A", //index 77 Cor: Salmão claro
            "#FF4500", //index 78 Cor: Laranja avermelhado
            "#DA70D6", //index 79 Cor: Orquídea
            "#EEE8AA", //index 80 Cor: Dourado pálido
            "#98FB98", //index 81 Cor: Verde pálido
            "#AFEEEE", //index 82 Cor: Turquesa pálido
            "#DB7093", //index 83 Cor: Vermelho violeta pálido
            "#FFEFD5", //index 84 Cor: Papaya whip
            "#FFDAB9", //index 85 Cor: Pêssego
            "#CD853F", //index 86 Cor: Peru
            "#FFC0CB", //index 87 Cor: Rosa
            "#DDA0DD", //index 88 Cor: Ameixa
            "#B0E0E6", //index 89 Cor: Azul pó
            "#BC8F8F", //index 90 Cor: Rosa amarronzado
            "#4169E1", //index 91 Cor: Azul royal
            "#8B4513", //index 92 Cor: Marrom sela
            "#FA8072", //index 93 Cor: Salmão
            "#F4A460", //index 94 Cor: Marrom areia
            "#2E8B57", //index 95 Cor: Verde mar
            "#A0522D", //index 96 Cor: Marrom sienna
            "#87CEEB", //index 97 Cor: Azul céu
            "#6A5ACD", //index 98 Cor: Azul ardósia
            "#708090", //index 99 Cor: Cinza ardósia
        ]

        for (let linha = 0; linha < quantasLinhas(matriz); linha++) {

            let tr = document.createElement("tr");
            for (let coluna = 0; coluna < quantasColunas(matriz); coluna++) {
                let td = document.createElement("td");
                if (Math.round(matriz[linha][coluna]) < 100) {
                    td.style.backgroundColor = cores[Math.round(matriz[linha][coluna])];
                    td.style.padding = "10px";
                } else {
                    let cor = Math.round(matriz[linha][coluna]) - 100 * (Math.floor(matriz[linha][coluna] / 100));
                    td.style.backgroundColor = cores[cor];
                    td.style.padding = "10px";
                }

                tr.appendChild(td);
            }
            tabela.appendChild(tr);
        }
    } else {
        /* Se não for colorido */
        for (let linha = 0; linha < quantasLinhas(matriz); linha++) {
            let tr = document.createElement("tr");
            for (let coluna = 0; coluna < quantasColunas(matriz); coluna++) {
                let td = document.createElement("td");
                td.innerText = Math.round(matriz[linha][coluna] * 100) / 100;
                tr.appendChild(td)
            }
            tabela.appendChild(tr);
        }

        /*
        for (let linha = 0; linha < quantasLinhas(matriz); linha++) {
            let tr = document.createElement("tr");

            for (let coluna = 0; coluna < quantasColunas(matriz); coluna++) {
                let td = document.createElement("td");
                td.style.padding = "10px";
                td.textContent = matriz[linha][coluna]
                tr.appendChild(td);
            }
            tabela.appendChild(tr);
        }
    }*/
    }
}

function transporMatriz() {

    let novamatriz = []

    for (let linha = 0; linha < quantasColunas(matriz); linha++) {
        novamatriz[linha] = [];
    }

    for (let linha = 0; linha < quantasLinhas(matriz); linha++) {
        for (let coluna = 0; coluna < quantasColunas(matriz); coluna++) {
            novamatriz[coluna][linha] = matriz[linha][coluna]
            /* Está ao contrario */
        }
    }

    matriz = novamatriz;
    printarMatriz();
}

function somarNumero() {

    let some = parseInt(document.getElementById("someNumero").value);

    for (let linha = 0; linha < quantasLinhas(matriz); linha++) {
        for (let coluna = 0; coluna < quantasColunas(matriz); coluna++) {
            matriz[linha][coluna] += some

        }
    }
    printarMatriz();
}

function multiplicarNumero() {

    let multiplicador = Number(document.getElementById("multNumero").value);

    for (let linha = 0; linha < quantasLinhas(matriz); linha++) {
        for (let coluna = 0; coluna < quantasColunas(matriz); coluna++) {
            matriz[linha][coluna] *= multiplicador

        }
    }
    printarMatriz();
}

function dividirNumero() {

    let divisor = Number(document.getElementById("divisorNumero").value);

    for (let linha = 0; linha < quantasLinhas(matriz); linha++) {
        for (let coluna = 0; coluna < quantasColunas(matriz); coluna++) {
            matriz[linha][coluna] /= divisor

        }
    }
    printarMatriz();
}











botaoColorido.addEventListener("click", trocarModoMatrizCor)

function trocarModoMatrizCor() {
    if (colorido == false) {
        colorido = true;
        printarMatriz();
    } else {
        colorido = false;
        printarMatriz();
    }
}
/*
function animarCor() {
    setInterval(function () {
        botaoColorido.backgroundColor = "#ff0000ff"
        console.log(botaoColorido.backgroundColor)
    }, 16);
}
animarCor();
*/


function quantasLinhas(matrizona) {
    return matrizona.length;
}

function quantasColunas(matrizona) {
    return matrizona[0].length;
}

function invalido(parametro) {
    if (isNaN(parametro)) {
        return true;
    } else if (!isNaN(parametro)) {

        if (parametro <= 0) {
            return true;
        } else {
            return false;
        }
    }
}