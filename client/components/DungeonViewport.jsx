import { useEffect, useRef } from "react";
import { drawDungeonRoom } from "../data/rooms.js";
import { EnemySprite } from "./EnemySprite.jsx";

function Flame({ x, y, scale = 1, color = "#ffb347" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="12" rx="18" ry="16" fill="rgba(255,188,88,0.1)">
        <animate attributeName="rx" values="16;20;17;18" dur="1.6s" repeatCount="indefinite" />
        <animate attributeName="ry" values="14;18;15;16" dur="1.6s" repeatCount="indefinite" />
      </ellipse>
      <path d="M0 0 C10 10 8 18 0 28 C-8 19 -10 10 0 0 Z" fill={color}>
        <animate attributeName="d" dur="1.2s" repeatCount="indefinite"
          values="M0 0 C10 10 8 18 0 28 C-8 19 -10 10 0 0 Z;
                  M0 2 C12 12 7 20 0 29 C-10 20 -9 10 0 2 Z;
                  M0 0 C9 8 9 18 0 28 C-7 18 -11 11 0 0 Z;
                  M0 0 C10 10 8 18 0 28 C-8 19 -10 10 0 0 Z" />
      </path>
      <path d="M0 7 C5 12 4 16 0 22 C-5 16 -4 11 0 7 Z" fill="#fff3b0">
        <animate attributeName="opacity" values="0.8;1;0.7;0.8" dur="1s" repeatCount="indefinite" />
      </path>
    </g>
  );
}

function BattleFrame({ roomName, room }) {
  return (
    <svg viewBox="0 0 960 540" style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none" }}>
      <defs>
        <linearGradient id="frameMetal" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#6f7468" />
          <stop offset="45%" stopColor="#3c433f" />
          <stop offset="100%" stopColor="#1b1f1e" />
        </linearGradient>
        <linearGradient id="topShadow" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgba(4,6,8,0.7)" />
          <stop offset="100%" stopColor="rgba(4,6,8,0)" />
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="936" height="516" fill="none" stroke="url(#frameMetal)" strokeWidth="18" />
      <rect x="26" y="26" width="908" height="488" fill="none" stroke="#0c1011" strokeWidth="5" />
      <rect x="42" y="42" width="876" height="292" fill="none" stroke="#a1a68f" strokeWidth="3" opacity="0.35" />
      <rect x="42" y="42" width="876" height="80" fill="url(#topShadow)" />

      {Array.from({ length: 11 }).map((_, i) => (
        <path
          key={i}
          d={`M ${180 + i * 54} 44 L ${198 + i * 54} 44 L ${206 + i * 66 / 66} 58 L ${194 + i * 54} 70 L ${182 + i * 54} 58 Z`}
          fill="#7f8377"
          stroke="#1c211f"
          strokeWidth="2"
          opacity="0.7"
        />
      ))}

      <rect x="56" y="56" width="162" height="92" fill="rgba(18,37,72,0.7)" stroke="#7a9ac3" strokeWidth="2" />
      <text x="74" y="84" fill="#e7f0ff" style={{ fontFamily:"'Press Start 2P', monospace", fontSize:18 }}>{roomName.slice(0, 14).toUpperCase()}</text>
      <text x="74" y="114" fill="#e7f0ff" style={{ fontFamily:"'Press Start 2P', monospace", fontSize:12 }}>{room?.has_npc ? "PRESENCE" : room?.items?.length ? "ARTIFACTS" : "SILENCE"}</text>

      <Flame x={132} y={156} />
      <Flame x={828} y={156} />

      <rect x="78" y="150" width="18" height="66" fill="#35302c" stroke="#111" strokeWidth="3" />
      <rect x="864" y="150" width="18" height="66" fill="#35302c" stroke="#111" strokeWidth="3" />
    </svg>
  );
}

function EnemyCard({ enemy, index, total }) {
  const width = enemy.template.id === "demon_king" ? 260 : enemy.template.id === "golem" ? 220 : 185;
  const offset = total > 1 ? (index - (total - 1) / 2) * 150 : 0;
  const effects = enemy.effects ?? [];
  const weakness = enemy.template.weakness ? `Weak: ${enemy.template.weakness}` : null;
  const resistance = enemy.template.resistance ? `Resist: ${enemy.template.resistance}` : null;

  return (
    <div style={{
      width,
      position:"absolute",
      left:"50%",
      bottom:index === 0 ? 30 : 18,
      transform:`translateX(calc(-50% + ${offset}px))`,
      zIndex:20 + index,
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      pointerEvents:"none"
    }}>
      <div style={{ width:"100%", height:enemy.template.id === "demon_king" ? 240 : 190, filter:"drop-shadow(0 10px 0 rgba(0,0,0,0.45)) drop-shadow(0 14px 18px rgba(0,0,0,0.28))" }}>
        <EnemySprite enemyId={enemy.template.id} />
      </div>
      <div style={{ width:"100%", background:"rgba(5,7,12,0.72)", border:"2px solid rgba(180,191,204,0.25)", borderRadius:0, padding:"8px 10px", marginTop:-12, boxShadow:"0 0 0 2px rgba(10,14,18,0.65) inset" }}>
        <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:8, color:"#EAF1FF", marginBottom:6, textShadow:"1px 1px 0 #000" }}>
          {enemy.template.name.toUpperCase()}
        </div>
        <div style={{ height:8, background:"#151a21", border:"1px solid #7b8798", overflow:"hidden", marginBottom:5 }}>
          <div style={{ width:`${(enemy.current_hp / Math.max(enemy.max_hp, 1)) * 100}%`, height:"100%", background:"linear-gradient(180deg,#d7515c,#7f1130)" }} />
        </div>
        <div style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:"#DCCFB6", lineHeight:1.2 }}>
          HP {enemy.current_hp}/{enemy.max_hp}
        </div>
        {(weakness || resistance || effects.length > 0) && (
          <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:6 }}>
            {weakness && <span style={{ fontFamily:"'Press Start 2P',monospace", fontSize:6, color:"#F8C85F" }}>{weakness.toUpperCase()}</span>}
            {resistance && <span style={{ fontFamily:"'Press Start 2P',monospace", fontSize:6, color:"#8EC3FF" }}>{resistance.toUpperCase()}</span>}
            {effects.map((effect, effectIndex) => (
              <span key={`${effect.effect}-${effectIndex}`} style={{ fontFamily:"'Press Start 2P',monospace", fontSize:6, color:"#CDE7B0" }}>
                {`${effect.effect} ${effect.remaining}`}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function DungeonViewport({ room, combat }) {
  const canvasRef = useRef(null);
  const roomId = room?.id ?? "entrance";
  const enemies = combat?.enemies ?? [];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    drawDungeonRoom(ctx, roomId);
  }, [roomId]);

  return (
    <div style={{ position:"relative", width:"100%", height:"100%" }}>
      <canvas ref={canvasRef} width={960} height={540} style={{ width:"100%", height:"100%", display:"block" }} />
      <BattleFrame roomName={room?.name ?? roomId} room={room} />

      <div style={{ position:"absolute", inset:0, background:"repeating-linear-gradient(180deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 4px)", mixBlendMode:"soft-light", pointerEvents:"none" }} />

      {enemies.map((enemy, index) => (
        <EnemyCard key={`${enemy.template.id}-${index}`} enemy={enemy} index={index} total={enemies.length} />
      ))}
    </div>
  );
}
