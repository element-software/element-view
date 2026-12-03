import {
  Bell,
  Car,
  ChevronLeft,
  Grid2X2,
  Home,
  Play,
  UserRound,
} from "lucide-react";

function CameraScene({
  variant,
}: {
  variant: "drive" | "garden" | "door" | "side";
}) {
  const colours = {
    drive: ["#2a1f3f", "#161525", "#a78bfa"],
    garden: ["#18352f", "#131c22", "#6ee7b7"],
    door: ["#3a2924", "#171419", "#fbbf24"],
    side: ["#182b3a", "#11151d", "#7dd3fc"],
  }[variant];
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full"
      preserveAspectRatio="none"
      viewBox="0 0 180 108"
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor={colours[0]} />
          <stop offset="1" stopColor={colours[1]} />
        </linearGradient>
      </defs>
      <rect fill={`url(#sky-${variant})`} height="108" width="180" />
      <circle cx="146" cy="25" fill={colours[2]} opacity=".22" r="18" />
      <path
        d="M0 72 45 42l42 28 25-18 68 34v22H0V72Z"
        fill="#0b0c12"
        opacity=".88"
      />
      <path
        d="M45 42v43h68V56L87 70 45 42Z"
        fill="#171820"
        stroke="#ffffff"
        strokeOpacity=".12"
      />
      <rect fill="#0a0b10" height="22" width="29" x="56" y="63" />
      <path
        d="M0 89h180"
        stroke="#ffffff"
        strokeDasharray="6 7"
        strokeOpacity=".18"
      />
      {variant === "drive" ? (
        <g transform="translate(119 69)">
          <path d="m3 12 5-8h25l8 8v9H3v-9Z" fill="#8B5CF6" opacity=".62" />
          <circle cx="12" cy="21" r="4" fill="#09090B" />
          <circle cx="33" cy="21" r="4" fill="#09090B" />
        </g>
      ) : null}
      {variant === "door" ? (
        <g
          transform="translate(112 51)"
          fill="none"
          stroke="#C4B5FD"
          strokeWidth="1.5"
        >
          <circle cx="9" cy="7" r="5" />
          <path d="M1 24c1-7 4-10 8-10s7 3 8 10" />
        </g>
      ) : null}
      <circle cx="16" cy="16" fill="#ef4444" r="2.5" />
      <text
        fill="#fff"
        fontFamily="sans-serif"
        fontSize="7"
        opacity=".65"
        x="24"
        y="18"
      >
        LIVE
      </text>
    </svg>
  );
}

function CameraTile({
  name,
  variant,
}: {
  name: string;
  variant: "drive" | "garden" | "door" | "side";
}) {
  return (
    <div className="camera-tile">
      <CameraScene variant={variant} />
      <span>{name}</span>
    </div>
  );
}

function Phone({ mode }: { mode: "grid" | "timeline" }) {
  return (
    <div className={`phone phone-${mode}`}>
      <div className="phone-speaker" />
      <div className="phone-screen">
        <div className="app-bar">
          {mode === "timeline" ? (
            <ChevronLeft className="h-3.5 w-3.5" />
          ) : (
            <Home className="h-3.5 w-3.5" />
          )}
          <span>{mode === "grid" ? "Home" : "Front drive"}</span>
          {mode === "grid" ? (
            <Bell className="h-3.5 w-3.5" />
          ) : (
            <span className="live-dot">Live</span>
          )}
        </div>
        {mode === "grid" ? (
          <>
            <div className="camera-grid">
              <CameraTile name="Front drive" variant="drive" />
              <CameraTile name="Garden" variant="garden" />
              <CameraTile name="Front door" variant="door" />
              <CameraTile name="Side gate" variant="side" />
            </div>
            <div className="event-list">
              <p>Recent activity</p>
              <div>
                <UserRound className="h-3 w-3 text-violet-300" />
                <span>Person · Front door</span>
                <small>08:42</small>
              </div>
              <div>
                <Car className="h-3 w-3 text-sky-300" />
                <span>Vehicle · Front drive</span>
                <small>08:17</small>
              </div>
            </div>
            <div className="app-tabs">
              <Home className="h-3.5 w-3.5 text-violet-300" />
              <Grid2X2 className="h-3.5 w-3.5" />
              <Play className="h-3.5 w-3.5" />
            </div>
          </>
        ) : (
          <>
            <div className="playback-view">
              <CameraScene variant="drive" />
              <button aria-label="Play illustrative recording" type="button">
                <Play className="h-4 w-4 fill-white" />
              </button>
            </div>
            <div className="playback-date">
              <strong>Today</strong>
              <span>08:42:16</span>
            </div>
            <div className="timeline">
              <div className="timeline-hours">
                <span>08:30</span>
                <span>08:45</span>
                <span>09:00</span>
              </div>
              <div className="timeline-track">
                <i />
                <b />
                <em />
              </div>
              <div className="playhead" />
            </div>
            <div className="detection-card">
              <span className="detection-thumb">
                <CameraScene variant="door" />
              </span>
              <span>
                <strong>Person detected</strong>
                <small>Front door · 08:42</small>
              </span>
            </div>
            <div className="export-button">Export clip</div>
          </>
        )}
      </div>
    </div>
  );
}

export function AppMockup() {
  return (
    <figure className="app-mockup">
      <div className="mockup-orbit orbit-one" aria-hidden="true" />
      <div className="mockup-orbit orbit-two" aria-hidden="true" />
      <Phone mode="grid" />
      <Phone mode="timeline" />
      <figcaption>
        Illustrative interface concept — application not yet released
      </figcaption>
    </figure>
  );
}
