import { useBingoGame } from './hooks/useBingoGame';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { BingoModal } from './components/BingoModal';

function App() {
  const {
    gameState,
    board,
    winningLine,
    winningSquareIds,
    showBingoModal,
    elapsedMinutes,
    gameMode,
    startGame,
    handleSquareClick,
    resetGame,
    dismissModal,
  } = useBingoGame();

  if (gameState === 'start') {
    return <StartScreen onStart={startGame} />;
  }

  return (
    <>
      <GameScreen
        board={board}
        winningSquareIds={winningSquareIds}
        hasBingo={gameState === 'bingo'}
        gameMode={gameMode}
        onSquareClick={handleSquareClick}
        onReset={resetGame}
      />
      {showBingoModal && (
        <BingoModal
          onDismiss={dismissModal}
          onNewGame={resetGame}
          winningLine={winningLine}
          elapsedMinutes={elapsedMinutes}
        />
      )}
    </>
  );
}

export default App;
