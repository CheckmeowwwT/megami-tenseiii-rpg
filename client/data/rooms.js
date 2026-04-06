const ROOM_THEMES = {
  entrance: { wall:"#52463E", wallDk:"#241B1B", wallLt:"#76645B", floor:"#35261F", ceil:"#171115", accent:"#D19A43", fog:"rgba(80,54,40,0.16)" },
  hallway: { wall:"#7A6A55", wallDk:"#5A4A35", wallLt:"#9A8A6A", floor:"#4E3E30", ceil:"#3E3228", accent:"#8B7355", fog:"rgba(0,0,0,0.06)" },
  storage: { wall:"#71624E", wallDk:"#4F4131", wallLt:"#8D7A61", floor:"#4B3A2D", ceil:"#382B20", accent:"#9C7A4A", fog:"rgba(40,22,10,0.08)" },
  crossroads: { wall:"#7A6A55", wallDk:"#544431", wallLt:"#9D896B", floor:"#4F4031", ceil:"#403225", accent:"#B19A74", fog:"rgba(0,0,0,0.05)" },
  catacombs: { wall:"#5A6858", wallDk:"#3A4838", wallLt:"#6A7868", floor:"#3A3A30", ceil:"#2A2E24", accent:"#6A8A5A", fog:"rgba(40,60,40,0.1)" },
  crypt: { wall:"#4F5D58", wallDk:"#2F3D38", wallLt:"#6B7974", floor:"#32332C", ceil:"#242620", accent:"#8CA89C", fog:"rgba(20,40,35,0.12)" },
  hidden_chamber: { wall:"#5A6878", wallDk:"#3A4858", wallLt:"#7A8898", floor:"#3A4048", ceil:"#2A3038", accent:"#A0C8E8", fog:"rgba(80,120,180,0.08)" },
  chapel: { wall:"#8C7A6A", wallDk:"#5E4E42", wallLt:"#A89282", floor:"#564639", ceil:"#42352C", accent:"#C7B17A", fog:"rgba(30,20,20,0.06)" },
  library: { wall:"#675849", wallDk:"#47392D", wallLt:"#82705D", floor:"#49372B", ceil:"#372920", accent:"#8D6E4B", fog:"rgba(20,10,0,0.08)" },
  tower: { wall:"#647182", wallDk:"#404C5C", wallLt:"#8190A3", floor:"#4B5563", ceil:"#37404C", accent:"#C2D6EA", fog:"rgba(120,150,190,0.08)" },
  great_hall: { wall:"#73614E", wallDk:"#513F2D", wallLt:"#927B60", floor:"#4C3B2C", ceil:"#382A1E", accent:"#B89058", fog:"rgba(0,0,0,0.08)" },
  vampire_lair: { wall:"#4A3848", wallDk:"#2A1828", wallLt:"#6A5068", floor:"#2A2028", ceil:"#1A1218", accent:"#C8384A", fog:"rgba(60,0,20,0.12)" },
  throne_room: { wall:"#3A2820", wallDk:"#1A0A08", wallLt:"#5A3828", floor:"#2A1810", ceil:"#1A0E08", accent:"#E86820", fog:"rgba(100,30,0,0.15)" },
};

function fillBackdrop(ctx, theme, width, height) {
  ctx.fillStyle = theme.ceil;
  ctx.fillRect(0, 0, width, height);

  const ceilG = ctx.createLinearGradient(0, 0, 0, height * 0.35);
  ceilG.addColorStop(0, theme.ceil);
  ceilG.addColorStop(1, theme.wallDk);
  ctx.fillStyle = ceilG;
  ctx.fillRect(0, 0, width, height * 0.35);

  const floorG = ctx.createLinearGradient(0, height * 0.65, 0, height);
  floorG.addColorStop(0, theme.wallDk);
  floorG.addColorStop(1, theme.floor);
  ctx.fillStyle = floorG;
  ctx.fillRect(0, height * 0.65, width, height * 0.35);

  ctx.strokeStyle = `${theme.wallDk}40`;
  ctx.lineWidth = 1;
  for (let i = 0; i < 8; i += 1) {
    const y = height * 0.65 + (height * 0.35) * (i / 8);
    const sq = (1 - i / 8) * 0.3;
    ctx.beginPath();
    ctx.moveTo(width * sq, y);
    ctx.lineTo(width * (1 - sq), y);
    ctx.stroke();
  }

  [[0.0, 0.18], [0.18, 0.12], [0.30, 0.08]].forEach(([inset, depth], index) => {
    const x1 = width * inset;
    const x2 = width * (1 - inset);
    const x3 = width * (inset + depth);
    const x4 = width * (1 - inset - depth);
    const yT1 = height * inset * 0.9;
    const yB1 = height - yT1;
    const yT2 = height * (inset + depth) * 0.9;
    const yB2 = height - yT2;

    ctx.fillStyle = index % 2 === 0 ? theme.wall : theme.wallLt;
    ctx.beginPath();
    ctx.moveTo(x1, yT1);
    ctx.lineTo(x3, yT2);
    ctx.lineTo(x3, yB2);
    ctx.lineTo(x1, yB1);
    ctx.fill();

    ctx.fillStyle = index % 2 === 0 ? theme.wallDk : theme.wall;
    ctx.beginPath();
    ctx.moveTo(x2, yT1);
    ctx.lineTo(x4, yT2);
    ctx.lineTo(x4, yB2);
    ctx.lineTo(x2, yB1);
    ctx.fill();
  });

  const bx1 = width * 0.38;
  const bx2 = width * 0.62;
  const byT = height * 0.35;
  const byB = height * 0.65;
  const backGradient = ctx.createLinearGradient(bx1, byT, bx2, byB);
  backGradient.addColorStop(0, theme.wallLt);
  backGradient.addColorStop(0.5, theme.wall);
  backGradient.addColorStop(1, theme.wallDk);
  ctx.fillStyle = backGradient;
  ctx.fillRect(bx1, byT, bx2 - bx1, byB - byT);

  ctx.strokeStyle = `${theme.wallDk}30`;
  ctx.lineWidth = 0.5;
  for (let r = 0; r <= 4; r += 1) {
    const y = byT + (byB - byT) * (r / 4);
    ctx.beginPath();
    ctx.moveTo(bx1, y);
    ctx.lineTo(bx2, y);
    ctx.stroke();
  }
}

function drawTorch(ctx, x, y, color) {
  ctx.fillStyle = "#4A3A2A";
  ctx.fillRect(x - 2, y - 10, 4, 16);
  const flame = ctx.createRadialGradient(x, y - 14, 0, x, y - 14, 10);
  flame.addColorStop(0, "#FFCC44");
  flame.addColorStop(0.4, color);
  flame.addColorStop(1, "rgba(200,120,0,0)");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.arc(x, y - 14, 10, 0, Math.PI * 2);
  ctx.fill();
}

function drawCandelabra(ctx, x, y) {
  ctx.fillStyle = "#3A2A20";
  ctx.fillRect(x - 1, y, 3, 20);
  ctx.fillRect(x - 8, y + 20, 17, 3);
  ctx.fillRect(x - 10, y - 2, 21, 3);
  [-10, 0, 10].forEach(dx => {
    const glow = ctx.createRadialGradient(x + dx, y - 6, 0, x + dx, y - 6, 6);
    glow.addColorStop(0, "#FFCC44");
    glow.addColorStop(0.5, "#C83848");
    glow.addColorStop(1, "rgba(200,60,60,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x + dx, y - 6, 6, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawBones(ctx, x, y, scale = 1) {
  ctx.fillStyle = "#D8D2C2";
  ctx.fillRect(x, y, 28 * scale, 6 * scale);
  ctx.beginPath();
  ctx.arc(x, y + 3 * scale, 5 * scale, 0, Math.PI * 2);
  ctx.arc(x + 28 * scale, y + 3 * scale, 5 * scale, 0, Math.PI * 2);
  ctx.fill();
}

function drawBanner(ctx, x, y, color) {
  ctx.fillStyle = "#3A2A20";
  ctx.fillRect(x - 2, y, 4, 60);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + 6, y + 8);
  ctx.lineTo(x + 44, y + 8);
  ctx.lineTo(x + 40, y + 54);
  ctx.lineTo(x + 25, y + 72);
  ctx.lineTo(x + 10, y + 54);
  ctx.closePath();
  ctx.fill();
}

function drawBookcase(ctx, x, y) {
  ctx.fillStyle = "#4A3324";
  ctx.fillRect(x, y, 90, 98);
  ctx.fillStyle = "#6A4A30";
  [18, 46, 74].forEach(row => ctx.fillRect(x + 6, y + row, 78, 4));
  ["#8B2E2E", "#3D6D8C", "#7E6730", "#3E5A34", "#6B426B"].forEach((color, index) => {
    for (let i = 0; i < 7; i += 1) {
      ctx.fillStyle = color;
      ctx.fillRect(x + 8 + i * 11, y + 8 + index * 18, 8, 18);
    }
  });
}

function drawWindow(ctx, x, y, color) {
  ctx.fillStyle = "#253244";
  ctx.fillRect(x, y, 48, 88);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, 48, 88);
  ctx.beginPath();
  ctx.moveTo(x + 24, y);
  ctx.lineTo(x + 24, y + 88);
  ctx.moveTo(x, y + 44);
  ctx.lineTo(x + 48, y + 44);
  ctx.stroke();
}

function drawEntranceScene(ctx, width, height, theme) {
  const doorwayX = width * 0.445;
  const doorwayY = height * 0.31;
  const doorwayW = width * 0.11;
  const doorwayH = height * 0.37;

  const abyss = ctx.createLinearGradient(0, doorwayY, 0, doorwayY + doorwayH);
  abyss.addColorStop(0, "#09070A");
  abyss.addColorStop(0.6, "#120C12");
  abyss.addColorStop(1, "#1B1215");
  ctx.fillStyle = abyss;
  ctx.fillRect(doorwayX, doorwayY, doorwayW, doorwayH);

  ctx.fillStyle = "#6B5B50";
  ctx.beginPath();
  ctx.moveTo(doorwayX - 12, doorwayY);
  ctx.lineTo(doorwayX + doorwayW / 2, doorwayY - 46);
  ctx.lineTo(doorwayX + doorwayW + 12, doorwayY);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#A88A72";
  ctx.lineWidth = 4;
  ctx.strokeRect(doorwayX, doorwayY, doorwayW, doorwayH);
  ctx.beginPath();
  ctx.moveTo(doorwayX - 12, doorwayY);
  ctx.lineTo(doorwayX + doorwayW / 2, doorwayY - 46);
  ctx.lineTo(doorwayX + doorwayW + 12, doorwayY);
  ctx.stroke();

  const eerieGlow = ctx.createRadialGradient(width * 0.5, height * 0.53, 0, width * 0.5, height * 0.53, width * 0.16);
  eerieGlow.addColorStop(0, "rgba(118,159,136,0.26)");
  eerieGlow.addColorStop(0.45, "rgba(84,112,98,0.12)");
  eerieGlow.addColorStop(1, "rgba(84,112,98,0)");
  ctx.fillStyle = eerieGlow;
  ctx.fillRect(width * 0.28, height * 0.24, width * 0.44, height * 0.5);

  ctx.fillStyle = "#433229";
  ctx.fillRect(width * 0.18, height * 0.72, width * 0.64, height * 0.035);
  ctx.fillStyle = "#2B201B";
  ctx.fillRect(width * 0.14, height * 0.76, width * 0.72, height * 0.09);

  ctx.strokeStyle = "rgba(18,12,12,0.4)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const x = width * 0.18 + i * (width * 0.09);
    ctx.beginPath();
    ctx.moveTo(x, height * 0.72);
    ctx.lineTo(x + width * 0.06, height * 0.85);
    ctx.stroke();
  }

  const mist = ctx.createLinearGradient(0, height * 0.58, 0, height * 0.78);
  mist.addColorStop(0, "rgba(164,180,158,0)");
  mist.addColorStop(0.55, "rgba(164,180,158,0.11)");
  mist.addColorStop(1, "rgba(46,34,31,0)");
  ctx.fillStyle = mist;
  ctx.fillRect(width * 0.26, height * 0.5, width * 0.48, height * 0.28);

  drawTorch(ctx, width * 0.2, height * 0.35, theme.accent);
  drawTorch(ctx, width * 0.8, height * 0.35, theme.accent);

  ctx.fillStyle = "#2B211D";
  ctx.fillRect(width * 0.16, height * 0.26, 18, height * 0.42);
  ctx.fillRect(width * 0.82, height * 0.26, 18, height * 0.42);

  ctx.fillStyle = "#CBB8A6";
  for (let i = 0; i < 6; i += 1) {
    const x = width * (0.25 + i * 0.085);
    const y = height * (0.74 + (i % 2) * 0.018);
    ctx.beginPath();
    ctx.arc(x, y, 4 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(214,196,154,0.18)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 9; i += 1) {
    const x = width * (0.38 + i * 0.03);
    ctx.beginPath();
    ctx.moveTo(x, doorwayY + doorwayH * 0.08);
    ctx.lineTo(x + 6, doorwayY + doorwayH * 0.95);
    ctx.stroke();
  }
}

export function drawDungeonRoom(ctx, roomId) {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  const theme = ROOM_THEMES[roomId] || ROOM_THEMES.hallway;

  ctx.clearRect(0, 0, width, height);
  fillBackdrop(ctx, theme, width, height);

  if (["hallway", "crossroads", "great_hall", "chapel"].includes(roomId)) {
    drawTorch(ctx, width * 0.15, height * 0.32, theme.accent);
    drawTorch(ctx, width * 0.85, height * 0.32, theme.accent);
  }

  switch (roomId) {
    case "entrance":
      drawEntranceScene(ctx, width, height, theme);
      break;
    case "hallway":
      drawBones(ctx, width * 0.26, height * 0.78, 1.2);
      drawBones(ctx, width * 0.68, height * 0.73, 0.9);
      ctx.fillStyle = "#635545";
      ctx.fillRect(width * 0.47, height * 0.58, width * 0.03, height * 0.06);
      break;
    case "storage":
      ctx.fillStyle = "#6A4A30";
      ctx.fillRect(width * 0.28, height * 0.6, 90, 60);
      ctx.fillRect(width * 0.64, height * 0.58, 100, 72);
      ctx.strokeStyle = "#8B7355";
      ctx.strokeRect(width * 0.28, height * 0.6, 90, 60);
      ctx.strokeRect(width * 0.64, height * 0.58, 100, 72);
      ctx.strokeStyle = "#56493C";
      ctx.beginPath();
      ctx.moveTo(width * 0.23, height * 0.28);
      ctx.lineTo(width * 0.18, height * 0.62);
      ctx.moveTo(width * 0.78, height * 0.24);
      ctx.lineTo(width * 0.83, height * 0.64);
      ctx.stroke();
      break;
    case "crossroads":
      ctx.fillStyle = "#5B4632";
      ctx.fillRect(width * 0.49, height * 0.58, 10, 70);
      ctx.fillRect(width * 0.42, height * 0.52, 150, 10);
      ctx.fillStyle = "#A98A55";
      ctx.fillRect(width * 0.36, height * 0.47, 60, 20);
      ctx.fillRect(width * 0.57, height * 0.47, 60, 20);
      break;
    case "catacombs":
      drawBones(ctx, width * 0.23, height * 0.74, 1.1);
      drawBones(ctx, width * 0.69, height * 0.76, 1.1);
      for (let i = 0; i < 5; i += 1) {
        ctx.fillStyle = "#D4D0C7";
        ctx.beginPath();
        ctx.arc(width * (0.24 + i * 0.12), height * 0.45, 12, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    case "crypt":
      ctx.fillStyle = "#55635C";
      ctx.fillRect(width * 0.42, height * 0.53, width * 0.16, height * 0.14);
      ctx.fillStyle = "#6B7974";
      ctx.beginPath();
      ctx.moveTo(width * 0.42, height * 0.53);
      ctx.lineTo(width * 0.5, height * 0.46);
      ctx.lineTo(width * 0.58, height * 0.53);
      ctx.closePath();
      ctx.fill();
      break;
    case "hidden_chamber": {
      const glow = ctx.createRadialGradient(width * 0.5, height * 0.48, 0, width * 0.5, height * 0.48, width * 0.25);
      glow.addColorStop(0, "rgba(160,200,232,0.22)");
      glow.addColorStop(1, "rgba(160,200,232,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#5A6878";
      ctx.fillRect(width * 0.46, height * 0.54, width * 0.08, height * 0.12);
      ctx.fillRect(width * 0.44, height * 0.61, width * 0.12, height * 0.05);
      ctx.fillStyle = "#DDF3FF";
      ctx.beginPath();
      ctx.moveTo(width * 0.5, height * 0.47);
      ctx.lineTo(width * 0.52, height * 0.5);
      ctx.lineTo(width * 0.5, height * 0.53);
      ctx.lineTo(width * 0.48, height * 0.5);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "chapel":
      ctx.fillStyle = "#6B564A";
      ctx.fillRect(width * 0.44, height * 0.52, width * 0.12, height * 0.12);
      ctx.fillStyle = "#C7B17A";
      ctx.fillRect(width * 0.485, height * 0.45, width * 0.03, height * 0.12);
      ctx.fillRect(width * 0.46, height * 0.485, width * 0.08, height * 0.03);
      ctx.fillStyle = "rgba(35,28,24,0.4)";
      ctx.fillRect(width * 0.22, height * 0.68, width * 0.1, height * 0.06);
      ctx.fillRect(width * 0.68, height * 0.68, width * 0.1, height * 0.06);
      break;
    case "library":
      drawBookcase(ctx, width * 0.13, height * 0.46);
      drawBookcase(ctx, width * 0.74, height * 0.46);
      ctx.fillStyle = "#58452F";
      ctx.fillRect(width * 0.46, height * 0.59, width * 0.08, height * 0.04);
      break;
    case "tower":
      drawWindow(ctx, width * 0.18, height * 0.28, "#C2D6EA");
      drawWindow(ctx, width * 0.74, height * 0.28, "#C2D6EA");
      ctx.fillStyle = "#A9BCCD";
      ctx.beginPath();
      ctx.arc(width * 0.77, height * 0.34, 12, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "great_hall":
      drawBanner(ctx, width * 0.19, height * 0.25, "#8B2E2E");
      drawBanner(ctx, width * 0.74, height * 0.25, "#8B2E2E");
      ctx.fillStyle = "#5A4634";
      ctx.fillRect(width * 0.29, height * 0.28, 24, height * 0.45);
      ctx.fillRect(width * 0.69, height * 0.28, 24, height * 0.45);
      break;
    case "vampire_lair":
      drawCandelabra(ctx, width * 0.22, height * 0.4);
      drawCandelabra(ctx, width * 0.78, height * 0.4);
      ctx.fillStyle = "#1A081830";
      ctx.beginPath();
      ctx.moveTo(width * 0.44, height * 0.65);
      ctx.lineTo(width * 0.42, height * 0.37);
      ctx.lineTo(width * 0.46, height * 0.35);
      ctx.lineTo(width * 0.54, height * 0.35);
      ctx.lineTo(width * 0.58, height * 0.37);
      ctx.lineTo(width * 0.56, height * 0.65);
      ctx.fill();
      break;
    case "throne_room":
      ctx.shadowColor = "#E86820";
      ctx.shadowBlur = 15;
      ctx.strokeStyle = "#E8682080";
      ctx.lineWidth = 2;
      [[width * 0.3, height * 0.75], [width * 0.35, height * 0.7], [width * 0.42, height * 0.73], [width * 0.5, height * 0.68]].reduce((prev, pt) => {
        if (prev) {
          ctx.beginPath();
          ctx.moveTo(prev[0], prev[1]);
          ctx.lineTo(pt[0], pt[1]);
          ctx.stroke();
        }
        return pt;
      }, null);
      [[width * 0.7, height * 0.8], [width * 0.62, height * 0.72], [width * 0.55, height * 0.75], [width * 0.5, height * 0.68]].reduce((prev, pt) => {
        if (prev) {
          ctx.beginPath();
          ctx.moveTo(prev[0], prev[1]);
          ctx.lineTo(pt[0], pt[1]);
          ctx.stroke();
        }
        return pt;
      }, null);
      ctx.shadowBlur = 0;
      break;
    default:
      break;
  }

  ctx.fillStyle = theme.fog;
  ctx.fillRect(0, 0, width, height);

  const vig = ctx.createRadialGradient(width / 2, height / 2, width * 0.22, width / 2, height / 2, width * 0.7);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,0.42)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);
}
