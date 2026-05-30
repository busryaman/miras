export function BottomControls({ isFirstQuestion, onPreviousQuestion }) {
  return (
    <nav className="bottom-controls" aria-label="Alt kontroller">
      <button
        className="control-button"
        type="button"
        disabled={isFirstQuestion}
        onClick={onPreviousQuestion}
      >
        Geri
      </button>
      <button className="control-button" type="button">
        Ayarlar
      </button>
    </nav>
  );
}
