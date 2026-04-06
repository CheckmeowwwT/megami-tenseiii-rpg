export function LogMessage({ msg }) {
  const styles = {
    narration: { color:"#2C1810", fontStyle:"italic" },
    combat: { color:"#B83232", fontWeight:"bold" },
    loot: { color:"#8B6914", fontWeight:"bold" },
    system: { color:"#3B5A28" },
    error: { color:"#8A2222" },
  };

  const pref = {
    narration:"",
    combat:"⚔ ",
    loot:"★ ",
    system:"⟩ ",
    error:"✗ ",
  };

  return (
    <div style={{ fontFamily:"'Crimson Text','Georgia',serif", fontSize:13, lineHeight:1.4, padding:"1px 0", ...(styles[msg.type] || styles.system) }}>
      {pref[msg.type] || ""}
      {msg.text}
    </div>
  );
}
