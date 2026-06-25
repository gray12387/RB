const GRID_SIZE = 8;

export default function ChessboardGrid() {
  const squares = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const isDark = (row + col) % 2 === 1;
      const delay = (row + col) * 0.08;
      squares.push(
        <div
          key={`${row}-${col}`}
          className={`aspect-square transition-colors duration-300 hover:bg-[rgba(201,169,110,0.08)] ${
            isDark ? 'bg-square-dark' : 'bg-square-light'
          }`}
          style={{
            animationDelay: `${delay}s`,
          }}
        />
      );
    }
  }

  return (
    <div
      className="absolute inset-0 z-[5] opacity-40"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
        gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
      }}
    >
      {squares}
    </div>
  );
}
