/* Cinematic Stickman Studio
   Animation Engine - Version 1
*/

const StickmanEngine = (() => {
  const characters = {
    boy: {
      color: "#222222",
      head: 12,
      body: 42,
      type: "human"
    },
    dog: {
      color: "#8b5a2b",
      type: "animal"
    },
    bird: {
      color: "#2563eb",
      type: "bird"
    }
  };

  function drawBoy(ctx, x, y, action = "stand", time = 0) {
    const swing = Math.sin(time * 5) * 12;
    ctx.save();
    ctx.strokeStyle = characters.boy.color;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";

    // Head
    ctx.beginPath();
    ctx.arc(x, y - 65, 12, 0, Math.PI * 2);
    ctx.stroke();

    // Body
    ctx.beginPath();
    ctx.moveTo(x, y - 53);
    ctx.lineTo(x, y - 18);
    ctx.stroke();

    // Arms
    ctx.beginPath();
    ctx.moveTo(x, y - 45);
    ctx.lineTo(x - (action === "scared" ? 18 : 14 + swing), y - 30);
    ctx.moveTo(x, y - 45);
    ctx.lineTo(x + (action === "scared" ? 18 : 14 - swing), y - 30);
    ctx.stroke();

    // Legs
    ctx.beginPath();
    ctx.moveTo(x, y - 18);
    ctx.lineTo(x - 12 - swing, y);
    ctx.moveTo(x, y - 18);
    ctx.lineTo(x + 12 + swing, y);
    ctx.stroke();

    ctx.restore();
  }

  function drawDog(ctx, x, y, time = 0) {
    const bounce = Math.sin(time * 6) * 3;
    ctx.save();
    ctx.strokeStyle = characters.dog.color;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";

    // Body
    ctx.beginPath();
    ctx.ellipse(x, y - 18 + bounce, 23, 12, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.arc(x + 25, y - 30 + bounce, 10, 0, Math.PI * 2);
    ctx.stroke();

    // Ears
    ctx.beginPath();
    ctx.moveTo(x + 20, y - 38 + bounce);
    ctx.lineTo(x + 16, y - 48 + bounce);
    ctx.moveTo(x + 29, y - 38 + bounce);
    ctx.lineTo(x + 34, y - 47 + bounce);
    ctx.stroke();

    // Legs
    ctx.beginPath();
    ctx.moveTo(x - 13, y - 10 + bounce);
    ctx.lineTo(x - 16, y);
    ctx.moveTo(x + 12, y - 10 + bounce);
    ctx.lineTo(x + 15, y);
    ctx.moveTo(x + 4, y - 10 + bounce);
    ctx.lineTo(x + 4, y);
    ctx.stroke();

    // Tail
    ctx.beginPath();
    ctx.moveTo(x - 22, y - 20 + bounce);
    ctx.quadraticCurveTo(x - 37, y - 35 + bounce, x - 32, y - 42 + bounce);
    ctx.stroke();

    ctx.restore();
  }

  function drawBird(ctx, x, y, time = 0) {
    const flap = Math.sin(time * 12) * 8;
    ctx.save();
    ctx.strokeStyle = characters.bird.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 10, Math.PI, 0);
    ctx.moveTo(x - 10, y);
    ctx.quadraticCurveTo(x - 18, y - flap, x - 22, y);
    ctx.moveTo(x + 10, y);
    ctx.quadraticCurveTo(x + 18, y - flap, x + 22, y);
    ctx.stroke();
    ctx.restore();
  }

  return {
    characters,
    drawBoy,
    drawDog,
    drawBird
  };
})();

window.StickmanEngine = StickmanEngine;
