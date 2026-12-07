// PROTOCOLO ZERO — exploração 2D + quiz de conhecimentos gerais.
// Não utiliza imagens externas: cenário, personagem e objetos são desenhados no Canvas.

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;

const setores = [
  {
    nome: 'SETOR GLOBAL', categoria: 'GEOGRAFIA', codigo: 'GEO-01',
    descricao: 'Explore o mapa holográfico e recupere os dados sobre o nosso planeta.',
    objetivo: 'Recuperar o arquivo geográfico', cor: '#58dff0', cor2: '#3a8edc',
    perguntas: [
      { nivel: 'FÁCIL', pergunta: 'Qual é a capital do Canadá?', opcoes: ['Toronto', 'Ottawa', 'Vancouver', 'Montreal'], correta: 1, explicacao: 'Ottawa é a capital do Canadá, embora Toronto seja sua maior cidade.' },
      { nivel: 'FÁCIL', pergunta: 'Qual é o maior oceano do planeta?', opcoes: ['Atlântico', 'Índico', 'Pacífico', 'Ártico'], correta: 2, explicacao: 'O Oceano Pacífico é o maior e também o mais profundo da Terra.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'Em qual continente fica o deserto do Saara?', opcoes: ['Ásia', 'África', 'Oceania', 'América'], correta: 1, explicacao: 'O Saara ocupa grande parte do norte do continente africano.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'Qual linha imaginária divide a Terra em hemisférios Norte e Sul?', opcoes: ['Meridiano de Greenwich', 'Trópico de Capricórnio', 'Linha do Equador', 'Círculo Polar Ártico'], correta: 2, explicacao: 'A Linha do Equador divide o planeta em hemisférios Norte e Sul.' }
    ]
  },
  {
    nome: 'SETOR CIENTÍFICO', categoria: 'CIÊNCIAS', codigo: 'SCI-02',
    descricao: 'Reative o laboratório e restaure informações essenciais sobre a vida e o universo.',
    objetivo: 'Reativar o núcleo científico', cor: '#a98aff', cor2: '#536ddc',
    perguntas: [
      { nivel: 'FÁCIL', pergunta: 'Qual órgão é responsável por bombear o sangue pelo corpo?', opcoes: ['Pulmão', 'Coração', 'Fígado', 'Rim'], correta: 1, explicacao: 'O coração funciona como uma bomba que impulsiona o sangue pela circulação.' },
      { nivel: 'FÁCIL', pergunta: 'Qual planeta é conhecido como Planeta Vermelho?', opcoes: ['Vênus', 'Marte', 'Mercúrio', 'Saturno'], correta: 1, explicacao: 'Marte tem aparência avermelhada devido a minerais ricos em óxido de ferro em sua superfície.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'Qual gás as plantas absorvem principalmente durante a fotossíntese?', opcoes: ['Oxigênio', 'Hidrogênio', 'Gás carbônico', 'Nitrogênio'], correta: 2, explicacao: 'Na fotossíntese, as plantas utilizam gás carbônico, água e energia luminosa para produzir matéria orgânica.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'Qual é a unidade básica que forma os seres vivos?', opcoes: ['Átomo', 'Célula', 'Molécula de água', 'Tecido'], correta: 1, explicacao: 'A célula é a unidade estrutural e funcional básica dos seres vivos.' }
    ]
  },
  {
    nome: 'SETOR DO TEMPO', categoria: 'HISTÓRIA', codigo: 'HIS-03',
    descricao: 'Reconstrua a linha do tempo e recupere os registros das civilizações.',
    objetivo: 'Restaurar a linha do tempo', cor: '#ffbd68', cor2: '#c66b56',
    perguntas: [
      { nivel: 'FÁCIL', pergunta: 'Em que ano ocorreu a Independência do Brasil?', opcoes: ['1500', '1822', '1889', '1922'], correta: 1, explicacao: 'A Independência do Brasil foi proclamada em 7 de setembro de 1822.' },
      { nivel: 'FÁCIL', pergunta: 'Qual civilização construiu as pirâmides de Gizé?', opcoes: ['Romana', 'Grega', 'Egípcia', 'Persa'], correta: 2, explicacao: 'As pirâmides de Gizé foram construídas no Egito Antigo.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'Quem foi o primeiro presidente do Brasil?', opcoes: ['Getúlio Vargas', 'Deodoro da Fonseca', 'Dom Pedro II', 'Juscelino Kubitschek'], correta: 1, explicacao: 'Marechal Deodoro da Fonseca foi o primeiro presidente do Brasil, após a Proclamação da República.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'A Revolução Industrial começou em qual país?', opcoes: ['França', 'Alemanha', 'Inglaterra', 'Itália'], correta: 2, explicacao: 'A Revolução Industrial começou na Inglaterra, no século XVIII.' }
    ]
  },
  {
    nome: 'SETOR CULTURAL', categoria: 'CULTURA E ESPORTES', codigo: 'CUL-04',
    descricao: 'Recupere os arquivos de música, arte, literatura e grandes acontecimentos esportivos.',
    objetivo: 'Reconstruir o arquivo cultural', cor: '#f18bc9', cor2: '#8567d8',
    perguntas: [
      { nivel: 'FÁCIL', pergunta: 'Quantos jogadores de cada equipe ficam em campo no início de uma partida oficial de futebol?', opcoes: ['9', '10', '11', '12'], correta: 2, explicacao: 'Cada equipe começa uma partida de futebol com 11 jogadores em campo.' },
      { nivel: 'FÁCIL', pergunta: 'Quem escreveu o livro “O Pequeno Príncipe”?', opcoes: ['Victor Hugo', 'Antoine de Saint-Exupéry', 'Machado de Assis', 'Jules Verne'], correta: 1, explicacao: 'O escritor francês Antoine de Saint-Exupéry publicou O Pequeno Príncipe em 1943.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'Qual instrumento musical possui, normalmente, 88 teclas?', opcoes: ['Violino', 'Flauta', 'Piano', 'Violoncelo'], correta: 2, explicacao: 'O piano moderno padrão geralmente possui 88 teclas.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'Em qual país nasceram os Jogos Olímpicos da Antiguidade?', opcoes: ['Grécia', 'China', 'Egito', 'México'], correta: 0, explicacao: 'Os Jogos Olímpicos da Antiguidade surgiram na Grécia, em Olímpia.' }
    ]
  },
  {
    nome: 'NÚCLEO DO CONHECIMENTO', categoria: 'CONHECIMENTOS GERAIS', codigo: 'KNW-05',
    descricao: 'O último terminal reúne dados variados. Prepare-se para liberar o acesso ao Núcleo Zero.',
    objetivo: 'Consolidar os últimos arquivos', cor: '#70edb7', cor2: '#3a9d9d',
    perguntas: [
      { nivel: 'FÁCIL', pergunta: 'Qual é a moeda oficial do Japão?', opcoes: ['Won', 'Yuan', 'Iene', 'Dólar'], correta: 2, explicacao: 'A moeda oficial do Japão é o iene.' },
      { nivel: 'FÁCIL', pergunta: 'Quantos lados tem um hexágono?', opcoes: ['Cinco', 'Seis', 'Sete', 'Oito'], correta: 1, explicacao: 'O prefixo “hexa” indica seis; por isso, um hexágono tem seis lados.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'Qual é o símbolo químico do ouro?', opcoes: ['Ag', 'Au', 'Fe', 'O'], correta: 1, explicacao: 'O símbolo Au vem do nome latino do ouro: aurum.' },
      { nivel: 'INTERMEDIÁRIO', pergunta: 'Qual é o maior mamífero conhecido do planeta?', opcoes: ['Elefante-africano', 'Girafa', 'Baleia-azul', 'Tubarão-branco'], correta: 2, explicacao: 'A baleia-azul é o maior animal conhecido que já viveu na Terra.' }
    ]
  }
];

const perguntasChefe = [
  { pergunta: 'Qual é o menor país do mundo em área territorial?', opcoes: ['Mônaco', 'Vaticano', 'Malta', 'San Marino'], correta: 1, explicacao: 'O Vaticano é o menor país do mundo em área territorial.' },
  { pergunta: 'Qual cientista formulou a teoria da relatividade?', opcoes: ['Isaac Newton', 'Marie Curie', 'Albert Einstein', 'Galileu Galilei'], correta: 2, explicacao: 'Albert Einstein desenvolveu as teorias da relatividade especial e geral.' },
  { pergunta: 'Em que continente está localizado o monte Everest?', opcoes: ['Europa', 'Ásia', 'América do Sul', 'África'], correta: 1, explicacao: 'O Everest fica na cordilheira do Himalaia, na Ásia.' },
  { pergunta: 'Qual movimento artístico ficou conhecido por artistas como Salvador Dalí?', opcoes: ['Cubismo', 'Barroco', 'Surrealismo', 'Impressionismo'], correta: 2, explicacao: 'Salvador Dalí foi um dos nomes mais conhecidos do Surrealismo.' },
  { pergunta: 'Qual é o processo pelo qual a água passa do estado líquido para o gasoso?', opcoes: ['Condensação', 'Solidificação', 'Evaporação', 'Fusão'], correta: 2, explicacao: 'Na evaporação, a água passa do estado líquido para o gasoso.' }
];

const palettes = setores.map(s => ({ main: s.cor, second: s.cor2 }));
const obstacles = [
  { x: 105, y: 105, w: 118, h: 58 }, { x: 105, y: 397, w: 118, h: 58 },
  { x: 610, y: 105, w: 118, h: 58 }, { x: 610, y: 397, w: 118, h: 58 },
  { x: 500, y: 225, w: 42, h: 38 }, { x: 500, y: 300, w: 42, h: 38 }
];
const terminal = { x: 365, y: 280 };
const exitDoor = { x: 865, y: 280 };
const bossCore = { x: 805, y: 280 };

let started = false;
let currentSector = 0;
let completed = [];
let lives = 3;
let xp = 0;
let quizIndex = 0;
let correctCount = 0;
let bossIndex = 0;
let bossHP = 5;
let bossMode = false;
let bossReady = false;
let answered = false;
let seconds = 20;
let timerInterval = null;
let toastTimeout = null;
let promptAction = null;
let animTime = 0;
let damageCooldow = 0;
let lastFrame = 0;
const keys = Object.create(null);
const player = { x: 70, y: 280, speed: 235, radius: 13, facing: 1, moving: false };
const particles = Array.from({ length: 36 }, (_, i) => ({ x: (i * 173) % W, y: (i * 97) % H, r: 1 + (i % 3) * .45, phase: i * .7 }));

const el = id => document.getElementById(id);

function showToast(message) {
  const node = el('toast');
  node.textContent = message;
  node.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => node.classList.add('hidden'), 2600);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
}

function startTimer(isBoss = false) {
  stopTimer();
  seconds = 20;
  updateTimerDisplay(isBoss);
  timerInterval = setInterval(() => {
    seconds--;
    updateTimerDisplay(isBoss);
    if (seconds <= 0) {
      stopTimer();
      if (isBoss) answerBoss(null); else answerQuestion(null);
    }
  }, 1000);
}

function updateTimerDisplay(isBoss = false) {
  const node = el(isBoss ? 'bossTimer' : 'timer');
  node.textContent = seconds;
  const box = el('timer');
  if (!isBoss) box.parentElement.classList.toggle('urgent', seconds <= 5);
}

function heartsText() {
  return Array.from({ length: 3 }, (_, i) =>
    i < lives ? '♥' : '<span class="lost">♥</span>'
  ).join(' ');

}

function updateHUD() {
  el('lives').innerHTML = heartsText();
  el('lives').setAttribute('aria-label', `${lives} vidas restantes`);
  el('xpLabel').textContent = `${xp} XP`;
  el('xpBar').style.width = `${xp % 500 / 5}%`;
  el('sectorProgressText').textContent = `${completed.length} / 5`;
  el('sectorProgressBar').style.width = `${completed.length * 20}%`;
  el('keyCaption').textContent = `${completed.length} CHAVE${completed.length === 1 ? '' : 'S'} RECUPERADA${completed.length === 1 ? '' : 'S'}`;
  [...el('keyGrid').children].forEach((slot, i) => slot.classList.toggle('active', completed.includes(i)));
  if (el('stageXP')) el('stageXP').textContent = `${String(xp).padStart(4, '0')} XP`;
  if (el('stageLocation')) el('stageLocation').textContent = bossMode ? 'CÂMARA DO NÚCLEO ZERO' : (setores[currentSector]?.nome || 'SETOR GLOBAL');
  el('quizLives').innerHTML = heartsText();
  el('bossLives').innerHTML = heartsText();
  if (started && !bossMode) {
    const sector = setores[currentSector];
    el('sectorNumber').textContent = `SETOR 0${currentSector + 1} / 05`;
    el('sectorTitle').textContent = sector.nome;
    el('sectorDescription').textContent = sector.descricao;
    el('objectiveTitle').textContent = completed.includes(currentSector) ? 'SETOR RESTAURADO' : 'OBJETIVO';
    el('objectiveText').textContent = completed.includes(currentSector) ? 'Siga até a porta de saída.' : sector.objetivo;
    el('areaCode').textContent = `${sector.codigo} // ${sector.categoria}`;
    el('clockLabel').textContent = `MISSÃO EM ANDAMENTO • ${completed.length}/5 ARQUIVOS`;
  } else if (bossMode) {
    el('sectorNumber').textContent = 'SETOR FINAL / 05';
    el('sectorTitle').textContent = 'NÚCLEO ZERO';
    el('sectorDescription').textContent = 'A inteligência artificial protege o último arquivo de conhecimento.';
    el('objectiveTitle').textContent = 'DERROTE A ENTIDADE';
    el('objectiveText').textContent = 'Aproxime-se do núcleo vermelho e pressione E.';
    el('areaCode').textContent = 'BOSS-00 // AMEAÇA CRÍTICA';
    el('clockLabel').textContent = 'CONFRONTO FINAL';
  }
}

function setPrompt(action, show, text) {
  promptAction = show ? action : null;
  const node = el('scenePrompt');
  if (show) {
    node.classList.remove('hidden');
    node.innerHTML = `E <span>${text}</span>`;
  } else node.classList.add('hidden');
}

function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

function updateStageOverlay() {
  if (!started) return;
  const miniPlayer = el('miniPlayer');
  if (miniPlayer) {
    const x = 6 + ((player.x - 48) / 870) * 88;
    const y = 8 + ((player.y - 68) / 424) * 84;
    miniPlayer.style.left = `${Math.max(5, Math.min(95, x))}%`;
    miniPlayer.style.top = `${Math.max(7, Math.min(93, y))}%`;
  }
  if (el('stageObjective')) {
    let goal = bossMode ? 'Encontre a Entidade Zero' : completed.includes(currentSector) ? 'Alcance a porta de saída' : 'Localize o terminal de conhecimento';
    if (bossMode && distance(player, bossCore) < 105) goal = 'Pressione E para desafiar a IA';
    else if (!bossMode && distance(player, terminal) < 82 && !completed.includes(currentSector)) goal = 'Pressione E para acessar o terminal';
    else if (!bossMode && distance(player, exitDoor) < 76 && completed.includes(currentSector)) goal = 'Pressione E para atravessar';
    el('stageObjective').textContent = goal;
  }
}

function triggerDamageFlash() {
  const flash = el('damageFlash');
  if (!flash) return;
  flash.classList.remove('active');
  void flash.offsetWidth;
  flash.classList.add('active');
}

function checkDroneCollision(dt) {

  if (damageCooldown > 0) {
    damageCooldown = Math.max(0, damageCooldown - dt);
    return;
  }

  // MOVIMENTO DO ROBÔ PERSEGUIDOR
  const hunterSpeed = 45;
  const dx = player.x - hunterX;
  const dy = player.y - hunterY;
  const distance = Math.hypot(dx, dy);

  if (distance > 1) {
    hunterX += (dx / distance) * hunterSpeed * dt;
    hunterY += (dy / distance) * hunterSpeed * dt;
  }

  // COLISÃO COM O ROBÔ PERSEGUIDOR
  const hunterDistance = Math.hypot(
    player.x - hunterX,
    player.y - hunterY
  );

  if (hunterDistance < player.radius + 18) {
    lives--;
    damageCooldown = 1.5;

    triggerDamageFlash();
    updateHUD();

    showToast('⚠ ROBÔ PERSEGUIDOR ATACOU! -1 VIDA');

    if (lives <= 0) {
      gameOver('Você foi capturado pelo robô perseguidor. Missão encerrada.');
    }

    return;
  }

  // DRONES
  const drones = [
    {
      x: 260 + Math.sin(animTime * 0.00062) * 72,
      y: 205 + Math.cos(animTime * 0.0011) * 30
    },
    {
      x: 690 + Math.sin(animTime * 0.00048 + 1.7) * 58,
      y: 365 + Math.cos(animTime * 0.001) * 26
    }
  ];

  for (const drone of drones) {
    const distanceToDrone = Math.hypot(
      player.x - drone.x,
      player.y - drone.y
    );

    if (distanceToDrone < player.radius + 18) {
      lives--;
      damageCooldown = 1.5;

      triggerDamageFlash();
      updateHUD();

      showToast('⚠ DRONE HOSTIL! VOCÊ PERDEU 1 VIDA.');

      if (lives <= 0) {
        gameOver('Você foi atingido pelos drones. Missão encerrada.');
      }

      return;
    }
  }

  // ROBÔ SENTINELA
  const sentinelX = 450;
  const sentinelY = 280 + Math.sin(animTime * 0.0012) * 105;

  if (
    Math.hypot(
      player.x - sentinelX,
      player.y - sentinelY
    ) < player.radius + 18
  ) {
    lives--;
    damageCooldown = 1.5;

    triggerDamageFlash();
    updateHUD();

    showToast('ROBÔ SENTINELA! VOCÊ PERDEU 1 VIDA.');

    if (lives <= 0) {
      gameOver('Você foi eliminado pelos inimigos. Missão encerrada.');
    }

    return;
  }

  // LASERS DE SEGURANÇA
  
const lasers = [
  {
    x: 350 + Math.sin(animTime * 0.0015) * 100,
    y: 180,
    width: 150
  },
  {
    x: 650,
    y: 390 + Math.sin(animTime * 0.0018) * 45,
    width: 170
  }
];

  for (const laser of lasers) {
    const dentroDoLaser =
      player.x + player.radius > laser.x &&
      player.x - player.radius < laser.x + laser.width &&
      Math.abs(player.y - laser.y) < player.radius + 5;

    if (dentroDoLaser) {
      lives--;
      damageCooldown = 1.5;

      triggerDamageFlash();
      updateHUD();

      showToast('⚠ LASER DE SEGURANÇA! VOCÊ PERDEU 1 VIDA.');

      if (lives <= 0) {
        gameOver('Você foi atingido pelas armadilhas. Missão encerrada.');
      }

      return;
    }
  }

  // CAMPOS ELÉTRICOS
  const fields = [
    { x: 180, y: 320, width: 90, height: 35 },
    { x: 550, y: 250, width: 110, height: 35 },
    { x: 760, y: 420, width: 90, height: 35 }
  ];

  // Os campos descarregam energia em intervalos
  const electricActive = Math.sin(animTime * 0.004) > 0.25;

  if (electricActive) {
    for (const field of fields) {
      const touching =
        player.x + player.radius > field.x &&
        player.x - player.radius < field.x + field.width &&
        player.y + player.radius > field.y &&
        player.y - player.radius < field.y + field.height;

      if (touching) {
        lives--;
        damageCooldown = 1.5;

        triggerDamageFlash();
        updateHUD();

        showToast('⚡ DESCARGA ELÉTRICA! VOCÊ PERDEU 1 VIDA.');

        if (lives <= 0) {
          gameOver('Você foi atingido pela descarga elétrica. Missão encerrada.');
        }

        return;
      }
    }
  }

}


function interact() {
  if (!started || !el('quizModal').classList.contains('hidden') || !el('bossModal').classList.contains('hidden')) return;
  if (bossMode) {
    if (distance(player, bossCore) < 105) openBossQuiz();
    else showToast('Aproxime-se do núcleo vermelho para iniciar o confronto.');
    return;
  }
  if (distance(player, terminal) < 82) {
    if (completed.includes(currentSector)) showToast('Terminal concluído. Siga até a porta de saída.');
    else openQuiz();
    return;
  }
  if (distance(player, exitDoor) < 76) {
    if (!completed.includes(currentSector)) {
      showToast('SAÍDA BLOQUEADA // Conclua o terminal e acerte pelo menos 3 perguntas.');
      return;
    }
    if (currentSector < 4) {
      currentSector++;
      player.x = 70; player.y = 280;
      updateHUD();
      showToast(`ACESSO LIBERADO // ${setores[currentSector].nome}`);
    } else {
      bossMode = true;
      bossReady = true;
      player.x = 120; player.y = 280;
      updateHUD();
      showToast('TODOS OS ARQUIVOS RECUPERADOS // ENCONTRE O NÚCLEO ZERO.');
    }
    return;
  }
  showToast('Nenhum terminal ao alcance. Explore a sala.');
}

function openQuiz() {
  quizIndex = 0;
  correctCount = 0;
  answered = false;
  renderQuestion();
  el('quizModal').classList.remove('hidden');
}

function renderQuestion() {
  const sector = setores[currentSector];
  const q = sector.perguntas[quizIndex];
  answered = false;
  el('quizCategory').textContent = `DESAFIO // ${sector.categoria}`;
  el('quizTitle').textContent = sector.nome;
  el('questionCount').textContent = `PERGUNTA ${quizIndex + 1} / ${sector.perguntas.length}`;
  el('questionDifficulty').textContent = q.nivel;
  el('questionText').textContent = q.pergunta;
  el('quizProgressBar').style.width = `${quizIndex / sector.perguntas.length * 100}%`;
  el('answerFeedback').textContent = '';
  el('answerFeedback').className = 'answer-feedback';
  el('continueButton').disabled = true;
  el('continueButton').innerHTML = quizIndex === sector.perguntas.length - 1 ? 'FINALIZAR TERMINAL <span>→</span>' : 'PRÓXIMA PERGUNTA <span>→</span>';
  createOptions(el('answerOptions'), q.opcoes, index => answerQuestion(index));
  updateHUD();
  startTimer(false);
}

function createOptions(container, options, callback) {
  container.innerHTML = '';
  options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option-button';
    const letter = document.createElement('span');
    letter.className = 'option-letter';
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement('span');
    label.textContent = option;
    button.append(letter, label);
    button.addEventListener('click', () => callback(index));
    container.appendChild(button);
  });
}

function answerQuestion(index) {
  if (answered) return;
  answered = true;
  stopTimer();
  const q = setores[currentSector].perguntas[quizIndex];
  const buttons = [...el('answerOptions').querySelectorAll('button')];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === q.correta) button.classList.add('correct');
    if (index === i && index !== q.correta) button.classList.add('wrong');
  });
  const feedback = el('answerFeedback');
  if (index === q.correta) {
    correctCount++;
    xp += 50;
    feedback.textContent = `✓ RESPOSTA CORRETA! ${q.explicacao}`;
    feedback.className = 'answer-feedback success';
  } else {
    lives--;
    triggerDamageFlash();
    feedback.textContent = index === null ? `⌛ TEMPO ESGOTADO! ${q.explicacao} Você perdeu 1 vida.` : `✕ RESPOSTA INCORRETA. ${q.explicacao} Você perdeu 1 vida.`;
    feedback.className = 'answer-feedback error';
  }
  updateHUD();
  if (lives <= 0) {
    el('continueButton').disabled = true;
    setTimeout(() => { el('quizModal').classList.add('hidden'); gameOver('Suas três vidas foram perdidas. A missão foi interrompida.'); }, 900);
  } else {
    el('continueButton').disabled = false;
  }
}

function continueQuiz() {
  if (!answered) return;
  if (lives <= 0) return;
  quizIndex++;
  if (quizIndex < setores[currentSector].perguntas.length) renderQuestion();
  else finishSectorQuiz();
}

function finishSectorQuiz() {
  stopTimer();
  el('quizModal').classList.add('hidden');
  if (correctCount >= 3) {
    if (!completed.includes(currentSector)) completed.push(currentSector);
    xp += 100;
    updateHUD();
    showToast(`ARQUIVO RECUPERADO // ${correctCount}/4 ACERTOS • SAÍDA LIBERADA`);
  } else {
    updateHUD();
    showToast(`ACESSO NEGADO // ${correctCount}/4 ACERTOS. Tente novamente no terminal.`);
  }
}

function openBossQuiz() {
  bossIndex = 0;
  bossHP = 5;
  answered = false;
  el('bossModal').classList.remove('hidden');
  renderBossQuestion();
}

function renderBossQuestion() {
  const q = perguntasChefe[bossIndex];
  answered = false;
  el('bossQuestionCount').textContent = `DESAFIO ${bossIndex + 1} / ${perguntasChefe.length}`;
  el('bossQuestionText').textContent = q.pergunta;
  el('bossHealthText').textContent = `${bossHP} / 5`;
  el('bossHealthBar').style.width = `${bossHP / 5 * 100}%`;
  el('bossFeedback').textContent = '';
  el('bossFeedback').className = 'answer-feedback';
  el('bossContinueButton').disabled = true;
  el('bossContinueButton').innerHTML = bossIndex === perguntasChefe.length - 1 ? 'ENCERRAR CONFRONTO <span>→</span>' : 'PRÓXIMA AÇÃO <span>→</span>';
  createOptions(el('bossOptions'), q.opcoes, index => answerBoss(index));
  updateHUD();
  startTimer(true);
}

function answerBoss(index) {
  if (answered) return;
  answered = true;
  stopTimer();
  const q = perguntasChefe[bossIndex];
  const buttons = [...el('bossOptions').querySelectorAll('button')];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === q.correta) button.classList.add('correct');
    if (index === i && index !== q.correta) button.classList.add('wrong');
  });
  const feedback = el('bossFeedback');
  if (index === q.correta) {
    bossHP = Math.max(0, bossHP - 1);
    xp += 75;
    feedback.textContent = `✦ ATAQUE EFETIVO! ${q.explicacao}`;
    feedback.className = 'answer-feedback success';
  } else {
    lives--;
    triggerDamageFlash();
    feedback.textContent = index === null ? `⌛ TEMPO ESGOTADO! A IA contra-atacou. ${q.explicacao} Você perdeu 1 vida.` : `✕ A IA bloqueou seu ataque. ${q.explicacao} Você perdeu 1 vida.`;
    feedback.className = 'answer-feedback error';
  }
  el('bossHealthText').textContent = `${bossHP} / 5`;
  el('bossHealthBar').style.width = `${bossHP / 5 * 100}%`;
  updateHUD();
  if (lives <= 0) {
    el('bossContinueButton').disabled = true;
    setTimeout(() => { el('bossModal').classList.add('hidden'); gameOver('A Entidade Zero venceu o confronto. Suas vidas acabaram.'); }, 900);
  } else el('bossContinueButton').disabled = false;
}

function continueBoss() {
  if (!answered || lives <= 0) return;
  bossIndex++;
  if (bossHP <= 0) {
    finishVictory();
    return;
  }
  if (bossIndex < perguntasChefe.length) renderBossQuestion();
  else {
    el('bossModal').classList.add('hidden');
    showToast(`A BLINDAGEM RESISTIU (${bossHP}/5). Aproxime-se do núcleo para tentar novamente.`);
  }
}

function gameOver(message) {
  stopTimer();
  started = false;
  el('stageHUD').classList.add('hidden');
  el('stageBottomHUD').classList.add('hidden');
  el('gameOverText').textContent = message;
  el('gameOverScreen').classList.remove('hidden');
  el('clockLabel').textContent = 'MISSÃO INTERROMPIDA';
  setPrompt(null, false);
}

function finishVictory() {
  stopTimer();
  el('bossModal').classList.add('hidden');
  started = false;
  el('stageHUD').classList.add('hidden');
  el('stageBottomHUD').classList.add('hidden');
  el('victoryXP').textContent = `${xp} XP RECUPERADOS • 5/5 ARQUIVOS`;
  el('victoryScreen').classList.remove('hidden');
  el('clockLabel').textContent = 'PROTOCOLO RESTAURADO';
  setPrompt(null, false);
}

function resetGame() {
  stopTimer();
  started = false;
  damageCooldown = 0;
  currentSector = 0; completed = []; lives = 3; xp = 0;
  quizIndex = 0; correctCount = 0; bossIndex = 0; bossHP = 5;
  bossMode = false; bossReady = false; answered = false;
  player.x = 70; player.y = 280;
  el('startScreen').classList.remove('hidden');
  el('gameOverScreen').classList.add('hidden');
  el('victoryScreen').classList.add('hidden');
  el('quizModal').classList.add('hidden');
  el('bossModal').classList.add('hidden');
  el('sceneHint').textContent = 'AGUARDANDO INÍCIO DA MISSÃO...';
  el('clockLabel').textContent = 'MISSÃO NÃO INICIADA';
  el('stageHUD').classList.add('hidden');
  el('stageBottomHUD').classList.add('hidden');
  updateHUD();
}

function beginGame() {
  started = true;
  damageCooldown = 0;
  el('startScreen').classList.add('hidden');
  el('stageHUD').classList.remove('hidden');
  el('stageBottomHUD').classList.remove('hidden');
  currentSector = 0; completed = []; lives = 3; xp = 0;
  player.x = 70; player.y = 280; bossMode = false; bossReady = false;
  updateHUD();
  showToast('MISSÃO INICIADA // Encontre o terminal holográfico.');
}

function isBlocked(x, y) {
  const r = player.radius;
  if (x - r < 48 || x + r > 918 || y - r < 68 || y + r > 492) return true;
  for (const box of obstacles) {
    const closestX = Math.max(box.x, Math.min(x, box.x + box.w));
    const closestY = Math.max(box.y, Math.min(y, box.y + box.h));
    if (Math.hypot(x - closestX, y - closestY) < r + 4) return true;
  }
  return false;
}

function update(dt) {
  if (!started || !el('quizModal').classList.contains('hidden') || !el('bossModal').classList.contains('hidden')) return;
  let dx = 0, dy = 0;
  if (keys.ArrowLeft || keys.a || keys.A) dx--;
  if (keys.ArrowRight || keys.d || keys.D) dx++;
  if (keys.ArrowUp || keys.w || keys.W) dy--;
  if (keys.ArrowDown || keys.s || keys.S) dy++;
  const mag = Math.hypot(dx, dy) || 1;
  dx /= mag; dy /= mag;
  player.moving = !!(dx || dy);
  if (dx) player.facing = dx > 0 ? 1 : -1;
  player.sprinting = !!(keys.Shift || keys.shift);
  const movementSpeed = player.speed * (player.sprinting ? 1.55 : 1);
  const nx = player.x + dx * movementSpeed * dt;
  const ny = player.y + dy * movementSpeed * dt;
  if (!isBlocked(nx, player.y)) player.x = nx;
  if (!isBlocked(player.x, ny)) player.y = ny;
  checkDroneCollision(dt);

  if (bossMode && distance(player, bossCore) < 105) {
    setPrompt('boss', true, 'DESAFIAR NÚCLEO ZERO');
    el('sceneHint').textContent = 'AMEAÇA DETECTADA // APROXIME-SE E PRESSIONE E';
  } else if (!bossMode && distance(player, terminal) < 82) {
    setPrompt('terminal', true, completed.includes(currentSector) ? 'TERMINAL CONCLUÍDO' : 'ACESSAR TERMINAL');
    el('sceneHint').textContent = 'TERMINAL DE CONHECIMENTO AO ALCANCE';
  } else if (!bossMode && distance(player, exitDoor) < 76) {
    setPrompt('door', true, completed.includes(currentSector) ? 'ABRIR SAÍDA' : 'SAÍDA BLOQUEADA');
    el('sceneHint').textContent = completed.includes(currentSector) ? 'PORTA DE SAÍDA LIBERADA' : 'SAÍDA BLOQUEADA // RECUPERE O ARQUIVO';
  } else {
    setPrompt(null, false);
    el('sceneHint').textContent = bossMode ? 'LOCALIZE O NÚCLEO ZERO' : 'EXPLORE A ÁREA E LOCALIZE O TERMINAL';
  }
  updateStageOverlay();
}

function drawBackground() {
  const sectorIndex = Math.min(currentSector, 4);
  const palette = bossMode ? { main: '#ff577d', second: '#8b2b70' } : palettes[sectorIndex];
  const main = palette.main;
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#112b40'); grad.addColorStop(.48, '#091827'); grad.addColorStop(1, '#050d1a');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

  // Fundo externo e paredes da instalação.
  ctx.fillStyle = '#030a13'; ctx.fillRect(0, 0, W, H);
  const wallGrad = ctx.createLinearGradient(0, 35, 0, 95);
  wallGrad.addColorStop(0, '#1b3850'); wallGrad.addColorStop(1, '#0b1b2b');
  ctx.fillStyle = wallGrad; ctx.fillRect(25, 42, 910, 42);
  ctx.fillStyle = '#0b1b2a'; ctx.fillRect(25, 480, 910, 43);
  ctx.fillStyle = '#122c40'; ctx.fillRect(25, 82, 25, 410); ctx.fillRect(910, 82, 25, 410);

  // Piso modular com placas, reflexos e trilhos luminosos.
  const floor = ctx.createLinearGradient(0, 82, 0, 495);
  floor.addColorStop(0, '#10273a'); floor.addColorStop(.52, '#0a1b2b'); floor.addColorStop(1, '#081522');
  ctx.fillStyle = floor; ctx.fillRect(50, 84, 860, 406);
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 18; col++) {
      const x = 52 + col * 47.7, y = 86 + row * 44.8;
      ctx.fillStyle = (row + col) % 2 ? '#ffffff04' : '#65eaff07';
      ctx.fillRect(x, y, 46, 43);
      ctx.strokeStyle = '#80cce012'; ctx.lineWidth = 1; ctx.strokeRect(x + .5, y + .5, 45, 42);
    }
  }
  // Trilhos e marcas de circulação.
  ctx.save(); ctx.globalAlpha = .38; ctx.strokeStyle = main; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(70, 116); ctx.lineTo(890, 116); ctx.moveTo(70, 458); ctx.lineTo(890, 458); ctx.stroke();
  ctx.globalAlpha = .16; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(260, 116); ctx.lineTo(700, 116); ctx.moveTo(260, 458); ctx.lineTo(700, 458); ctx.stroke();
  ctx.restore();

  // Painéis técnicos na parede superior e luminárias animadas.
  for (let i = 0; i < 8; i++) {
    const x = 72 + i * 112;
    ctx.fillStyle = '#10283b'; ctx.strokeStyle = '#31546b'; ctx.lineWidth = 1;
    ctx.fillRect(x, 49, 82, 24); ctx.strokeRect(x, 49, 82, 24);
    ctx.fillStyle = main; ctx.globalAlpha = .28 + .12 * Math.sin(animTime * .002 + i);
    ctx.fillRect(x + 8, 56, 20 + (i % 3) * 9, 3); ctx.fillRect(x + 8, 63, 47, 2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = i % 2 ? '#54d9ef' : '#a78bfa'; ctx.globalAlpha = .65;
    ctx.fillRect(x + 68, 57, 5, 5); ctx.globalAlpha = 1;
  }
  // Colunas e conduítes laterais.
  ctx.save(); ctx.strokeStyle = '#2c566f'; ctx.lineWidth = 5; ctx.globalAlpha = .7;
  [68, 890].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 88); ctx.lineTo(x, 477); ctx.stroke(); });
  ctx.lineWidth = 1; ctx.strokeStyle = main; ctx.globalAlpha = .45;
  [68, 890].forEach(x => { for (let y = 110; y < 470; y += 42) { ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x + 7, y); ctx.stroke(); } });
  ctx.restore();

  // Grades no piso, grelhas de ventilação e sinalização de perigo.
  drawFloorDetails(main);
  drawDrones(main);
  drawSentinel(main);
  drawSecurityLasers(main);
  drawElectricFields(main);
  drawHunter(main);
  // Moldura externa com luzes de canto.
  ctx.strokeStyle = main; ctx.globalAlpha = .7; ctx.lineWidth = 2; ctx.strokeRect(48, 68, 870, 424); ctx.globalAlpha = 1;
  ctx.fillStyle = main;
  [[48,68],[908,68],[48,482],[908,482]].forEach(([x,y]) => { ctx.fillRect(x,y,15,3); ctx.fillRect(x,y,3,15); });
  // Partículas de poeira e dados flutuantes.
  ctx.save(); ctx.fillStyle = main;
  particles.forEach((p, i) => {
    const y = 82 + ((p.y - 82 + (animTime * (.009 + (i % 3) * .002))) % 400);
    const alpha = .12 + (Math.sin(animTime * .0015 + p.phase) + 1) * .13;
    ctx.globalAlpha = alpha; ctx.beginPath(); ctx.arc(p.x, y, p.r, 0, Math.PI * 2); ctx.fill();
  });
  ctx.restore();

  drawSectorDecor(sectorIndex, palette);
  drawWallDisplays(main);
  if (bossMode) drawBossArena(palette);
  else drawRoomObjects(palette);
  drawSceneLabels(main);
}

function drawFloorDetails(color) {
  ctx.save();
  // Ventiladores/grades na área inferior.
  [300, 660].forEach(x => {
    ctx.fillStyle = '#07121e'; ctx.strokeStyle = '#35556a'; ctx.lineWidth = 1.5;
    ctx.fillRect(x - 27, 441, 54, 22); ctx.strokeRect(x - 27, 441, 54, 22);
    for (let i = 0; i < 6; i++) { ctx.strokeStyle = '#55758a'; ctx.beginPath(); ctx.moveTo(x - 21 + i * 8, 444); ctx.lineTo(x - 21 + i * 8, 460); ctx.stroke(); }
  });
  // Faixas de atenção e setas de direção.
  for (let i = 0; i < 7; i++) {
    const x = 78 + i * 13;
    ctx.fillStyle = i % 2 ? '#efbd4b' : '#283344'; ctx.globalAlpha = .48;
    ctx.save(); ctx.translate(x, 492); ctx.transform(1, 0, -.55, 1, 0, 0); ctx.fillRect(0, 0, 8, 7); ctx.restore();
  }
  ctx.globalAlpha = .38; ctx.strokeStyle = color; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(400, 116); ctx.lineTo(560, 116); ctx.moveTo(400, 458); ctx.lineTo(560, 458); ctx.stroke();
  ctx.restore();
}

function drawWallDisplays(color) {
  ctx.save();
  // Consoles decorativos nas paredes, com leitura de dados animada.
  [[92,155],[868,365]].forEach(([x,y],i) => {
    ctx.fillStyle = '#071321'; ctx.strokeStyle = '#41657b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x-24,y-31,48,62,5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#06101c'; ctx.fillRect(x-17,y-23,34,31);
    ctx.strokeStyle = color; ctx.globalAlpha = .55; ctx.strokeRect(x-17,y-23,34,31);
    for (let line=0;line<4;line++) {
      ctx.fillStyle = color; ctx.globalAlpha = .45 + .3 * Math.sin(animTime*.003 + line + i);
      ctx.fillRect(x-12,y-17+line*6,12+(line%2)*9,2);
    }
    ctx.globalAlpha = .8; ctx.fillStyle = i ? '#a98aff' : '#66efff'; ctx.beginPath(); ctx.arc(x,y+19,3,0,Math.PI*2); ctx.fill();
  });
  ctx.restore();
}

function drawDrones(color) {
  // Drones de vigilância em patrulha: são obstáculos visuais que dão vida ao ambiente.
  const paths = [
    {x:260 + Math.sin(animTime*.00062)*72, y:205 + Math.cos(animTime*.0011)*30, phase:0},
    {x:690 + Math.sin(animTime*.00048+1.7)*58, y:365 + Math.cos(animTime*.001)*26, phase:1}
  ];
  paths.forEach((d, i) => {
    ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(Math.sin(animTime*.001 + d.phase)*.14);
    ctx.globalAlpha=.22; ctx.fillStyle=color; ctx.beginPath(); ctx.ellipse(0,13,22,7,0,0,Math.PI*2); ctx.fill();
    ctx.globalAlpha=1; ctx.shadowColor=color; ctx.shadowBlur=18;
    ctx.fillStyle='#172f43'; ctx.strokeStyle=i?'#b495ff':color; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(-18,0); ctx.lineTo(-9,-9); ctx.lineTo(9,-9); ctx.lineTo(18,0); ctx.lineTo(10,9); ctx.lineTo(-10,9); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.shadowBlur=0;
    ctx.fillStyle='#071522'; ctx.fillRect(-11,-3,22,6); ctx.fillStyle=i?'#b9a0ff':'#77f8ff';
    ctx.fillRect(-7,-1.5,14,3); ctx.globalAlpha=.7; ctx.strokeStyle=color; ctx.beginPath();
    ctx.moveTo(-20,-10);ctx.lineTo(-28,-16);ctx.moveTo(20,-10);ctx.lineTo(28,-16);ctx.stroke();
    ctx.restore();
  });
}
function drawSentinel(color) {
  const x = 450;
  const y = 280 + Math.sin(animTime * 0.0012) * 105;

  ctx.save();
  ctx.translate(x, y);

  // Sombra
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(0, 13, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Corpo
  ctx.globalAlpha = 1;
  ctx.shadowColor = '#ff365f';
  ctx.shadowBlur = 15;
  ctx.fillStyle = '#24394b';
  ctx.strokeStyle = '#ff526f';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.roundRect(-17, -12, 34, 25, 6);
  ctx.fill();
  ctx.stroke();

  // Olho vermelho
  ctx.fillStyle = '#ff234f';
  ctx.beginPath();
  ctx.arc(0, -2, 6, 0, Math.PI * 2);
  ctx.fill();

  // Rodas
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#111d2b';
  ctx.fillRect(-20, 5, 7, 12);
  ctx.fillRect(13, 5, 7, 12);

  // Antena
  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(0, -21);
  ctx.stroke();

  ctx.restore();

}

let hunterX = 500;
let hunterY = 300;

function drawHunter(color) {
  ctx.save();

  ctx.translate(hunterX, hunterY);

  // Corpo
  ctx.fillStyle = '#8b2635';
  ctx.shadowColor = '#ff3030';
  ctx.shadowBlur = 18;
  ctx.fillRect(-15, -15, 30, 30);

  // Olho
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-7, -5, 14, 8);

  ctx.fillStyle = '#ff0000';
  ctx.fillRect(-4, -3, 8, 4);

  // Antenas
  ctx.strokeStyle = '#ff5555';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -15);
  ctx.lineTo(0, -25);
  ctx.stroke();

  ctx.restore();
}

function drawSecurityLasers(color) {
  ctx.save();

  const pulse = 0.5 + Math.sin(animTime * 0.006) * 0.3;

  const lasers = [
    {
      x: 350 + Math.sin(animTime * 0.0015) * 100,
      y: 180,
      width: 150
    },
    {
      x: 650,
      y: 390 + Math.sin(animTime * 0.0018) * 45,
      width: 170
    }
  ];

  lasers.forEach(laser => {
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = '#ff3030';
    ctx.lineWidth = 5;
    ctx.shadowColor = '#ff0800';
    ctx.shadowBlur = 18;

    ctx.beginPath();
    ctx.moveTo(laser.x, laser.y);
    ctx.lineTo(laser.x + laser.width, laser.y);
    ctx.stroke();
  });

  ctx.restore();
}

function drawElectricFields(color) {
  ctx.save();

  const electricPulse = 0.5 + Math.sin(animTime * 0.008) * 0.5;

  const fields = [
    { x: 180, y: 320, width: 90, height: 35 },
    { x: 550, y: 250, width: 110, height: 35 },
    { x: 760, y: 420, width: 90, height: 35 }
  ];

  fields.forEach(field => {
    ctx.globalAlpha = electricPulse;
    ctx.fillStyle = '#00bfff';
    ctx.shadowColor = '#00d9ff';
    ctx.shadowBlur = 22;

    ctx.fillRect(
      field.x,
      field.y,
      field.width,
      field.height
    );

    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;

    ctx.beginPath();

    for (let i = 0; i < 5; i++) {
      const startX = field.x + 10 + i * 18;

      ctx.moveTo(startX, field.y + 5);
      ctx.lineTo(startX - 5, field.y + 16);
      ctx.lineTo(startX + 5, field.y + 22);
      ctx.lineTo(startX, field.y + 30);
    }

    ctx.stroke();
  });

  ctx.restore();
}


function drawSceneLabels(color) {
  ctx.save(); ctx.fillStyle=color; ctx.globalAlpha=.52; ctx.font='700 9px Orbitron, monospace';
  ctx.fillText(`ZONE_${String(currentSector+1).padStart(2,'0')}`,72,101);
  ctx.textAlign='right'; ctx.fillText(bossMode?'CONTAINMENT // ZERO':'SECURE ENVIRONMENT',894,475);
  ctx.restore();
}

function drawSectorDecor(index, palette) {
  ctx.save();
  const c = palette.main;
  if (index === 0) {
    // planeta holográfico
    const x = 790, y = 150;
    ctx.globalAlpha = .45; ctx.strokeStyle = c; ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(x, y, 41 + i * 8, 15 + i * 4, -.25, 0, Math.PI * 2); ctx.stroke(); }
    ctx.globalAlpha = .22; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = .65; ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.stroke();
  } else if (index === 1) {
    // frascos e órbitas científicas
    [[790,145],[780,410],[270,160]].forEach(([x,y],i)=>{ctx.globalAlpha=.5;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-9,y-25);ctx.lineTo(x+9,y-25);ctx.lineTo(x+7,y-6);ctx.lineTo(x+20,y+20);ctx.quadraticCurveTo(x+22,y+28,x+12,y+29);ctx.lineTo(x-12,y+29);ctx.quadraticCurveTo(x-22,y+28,x-20,y+20);ctx.lineTo(x-7,y-6);ctx.closePath();ctx.stroke();ctx.globalAlpha=.18;ctx.fillStyle=c;ctx.fillRect(x-14,y+10,28,14);});
  } else if (index === 2) {
    // linha do tempo
    ctx.globalAlpha=.32;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(270,145);ctx.lineTo(790,145);ctx.stroke();
    [300,420,540,660,780].forEach((x,i)=>{ctx.fillStyle=c;ctx.globalAlpha=.55;ctx.beginPath();ctx.arc(x,145,4,0,Math.PI*2);ctx.fill();ctx.globalAlpha=.3;ctx.fillRect(x-1,145,2,35+(i%2)*14);});
  } else if (index === 3) {
    // ondas sonoras e símbolos abstratos
    [0,1,2,3].forEach(i=>{ctx.globalAlpha=.19+i*.045;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(785,155,27+i*12,-1.1,1.1);ctx.stroke();ctx.beginPath();ctx.arc(265,415,23+i*11,2.1,4.2);ctx.stroke();});
  } else {
    // reator verde
    const pulse=1+Math.sin(animTime*.002)*.08;ctx.globalAlpha=.22;ctx.fillStyle=c;ctx.beginPath();ctx.arc(790,150,35*pulse,0,Math.PI*2);ctx.fill();ctx.globalAlpha=.55;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(790,150,42*pulse,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(790,150,54,0,Math.PI*2);ctx.stroke();
  }
  // marcadores de ambiente
  ctx.globalAlpha=.45;ctx.fillStyle=c;ctx.font='10px Orbitron, monospace';ctx.fillText(`ZONE_${String(index+1).padStart(2,'0')}`,72,94);ctx.fillText('SECURE ENVIRONMENT',748,475);
  ctx.restore();
}

function drawRoomObjects(palette) {
  const done = completed.includes(currentSector);
  // Células de contenção e módulos de energia ao redor da sala.
  obstacles.forEach((o,i)=>drawCrate(o, palette, i));
  drawTerminal(terminal.x, terminal.y, palette, done);
  drawExit(exitDoor.x, exitDoor.y, palette, done);
  drawPlayer();
}

function drawCrate(o, palette, i) {
  ctx.save();
  const g=ctx.createLinearGradient(o.x,o.y,o.x+o.w,o.y+o.h);
  g.addColorStop(0,'#18384d');g.addColorStop(.5,'#0b1b2b');g.addColorStop(1,'#071321');
  ctx.shadowColor='#000';ctx.shadowBlur=12;ctx.fillStyle=g;ctx.strokeStyle='#42647b';ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(o.x,o.y,o.w,o.h,6);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.strokeStyle=palette.main;ctx.globalAlpha=.3;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(o.x+10,o.y+9);ctx.lineTo(o.x+o.w-10,o.y+o.h-9);ctx.moveTo(o.x+o.w-10,o.y+9);ctx.lineTo(o.x+10,o.y+o.h-9);ctx.stroke();
  ctx.fillStyle='#071321';ctx.fillRect(o.x+o.w/2-15,o.y+o.h/2-9,30,18);
  ctx.fillStyle=palette.main;ctx.globalAlpha=.8;ctx.fillRect(o.x+o.w/2-10,o.y+o.h/2-3,20,6);
  ctx.globalAlpha=.7;ctx.fillStyle=i%2?'#b58cff':'#66f3ff';
  [[o.x+8,o.y+8],[o.x+o.w-8,o.y+8],[o.x+8,o.y+o.h-8],[o.x+o.w-8,o.y+o.h-8]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fill();});
  ctx.restore();
}

function drawTerminal(x,y,palette,done) {
  ctx.save();
  const pulse=1+Math.sin(animTime*.003)*.07;
  const color=done?'#76ffd0':palette.main;
  // Anel projetado no chão.
  ctx.globalAlpha=.2;ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y+27,57*pulse,17,0,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=.52;ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+26,47*pulse,12,0,0,Math.PI*2);ctx.stroke();
  // Coluna física.
  const tower=ctx.createLinearGradient(x-25,y-40,x+25,y+35);tower.addColorStop(0,'#28506a');tower.addColorStop(.48,'#0c1e30');tower.addColorStop(1,'#06111f');
  ctx.globalAlpha=1;ctx.fillStyle=tower;ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x-25,y-27,50,62,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#06111d';ctx.fillRect(x-19,y-20,38,30);ctx.strokeStyle=color;ctx.globalAlpha=.8;ctx.strokeRect(x-19,y-20,38,30);
  // Holograma flutuante.
  ctx.globalAlpha=.16;ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y-48,35,10,0,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=.52;ctx.strokeStyle=color;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(x,y-48,35,10,0,0,Math.PI*2);ctx.stroke();
  ctx.globalAlpha=.86;ctx.fillStyle=color;
  for(let i=0;i<4;i++){const h=5+((i+Math.floor(animTime*.006))%4)*3;ctx.fillRect(x-14+i*9,y-17-h,4,h);}
  ctx.globalAlpha=.7;ctx.fillRect(x-13,y-7,26,2);ctx.fillRect(x-13,y-1,18,2);
  ctx.fillStyle=done?'#76ffd0':palette.main;ctx.beginPath();ctx.arc(x,y+18,4+Math.sin(animTime*.004)*1.2,0,Math.PI*2);ctx.fill();
  // Feixe de luz do terminal.
  ctx.globalAlpha=.1+Math.sin(animTime*.002)*.035;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x-12,y-30);ctx.lineTo(x-34,y-78);ctx.lineTo(x+34,y-78);ctx.lineTo(x+12,y-30);ctx.closePath();ctx.fill();
  ctx.restore();
}

function drawExit(x,y,palette,open) {
  ctx.save();
  const color=open?'#76ffd0':'#ff657f';
  ctx.globalAlpha=.18;ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y+54,43,13,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#071321';ctx.strokeStyle='#395a70';ctx.lineWidth=3;ctx.fillRect(x-29,y-58,58,116);ctx.strokeRect(x-29,y-58,58,116);
  const side=ctx.createLinearGradient(x-25,0,x+25,0);side.addColorStop(0,'#17374d');side.addColorStop(.5,'#071522');side.addColorStop(1,'#1b3e51');ctx.fillStyle=side;ctx.fillRect(x-22,y-51,44,102);
  ctx.fillStyle=open?'#70ffd022':'#ff365015';ctx.fillRect(x-17,y-46,34,92);
  ctx.strokeStyle=color;ctx.globalAlpha=.8;ctx.lineWidth=2;ctx.strokeRect(x-17,y-46,34,92);
  ctx.globalAlpha=.9;ctx.fillStyle=color;ctx.fillRect(x-25,y-57,4,114);ctx.fillRect(x+21,y-57,4,114);
  ctx.globalAlpha=.45;ctx.strokeStyle=color;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y-43);ctx.lineTo(x,y+43);ctx.stroke();
  ctx.globalAlpha=1;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x-8,y,3,0,Math.PI*2);ctx.fill();
  ctx.font='700 7px Orbitron, monospace';ctx.textAlign='center';ctx.fillText(open?'ACCESS OK':'LOCKED',x,y-67);
  ctx.restore();
}

function drawPlayer() {
  const bob=player.moving?Math.sin(animTime*.019)*2.6:Math.sin(animTime*.004)*.9;
  const sprinting=!!player.sprinting;
  const stride=player.moving?Math.sin(animTime*.025)*4:0;
  ctx.save();ctx.translate(player.x,player.y+bob);ctx.scale(player.facing,1);
  // Sombra e círculo de seleção.
  ctx.globalAlpha=.3;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(0,16,22,8,0,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=sprinting?.9:.55;ctx.strokeStyle=sprinting?'#b9a0ff':'#60eaff';ctx.lineWidth=sprinting?2:1;ctx.beginPath();ctx.ellipse(0,13,21,7,0,0,Math.PI*2);ctx.stroke();
  // Mochila de exploração.
  ctx.globalAlpha=1;ctx.fillStyle='#174466';ctx.strokeStyle='#5ddcf0';ctx.lineWidth=1.3;ctx.beginPath();ctx.roundRect(-15,-7,9,20,3);ctx.fill();ctx.stroke();
  ctx.fillStyle='#64eaff';ctx.globalAlpha=.8;ctx.fillRect(-14,-3,3,8);
  // Pernas articuladas.
  ctx.globalAlpha=1;ctx.lineCap='round';ctx.strokeStyle='#234f70';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-5,7);ctx.lineTo(-7+stride*.45,17);ctx.moveTo(5,7);ctx.lineTo(7-stride*.45,17);ctx.stroke();
  ctx.strokeStyle='#90c8d9';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-7+stride*.45,17);ctx.lineTo(-10+stride*.45,18);ctx.moveTo(7-stride*.45,17);ctx.lineTo(10-stride*.45,18);ctx.stroke();
  // Braços e luvas.
  ctx.strokeStyle='#80b9ce';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-9,-3);ctx.lineTo(-15,5+stride*.25);ctx.moveTo(9,-3);ctx.lineTo(15,5-stride*.25);ctx.stroke();
  ctx.fillStyle='#123653';ctx.strokeStyle='#63dcef';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(-11,-10,22,21,5);ctx.fill();ctx.stroke();
  // Peitoral luminoso e detalhes da roupa.
  ctx.fillStyle='#152c47';ctx.fillRect(-7,-7,14,11);ctx.fillStyle=sprinting?'#c6a8ff':'#7cffff';ctx.shadowColor=sprinting?'#b58cff':'#65efff';ctx.shadowBlur=sprinting?18:9;ctx.fillRect(-3,-5,6,5);ctx.shadowBlur=0;
  ctx.fillStyle='#b9e5ee';ctx.fillRect(-8,3,5,2);ctx.fillRect(3,3,5,2);
  // Cabeça/ capacete.
  ctx.fillStyle='#d5f1ed';ctx.strokeStyle='#f2ffff';ctx.lineWidth=1.4;ctx.beginPath();ctx.roundRect(-9,-25,18,17,6);ctx.fill();ctx.stroke();
  ctx.fillStyle='#0a2b46';ctx.strokeStyle='#68edff';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-9,-19,18,7,3);ctx.fill();ctx.stroke();
  ctx.fillStyle='#8dffff';ctx.shadowColor='#5deeff';ctx.shadowBlur=8;ctx.fillRect(-5,-16,10,2);ctx.shadowBlur=0;
  // Pequena antena de comunicação.
  ctx.strokeStyle='#6eeeff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(5,-24);ctx.lineTo(8,-30);ctx.stroke();ctx.fillStyle='#9affde';ctx.beginPath();ctx.arc(8,-31,2,0,Math.PI*2);ctx.fill();
  ctx.restore();
  // Partículas no rastro do movimento.
  if(player.moving && Math.floor(animTime/(sprinting?45:90))%2===0){ctx.save();ctx.globalAlpha=sprinting?.7:.35;ctx.fillStyle=sprinting?'#b58cff':'#69efff';ctx.beginPath();ctx.arc(player.x-player.facing*(sprinting?25:18),player.y+8, sprinting?3:2,0,Math.PI*2);ctx.fill();ctx.restore();}
}

function drawBossArena(palette) {
  ctx.save();
  // Plataforma circular de contenção e círculos concêntricos.
  const pulse=1+Math.sin(animTime*.003)*.045;
  ctx.globalAlpha=.16;ctx.fillStyle='#ff436d';ctx.beginPath();ctx.ellipse(805,288,175*pulse,120*pulse,0,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=.35;ctx.strokeStyle='#ff5e82';ctx.lineWidth=2;
  [82,112,145,178].forEach((r,i)=>{ctx.beginPath();ctx.ellipse(805,280,r*pulse,r*.69*pulse,0,0,Math.PI*2);ctx.stroke();});
  for(let i=0;i<12;i++){const a=i*Math.PI/6+animTime*.00015;ctx.beginPath();ctx.moveTo(805+Math.cos(a)*76,280+Math.sin(a)*53);ctx.lineTo(805+Math.cos(a)*187,280+Math.sin(a)*125);ctx.stroke();}
  // Pilares de energia.
  for(let i=0;i<4;i++){const x=650+i*103;ctx.globalAlpha=.3;ctx.fillStyle='#ff547b';ctx.fillRect(x,115,5,95);ctx.fillRect(x,365,5,95);ctx.globalAlpha=.8;ctx.fillRect(x-2,115,9,3);ctx.fillRect(x-2,457,9,3);}
  // Núcleo flutuante, braços e placas da entidade.
  ctx.globalAlpha=.3;ctx.fillStyle='#ff426e';ctx.beginPath();ctx.arc(805,273,88+Math.sin(animTime*.003)*7,0,Math.PI*2);ctx.fill();
  ctx.save();ctx.translate(805,275);ctx.rotate(Math.sin(animTime*.001)*.04);ctx.shadowColor='#ff527c';ctx.shadowBlur=35;
  ctx.fillStyle='#35172f';ctx.strokeStyle='#ff7192';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(0,-78);ctx.lineTo(24,-57);ctx.lineTo(62,-35);ctx.lineTo(51,39);ctx.lineTo(0,73);ctx.lineTo(-51,39);ctx.lineTo(-62,-35);ctx.lineTo(-24,-57);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  // Placas laterais móveis.
  ctx.strokeStyle='#ff6d91';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-45,-30);ctx.lineTo(-91,-66+Math.sin(animTime*.004)*7);ctx.lineTo(-104,-16);ctx.moveTo(45,-30);ctx.lineTo(91,-66+Math.sin(animTime*.004+1)*7);ctx.lineTo(104,-16);ctx.stroke();
  ctx.fillStyle='#ff7898';ctx.shadowColor='#ff507b';ctx.shadowBlur=22;ctx.beginPath();ctx.arc(0,-9,28+Math.sin(animTime*.005)*2,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#36152a';ctx.beginPath();ctx.ellipse(0,-9,20,11,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff0f5';ctx.shadowColor='#fff';ctx.shadowBlur=8;ctx.fillRect(-14,-12,9,3);ctx.fillRect(5,-12,9,3);ctx.shadowBlur=0;
  ctx.strokeStyle='#ff8ba7';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-48,22);ctx.lineTo(-85,59);ctx.moveTo(48,22);ctx.lineTo(85,59);ctx.stroke();
  ctx.restore();
  ctx.restore();
  drawPlayer();
  ctx.save();ctx.fillStyle='#ff829e';ctx.font='800 13px Orbitron, monospace';ctx.textAlign='center';ctx.shadowColor='#ff426e';ctx.shadowBlur=15;ctx.fillText('ENTIDADE ZERO',805,167);ctx.shadowBlur=0;ctx.fillStyle='#ff9ab1';ctx.font='700 7px Orbitron, monospace';ctx.fillText('CORE DEFENSE // LEVEL OMEGA',805,181);ctx.restore();
}

function drawFrame(timestamp) {
  const dt = Math.min((timestamp - (lastFrame || timestamp)) / 1000, .035);
  lastFrame = timestamp;
  animTime = timestamp;
  update(dt);
  drawBackground();
  requestAnimationFrame(drawFrame);
}

// Teclado: bloqueia a rolagem da página enquanto as setas movimentam o personagem.
window.addEventListener('keydown', event => {
  const key = event.key;
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(key)) event.preventDefault();
  keys[key] = true;
  if (key === 'e' || key === 'E') interact();
});
window.addEventListener('keyup', event => { keys[event.key] = false; });
window.addEventListener('blur', () => { Object.keys(keys).forEach(k => keys[k] = false); });

// Controles de toque para celular/tablet.
document.querySelectorAll('.dpad button').forEach(button => {
  const key = button.dataset.key;
  button.addEventListener('pointerdown', e => { e.preventDefault(); keys[key] = true; button.setPointerCapture(e.pointerId); });
  ['pointerup','pointercancel','lostpointercapture'].forEach(type => button.addEventListener(type, () => keys[key] = false));
});
el('mobileInteract').addEventListener('click', interact);
el('startButton').addEventListener('click', beginGame);
el('continueButton').addEventListener('click', continueQuiz);
el('bossContinueButton').addEventListener('click', continueBoss);
el('restartButton').addEventListener('click', resetGame);
el('playAgainButton').addEventListener('click', resetGame);

updateHUD();
requestAnimationFrame(drawFrame);
