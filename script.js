// 블록 퍼즐 게임 스크립트

// 점수
let score = 0;
const scoreElement = document.getElementById('score');

// 보드 초기화
const board = Array(10).fill().map(() => Array(10).fill(0));
const boardElement = document.getElementById('board');

// 셀 생성
for (let i = 0; i < 100; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    boardElement.appendChild(cell);
}

const cells = document.querySelectorAll('.cell');

// 셀에 드래그 오버 이벤트 추가
cells.forEach(cell => {
    cell.addEventListener('dragover', (e) => {
        e.preventDefault();
    });
    cell.addEventListener('drop', (e) => {
        e.preventDefault();
        const cellIndex = Array.from(cells).indexOf(cell);
        const row = Math.floor(cellIndex / 10);
        const col = cellIndex % 10;
        if (canPlaceBlock(row, col, draggedShape)) {
            placeBlock(row, col, draggedShape);
            draggedBlock.remove();
            draggedBlock = null;
            draggedShape = null;
            const blockSize = draggedShape.flat().filter(cell => cell === 1).length;
            const clearedLines = checkLines();
            score += blockSize + clearedLines;
            updateScore();
            generateRandomBlocks();
            if (checkGameOver()) {
                document.getElementById('game-over').style.display = 'flex';
            }
        }
    });
});

// 블록 모양 정의 (예시)
const BLOCK_SHAPES = {
    square: [[1, 1], [1, 1]],
    line: [[1], [1], [1], [1]],
    lShape: [[1, 0], [1, 0], [1, 1]]
};

// 라인 클리어 함수
function checkLines() {
    let clearedLines = 0;
    // 가로 줄 검사
    for (let row = 0; row < 10; row++) {
        if (board[row].every(cell => cell === 1)) {
            clearRow(row);
            clearedLines++;
        }
    }
    // 세로 줄 검사
    for (let col = 0; col < 10; col++) {
        if (board.every(row => row[col] === 1)) {
            clearCol(col);
            clearedLines++;
        }
    }
    return clearedLines;
}

// 행 클리어
function clearRow(row) {
    for (let c = 0; c < 10; c++) {
        board[row][c] = 0;
        cells[row * 10 + c].classList.remove('filled');
    }
}

// 열 클리어
function clearCol(col) {
    for (let r = 0; r < 10; r++) {
        board[r][col] = 0;
        cells[r * 10 + col].classList.remove('filled');
    }
}

// 드래그 관련 변수
let draggedBlock = null;
let draggedShape = null;
let ghostCells = [];
let draggedSlot = null;
let dropped = false;

// 블록 생성 함수 (수정)
function createBlock(shape) {
    const block = document.createElement('div');
    block.classList.add('block');
    block.draggable = true;
    block.dataset.shape = JSON.stringify(shape);
    block.addEventListener('dragstart', (e) => {
        draggedBlock = block;
        draggedShape = shape;
        draggedSlot = block.parentElement;
        dropped = false;
        // 블록을 absolute로 이동
        block.style.position = 'absolute';
        block.style.zIndex = '1000';
        block.style.left = (e.clientX - block.offsetWidth / 2) + 'px';
        block.style.top = (e.clientY - block.offsetHeight / 2) + 'px';
        document.body.appendChild(block);
    });
    block.addEventListener('drag', (e) => {
        block.style.pointerEvents = 'none'; // drag 중 이벤트 통과
        if (e.clientX && e.clientY) {
            block.style.left = (e.clientX - block.offsetWidth / 2) + 'px';
            block.style.top = (e.clientY - block.offsetHeight / 2) + 'px';
        }
    });
    block.addEventListener('dragend', (e) => {
        block.style.position = '';
        block.style.zIndex = '';
        block.style.pointerEvents = ''; // 복원
        if (!dropped) {
            // drop 실패 시 슬롯으로 돌아감
            draggedSlot.appendChild(block);
        }
        draggedBlock = null;
        draggedShape = null;
        draggedSlot = null;
    });
    shape.forEach(row => {
        row.forEach(cell => {
            const blockCell = document.createElement('div');
            blockCell.classList.add('block-cell');
            if (cell) blockCell.style.backgroundColor = '#2196F3';
            else blockCell.style.backgroundColor = 'transparent';
            block.appendChild(blockCell);
        });
    });
    return block;
}

// 초기 블록 생성 (랜덤)
function generateRandomBlocks() {
    const shapes = Object.values(BLOCK_SHAPES);
    const slots = [document.getElementById('slot1'), document.getElementById('slot2'), document.getElementById('slot3')];
    slots.forEach(slot => {
        slot.innerHTML = ''; // 기존 블록 제거
        const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
        slot.appendChild(createBlock(randomShape));
    });
}

generateRandomBlocks();

// 점수 업데이트
function updateScore() {
    scoreElement.textContent = score;
}

// 게임 오버 체크
function checkGameOver() {
    const slots = [document.getElementById('slot1'), document.getElementById('slot2'), document.getElementById('slot3')];
    for (let slot of slots) {
        const block = slot.querySelector('.block');
        if (block) {
            const shape = JSON.parse(block.dataset.shape);
            for (let row = 0; row < 10; row++) {
                for (let col = 0; col < 10; col++) {
                    if (canPlaceBlock(row, col, shape)) {
                        return false;
                    }
                }
            }
        }
    }
    return true;
}

// 재시작
document.getElementById('restart-btn').addEventListener('click', () => {
    // 보드 초기화
    board.forEach(row => row.fill(0));
    cells.forEach(cell => cell.classList.remove('filled'));
    score = 0;
    updateScore();
    generateRandomBlocks();
    document.getElementById('game-over').style.display = 'none';
});