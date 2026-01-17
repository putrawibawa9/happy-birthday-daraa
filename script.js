const btn = document.getElementById("celebrateBtn");
const canvas = document.getElementById("confetti-canvas");

btn.addEventListener("click", () => {
  // Basic confetti effect
  for (let i = 0; i < 100; i++) {
    createConfetti();
  }
  btn.innerText = "Enjoy your day! 🥳";
});

function createConfetti() {
  const confetti = document.createElement("div");
  confetti.innerText = "🎓"; // Using graduation caps since she wants to be a lecturer!
  confetti.style.position = "fixed";
  confetti.style.left = Math.random() * 100 + "vw";
  confetti.style.top = "-20px";
  confetti.style.fontSize = Math.random() * 20 + 10 + "px";
  confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
  confetti.style.pointerEvents = "none";
  confetti.style.zIndex = "999";

  document.body.appendChild(confetti);

  const animation = confetti.animate(
    [
      { transform: `translate3d(0, 0, 0) rotate(0deg)`, opacity: 1 },
      { transform: `translate3d(${(Math.random() - 0.5) * 200}px, 100vh, 0) rotate(720deg)`, opacity: 0 },
    ],
    {
      duration: Math.random() * 3000 + 2000,
      easing: "cubic-bezier(0, .9, .57, 1)",
    },
  );

  animation.onfinish = () => confetti.remove();
}
