const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const copyButton = document.querySelector("#copy-address");
const serverAddress = document.querySelector("#server-address");

copyButton?.addEventListener("click", async () => {
  if (!serverAddress || serverAddress.textContent === "Tulossa pian") return;

  try {
    await navigator.clipboard.writeText(serverAddress.textContent);
    copyButton.textContent = "Kopioitu!";
    setTimeout(() => { copyButton.textContent = "Kopioi"; }, 1800);
  } catch {
    copyButton.textContent = "Ei onnistunut";
  }
});

const discordLink = document.querySelector("#discord-link");
discordLink?.addEventListener("click", (event) => {
  if (discordLink.getAttribute("href") === "#") {
    event.preventEventDefault?.();
  }
});
