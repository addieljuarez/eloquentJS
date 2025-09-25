function chessBoard (_size) {
  let board = ''

  for (let i = 0; i <= _size; i++) {
    for (let j = 0; j <= _size; j++) {
      if ((i + j) % 2 === 0) {
        board += ' '
      } else {
        board += '#'
      }
    }
    board += '\n'
  }
  console.log(board)
}

chessBoard(8)
