import { MentorProfile } from "./MentorProfile.jsx";
import { PlayerStats } from "./PlayerStats.jsx";

export function TopBar({ balance, progressLabel }) {
  return (
    <header className="top-bar">
      <MentorProfile />
      <PlayerStats balance={balance} progressLabel={progressLabel} />
    </header>
  );
}
