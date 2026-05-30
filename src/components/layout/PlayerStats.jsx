export function PlayerStats({ balance, progressLabel }) {
  return (
    <section className="player-stats" aria-label="Oyuncu istatistikleri">
      <div>
        <span>Sermaye</span>
        <strong>{balance.toLocaleString("tr-TR")} TL</strong>
      </div>
      <div>
        <span>Soru</span>
        <strong>{progressLabel}</strong>
      </div>
    </section>
  );
}
