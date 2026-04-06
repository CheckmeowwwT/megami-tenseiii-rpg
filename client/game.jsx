import { useState, useEffect, useRef, useCallback } from "react";
import { CLASS_PORTRAITS } from "./data/portraits.js";
import { PixelPortrait } from "./components/PixelPortrait.jsx";
import { StatBar } from "./components/StatBar.jsx";
import { LogMessage } from "./components/LogMessage.jsx";
import { DungeonViewport } from "./components/DungeonViewport.jsx";

function buildWebSocketURL() {
  if (typeof window === "undefined") {
    return "ws://localhost:8080/ws";
  }

  if (import.meta.env?.VITE_WS_URL) {
    return import.meta.env.VITE_WS_URL;
  }

  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  const hostname = window.location.hostname || "localhost";
  const port = window.location.port && window.location.port !== "8080" ? "8080" : window.location.port;
  const host = port ? `${hostname}:${port}` : window.location.host;

  return `${protocol}//${host}/ws`;
}

function StartScreen({ onStart, connectionStatus, connectionError }) {
  const [name, setName] = useState("");
  const [cls, setCls] = useState("warrior");
  const classes = [
    { id:"warrior", name:"WARRIOR", desc:"High HP, counter attacks, tanky.", hp:120, mp:30, atk:14, def:10 },
    { id:"mage", name:"MAGE", desc:"AoE spells, high mana, glass cannon.", hp:70, mp:100, atk:8, def:5 },
    { id:"rogue", name:"ROGUE", desc:"Critical hits, poison, evasion.", hp:85, mp:50, atk:12, def:6 },
  ];
  const sel = classes.find(c => c.id === cls);

  return (
    <div style={{ width:"100%", height:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      background:"linear-gradient(180deg,#E8DCC8,#D4C4A8 40%,#C2AD8D)", fontFamily:"'Press Start 2P',monospace", gap:18 }}>
      <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", background:"radial-gradient(ellipse at 50% 40%,transparent 30%,#2C181020 100%)" }} />
      <div style={{ fontSize:10, color:"#8B7355", letterSpacing:4, marginBottom:-8 }}>{"───"} ENTER THE {"───"}</div>
      <h1 style={{ fontSize:18, color:"#2C1810", textAlign:"center", textShadow:"2px 2px 0 #C8A84E", lineHeight:1.5, margin:0 }}>
        DUNGEON OF<br/>THE DEMON KING
      </h1>
      <div style={{ display:"flex", gap:14, alignItems:"flex-start", marginTop:4 }}>
        {classes.map(c => (
          <div key={c.id} onClick={() => setCls(c.id)} style={{ cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:5,
            padding:7, border:`2px solid ${cls===c.id?"#C8A84E":"#8B735580"}`, background:cls===c.id?"#2C1810":"#E8DCC8", transition:"all 0.15s" }}>
            <div style={{ background:"#D4C4A8", padding:2, border:"1px solid #8B7355" }}>
              <PixelPortrait pixels={CLASS_PORTRAITS[c.id]} scale={3} />
            </div>
            <span style={{ fontSize:7, color:cls===c.id?"#C8A84E":"#5A4030" }}>{c.name}</span>
          </div>
        ))}
      </div>
      {sel && (
        <div style={{ background:"#F0E6D2", border:"2px solid #8B7355", padding:"8px 16px", maxWidth:300, textAlign:"center" }}>
          <div style={{ fontSize:7, color:"#5A4030", marginBottom:5, lineHeight:1.8 }}>{sel.desc}</div>
          <div style={{ display:"flex", justifyContent:"center", gap:10, fontSize:7 }}>
            <span style={{ color:"#B83232" }}>HP {sel.hp}</span>
            <span style={{ color:"#3264B8" }}>MP {sel.mp}</span>
            <span style={{ color:"#8B6914" }}>ATK {sel.atk}</span>
            <span style={{ color:"#6B5740" }}>DEF {sel.def}</span>
          </div>
        </div>
      )}
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
        <label style={{ fontSize:7, color:"#5A4030" }}>YOUR NAME</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Hero" maxLength={16}
          style={{ fontFamily:"'Press Start 2P',monospace", fontSize:11, padding:"6px 12px", background:"#F0E6D2",
            border:"2px solid #8B7355", outline:"none", color:"#2C1810", textAlign:"center", width:190 }}
          onFocus={e => e.target.style.borderColor="#C8A84E"} onBlur={e => e.target.style.borderColor="#8B7355"} />
      </div>
      <button onClick={() => onStart(name || "Hero", cls)}
        style={{ fontFamily:"'Press Start 2P',monospace", fontSize:11, padding:"10px 26px", background:"#2C1810",
          color:"#C8A84E", border:"3px solid #C8A84E", cursor:"pointer", letterSpacing:2 }}
        onMouseEnter={e => { e.target.style.background="#C8A84E"; e.target.style.color="#2C1810"; }}
        onMouseLeave={e => { e.target.style.background="#2C1810"; e.target.style.color="#C8A84E"; }}>BEGIN</button>
      <div style={{ fontSize:7, color:connectionError ? "#8A2222" : "#5A4030", textAlign:"center", lineHeight:1.8 }}>
        {connectionError || `SERVER: ${connectionStatus.toUpperCase()}`}
      </div>
    </div>
  );
}

function InfoBlock({ title, children }) {
  return (
    <div style={{ width:"100%", borderTop:"1px solid #8B7355", paddingTop:4, marginTop:2 }}>
      <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:5, color:"#8B7355", marginBottom:3 }}>{title}</div>
      {children}
    </div>
  );
}

function SmallRow({ label, value, valueColor = "#5A4030" }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", fontFamily:"'Press Start 2P',monospace", fontSize:5, color:"#2C1810", marginBottom:3 }}>
      <span>{label}</span>
      <span style={{ color:valueColor }}>{value}</span>
    </div>
  );
}

function GameScreen({ gameState, playerName, playerClass, onCommand, connectionStatus, connectionError }) {
  const [input, setInput] = useState("");
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const PX = "'Press Start 2P',monospace";
  const player = gameState?.player;
  const room = gameState?.room;
  const messages = gameState?.messages ?? [];
  const currentRoom = room?.id ?? "entrance";
  const skillRows = player?.skills ?? [];
  const inventorySlots = player?.inventory?.slots ?? [];
  const exits = room?.exits ?? [];
  const items = room?.items ?? [];
  const enemies = gameState?.combat?.enemies ?? [];

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = useCallback(() => {
    const cmd = input.trim();
    if (!cmd) return;
    onCommand(cmd);
    setInput("");
  }, [input, onCommand]);

  const panelW = 160;

  return (
    <div style={{ width:"100%", height:"100vh", display:"flex", flexDirection:"column", background:"#1A0E08", overflow:"hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />
      <div style={{ height:3, background:"linear-gradient(90deg,#8B7355,#C8A84E,#8B7355)", flexShrink:0 }} />

      <div style={{ flex:1, display:"flex", minHeight:0 }}>
        <div style={{ width:panelW, flexShrink:0, background:"#D4C4A8", borderRight:"2px solid #8B7355",
          display:"flex", flexDirection:"column", alignItems:"center", padding:"6px 5px", gap:4, overflowY:"auto" }}>
          <div style={{ border:"2px solid #8B7355", outline:"1px solid #C8A84E", outlineOffset:1, background:"#C2AD8D", padding:2 }}>
            <PixelPortrait pixels={CLASS_PORTRAITS[playerClass]} scale={3} />
          </div>
          <div style={{ fontFamily:PX, fontSize:7, color:"#2C1810" }}>{playerName}</div>
          <div style={{ fontFamily:PX, fontSize:6, color:"#C8A84E", background:"#2C1810", padding:"2px 6px" }}>
            {playerClass.toUpperCase()} LV{player?.level ?? 1}
          </div>

          <InfoBlock title="EQUIP">
            {[`W: ${player?.weapon?.name ?? "---"}`, `A: ${player?.armor?.name ?? "---"}`].map((eq, i) => (
              <div key={i} style={{ fontFamily:PX, fontSize:5, color:"#5A4030", padding:"2px 3px", background:"#C2AD8D",
                border:"1px solid #8B7355", marginBottom:2 }}>{eq}</div>
            ))}
          </InfoBlock>

          <InfoBlock title="SKILLS">
            {skillRows.map((sk, i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"2px 3px", background:"#C2AD8D",
                border:"1px solid #8B7355", marginBottom:2 }}>
                <span style={{ fontFamily:PX, fontSize:5, color:"#2C1810" }}>{sk.name}</span>
                <span style={{ fontFamily:PX, fontSize:5, color:"#3264B8" }}>{sk.mana_cost}</span>
              </div>
            ))}
          </InfoBlock>

          <InfoBlock title="INVENTORY">
            {inventorySlots.length === 0 ? (
              <div style={{ fontFamily:"'Crimson Text',serif", fontSize:11, color:"#5A4030" }}>Empty.</div>
            ) : inventorySlots.map((slot, i) => (
              <div key={`${slot.item.id}-${i}`} style={{ display:"flex", justifyContent:"space-between", padding:"2px 3px", background:"#C2AD8D",
                border:"1px solid #8B7355", marginBottom:2 }}>
                <span style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:"#2C1810" }}>{slot.item.name}</span>
                <span style={{ fontFamily:PX, fontSize:5, color:"#8B6914" }}>{slot.quantity}</span>
              </div>
            ))}
          </InfoBlock>

          <div style={{ fontFamily:PX, fontSize:7, color:"#8B6914", background:"#C2AD8D", padding:"3px 6px",
            border:"1px solid #8B7355", textAlign:"center", width:"100%", marginTop:"auto", boxSizing:"border-box" }}>
            GOLD: {player?.inventory?.gold ?? 0}
          </div>
        </div>

        <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>
          <div style={{ flex:1, minHeight:0, background:"#0A0608" }}>
            <DungeonViewport room={room} combat={gameState?.combat} />
          </div>

          <div style={{ padding:"3px 10px", background:"#2C1810", borderTop:"1px solid #8B7355", borderBottom:"1px solid #8B7355",
            display:"flex", alignItems:"center", justifyContent:"space-between", gap:8, flexWrap:"wrap" }}>
            <span style={{ fontFamily:PX, fontSize:7, color:"#C8A84E" }}>{(room?.name ?? currentRoom).replace(/_/g," ").toUpperCase()}</span>
            <span style={{ fontFamily:PX, fontSize:6, color:"#F0E6D2" }}>{(gameState?.phase ?? "explore").replace("_", " ").toUpperCase()}</span>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:0, borderBottom:"1px solid #8B7355", background:"#E8DCC8", flexShrink:0 }}>
            <div style={{ padding:"5px 8px", borderRight:"1px solid #8B7355" }}>
              <div style={{ fontFamily:PX, fontSize:5, color:"#8B7355", marginBottom:3 }}>EXITS</div>
              <div style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:"#2C1810" }}>{exits.length ? exits.join(", ") : "None"}</div>
            </div>
            <div style={{ padding:"5px 8px", borderRight:"1px solid #8B7355" }}>
              <div style={{ fontFamily:PX, fontSize:5, color:"#8B7355", marginBottom:3 }}>ROOM ITEMS</div>
              <div style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:"#2C1810" }}>{items.length ? items.join(", ") : "Nothing visible"}</div>
            </div>
            <div style={{ padding:"5px 8px" }}>
              <div style={{ fontFamily:PX, fontSize:5, color:"#8B7355", marginBottom:3 }}>THREATS</div>
              <div style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:"#2C1810" }}>
                {enemies.length ? enemies.map(enemy => enemy.template.name).join(", ") : room?.has_npc ? "Someone is here" : "Area is calm"}
              </div>
            </div>
          </div>

          <div style={{ height:150, flexShrink:0, display:"flex", flexDirection:"column", background:"#F0E6D2" }}>
            <div ref={logRef} style={{ flex:1, overflowY:"auto", padding:"4px 8px", minHeight:0 }}>
              {messages.map((msg, i) => <LogMessage key={i} msg={msg} />)}
            </div>
            <div style={{ borderTop:"1px solid #8B7355", padding:"3px 6px", background:"#E8DCC8", display:"flex", gap:4, flexShrink:0 }}>
              <span style={{ fontFamily:PX, fontSize:9, color:"#C8A84E", lineHeight:"24px" }}>&gt;</span>
              <input ref={inputRef} type="text" value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") handleSubmit(); }} placeholder="enter command..."
                style={{ flex:1, fontFamily:"'Crimson Text',serif", fontSize:14, padding:"2px 6px", background:"#F0E6D2",
                  border:"1px solid #8B7355", borderRadius:2, outline:"none", color:"#2C1810" }}
                onFocus={e => e.target.style.borderColor = "#C8A84E"} onBlur={e => e.target.style.borderColor = "#8B7355"} />
              <button onClick={handleSubmit}
                style={{ fontFamily:PX, fontSize:6, padding:"3px 8px", background:"#2C1810", color:"#C8A84E",
                  border:"1px solid #C8A84E", cursor:"pointer" }}
                onMouseEnter={e => { e.target.style.background = "#C8A84E"; e.target.style.color = "#2C1810"; }}
                onMouseLeave={e => { e.target.style.background = "#2C1810"; e.target.style.color = "#C8A84E"; }}>ENTER</button>
            </div>
          </div>
        </div>

        <div style={{ width:panelW, flexShrink:0, background:"#D4C4A8", borderLeft:"2px solid #8B7355",
          display:"flex", flexDirection:"column", padding:"6px 5px", gap:2, overflowY:"auto" }}>
          <div style={{ fontFamily:PX, fontSize:6, color:"#8B7355", borderBottom:"1px solid #8B7355", paddingBottom:3, marginBottom:2 }}>STATUS</div>
          <StatBar label="HP" current={player?.hp ?? 0} max={player?.max_hp ?? 1} color="#B83232" colorLt="#D44A4A" />
          <StatBar label="MP" current={player?.mana ?? 0} max={player?.max_mana ?? 1} color="#3264B8" colorLt="#4A7AD4" />

          <div style={{ marginBottom:2 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontFamily:PX, fontSize:5, color:"#5A4030", marginBottom:1 }}>
              <span>XP</span><span>{player?.xp ?? 0}/{player?.xp_to_level ?? 100}</span>
            </div>
            <div style={{ height:5, background:"#2C1810", border:"1px solid #5A4030", overflow:"hidden" }}>
              <div style={{ width:`${((player?.xp ?? 0) / Math.max(player?.xp_to_level ?? 100, 1)) * 100}%`, height:"100%", background:"linear-gradient(180deg,#6ABB4E,#4A8B32)" }} />
            </div>
          </div>

          <InfoBlock title="STATS">
            <SmallRow label="ATK" value={player?.attack ?? 0} valueColor="#B83232" />
            <SmallRow label="DEF" value={player?.defense ?? 0} valueColor="#3264B8" />
            <SmallRow label="SPD" value={player?.speed ?? 0} valueColor="#8B6914" />
          </InfoBlock>

          <InfoBlock title="ROOM">
            <div style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:"#5A4030", lineHeight:1.5 }}>
              {room?.description || "Waiting for the dungeon to answer..."}
            </div>
          </InfoBlock>

          <InfoBlock title="COMBAT">
            {enemies.length === 0 ? (
              <div style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:"#5A4030" }}>No enemies in sight.</div>
            ) : enemies.map((enemy, index) => (
              <div key={`${enemy.template.id}-${index}`} style={{ background:"#C2AD8D", border:"1px solid #8B7355", padding:"4px 5px", marginBottom:4 }}>
                <div style={{ fontFamily:PX, fontSize:5, color:"#2C1810", marginBottom:3 }}>{enemy.template.name.toUpperCase()}</div>
                <div style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:"#5A4030" }}>{enemy.template.description}</div>
                <div style={{ marginTop:4 }}>
                  <StatBar label="HP" current={enemy.current_hp} max={enemy.max_hp} color="#8A2222" colorLt="#C24646" />
                </div>
              </div>
            ))}
          </InfoBlock>

          <InfoBlock title="SERVER">
            <div style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:connectionError ? "#8A2222" : "#5A4030", lineHeight:1.5 }}>
              {connectionError || `Socket ${connectionStatus}`}
            </div>
          </InfoBlock>
        </div>
      </div>

      <div style={{ height:3, background:"linear-gradient(90deg,#8B7355,#C8A84E,#8B7355)", flexShrink:0 }} />
    </div>
  );
}

export default function App() {
  const wsRef = useRef(null);
  const [screen, setScreen] = useState("start");
  const [pName, setPName] = useState("");
  const [pClass, setPClass] = useState("warrior");
  const [gameState, setGameState] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState("connecting");
  const [connectionError, setConnectionError] = useState("");

  useEffect(() => {
    const ws = new WebSocket(buildWebSocketURL());
    wsRef.current = ws;
    setConnectionStatus("connecting");

    ws.onopen = () => {
      setConnectionStatus("connected");
      setConnectionError("");
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === "state") {
        setGameState(msg.state);
      } else if (msg.type === "error") {
        setConnectionError(msg.error);
      }
    };

    ws.onerror = () => {
      setConnectionStatus("error");
      setConnectionError("Unable to reach the Go websocket server.");
    };

    ws.onclose = () => {
      setConnectionStatus("disconnected");
    };

    return () => ws.close();
  }, []);

  const sendMessage = useCallback((payload) => {
    const socket = wsRef.current;
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      setConnectionError("WebSocket is not connected yet.");
      return false;
    }

    socket.send(JSON.stringify(payload));
    setConnectionError("");
    return true;
  }, []);

  const handleStart = useCallback((name, playerClass) => {
    const sent = sendMessage({ action:"new_game", player_name:name, class:playerClass });
    if (!sent) {
      return;
    }

    setPName(name);
    setPClass(playerClass);
    setScreen("game");
  }, [sendMessage]);

  const handleCommand = useCallback((command) => {
    sendMessage({ action:"command", command });
  }, [sendMessage]);

  if (screen === "start") {
    return <StartScreen onStart={handleStart} connectionStatus={connectionStatus} connectionError={connectionError} />;
  }

  return <GameScreen
    gameState={gameState}
    playerName={pName}
    playerClass={pClass}
    onCommand={handleCommand}
    connectionStatus={connectionStatus}
    connectionError={connectionError}
  />;
}
