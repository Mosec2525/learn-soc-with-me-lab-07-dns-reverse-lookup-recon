document.querySelectorAll(".hint-card").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("open");
    button.setAttribute("aria-expanded", String(button.classList.contains("open")));
  });
});

const revealResult = document.querySelector("#revealResult");
const resultPanel = document.querySelector("#resultPanel");

if (revealResult && resultPanel) {
  revealResult.addEventListener("click", () => {
    const isHidden = resultPanel.hasAttribute("hidden");
    if (isHidden) {
      resultPanel.removeAttribute("hidden");
      revealResult.textContent = "Hide final result";
      revealResult.setAttribute("aria-expanded", "true");
      resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      resultPanel.setAttribute("hidden", "");
      revealResult.textContent = "Reveal final result";
      revealResult.setAttribute("aria-expanded", "false");
    }
  });
}
