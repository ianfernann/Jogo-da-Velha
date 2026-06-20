let tabuleiro = [];
let board;
let spanJogador;
let jogador = 1; // 1 = X, 2 = O
let jogoAtivo = true;
let pontosX = 0;
let pontosO = 0;

function iniciar() {
    board = document.getElementById('board');
    spanJogador = document.getElementById('jogador-atual');
    jogador = 1;
    jogoAtivo = true;
    
    // Zera a matriz 3x3
    for (let i = 0; i < 3; i++) {
        tabuleiro[i] = [];
        for (let j = 0; j < 3; j++) {
            tabuleiro[i][j] = 0;
        }
    }

    atualizarAviso();
    exibir();
}

function exibir() {
    board.innerHTML = ''; // Limpa o tabuleiro visual antes de redesenhar
    
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            
            // Cria uma <div> para cada célula ao invés de usar <td>
            let celula = document.createElement('div');
            celula.className = 'celula';
            
            // Lógica para preencher X ou O
            if (tabuleiro[i][j] === 1) {
                celula.innerHTML = 'X';
                celula.classList.add('jogador-x');
            } else if (tabuleiro[i][j] === 2) {
                celula.innerHTML = 'O';
                celula.classList.add('jogador-o');
            }

            // Adiciona o evento de clique na própria célula
            celula.onclick = function() {
                jogar(i, j);
            };

            board.appendChild(celula);
        }
    }
}

function jogar(linha, coluna) {
    if (!jogoAtivo) return; // Se o jogo já acabou, não faz nada

    if (tabuleiro[linha][coluna] === 0) {
        tabuleiro[linha][coluna] = jogador;
        
        exibir(); // Atualiza a tela primeiro
        
        // Verifica se alguém ganhou na jogada atual
        if (!checar()) {
            // Se ninguém ganhou, troca o jogador
            jogador = (jogador === 1) ? 2 : 1;
            atualizarAviso();
        }
        
    } else {
        alert('Essa posição já está ocupada!');
    }
}

function atualizarAviso() {
    if (jogador === 1) {
        spanJogador.innerHTML = 'X';
        spanJogador.className = 'jogador-x';
    } else {
        spanJogador.innerHTML = 'O';
        spanJogador.className = 'jogador-o';
    }
}

function checar() {
    let vencedor = 0;

    // Checar Linhas e Colunas
    for (let i = 0; i < 3; i++) {
        if (tabuleiro[i][0] === tabuleiro[i][1] && tabuleiro[i][1] === tabuleiro[i][2] && tabuleiro[i][0] !== 0) {
            vencedor = tabuleiro[i][0];
        }
        if (tabuleiro[0][i] === tabuleiro[1][i] && tabuleiro[1][i] === tabuleiro[2][i] && tabuleiro[0][i] !== 0) {
            vencedor = tabuleiro[0][i];
        }
    }

    // Checar Diagonais
    if (tabuleiro[0][0] === tabuleiro[1][1] && tabuleiro[1][1] === tabuleiro[2][2] && tabuleiro[0][0] !== 0) {
        vencedor = tabuleiro[0][0];
    }
    if (tabuleiro[0][2] === tabuleiro[1][1] && tabuleiro[1][1] === tabuleiro[2][0] && tabuleiro[0][2] !== 0) {
        vencedor = tabuleiro[0][2];
    }

    // Anunciar Vitória
    // Anunciar Vitória e Atualizar Placar
    if (vencedor !== 0) {
        let simbolo = vencedor === 1 ? 'X' : 'O';
        
        // Atualiza a pontuação
        if (vencedor === 1) {
            pontosX++;
            document.getElementById('pontos-x').innerText = pontosX;
        } else {
            pontosO++;
            document.getElementById('pontos-o').innerText = pontosO;
        }

        setTimeout(() => alert('Fim de Jogo! O jogador ' + simbolo + ' ganhou!'), 100);
        jogoAtivo = false; // Trava o tabuleiro
        return true; 
    }

    // Checar Empate (Velha)
    let posicoesVazias = 0;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (tabuleiro[i][j] === 0) posicoesVazias++;
        }
    }

    if (posicoesVazias === 0) {
        setTimeout(() => alert('Deu Velha! O jogo empatou.'), 100);
        jogoAtivo = false;
        return true;
    }

    return false; // Jogo continua
}