// Função genérica para alternar abas
function switchTab(buttonId, contentId, otherButtonId, otherContentId) {
  document.getElementById(contentId).classList.add("active");
  document.getElementById(otherContentId).classList.remove("active");
  document.getElementById(buttonId).classList.add("active");
  document.getElementById(otherButtonId).classList.remove("active");
}

// GPUs
const btnNvidia = document.getElementById("btnNvidia");
const btnAmd = document.getElementById("btnAmd");

btnNvidia.addEventListener("click", () => switchTab("btnNvidia", "nvidia", "btnAmd", "amd"));
btnAmd.addEventListener("click", () => switchTab("btnAmd", "amd", "btnNvidia", "nvidia"));

// CPUs
const btnIntel = document.getElementById("btnIntel");
const btnCpuAmd = document.getElementById("btnCpuAmd");

btnIntel.addEventListener("click", () => switchTab("btnIntel", "intel", "btnCpuAmd", "cpuAmd"));
