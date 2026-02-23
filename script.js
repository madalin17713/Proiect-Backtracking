// ==================== N-QUEENS GAME ====================
let queensState = {
    board: Array(4).fill().map(() => Array(4).fill(0)),
    placedQueens: 0,
    conflicts: 0,
    solving: false
};

function initQueensBoard() {
    const board = document.getElementById('queensBoard');
    
    // Create board once
    if (board.children.length === 0) {
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                const cell = document.createElement('div');
                cell.id = `queen-cell-${i}-${j}`;
                cell.className = 'queen-cell';
                cell.onclick = () => toggleQueen(i, j);
                board.appendChild(cell);
            }
        }
    }
    
    // Update content only
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            const cell = document.getElementById(`queen-cell-${i}-${j}`);
            if (queensState.board[i][j] === 1) {
                cell.classList.add('placed');
                cell.textContent = '👑';
            } else {
                cell.classList.remove('placed');
                cell.textContent = '';
            }
        }
    }
    
    updateQueensStats();
}

function toggleQueen(row, col) {
    if (queensState.solving) return;
    
    if (queensState.board[row][col] === 1) {
        queensState.board[row][col] = 0;
        queensState.placedQueens--;
    } else if (queensState.placedQueens < 4) {
        queensState.board[row][col] = 1;
        queensState.placedQueens++;
    }
    
    initQueensBoard();
}

function checkQueensConflict() {
    let conflicts = 0;
    const queens = [];
    
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (queensState.board[i][j] === 1) {
                queens.push([i, j]);
            }
        }
    }
    
    for (let i = 0; i < queens.length; i++) {
        for (let j = i + 1; j < queens.length; j++) {
            let [r1, c1] = queens[i];
            let [r2, c2] = queens[j];
            // Check row, col, diagonals
            if (r1 === r2 || c1 === c2 || 
                Math.abs(r1 - r2) === Math.abs(c1 - c2)) {
                conflicts++;
            }
        }
    }
    
    return conflicts;
}

function updateQueensStats() {
    document.getElementById('selectedQueen').textContent = 
        `${queensState.placedQueens}/4`;
    document.getElementById('validCount').textContent = 
        `${4 - queensState.placedQueens}`;
    document.getElementById('conflicts').textContent = 
        checkQueensConflict();
}

function solveQueens() {
    queensState.solving = true;
    queensState.board = Array(4).fill().map(() => Array(4).fill(0));
    
    let solutions = [];
    
    function isValid(row, col) {
        for (let i = 0; i < row; i++) {
            for (let j = 0; j < 4; j++) {
                if (queensState.board[i][j] === 1) {
                    if (j === col || 
                        Math.abs(i - row) === Math.abs(j - col)) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
    
    function backtrack(row) {
        if (row === 4) {
            solutions.push(JSON.parse(JSON.stringify(queensState.board)));
            return;
        }
        
        for (let col = 0; col < 4; col++) {
            if (isValid(row, col)) {
                queensState.board[row][col] = 1;
                backtrack(row + 1);
                queensState.board[row][col] = 0;
            }
        }
    }
    
    backtrack(0);
    
    if (solutions.length > 0) {
        queensState.board = solutions[0];
        queensState.placedQueens = 4;
        initQueensBoard();
        alert(`✅ Găsit! Exista ${solutions.length} soluții pentru 4-Queens!`);
    }
    
    queensState.solving = false;
}

function resetQueens() {
    queensState = {
        board: Array(4).fill().map(() => Array(4).fill(0)),
        placedQueens: 0,
        conflicts: 0,
        solving: false
    };
    initQueensBoard();
}

// ==================== N-QUEENS GAME (PLANAR VERSION) ====================
let queensStatePlan = {
    board: Array(4).fill().map(() => Array(4).fill(0)),
    placedQueens: 0,
    conflicts: 0,
    solving: false
};

function initQueensBoardPlan() {
    const board = document.getElementById('queensBoardPlan');
    
    // Create board once
    if (board.children.length === 0) {
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                const cell = document.createElement('div');
                cell.id = `queen-cell-plan-${i}-${j}`;
                cell.className = 'queen-cell';
                cell.onclick = () => toggleQueenPlan(i, j);
                board.appendChild(cell);
            }
        }
    }
    
    // Update content only
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            const cell = document.getElementById(`queen-cell-plan-${i}-${j}`);
            if (queensStatePlan.board[i][j] === 1) {
                cell.classList.add('placed');
                cell.textContent = '👑';
            } else {
                cell.classList.remove('placed');
                cell.textContent = '';
            }
        }
    }
    
    updateQueensStatsPlan();
}

function toggleQueenPlan(row, col) {
    if (queensStatePlan.solving) return;
    
    if (queensStatePlan.board[row][col] === 1) {
        queensStatePlan.board[row][col] = 0;
        queensStatePlan.placedQueens--;
    } else if (queensStatePlan.placedQueens < 4) {
        queensStatePlan.board[row][col] = 1;
        queensStatePlan.placedQueens++;
    }
    
    initQueensBoardPlan();
}

function checkQueensConflictPlan() {
    let conflicts = 0;
    const queens = [];
    
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            if (queensStatePlan.board[i][j] === 1) {
                queens.push([i, j]);
            }
        }
    }
    
    for (let i = 0; i < queens.length; i++) {
        for (let j = i + 1; j < queens.length; j++) {
            let [r1, c1] = queens[i];
            let [r2, c2] = queens[j];
            if (r1 === r2 || c1 === c2 || 
                Math.abs(r1 - r2) === Math.abs(c1 - c2)) {
                conflicts++;
            }
        }
    }
    
    return conflicts;
}

function updateQueensStatsPlan() {
    document.getElementById('selectedQueenPlan').textContent = 
        `${queensStatePlan.placedQueens}/4`;
    document.getElementById('validCountPlan').textContent = 
        `${4 - queensStatePlan.placedQueens}`;
    document.getElementById('conflictsPlan').textContent = 
        checkQueensConflictPlan();
}

function solveQueensPlan() {
    queensStatePlan.solving = true;
    queensStatePlan.board = Array(4).fill().map(() => Array(4).fill(0));
    
    let solutions = [];
    
    function isValid(row, col) {
        for (let i = 0; i < row; i++) {
            for (let j = 0; j < 4; j++) {
                if (queensStatePlan.board[i][j] === 1) {
                    if (j === col || 
                        Math.abs(i - row) === Math.abs(j - col)) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
    
    function backtrack(row) {
        if (row === 4) {
            solutions.push(JSON.parse(JSON.stringify(queensStatePlan.board)));
            return;
        }
        
        for (let col = 0; col < 4; col++) {
            if (isValid(row, col)) {
                queensStatePlan.board[row][col] = 1;
                backtrack(row + 1);
                queensStatePlan.board[row][col] = 0;
            }
        }
    }
    
    backtrack(0);
    
    if (solutions.length > 0) {
        queensStatePlan.board = solutions[0];
        queensStatePlan.placedQueens = 4;
        initQueensBoardPlan();
        alert(`✅ Găsit! Exista ${solutions.length} soluții pentru 4-Queens!`);
    }
    
    queensStatePlan.solving = false;
}

function resetQueensPlan() {
    queensStatePlan = {
        board: Array(4).fill().map(() => Array(4).fill(0)),
        placedQueens: 0,
        conflicts: 0,
        solving: false
    };
    initQueensBoardPlan();
}

// ==================== GAME 1: SOARECE1 ====================
const GRID_SIZE = 8;
let game1State = {
    grid: [],
    mousePos: [0, 0],
    cheesePos: [7, 7],
    solution: [],
    distance: 0
};

function initGame1() {
    game1State.grid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0));
    game1State.mousePos = [0, 0];
    game1State.cheesePos = [7, 7];
    renderGame1();
}

function renderGame1() {
    const board = document.getElementById('gameBoard1');
    
    // Clear only if needed
    if (board.children.length === 0) {
        for (let i = 0; i < GRID_SIZE; i++) {
            for (let j = 0; j < GRID_SIZE; j++) {
                const cell = document.createElement('div');
                cell.id = `cell-${i}-${j}`;
                cell.className = 'cell';
                cell.onclick = () => toggleWall(i, j);
                board.appendChild(cell);
            }
        }
    }
    
    // Update only changed cells
    for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
            const cell = document.getElementById(`cell-${i}-${j}`);
            cell.textContent = '';
            cell.className = 'cell';
            
            if (game1State.grid[i][j] === 1) {
                cell.classList.add('wall');
                cell.textContent = '🧱';
            } else if (i === game1State.mousePos[0] && j === game1State.mousePos[1]) {
                cell.textContent = '🐭';
            } else if (i === game1State.cheesePos[0] && j === game1State.cheesePos[1]) {
                cell.classList.add('cheese');
                cell.textContent = '🧀';
            } else if (game1State.solution.some(p => p[0] === i && p[1] === j)) {
                cell.classList.add('path');
                cell.textContent = '✨';
            }
        }
    }
    
    document.getElementById('mousePos1').textContent = `${game1State.mousePos[0]},${game1State.mousePos[1]}`;
    document.getElementById('cheesePos1').textContent = `${game1State.cheesePos[0]},${game1State.cheesePos[1]}`;
}

function toggleWall(i, j) {
    if ((i === game1State.mousePos[0] && j === game1State.mousePos[1]) ||
        (i === game1State.cheesePos[0] && j === game1State.cheesePos[1])) {
        return;
    }
    game1State.grid[i][j] = game1State.grid[i][j] === 1 ? 0 : 1;
    renderGame1();
}

function bfs() {
    const queue = [[game1State.mousePos[0], game1State.mousePos[1], []]];
    const visited = new Set();
    const key = (x, y) => `${x},${y}`;
    visited.add(key(game1State.mousePos[0], game1State.mousePos[1]));
    
    const directions = [[0,1], [1,0], [0,-1], [-1,0]];
    
    while (queue.length > 0) {
        const [x, y, path] = queue.shift();
        
        if (x === game1State.cheesePos[0] && y === game1State.cheesePos[1]) {
            return path;
        }
        
        for (const [dx, dy] of directions) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < GRID_SIZE && ny >= 0 && ny < GRID_SIZE && 
                !visited.has(key(nx, ny)) && game1State.grid[nx][ny] === 0) {
                visited.add(key(nx, ny));
                queue.push([nx, ny, [...path, [nx, ny]]]);
            }
        }
    }
    return null;
}

function showSolution1() {
    game1State.solution = bfs();
    if (game1State.solution) {
        game1State.distance = game1State.solution.length;
        document.getElementById('gameStatus1').innerHTML = 
            `✅ Cale găsită! Lungime: ${game1State.distance} pași`;
        document.getElementById('gameStatus1').style.color = '#00ff00';
    } else {
        document.getElementById('gameStatus1').innerHTML = 
            `❌ Nu există cale! Schimbă pereții.`;
        document.getElementById('gameStatus1').style.color = '#ff0000';
    }
    document.getElementById('distance1').textContent = game1State.distance;
    renderGame1();
}

function resetGame1() {
    initGame1();
    document.getElementById('gameStatus1').innerHTML = 'Joc resetat!';
    document.getElementById('gameStatus1').style.color = '#00d4ff';
    document.getElementById('distance1').textContent = '0';
    game1State.solution = [];
}

// ==================== GAME 2: PALINDROM ====================
let palindromeState = {
    word: ''
};

function checkPalindrome(word) {
    const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
    const reversed = clean.split('').reverse().join('');
    return clean === reversed;
}

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('palindromeInput');
    if (input) {
        input.addEventListener('input', (e) => {
            palindromeState.word = e.target.value;
            updatePalindromeDisplay();
        });
    }
});

function updatePalindromeDisplay() {
    const word = palindromeState.word;
    document.getElementById('wordLength').textContent = word.length;
    
    if (word.length === 0) {
        document.getElementById('palindromeResult').innerHTML = 'Așteaptă input...';
        document.getElementById('palindromeStatus').textContent = '-';
        return;
    }
    
    const isPalin = checkPalindrome(word);
    const status = isPalin ? '✅ PALINDROM!' : '❌ NU este palindrom';
    const color = isPalin ? '#00ff00' : '#ff6b6b';
    
    document.getElementById('palindromeResult').innerHTML = status;
    document.getElementById('palindromeResult').style.color = color;
    document.getElementById('palindromeStatus').textContent = isPalin ? 'Palindrom' : 'Normal';
    document.getElementById('palindromeStatus').style.color = color;
}

function resetPalindrome() {
    document.getElementById('palindromeInput').value = '';
    palindromeState.word = '';
    updatePalindromeDisplay();
}

function showPalindromeExamples() {
    const examples = [
        '🔍 Exemple de palindroame:',
        '• radar',
        '• ana',
        '• civic',
        '• level',
        '• racecar',
        '• A man a plan a canal Panama'
    ];
    alert(examples.join('\n'));
}

// ==================== MAZE GAMES ====================
const GRID_SIZE_MAZE = 8;
let mazePlanState = {
    grid: Array(GRID_SIZE_MAZE).fill(null).map(() => Array(GRID_SIZE_MAZE).fill(0)),
    startPos: [0, 0],
    goalPos: [7, 7],
    solution: [],
    distance: 0
};

function renderMazePlan() {
    const board = document.getElementById('mazeBoard');
    if (!board) return;
    
    // Create board once
    if (board.children.length === 0) {
        for (let i = 0; i < GRID_SIZE_MAZE; i++) {
            for (let j = 0; j < GRID_SIZE_MAZE; j++) {
                const cell = document.createElement('div');
                cell.id = `maze-cell-${i}-${j}`;
                cell.className = 'cell';
                cell.onclick = () => toggleMazePlan(i, j);
                board.appendChild(cell);
            }
        }
    }
    
    // Update cells
    for (let i = 0; i < GRID_SIZE_MAZE; i++) {
        for (let j = 0; j < GRID_SIZE_MAZE; j++) {
            const cell = document.getElementById(`maze-cell-${i}-${j}`);
            cell.textContent = '';
            cell.className = 'cell';
            
            if (mazePlanState.grid[i][j] === 1) {
                cell.classList.add('wall');
                cell.textContent = '🧱';
            } else if (i === mazePlanState.startPos[0] && j === mazePlanState.startPos[1]) {
                cell.textContent = '🐭';
            } else if (i === mazePlanState.goalPos[0] && j === mazePlanState.goalPos[1]) {
                cell.classList.add('cheese');
                cell.textContent = '🧀';
            } else if (mazePlanState.solution.some(p => p[0] === i && p[1] === j)) {
                cell.classList.add('path');
                cell.textContent = '✨';
            }
        }
    }
    
    document.getElementById('mazePos').textContent = 
        `${mazePlanState.startPos[0]},${mazePlanState.startPos[1]}`;
    document.getElementById('mazeGoal').textContent = 
        `${mazePlanState.goalPos[0]},${mazePlanState.goalPos[1]}`;
    document.getElementById('mazePath').textContent = 
        mazePlanState.solution.length;
}

function toggleMazePlan(i, j) {
    if ((i === mazePlanState.startPos[0] && j === mazePlanState.startPos[1]) ||
        (i === mazePlanState.goalPos[0] && j === mazePlanState.goalPos[1])) {
        return;
    }
    mazePlanState.grid[i][j] = mazePlanState.grid[i][j] === 1 ? 0 : 1;
    renderMazePlan();
}

function bfsMazePlan() {
    const queue = [[mazePlanState.startPos[0], mazePlanState.startPos[1], []]];
    const visited = new Set();
    const key = (x, y) => `${x},${y}`;
    visited.add(key(mazePlanState.startPos[0], mazePlanState.startPos[1]));
    
    const directions = [[0,1], [1,0], [0,-1], [-1,0]];
    
    while (queue.length > 0) {
        const [x, y, path] = queue.shift();
        
        if (x === mazePlanState.goalPos[0] && y === mazePlanState.goalPos[1]) {
            return path;
        }
        
        for (const [dx, dy] of directions) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < GRID_SIZE_MAZE && ny >= 0 && ny < GRID_SIZE_MAZE && 
                !visited.has(key(nx, ny)) && mazePlanState.grid[nx][ny] === 0) {
                visited.add(key(nx, ny));
                queue.push([nx, ny, [...path, [nx, ny]]]);
            }
        }
    }
    return null;
}

function resetMazeGame() {
    mazePlanState = {
        grid: Array(GRID_SIZE_MAZE).fill(null).map(() => Array(GRID_SIZE_MAZE).fill(0)),
        startPos: [0, 0],
        goalPos: [7, 7],
        solution: [],
        distance: 0
    };
    renderMazePlan();
}

function solveMazeGame() {
    mazePlanState.solution = bfsMazePlan();
    if (mazePlanState.solution) {
        mazePlanState.distance = mazePlanState.solution.length;
    }
    renderMazePlan();
}

// ==================== PERMUTATION GAME ====================
let permState = { perms: [], count: 0, time: 0 };

function generatePermutations() {
    const start = performance.now();
    permState.perms = [];
    permState.count = 0;
    const arr = [1, 2, 3, 4];
    
    function permute(current, remaining) {
        if (remaining.length === 0) {
            permState.perms.push([...current]);
            permState.count++;
            return;
        }
        
        for (let i = 0; i < remaining.length; i++) {
            current.push(remaining[i]);
            const newRemaining = remaining.slice(0, i).concat(remaining.slice(i + 1));
            permute(current, newRemaining);
            current.pop();
        }
    }
    
    permute([], arr);
    permState.time = Math.round(performance.now() - start);
    
    const display = document.getElementById('permutationDisplay');
    display.innerHTML = permState.perms
        .map(p => `<p>[${p.join(', ')}]</p>`)
        .join('');
    
    document.getElementById('permCount').textContent = permState.perms.length;
    document.getElementById('permGenerated').textContent = permState.count;
    document.getElementById('permTime').textContent = permState.time + 'ms';
}

function resetPermutations() {
    permState = { perms: [], count: 0, time: 0 };
    document.getElementById('permutationDisplay').innerHTML = '<p>[Permutations will appear here...]</p>';
    document.getElementById('permCount').textContent = '0';
    document.getElementById('permGenerated').textContent = '0';
    document.getElementById('permTime').textContent = '0ms';
}

// ==================== COMBINATION GAME ====================
let combState = { combs: [], count: 0, time: 0 };

function generateCombinations() {
    const start = performance.now();
    combState.combs = [];
    combState.count = 0;
    const arr = [1, 2, 3, 4, 5];
    const k = 3;
    
    function combine(start, current) {
        if (current.length === k) {
            combState.combs.push([...current]);
            combState.count++;
            return;
        }
        
        for (let i = start; i < arr.length; i++) {
            current.push(arr[i]);
            combine(i + 1, current);
            current.pop();
        }
    }
    
    combine(0, []);
    combState.time = Math.round(performance.now() - start);
    
    const display = document.getElementById('combinationDisplay');
    display.innerHTML = combState.combs
        .map(c => `<p>[${c.join(', ')}]</p>`)
        .join('');
    
    document.getElementById('combCount').textContent = combState.combs.length;
    document.getElementById('combGenerated').textContent = combState.count;
    document.getElementById('combTime').textContent = combState.time + 'ms';
}

function resetCombinations() {
    combState = { combs: [], count: 0, time: 0 };
    document.getElementById('combinationDisplay').innerHTML = '<p>[Combinations will appear here...]</p>';
    document.getElementById('combCount').textContent = '0';
    document.getElementById('combGenerated').textContent = '0';
    document.getElementById('combTime').textContent = '0ms';
}

// ==================== SUBSET SUM GAME ====================
let subsetState = { subsets: [], count: 0, searched: 0, time: 0 };

function findSubsetSum() {
    const target = parseInt(document.getElementById('targetSum').value) || 10;
    const start = performance.now();
    subsetState.subsets = [];
    subsetState.count = 0;
    subsetState.searched = 0;
    
    const arr = [3, 5, 8, 2, 1];
    
    function findSubsets(index, current, currentSum) {
        subsetState.searched++;
        
        if (currentSum === target) {
            subsetState.subsets.push([...current]);
            subsetState.count++;
        }
        
        if (index >= arr.length || currentSum > target) {
            return;
        }
        
        for (let i = index; i < arr.length; i++) {
            current.push(arr[i]);
            findSubsets(i + 1, current, currentSum + arr[i]);
            current.pop();
        }
    }
    
    findSubsets(0, [], 0);
    subsetState.time = Math.round(performance.now() - start);
    
    const display = document.getElementById('subsetDisplay');
    if (subsetState.subsets.length > 0) {
        display.innerHTML = subsetState.subsets
            .map(s => `<p>[${s.join(', ')}] = ${target}</p>`)
            .join('');
    } else {
        display.innerHTML = '<p>❌ Nicio submulțime găsită pentru suma ' + target + '</p>';
    }
    
    document.getElementById('subsetCount').textContent = subsetState.count;
    document.getElementById('subsetSearched').textContent = subsetState.searched;
    document.getElementById('subsetTime').textContent = subsetState.time + 'ms';
}

function resetSubsetSum() {
    document.getElementById('targetSum').value = '10';
    subsetState = { subsets: [], count: 0, searched: 0, time: 0 };
    document.getElementById('subsetDisplay').innerHTML = '<p>[Subsets will appear here...]</p>';
    document.getElementById('subsetCount').textContent = '0';
    document.getElementById('subsetSearched').textContent = '0';
    document.getElementById('subsetTime').textContent = '0ms';
}

// ==================== ORIGINAL FUNCTIONS ====================
// Generate Stars
function generateStars() {
    const starsContainer = document.getElementById('starsBackground');
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.width = Math.random() * 2 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }

    // Add nebulas
    for (let i = 0; i < 5; i++) {
        const nebula = document.createElement('div');
        nebula.className = 'nebula';
        nebula.style.width = Math.random() * 300 + 200 + 'px';
        nebula.style.height = nebula.style.width;
        nebula.style.left = Math.random() * 100 + '%';
        nebula.style.top = Math.random() * 100 + '%';
        nebula.style.background = ['#ff006e', '#00d4ff', '#0099ff'][Math.floor(Math.random() * 3)];
        nebula.style.animationDelay = Math.random() * 20 + 's';
        starsContainer.appendChild(nebula);
    }
}

// Scroll Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.card').forEach((card, index) => {
    card.style.transitionDelay = index * 0.1 + 's';
    observer.observe(card);
});

// Mouse Move Effect on Cards
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const glow = card.querySelector('.card-glow');
        glow.style.setProperty('--mouse-x', x + 'px');
        glow.style.setProperty('--mouse-y', y + 'px');
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==================== MOUSE AND CHEESE PROBLEM ====================
const mouseCheeseProblem = {
    grid: [
        "_______",
        "_####B_",
        "____##_",
        "S##_#__",
        "_##_#_#",
        "_______"
    ],
    path: [],
    sRow: 0, sCol: 0,
    bRow: 0, bCol: 0,
    solved: false
};

function initMouseCheesBoard() {
    const container = document.getElementById('mouseCheesBoard');
    if (!container) return;
    
    // Find S and B positions
    for (let i = 0; i < mouseCheeseProblem.grid.length; i++) {
        for (let j = 0; j < mouseCheeseProblem.grid[i].length; j++) {
            if (mouseCheeseProblem.grid[i][j] === 'S') {
                mouseCheeseProblem.sRow = i;
                mouseCheeseProblem.sCol = j;
            }
            if (mouseCheeseProblem.grid[i][j] === 'B') {
                mouseCheeseProblem.bRow = i;
                mouseCheeseProblem.bCol = j;
            }
        }
    }
}

function solveMouceChees() {
    initMouseCheesBoard();
    const container = document.getElementById('mouseCheesBoard');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Initialize path matrix
    mouseCheeseProblem.path = Array(6).fill(null).map(() => Array(7).fill(0));
    mouseCheeseProblem.solved = false;
    
    // Solve using DFS backtracking
    dfsMouseCheese(mouseCheeseProblem.sRow, mouseCheeseProblem.sCol, 1);
    
    // Display result
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 7; j++) {
            const cell = document.createElement('div');
            const char = mouseCheeseProblem.grid[i][j];
            const pathVal = mouseCheeseProblem.path[i][j];
            
            if (char === '#') {
                cell.style.background = '#000';
                cell.style.color = '#888';
                cell.textContent = '#';
            } else if (char === 'S') {
                cell.style.background = mouseCheeseProblem.solved ? 'rgba(100,200,100,0.7)' : 'rgba(0,255,0,0.3)';
                cell.style.color = '#00ff00';
                cell.textContent = pathVal || 'S';
            } else if (char === 'B') {
                cell.style.background = mouseCheeseProblem.solved ? 'rgba(255,200,0,0.7)' : 'rgba(255,200,0,0.3)';
                cell.style.color = '#ffcc00';
                cell.textContent = pathVal || 'B';
            } else {
                cell.style.background = pathVal > 0 ? 'rgba(0,255,0,0.2)' : 'rgba(0,255,0,0.05)';
                cell.style.color = pathVal > 0 ? '#00ff00' : 'rgba(0,255,0,0.4)';
                cell.textContent = pathVal || '·';
            }
            
            cell.style.width = '40px';
            cell.style.height = '40px';
            cell.style.display = 'flex';
            cell.style.alignItems = 'center';
            cell.style.justifyContent = 'center';
            cell.style.borderRadius = '3px';
            cell.style.fontSize = '12px';
            cell.style.fontFamily = 'monospace';
            cell.style.border = '1px solid rgba(0,255,0,0.2)';
            
            container.appendChild(cell);
        }
    }
    
    // Update status
    document.getElementById('mouseState').textContent = mouseCheeseProblem.solved ? 'Cale găsită! ✓' : 'Nu există cale ✗';
    document.getElementById('pathFound').textContent = mouseCheeseProblem.solved ? 'DA' : 'NU';
}

function dfsMouseCheese(r, c, step) {
    // Check bounds
    if (r < 0 || r >= 6 || c < 0 || c >= 7) return false;
    
    // Check obstacle
    if (mouseCheeseProblem.grid[r][c] === '#') return false;
    
    // Check already visited
    if (mouseCheeseProblem.path[r][c] !== 0) return false;
    
    // Mark current cell
    mouseCheeseProblem.path[r][c] = step;
    
    // Check if reached cheese
    if (r === mouseCheeseProblem.bRow && c === mouseCheeseProblem.bCol) {
        mouseCheeseProblem.solved = true;
        return true;
    }
    
    // Try all 4 directions: up, down, left, right
    const dr = [-1, 1, 0, 0];
    const dc = [0, 0, -1, 1];
    
    for (let i = 0; i < 4; i++) {
        const nr = r + dr[i];
        const nc = c + dc[i];
        
        if (dfsMouseCheese(nr, nc, step + 1)) {
            return true;
        }
    }
    
    // Backtrack
    mouseCheeseProblem.path[r][c] = 0;
    return false;
}

function resetMouseCheese() {
    mouseCheeseProblem.solved = false;
    mouseCheeseProblem.path = Array(6).fill(null).map(() => Array(7).fill(0));
    
    const container = document.getElementById('mouseCheesBoard');
    if (container) {
        container.innerHTML = '';
        // Display initial grid
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 7; j++) {
                const cell = document.createElement('div');
                const char = mouseCheeseProblem.grid[i][j];
                
                if (char === '#') {
                    cell.style.background = '#000';
                    cell.style.color = '#888';
                    cell.textContent = '#';
                } else if (char === 'S') {
                    cell.style.background = 'rgba(0,255,0,0.3)';
                    cell.style.color = '#00ff00';
                    cell.textContent = 'S';
                } else if (char === 'B') {
                    cell.style.background = 'rgba(255,200,0,0.3)';
                    cell.style.color = '#ffcc00';
                    cell.textContent = 'B';
                } else {
                    cell.style.background = 'rgba(0,255,0,0.05)';
                    cell.style.color = 'rgba(0,255,0,0.4)';
                    cell.textContent = '·';
                }
                
                cell.style.width = '40px';
                cell.style.height = '40px';
                cell.style.display = 'flex';
                cell.style.alignItems = 'center';
                cell.style.justifyContent = 'center';
                cell.style.borderRadius = '3px';
                cell.style.fontSize = '12px';
                cell.style.fontFamily = 'monospace';
                cell.style.border = '1px solid rgba(0,255,0,0.2)';
                
                container.appendChild(cell);
            }
        }
    }
    
    document.getElementById('mouseState').textContent = 'Gata pentru rezolvare';
    document.getElementById('pathFound').textContent = 'Nu';
    document.getElementById('currentStep').textContent = '0';
}

// ==================== SEQUENCES WITH LIMITED DIFFERENCE ====================
const sequenceProblem = {
    n: 5,
    m: 3,
    sequences: [],
    startTime: 0
};

function generateSequences() {
    const n = parseInt(document.getElementById('seqN').value);
    const m = parseInt(document.getElementById('seqM').value);
    
    if (isNaN(n) || isNaN(m) || n < 1 || m < 1 || m > n) {
        alert('Parametri invalizi! Trebuie 1 ≤ m ≤ n ≤ 15');
        return;
    }
    
    sequenceProblem.n = n;
    sequenceProblem.m = m;
    sequenceProblem.sequences = [];
    sequenceProblem.startTime = Date.now();
    
    // Generate all valid sequences
    generateSequencesRecursive([], 0, 0, n, m);
    
    const elapsed = Date.now() - sequenceProblem.startTime;
    displaySequences(elapsed);
}

function generateSequencesRecursive(current, pos, last, n, m) {
    // Base case: completed a sequence with m elements
    if (pos === m) {
        sequenceProblem.sequences.push([...current]);
        return;
    }
    
    // Try all possible values for current position
    for (let i = last + 1; i <= n; i++) {
        // Check constraint: difference <= 2
        // At position 0, any value is valid
        // Otherwise: i - current[pos-1] <= 2
        if (pos === 0 || (i - current[pos - 1] <= 2)) {
            current.push(i);
            generateSequencesRecursive(current, pos + 1, i, n, m);
            current.pop();  // backtrack
        }
    }
}

function displaySequences(elapsed) {
    const container = document.getElementById('sequenceDisplay');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (sequenceProblem.sequences.length === 0) {
        container.innerHTML = '<p style="color: rgba(0,255,0,0.6);">Nu exista șiruri valide cu acesti parametri</p>';
    } else {
        sequenceProblem.sequences.forEach((seq, idx) => {
            const line = document.createElement('p');
            line.style.margin = '4px 0';
            line.style.color = '#00ff00';
            line.textContent = `${idx + 1}. ${seq.join(' ')}`;
            container.appendChild(line);
        });
    }
    
    document.getElementById('seqCount').textContent = sequenceProblem.sequences.length;
    document.getElementById('seqGenerated').textContent = sequenceProblem.sequences.length;
    document.getElementById('seqTime').textContent = elapsed + 'ms';
}

function resetSequences() {
    sequenceProblem.sequences = [];
    const container = document.getElementById('sequenceDisplay');
    if (container) {
        container.innerHTML = '<p>[Șirurile vor apărea aici...]</p>';
    }
    document.getElementById('seqCount').textContent = '0';
    document.getElementById('seqGenerated').textContent = '0';
    document.getElementById('seqTime').textContent = '0ms';
}

// Initialize
window.addEventListener('load', () => {
    generateStars();
    initGame1();
    initQueensBoard();
    initQueensBoardPlan();
    renderMazePlan();
    initMouseCheesBoard();
    resetMouseCheese();
    resetSequences();
});
