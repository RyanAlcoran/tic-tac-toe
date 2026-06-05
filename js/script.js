// 
const gameboard = (() => {
    let board = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];
    
    // 
    const setPiece = (player, row, column) => {
        board[row][column] = player;
    } 

    const getBoard = () => board;

    return { setPiece, getBoard };
})();

console.table(gameboard.getBoard());