export function StatBar({ label, current, max, color, colorLt }) {
  const safeMax = Math.max(max, 1);
  const pct = Math.max(0, Math.min(100, (current / safeMax) * 100));

  return (
    <div style={{ marginBottom:3 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:1 }}>
        <span style={{ fontFamily:"'Press Start 2P',monospace", fontSize:6, color:"#2C1810" }}>{label}</span>
        <span style={{ fontFamily:"'Press Start 2P',monospace", fontSize:6, color:"#5A4030" }}>{current}/{max}</span>
      </div>
      <div style={{ height:8, background:"#2C1810", border:"1px solid #5A4030", borderRadius:1, overflow:"hidden", position:"relative" }}>
        <div style={{ width:`${pct}%`, height:"100%", background:`linear-gradient(180deg,${colorLt},${color},${colorLt})` }} />
      </div>
    </div>
  );
}
