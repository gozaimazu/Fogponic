import { useEffect, useState } from "react";

type Tab = "telemetry" | "tracker" | "vision";
type Notify = (message: string) => void;
type DialogRequest = (title: string, message: string) => void;
type IconName =
  | "activity"
  | "arrowUp"
  | "beaker"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "droplet"
  | "edit"
  | "external"
  | "flower"
  | "image"
  | "leaf"
  | "lightning"
  | "menu"
  | "more"
  | "pump"
  | "refresh"
  | "save"
  | "settings"
  | "sparkles"
  | "thermometer"
  | "upload"
  | "user"
  | "warning"
  | "waves"
  | "wifi"
  | "x";

const iconPaths: Record<IconName, React.ReactNode> = {
  activity: (
    <>
      <path d="M3 12h4l2.5-7 4 14 2.5-7H21" />
    </>
  ),
  arrowUp: (
    <>
      <path d="m18 15-6-6-6 6" />
    </>
  ),
  beaker: (
    <>
      <path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
      <path d="M7.5 15h9" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  check: (
    <>
      <path d="m5 12 4 4L19 6" />
    </>
  ),
  chevron: (
    <>
      <path d="m9 18 6-6-6-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  droplet: (
    <>
      <path d="M12 2S5.5 9.2 5.5 14.2a6.5 6.5 0 0 0 13 0C18.5 9.2 12 2 12 2Z" />
      <path d="M9 16c.7 1.3 1.8 2 3.2 2" />
    </>
  ),
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="m16.5 3.5 4 4L8 20H4v-4Z" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 13v7H4V6h7" />
    </>
  ),
  flower: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M12 10c-3-1-4-3-3-5 2-1 4 0 5 3 1-3 3-4 5-3 1 2 0 4-3 5 3 1 4 3 3 5-2 1-4 0-5-3-1 3-3 4-5 3-1-2 0-4 3-5" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-5-5L5 20" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4C12 4 5 7 5 14c0 3 2 5 5 5 7 0 10-7 10-15Z" />
      <path d="M4 21c2-6 7-10 13-13" />
    </>
  ),
  lightning: (
    <>
      <path d="m13 2-9 12h7l-1 8 9-12h-7Z" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  pump: (
    <>
      <path d="M5 8h11v10H5zM8 5h5v3M16 11h3l2 2v5h-5M3 11h2" />
      <circle cx="8" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 7v5h-5M4 17v-5h5" />
      <path d="M6.1 8A7 7 0 0 1 18 6l2 6M17.9 16A7 7 0 0 1 6 18l-2-6" />
    </>
  ),
  save: (
    <>
      <path d="M5 3h12l3 3v15H4V3Z" />
      <path d="M8 3v6h8V3M8 21v-7h8v7" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2ZM5 14l.8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8ZM19 14l.7 1.3L21 16l-1.3.7L19 18l-.7-1.3L17 16l1.3-.7Z" />
    </>
  ),
  thermometer: (
    <>
      <path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z" />
      <path d="M12 8v8" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V4m0 0L7 9m5-5 5 5" />
      <path d="M5 15v5h14v-5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  warning: (
    <>
      <path d="M12 3 2.8 20h18.4Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  waves: (
    <>
      <path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
    </>
  ),
  wifi: (
    <>
      <path d="M4 9a12 12 0 0 1 16 0M7 12a8 8 0 0 1 10 0M10 15a4 4 0 0 1 4 0" />
      <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  x: (
    <>
      <path d="m7 7 10 10M17 7 7 17" />
    </>
  ),
};

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Toggle({
  on,
  setOn,
  label,
}: {
  on: boolean;
  setOn: (value: boolean) => void;
  label: string;
}) {
  return (
    <button
      className={`toggle ${on ? "toggle-on" : ""}`}
      onClick={() => setOn(!on)}
      aria-label={label}
      aria-pressed={on}
    >
      <span />
    </button>
  );
}

const tabs: { id: Tab; label: string }[] = [
  { id: "telemetry", label: "Live Telemetry & Controls" },
  { id: "tracker", label: "Plant Measurement Tracker" },
  { id: "vision", label: "Plant Image Preview" },
];

const plants = [
  ["P21", "18.4", "+0.6", "11", "+1", "8.2", "16.4", "2", "1", "5", "No", "New flower bud visible"],
  ["P22", "17.8", "+0.4", "10", "0", "7.9", "15.8", "1", "0", "4", "No", "Healthy leaf color"],
  ["P23", "19.2", "+0.7", "12", "+1", "8.6", "17.1", "2", "1", "5", "No", "Strong crown growth"],
  ["P24", "16.9", "+0.3", "9", "0", "7.4", "15.2", "1", "0", "4", "No", "Slight leaf curling"],
  ["P25", "18.7", "+0.5", "11", "+1", "8.1", "16.7", "3", "1", "5", "No", "Fruit setting well"],
  [
    "P26",
    "17.2",
    "+0.2",
    "9",
    "0",
    "7.6",
    "15.5",
    "1",
    "0",
    "3",
    "Yes",
    "Small spots on lower leaf",
  ],
  ["P27", "19.6", "+0.8", "13", "+2", "8.9", "17.5", "3", "2", "5", "No", "Highest growth today"],
  ["P28", "18.1", "+0.4", "10", "+1", "8.0", "16.1", "2", "1", "4", "No", "Normal development"],
  ["P29", "17.6", "+0.3", "10", "0", "7.8", "15.9", "1", "0", "4", "No", "No visible stress"],
  ["P30", "18.9", "+0.6", "12", "+1", "8.4", "16.9", "2", "1", "5", "No", "New leaves emerging"],
];

function Header({
  tab,
  setTab,
  openDialog,
}: {
  tab: Tab;
  setTab: (tab: Tab) => void;
  openDialog: DialogRequest;
}) {
  return (
    <header className="header" data-layer="Header/Nav">
      <div className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <Icon name="leaf" size={22} />
          </div>
          <div>
            <div className="brand-name">
              Fogra<span>Berry</span>
            </div>
            <div className="brand-sub">IoT Cultivation System</div>
          </div>
        </div>
        <div className="system-right">
          <div className="connected">
            <span className="pulse-dot" />
            <span>
              <b>Demo mode</b>
              <small>No hardware connected</small>
            </span>
          </div>
          <button
            className="icon-button"
            aria-label="System settings"
            onClick={() =>
              openDialog(
                "Dashboard settings",
                "This is a browser-only demo. To connect an ESP32, the dashboard needs a reachable API endpoint and matching firmware integration.",
              )
            }
          >
            <Icon name="settings" />
          </button>
          <button
            className="avatar"
            aria-label="Open profile"
            onClick={() => openDialog("Demo profile", "Signed in locally as Alex Dela Cruz. This demo does not use an account or send profile data to a server.")}
          >
            AD
          </button>
        </div>
      </div>
      <div className="nav-wrap">
        <nav className="nav-tabs" aria-label="Dashboard sections">
          {tabs.map((item) => (
            <button
              key={item.id}
              className={tab === item.id ? "active" : ""}
              onClick={() => setTab(item.id)}
              data-layer="Header/Nav/TabItem"
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="nav-status">
          <span className="live-dot" />
          DEMO <span className="divider" /> Day 34 of 60
        </div>
      </div>
    </header>
  );
}

function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">
          <span />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function Gauge() {
  return (
    <div className="gauge">
      <svg viewBox="0 0 120 66" aria-label="UV gauge at moderate level">
        <path d="M10 58a50 50 0 0 1 100 0" pathLength="100" className="gauge-track" />
        <path d="M10 58a50 50 0 0 1 100 0" pathLength="100" className="gauge-fill" />
        <line x1="60" y1="58" x2="85" y2="31" />
        <circle cx="60" cy="58" r="5" />
      </svg>
      <div className="gauge-labels">
        <span>0</span>
        <b>Moderate</b>
        <span>15+</span>
      </div>
    </div>
  );
}

function SensorCard({
  icon,
  tone,
  title,
  meta,
  children,
  footer,
  layer,
  onMore,
}: {
  icon: IconName;
  tone: string;
  title: string;
  meta: string;
  children: React.ReactNode;
  footer: React.ReactNode;
  layer?: string;
  onMore: () => void;
}) {
  return (
    <article className="card sensor-card" data-layer={layer}>
      <div className="card-top">
        <div className={`card-icon ${tone}`}>
          <Icon name={icon} />
        </div>
        <button className="more-button" aria-label={`More options for ${title}`} onClick={onMore}>
          <Icon name="more" />
        </button>
      </div>
      <div className="sensor-title">{title}</div>
      <div className="sensor-meta">{meta}</div>
      {children}
      <div className="sensor-footer">{footer}</div>
    </article>
  );
}

function Telemetry({ notify, openDialog }: { notify: Notify; openDialog: DialogRequest }) {
  const [autoMode, setAutoMode] = useState(true);
  const [uvOn, setUvOn] = useState(true);
  const [mistOne, setMistOne] = useState(true);
  const [mistTwo, setMistTwo] = useState(false);
  const [transfer, setTransfer] = useState(false);
  const [refreshTime, setRefreshTime] = useState("Updated just now");
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);
  const [runMinutes, setRunMinutes] = useState("5");
  const [restMinutes, setRestMinutes] = useState("3");
  const [uvSchedule, setUvSchedule] = useState("08:00");
  const [uvDuration, setUvDuration] = useState("30");
  const [uvEditing, setUvEditing] = useState(false);

  const refreshDemoData = () => {
    setRefreshTime(`Updated ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`);
    notify("Demo readings refreshed. No live sensor connection is configured.");
  };

  const openCycleSettings = () =>
    openDialog("Mist cycle settings", `Current cycle: ${runMinutes} minutes on, ${restMinutes} minutes rest. Adjust the cycle using the selectors on the mist maker card.`);

  return (
    <main>
      <PageHeading
        eyebrow="HARDWARE DEMO · NOT LIVE"
        title="System overview"
        description="Explore sample sensor readings and simulated controls. Connect an API and ESP32 firmware for live operation."
        action={
          <div className="heading-actions">
            <button className="button secondary" onClick={refreshDemoData}>
              <Icon name="refresh" /> Refresh data
            </button>
            <div className="quick-actions-wrap">
            <button className="button primary" onClick={() => setQuickActionsOpen(!quickActionsOpen)} aria-expanded={quickActionsOpen}>
              <Icon name="lightning" /> Quick actions <Icon name="chevron" size={15} />
            </button>
            {quickActionsOpen && (
              <div className="action-menu">
                <button onClick={() => { setAutoMode(true); setQuickActionsOpen(false); notify("Automation enabled in demo mode."); }}>Enable automation</button>
                <button onClick={() => { setUvOn(false); setMistOne(false); setMistTwo(false); setTransfer(false); setQuickActionsOpen(false); notify("All demo actuators switched off."); }}>Turn all actuators off</button>
                <button onClick={() => { setUvOn(true); setMistOne(true); setMistTwo(false); setTransfer(false); setQuickActionsOpen(false); notify("Demo actuator defaults restored."); }}>Restore demo defaults</button>
              </div>
            )}
            </div>
          </div>
        }
      />
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Sample sensor telemetry</h2>
            <p>Example values only · no ESP32 connection configured</p>
          </div>
          <div className="update-note">
            <Icon name="clock" size={15} /> {refreshTime} · demo values
          </div>
        </div>
        <div className="sensor-grid">
          <SensorCard
            icon="sparkles"
            tone="amber"
            title="UV Intensity"
            meta="ML8511 UV Sensor"
            layer="Telemetry/Card/UVSensor"
            onMore={() => notify("UV intensity is a sample reading: 5.42 mW/cm². Connect sensor firmware for live data.")}
            footer={
              <>
                <span>
                  <Icon name="arrowUp" size={14} /> 4.8% from last hour
                </span>
                <b>Optimal range: 3–8</b>
              </>
            }
          >
            <div className="reading">
              <strong>5.42</strong>
              <span>mW/cm²</span>
            </div>
            <Gauge />
          </SensorCard>
          <SensorCard
            icon="waves"
            tone="blue"
            title="Aquarium Water"
            meta="Water Level Sensor"
            onMore={() => notify("Aquarium level is a sample reading: 82%.")}
            footer={
              <>
                <span>
                  <Icon name="check" size={14} /> Normal level
                </span>
                <b>Capacity: 18.5 L</b>
              </>
            }
          >
            <div className="status-reading">
              <div>
                <strong>82</strong>
                <span>%</span>
              </div>
              <span className="badge success">
                <Icon name="check" size={13} /> Sufficient
              </span>
            </div>
            <div className="progress">
              <span style={{ width: "82%" }} />
            </div>
            <div className="range">
              <span>0 L</span>
              <span>22 L</span>
            </div>
          </SensorCard>
          <SensorCard
            icon="droplet"
            tone="crimson"
            title="Fogponics Reservoir"
            meta="Water Level Sensor"
            onMore={() => notify("Fogponics reservoir level is a sample reading: 94%.")}
            footer={
              <>
                <span>
                  <Icon name="check" size={14} /> No refill needed
                </span>
                <b>Capacity: 12.8 L</b>
              </>
            }
          >
            <div className="status-reading">
              <div>
                <strong>94</strong>
                <span>%</span>
              </div>
              <span className="badge success">
                <Icon name="check" size={13} /> Full
              </span>
            </div>
            <div className="progress crimson-progress">
              <span style={{ width: "94%" }} />
            </div>
            <div className="range">
              <span>0 L</span>
              <span>13.6 L</span>
            </div>
          </SensorCard>
          <article className="card sensor-card solution-card">
            <div className="card-top">
              <div className="card-icon emerald">
                <Icon name="beaker" />
              </div>
              <button className="more-button" aria-label="Solution options" onClick={() => notify("Sample nutrient readings: pH 6.2 and 21.8°C. No physical sensors are connected.")}>
                <Icon name="more" />
              </button>
            </div>
            <div className="sensor-title">Nutrient Solution</div>
            <div className="sensor-meta">PH-4502C & DS18B20</div>
            <div className="solution-readings">
              <div>
                <span>pH LEVEL</span>
                <strong>6.2</strong>
                <small className="badge success">Optimal</small>
              </div>
              <i />
              <div>
                <span>TEMPERATURE</span>
                <strong>
                  21.8<em>°C</em>
                </strong>
                <small className="badge blue-badge">Stable</small>
              </div>
            </div>
            <div className="sensor-footer">
              <span>
                <Icon name="check" size={14} /> All parameters stable
              </span>
              <b>Updated 4s ago</b>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Actuator & relay controls</h2>
            <p>Manage connected hardware and automation cycles</p>
          </div>
          <div className="mode-switch">
            <span>
              <b>System mode</b>
              <small>{autoMode ? "Schedule preview · simulated" : "Manual demo control"}</small>
            </span>
            <button className={!autoMode ? "selected" : ""} aria-pressed={!autoMode} onClick={() => setAutoMode(false)}>
              Manual
            </button>
            <button className={autoMode ? "selected" : ""} aria-pressed={autoMode} onClick={() => setAutoMode(true)}>
              Auto
            </button>
          </div>
        </div>
        <div className="actuator-grid">
          <article className="card actuator large" data-layer="Actuator/Relay/MistMakerToggle">
            <div className="actuator-head">
              <div className="card-icon blue">
                <Icon name="waves" />
              </div>
              <div>
                <h3>Ultrasonic Mist Makers</h3>
                <p>Dual 24V channels · simulated state</p>
              </div>
              <span className="badge blue-badge">
                <span className="live-dot" /> {mistOne && mistTwo ? "Both active" : mistOne || mistTwo ? "One active" : "Standby"}
              </span>
            </div>
            <div className="mist-box">
              <div className={`mist-item ${mistOne ? "active" : ""}`}>
                <div className="channel-icon">
                  <Icon name="waves" />
                </div>
                <div>
                  <small>CHANNEL 01</small>
                  <b>Mist Maker 1</b>
                  <span>{mistOne ? "Demo: active" : "Standby"}</span>
                </div>
                <Toggle
                  on={mistOne}
                  setOn={(v) => { setMistOne(v); notify(`Mist Maker 1 ${v ? "enabled" : "disabled"} in demo mode.`); }}
                  label="Toggle mist maker 1"
                />
              </div>
              <div className={`mist-item ${mistTwo ? "active" : ""}`}>
                <div className="channel-icon">
                  <Icon name="waves" />
                </div>
                <div>
                  <small>CHANNEL 02</small>
                  <b>Mist Maker 2</b>
                  <span>{mistTwo ? "Demo: active" : "Standby"}</span>
                </div>
                <Toggle on={mistTwo} setOn={(v) => { setMistTwo(v); notify(`Mist Maker 2 ${v ? "enabled" : "disabled"} in demo mode.`); }} label="Toggle mist maker 2" />
              </div>
            </div>
            <div className="cycle-row">
              <div>
                <Icon name="clock" />
                <span>
                  <b>Cycle timing preview</b>
                  <small>Settings only · no hardware connected</small>
                </span>
              </div>
              <label>
                <span>Run</span>
                <select value={runMinutes} onChange={(event) => setRunMinutes(event.target.value)} aria-label="Mist run duration">
                  <option>5</option>
                  <option>10</option>
                  <option>15</option>
                </select>
                <span>min</span>
              </label>
              <label>
                <span>Rest</span>
                <select value={restMinutes} onChange={(event) => setRestMinutes(event.target.value)} aria-label="Mist rest duration">
                  <option>3</option>
                  <option>5</option>
                  <option>10</option>
                </select>
                <span>min</span>
              </label>
              <button className="icon-button" aria-label="Cycle settings" onClick={openCycleSettings}>
                <Icon name="settings" />
              </button>
            </div>
          </article>

          <article className="card actuator">
            <div className="actuator-head">
              <div className="card-icon violet">
                <Icon name="sparkles" />
              </div>
              <div>
                <h3>UV Sterilization Light</h3>
                <p>12V relay channel</p>
              </div>
              <Toggle on={uvOn} setOn={(value) => { setUvOn(value); notify(`UV light ${value ? "enabled" : "disabled"} in demo mode.`); }} label="Toggle UV sterilization light" />
            </div>
            <div className="relay-state">
              <div>
                <span className={`power-icon ${uvOn ? "on" : ""}`}>
                  <Icon name="lightning" />
                </span>
                <span>
                  <small>CURRENT STATUS</small>
                  <b>{uvOn ? "Light is ON" : "Light is OFF"}</b>
                </span>
              </div>
              <span className={`badge ${uvOn ? "success" : ""}`}>
                {uvOn ? "Active" : "Inactive"}
              </span>
            </div>
            <div className="timer-panel">
              <div>
                <span>
                  <Icon name="clock" size={15} /> Cycle duration
                </span>
                <b>{uvOn ? `${uvDuration} min` : "Paused"}</b>
              </div>
              <small>Schedule preview: {uvSchedule} · demo only</small>
            </div>
            <button className="text-button" onClick={() => setUvEditing(!uvEditing)}>
              {uvEditing ? "Close schedule editor" : "Edit schedule"} <Icon name="chevron" size={15} />
            </button>
            {uvEditing && (
              <div className="schedule-edit">
                <label>Start <input type="time" value={uvSchedule} onChange={(event) => setUvSchedule(event.target.value)} /></label>
                <label>Duration <input type="number" min="1" max="120" value={uvDuration} onChange={(event) => setUvDuration(event.target.value)} /> min</label>
                <button className="button secondary" onClick={() => {
                  const duration = Number(uvDuration);
                  if (!Number.isInteger(duration) || duration < 1 || duration > 120) {
                    notify("UV duration must be a whole number from 1 to 120 minutes.");
                    return;
                  }
                  setUvEditing(false);
                  notify(`Demo UV schedule saved: ${uvSchedule}, ${duration} minutes.`);
                }}>Save schedule</button>
              </div>
            )}
          </article>

          <article className="card actuator">
            <div className="actuator-head">
              <div className="card-icon emerald">
                <Icon name="pump" />
              </div>
              <div>
                <h3>Water Transfer Pump</h3>
                <p>Aquarium → Fogponics</p>
              </div>
              <span className={`badge ${transfer ? "blue-badge" : "muted-badge"}`}>{transfer ? "Demo running" : "Ready"}</span>
            </div>
            <div className="transfer-status">
              <div className={`transfer-dot ${transfer ? "transferring" : ""}`}>
                <Icon name="droplet" />
                <span className="flow-dot" />
              </div>
              <div className={`flow-line ${transfer ? "flowing" : ""}`}>
                <span />
                <Icon name="chevron" size={14} />
                <Icon name="chevron" size={14} />
                <Icon name="chevron" size={14} />
              </div>
              <div className="transfer-dot destination">
                <Icon name="waves" />
              </div>
            </div>
            <div className="transfer-labels">
              <span>
                Aquarium                <b>82% full</b>
              </span>
              <span>
                Reservoir                <b>{transfer ? "Demo transfer active" : "94% full"}</b>
              </span>
            </div>
            <button
              className={`button pump-button ${transfer ? "running" : ""}`}
              onClick={() => { setTransfer(!transfer); notify(`Transfer pump ${transfer ? "stopped" : "started"} in demo mode; water levels are unchanged.`); }}
            >
              <Icon name={transfer ? "x" : "lightning"} />
              {transfer ? "Stop transfer pump" : "Run transfer pump now"}
            </button>
            <p className="safety-note">
              <Icon name="warning" size={14} /> Demo only · no physical pump control
            </p>
          </article>
        </div>
      </section>
      <div className="system-strip">
        <div>
          <span className="system-check">
            <Icon name="check" size={16} />
          </span>
          <span>
            <b>Dashboard demo ready</b>
            <small>Sensor values shown are examples, not live readings</small>
          </span>
        </div>
        <div>
          <span>
            ESP32 Status <b>Not connected</b>
          </span>
          <span>
            Wi-Fi Signal{" "}
            <b>
              <Icon name="wifi" size={16} /> Demo
            </b>
          </span>
          <span>
            Relay Board <b>Not connected</b>
          </span>
        </div>
      </div>
    </main>
  );
}

function isPlantRows(value: unknown): value is string[][] {
  return Array.isArray(value) && value.every((row) =>
    Array.isArray(row) && row.length === 12 && row.every((cell) => typeof cell === "string"),
  );
}

function isGroupRecords(value: unknown): value is Record<number, string[][]> {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return isPlantRows(record["1"]) && isPlantRows(record["2"]) && isPlantRows(record["3"]);
}

function Tracker({ notify }: { notify: Notify }) {
  const [group, setGroup] = useState(3);
  const [editing, setEditing] = useState<string | null>(null);
  const [records, setRecords] = useState<Record<number, string[][]>>(() => {
    const saved = localStorage.getItem("fogponics-plant-records");
    if (!saved) return { 1: [], 2: [], 3: plants.map((row) => [...row]) };
    try {
      const parsed: unknown = JSON.parse(saved);
      if (isGroupRecords(parsed)) return parsed;
    } catch (error) {
      console.error("Unable to read saved plant measurements.", error);
    }
    return { 1: [], 2: [], 3: plants.map((row) => [...row]) };
  });
  const [draft, setDraft] = useState<string[] | null>(null);
  const [entryDate, setEntryDate] = useState(() => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
  });
  const [entryDay, setEntryDay] = useState("34");
  const [entryTime, setEntryTime] = useState("08:30");
  const [recorder, setRecorder] = useState("Alex Dela Cruz");
  const [lastSaved, setLastSaved] = useState("No changes yet");
  const [menuOpen, setMenuOpen] = useState(false);
  const groupName = ["Biased Group", "Unbiased Group", "Device Group"][group - 1];
  const groupRows =
    records[group].length > 0
      ? records[group]
      : plants.map((row, index) => [`P${String((group - 1) * 10 + index + 1).padStart(2, "0")}`, ...row.slice(1)]);

  const saveRecords = (nextRecords: Record<number, string[][]>) => {
    try {
      localStorage.setItem("fogponics-plant-records", JSON.stringify(nextRecords));
      setRecords(nextRecords);
      setLastSaved(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      notify("Plant measurements saved in this browser.");
    } catch (error) {
      notify(`Could not save measurements: ${error instanceof Error ? error.message : String(error)}`);
    }
  };

  const exportCsv = () => {
    const csvRows = [
      ["Plant ID", "Height cm", "Delta Height cm", "Leaves", "Delta Leaves", "Longest leaf cm", "Crown mm", "Flowers", "Fruits", "Health", "Pest / Disease", "Remarks"],
      ...groupRows,
    ];
    const csv = csvRows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `fogponics-group-${group}-${entryDate}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMenuOpen(false);
    notify("CSV exported for the selected group.");
  };

  return (
    <main>
      <PageHeading
        eyebrow="DAILY GROWTH RECORDS"
        title="Plant measurement tracker"
        description="Record and review daily measurements across all experimental groups."
        action={
          <button
            className="button primary"
            onClick={() => {
              if (!entryDate || !entryDay || !entryTime || !recorder.trim() || !Number.isInteger(Number(entryDay)) || Number(entryDay) < 1 || Number(entryDay) > 60) {
                notify("Enter a date, time, recorder, and a whole day number from 1 to 60.");
                return;
              }
              try {
                const entries = JSON.parse(localStorage.getItem("fogponics-daily-entries") || "[]") as unknown;
                if (!Array.isArray(entries)) throw new Error("Saved daily entry data is invalid.");
                const existing = entries;
                localStorage.setItem(
                  "fogponics-daily-entries",
                  JSON.stringify([...existing, { group: groupName, date: entryDate, day: entryDay, time: entryTime, recorder: recorder.trim() }]),
                );
                setLastSaved(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
                notify(`Daily entry logged for ${groupName} on day ${entryDay}.`);
              } catch (error) {
                notify(`Could not log entry: ${error instanceof Error ? error.message : String(error)}`);
              }
            }}
          >
            <Icon name="save" /> Log daily entry
          </button>
        }
      />
      <section className="card tracker-controls">
        <div className="group-tabs">
          {["Biased Group", "Unbiased Group", "Device Group"].map((name, i) => (
            <button
              key={name}
              className={group === i + 1 ? "active" : ""}
              onClick={() => { setGroup(i + 1); setEditing(null); setDraft(null); }}
            >
              <span>GROUP {i + 1}</span>
              {name}
              <small>
                P{String(i * 10 + 1).padStart(2, "0")} – P{(i + 1) * 10}
              </small>
            </button>
          ))}
        </div>
        <div className="entry-fields">
          <label>
            <span>
              <Icon name="calendar" size={14} /> Date
            </span>
            <input type="date" value={entryDate} onChange={(event) => setEntryDate(event.target.value)} />
          </label>
          <label>
            <span>
              <Icon name="activity" size={14} /> Day number
            </span>
            <input type="number" value={entryDay} onChange={(event) => setEntryDay(event.target.value)} min={1} max={60} />
          </label>
          <label>
            <span>
              <Icon name="clock" size={14} /> Time
            </span>
            <input type="time" value={entryTime} onChange={(event) => setEntryTime(event.target.value)} />
          </label>
          <label>
            <span>
              <Icon name="user" size={14} /> Recorder
            </span>
            <input value={recorder} onChange={(event) => setRecorder(event.target.value)} />
          </label>
        </div>
      </section>
      <section className="card table-card" data-layer="Table/PlantMeasurement">
        <div className="table-heading">
          <div>
            <h2>{groupName} Measurements</h2>
            <p>Showing {groupRows[0][0]}–{groupRows[groupRows.length - 1][0]} · Day {entryDay} records · sample data</p>
          </div>
          <div>
            <button className="button secondary" onClick={exportCsv}>
              <Icon name="external" /> Export CSV
            </button>
            <button className="icon-button" aria-label="More measurement actions" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
              <Icon name="more" />
            </button>
            {menuOpen && <div className="action-menu tracker-menu">
              <button onClick={exportCsv}>Export selected group as CSV</button>
              <button onClick={() => { const defaults = plants.map((row, index) => [`P${String((group - 1) * 10 + index + 1).padStart(2, "0")}`, ...row.slice(1)]); saveRecords({ ...records, [group]: defaults }); setMenuOpen(false); }}>Restore sample records</button>
            </div>}
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Plant ID</th>
                <th>
                  Height
                  <br />
                  <small>cm</small>
                </th>
                <th>
                  Δ Height
                  <br />
                  <small>cm</small>
                </th>
                <th>
                  Leaves
                  <br />
                  <small>count</small>
                </th>
                <th>Δ Leaves</th>
                <th>
                  Longest leaf
                  <br />
                  <small>cm</small>
                </th>
                <th>
                  Crown Ø<br />
                  <small>mm</small>
                </th>
                <th>Flowers</th>
                <th>Fruits</th>
                <th>Health</th>
                <th>Pest / Disease</th>
                <th>Remarks / Observations</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {groupRows.map((p) => (
                <tr
                  key={p[0]}
                  className={editing === p[0] ? "editing" : ""}
                  data-layer="Table/Row/PlantItem"
                >
                  <td>
                    <span className="plant-id">
                      <Icon name="leaf" size={14} />
                      {p[0]}
                    </span>
                  </td>
                  {p.slice(1, 9).map((v, i) => (
                    <td key={i} className={i === 1 || i === 3 ? "positive" : ""}>
                      {editing === p[0] ? <input className="cell-input" value={draft?.[i + 1] ?? v} onChange={(event) => setDraft((current) => current ? current.map((cell, index) => index === i + 1 ? event.target.value : cell) : current)} /> : v}
                    </td>
                  ))}
                  <td>
                    <span className={`health health-${p[9]}`}>
                      {p[9]} <span>★</span>
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${p[10] === "No" ? "success" : "danger"}`}>
                      {p[10] === "No" ? (
                        <Icon name="check" size={12} />
                      ) : (
                        <Icon name="warning" size={12} />
                      )}
                      {p[10]}
                    </span>
                  </td>
                  <td className="remark">
                    {editing === p[0] ? (
                      <input className="cell-input wide" value={draft?.[11] ?? p[11]} onChange={(event) => setDraft((current) => current ? current.map((cell, index) => index === 11 ? event.target.value : cell) : current)} />
                    ) : (
                      p[11]
                    )}
                  </td>
                  <td>
                    <button
                      className="row-action"
                      onClick={() => {
                        if (editing === p[0] && draft) {
                          const nextRows = groupRows.map((row) => row[0] === p[0] ? draft : row);
                          saveRecords({ ...records, [group]: nextRows });
                          setEditing(null);
                          setDraft(null);
                        } else {
                          setEditing(p[0]);
                          setDraft([...p]);
                        }
                      }}
                      aria-label={`${editing === p[0] ? "Save" : "Edit"} ${p[0]}`}
                    >
                      <Icon name={editing === p[0] ? "save" : "edit"} size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>{groupRows.length} plants · sample measurements</span>
          <span>
            <Icon name="check" size={14} /> Last saved {lastSaved}
          </span>
        </div>
      </section>
    </main>
  );
}

type UploadValue = { file: File; url: string } | null;

function UploadZone({
  id,
  title,
  subtitle,
  value,
  setValue,
  icon,
  notify,
}: {
  id: string;
  title: string;
  subtitle: string;
  value: UploadValue;
  setValue: (value: UploadValue) => void;
  icon: IconName;
  notify: Notify;
}) {
  const [dragging, setDragging] = useState(false);

  const acceptFile = (file?: File) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      notify("Choose a JPG, PNG, or WEBP image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      notify("That image is larger than the 10 MB limit.");
      return;
    }
    setValue({ file, url: URL.createObjectURL(file) });
    notify(`${file.name} is ready for the sample preview.`);
  };

  const clearFile = () => {
    setValue(null);
    const input = document.getElementById(id);
    if (input instanceof HTMLInputElement) input.value = "";
  };

  return (
    <article className="upload-card card" data-layer={`Vision/Upload/${id}`}>
      <div className="upload-title">
        <span className="card-icon blue">
          <Icon name={icon} />
        </span>
        <span>
          <b>{title}</b>
          <small>{subtitle}</small>
        </span>
        <span className="required">REQUIRED</span>
      </div>
      {value ? (
        <div className="uploaded-preview">
          <img src={value.url} alt={`${title} preview`} />
          <div className="file-detail">
            <span className="file-ok">
              <Icon name="check" size={13} />
            </span>
            <span>
              <b>{value.file.name}</b>
              <small>{(value.file.size / 1024 / 1024).toFixed(2)} MB · Ready to analyze</small>
            </span>
          </div>
          <div className="file-actions">
            <label htmlFor={id}>Replace</label>
            <button onClick={clearFile}>Clear</button>
          </div>
        </div>
      ) : (
        <label
          className={`dropzone ${dragging ? "dragging" : ""}`}
          htmlFor={id}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            acceptFile(event.dataTransfer.files[0]);
          }}
        >
          <span className="upload-icon">
            <Icon name="upload" size={23} />
          </span>
          <b>Drop your photo here</b>
          <span>
            or <strong>click to browse</strong> from your device
          </span>
          <small>JPG, PNG or WEBP · Max 10 MB</small>
        </label>
      )}
      <input
        id={id}
        className="file-input"
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={(event) => acceptFile(event.target.files?.[0])}
      />
    </article>
  );
}

function DetectionImage({
  value,
  view,
  threshold,
}: {
  value: NonNullable<UploadValue>;
  view: "upper" | "side";
  threshold: number;
}) {
  return (
    <div className="detection-canvas">
      <img src={value.url} alt={`${view} detection result`} />
      {view === "upper" ? (
        <>
          {96 >= threshold && <span className="detect-box leaf-box box-one"><b>sample leaf</b> 96%</span>}
          {93 >= threshold && <span className="detect-box leaf-box box-two"><b>sample leaf</b> 93%</span>}
          {89 >= threshold && <span className="detect-box flower-box"><b>sample flower</b> 89%</span>}
          {87 >= threshold && <span className="detect-box fruit-box"><b>sample fruit</b> 87%</span>}
        </>
      ) : (
        <>
          {94 >= threshold && <span className="detect-box crown-box"><b>sample crown</b> 94%</span>}
          {91 >= threshold && <span className="detect-box stem-box"><b>sample stem region</b> 91%</span>}
          <span className="measure-line">
            <i />
            <b>profile</b>
            <i />
          </span>
        </>
      )}
      <span className="vision-corner">Illustrative overlay · {view === "upper" ? "upper" : "side"} view</span>
    </div>
  );
}

function VisionInspector({ notify }: { notify: Notify }) {
  const [plant, setPlant] = useState("P21");
  const [threshold, setThreshold] = useState(70);
  const [upper, setUpper] = useState<UploadValue>(null);
  const [side, setSide] = useState<UploadValue>(null);
  const [analyzed, setAnalyzed] = useState(false);
  const [applied, setApplied] = useState(false);
  useEffect(() => {
    if (!upper) return;
    const url = upper.url;
    return () => URL.revokeObjectURL(url);
  }, [upper]);
  useEffect(() => {
    if (!side) return;
    const url = side.url;
    return () => URL.revokeObjectURL(url);
  }, [side]);
  const group =
    Number(plant.slice(1)) <= 10
      ? "Biased Group"
      : Number(plant.slice(1)) <= 20
        ? "Unbiased Group"
        : "Device Group";
  const upperSampleScores = [96, 93, 89, 87].filter((score) => score >= threshold);
  const sideSampleScores = [94, 91].filter((score) => score >= threshold);
  const averageScore = (scores: number[]) =>
    scores.length ? `${Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)}%` : "—";

  const runAnalysis = () => {
    if (!upper || !side) {
      notify("Upload both photos before generating the sample preview.");
      return;
    }
    setAnalyzed(true);
    setApplied(false);
    notify("Sample detection preview generated. It is not AI or YOLO analysis.");
  };

  return (
    <main>
      <PageHeading
        eyebrow="LOCAL IMAGE PREVIEW · NO MODEL CONNECTED"
        title="Plant image preview"
        description="Upload plant photos to preview illustrative overlays. A YOLO model or backend is not configured in this demo."
        action={
          <div className="model-badge">
            <span className="pulse-dot" />
            <span>
              <b>Preview mode</b>
              <small>No model or server connected</small>
            </span>
          </div>
        }
      />

      <section className="card vision-toolbar">
        <div className="plant-selector">
          <label htmlFor="vision-plant">Plant ID</label>
          <div>
            <Icon name="leaf" size={17} />
            <select
              id="vision-plant"
              value={plant}
              onChange={(event) => {
                setPlant(event.target.value);
                setAnalyzed(false);
              }}
            >
              {Array.from(
                { length: 30 },
                (_, index) => `P${String(index + 1).padStart(2, "0")}`,
              ).map((id) => (
                <option key={id}>{id}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="selected-group">
          <span>Experimental group</span>
          <b className={group === "Device Group" ? "device" : ""}>
            <Icon name="beaker" size={14} /> {group}
          </b>
        </div>
        <div className="threshold-control">
          <span>
            <label htmlFor="threshold">Confidence threshold</label>
            <b>{threshold}%</b>
          </span>
          <div>
            <span>50</span>
            <input
              id="threshold"
              type="range"
              min="50"
              max="95"
              value={threshold}
              onChange={(event) => setThreshold(Number(event.target.value))}
            />
            <span>95</span>
          </div>
        </div>
        <div className="model-status">
          <span>Model status</span>
          <b>
            <span className="live-dot" /> Local preview
          </b>
        </div>
      </section>

      <section className="vision-section">
        <div className="section-header">
          <div>
            <h2>Plant image uploads</h2>
            <p>Upload both required views for a sample overlay preview</p>
          </div>
          <span className="privacy-note">
            <Icon name="check" size={14} /> Images stay in this browser
          </span>
        </div>
        <div className="upload-grid">
          <UploadZone
            id="upper-photo"
            title="Upper Side Photo"
            subtitle="Canopy & leaves view"
            value={upper}
            notify={notify}
            setValue={(value) => {
              setUpper(value);
              setAnalyzed(false);
            }}
            icon="leaf"
          />
          <UploadZone
            id="side-photo"
            title="Stem / Side Photo"
            subtitle="Crown & height profile"
            value={side}
            notify={notify}
            setValue={(value) => {
              setSide(value);
              setAnalyzed(false);
            }}
            icon="image"
          />
        </div>
        <div className="analyze-row">
          <span>
            <Icon name="sparkles" size={15} /> Sample overlays only · no AI model is connected
          </span>
          <button
            className="button primary analyze-button"
            disabled={!upper || !side}
            onClick={runAnalysis}
          >
            <Icon name="sparkles" /> Generate sample preview
          </button>
        </div>
      </section>

      {analyzed && upper && side ? (
        <>
          <section className="vision-section results-section">
            <div className="section-header">
              <div>
                <div className="result-title">
                  <h2>Sample overlay preview</h2>
                  <span className="badge success">
                    <Icon name="check" size={12} /> Preview ready
                  </span>
                </div>
                <p>Illustrative labels above {threshold}% confidence · not generated by a vision model</p>
              </div>
              <span className="analysis-time">
                <Icon name="clock" size={14} /> Generated locally · sample labels
              </span>
            </div>
            <div className="result-grid">
              <article className="card result-card">
                <div className="result-card-head">
                  <div>
                    <span className="view-number">01</span>
                    <span>
                      <b>Upper side sample</b>
                      <small>Illustrative canopy labels</small>
                    </span>
                  </div>
                  <span className="object-count">{upperSampleScores.length} sample labels</span>
                </div>
                <DetectionImage value={upper} view="upper" threshold={threshold} />
                <div className="class-legend">
                  <span>
                    <i className="class-leaf" />
                    Leaf <b>{upperSampleScores.filter((score) => score === 96 || score === 93).length}</b>
                  </span>
                  <span>
                    <i className="class-flower" />
                    Flower <b>{upperSampleScores.includes(89) ? 1 : 0}</b>
                  </span>
                  <span>
                    <i className="class-fruit" />
                    Fruit <b>{upperSampleScores.includes(87) ? 1 : 0}</b>
                  </span>
                  <span className="avg-confidence">
                    Avg. sample score <b>{averageScore(upperSampleScores)}</b>
                  </span>
                </div>
              </article>
              <article className="card result-card">
                <div className="result-card-head">
                  <div>
                    <span className="view-number">02</span>
                    <span>
                      <b>Stem / side sample</b>
                      <small>Illustrative crown & stem labels</small>
                    </span>
                  </div>
                  <span className="object-count">{sideSampleScores.length} sample labels</span>
                </div>
                <DetectionImage value={side} view="side" threshold={threshold} />
                <div className="class-legend">
                  <span>
                    <i className="class-crown" />
                    Crown region <b>{sideSampleScores.includes(94) ? 1 : 0}</b>
                  </span>
                  <span>
                    <i className="class-stem" />
                    Stem profile <b>{sideSampleScores.includes(91) ? 1 : 0}</b>
                  </span>
                  <span className="avg-confidence">
                    Avg. sample score <b>{averageScore(sideSampleScores)}</b>
                  </span>
                </div>
              </article>
            </div>
          </section>

          <section className="card comparison-panel">
            <div className="comparison-panel-head">
              <div className="comparison-icon">
                <Icon name="refresh" />
              </div>
              <div>
                <h2>Comparison & detected changes</h2>
                <p>Example comparison for {plant} · illustrative content only</p>
              </div>
              <span className="badge blue-badge">Sample preview</span>
            </div>
            <div className="comparison-body">
              <div className="detected-counts">
                <h3>Example label counts</h3>
                <div className="count-grid">
                  <span>
                    <i className="count-icon green">
                      <Icon name="leaf" />
                    </i>
                    <span>
                      <small>LEAVES</small>
                      <b>8</b>
                      <em>+2 new</em>
                    </span>
                  </span>
                  <span>
                    <i className="count-icon amber">
                      <Icon name="flower" />
                    </i>
                    <span>
                      <small>FLOWERS</small>
                      <b>2</b>
                      <em>+1 new</em>
                    </span>
                  </span>
                  <span>
                    <i className="count-icon crimson">
                      <Icon name="droplet" />
                    </i>
                    <span>
                      <small>FRUITS</small>
                      <b>2</b>
                      <em>+1 new</em>
                    </span>
                  </span>
                  <span>
                    <i className="count-icon blue">
                      <Icon name="activity" />
                    </i>
                    <span>
                      <small>CROWN / STEM</small>
                      <b>2</b>
                      <em>Stable</em>
                    </span>
                  </span>
                </div>
              </div>
              <div className="change-list">
                <h3>Example comparison notes</h3>
                <ul>
                  <li className="positive-change">
                    <Icon name="arrowUp" />
                    <span>
                      <b>2 new leaves spotted</b>
                      <small>Canopy density increased by approximately 14%</small>
                    </span>
                    <em>Growth</em>
                  </li>
                  <li className="positive-change">
                    <Icon name="check" />
                    <span>
                      <b>Leaf color remains healthy</b>
                      <small>No significant chlorosis or discoloration detected</small>
                    </span>
                    <em>Healthy</em>
                  </li>
                  <li className="neutral-change">
                    <Icon name="activity" />
                    <span>
                      <b>Minor crown profile shift</b>
                      <small>Visual alignment shift; verify using measurement scale</small>
                    </span>
                    <em>Review</em>
                  </li>
                  <li className="positive-change">
                    <Icon name="check" />
                    <span>
                      <b>No pest or disease markers</b>
                      <small>No known visual patterns detected above threshold</small>
                    </span>
                    <em>Clear</em>
                  </li>
                </ul>
              </div>
            </div>
            <div className="measurement-note">
              <Icon name="warning" />
              <p>
                <b>This is a visual mock preview, not computer-vision detection.</b> Labels and comparison metrics are examples only. Do not copy them as measurements.
              </p>
            </div>
            <div className="comparison-actions">
              <span>
                <Icon name="check" size={15} /> Sample preview ready for {plant}
              </span>
              <button
                className={`button ${applied ? "applied-button" : "primary"}`}
                onClick={() => {
                  try {
                    localStorage.setItem("fogponics-last-vision-preview", JSON.stringify({ plant, threshold, savedAt: new Date().toISOString() }));
                    setApplied(true);
                    notify(`Illustrative preview note saved locally for ${plant}; no measurements were changed.`);
                  } catch (error) {
                    notify(`Could not save preview note: ${error instanceof Error ? error.message : String(error)}`);
                  }
                }}
              >
                <Icon name={applied ? "check" : "save"} />{" "}
                {applied ? "Preview note saved locally" : "Save preview note locally"}
              </button>
            </div>
          </section>
        </>
      ) : (
        <section className="card results-empty">
          <span className="empty-vision">
            <Icon name="image" size={25} />
          </span>
          <div>
            <h3>Detection results will appear here</h3>
            <p>
              Upload both plant views to inspect sample overlays. These labels are illustrative, not model detections.
            </p>
          </div>
          <span className="empty-steps">
            <b>1</b> Upload <i />
            <b>2</b> Analyze <i />
            <b>3</b> Review
          </span>
        </section>
      )}
    </main>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("telemetry");
  const [dialog, setDialog] = useState<{ title: string; message: string } | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify: Notify = (message) => setToast(message);
  const openDialog: DialogRequest = (title, message) => setDialog({ title, message });

  return (
    <div className="app-shell">
      <Header tab={tab} setTab={setTab} openDialog={openDialog} />
      {tab === "telemetry" ? (
        <Telemetry notify={notify} openDialog={openDialog} />
      ) : tab === "tracker" ? (
        <Tracker notify={notify} />
      ) : (
        <VisionInspector notify={notify} />
      )}
      <footer>
        <span>
          <Icon name="leaf" size={15} /> FograBerry Research System
        </span>
        <span>Local browser demo · Dashboard v1.0</span>
      </footer>
      {toast && <div className="toast-message" role="status">{toast}</div>}
      {dialog && (
        <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialog(null); }}>
          <section className="dialog-card" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <button className="dialog-close" aria-label="Close dialog" onClick={() => setDialog(null)}><Icon name="x" /></button>
            <h2 id="dialog-title">{dialog.title}</h2>
            <p>{dialog.message}</p>
            <button className="button primary" onClick={() => setDialog(null)}>Done</button>
          </section>
        </div>
      )}
    </div>
  );
}
