import { setPuzzleMsg } from "../nucleo/utilidades.js";
import { puzzleCodes } from "../datos/puzzles.js?v=5";
import { hayMaster, ordenMaster } from "../nucleo/sala-master.js?v=6";

const ADMIN_PASSWORD = "defare123";

function renderAdminTable() {
  let html = '<span class="admin-head">Puzzle</span><span class="admin-head">Codigo</span>';
  for (const p of puzzleCodes) {
    html += `<span>${p.name}</span><span class="admin-code">${p.code}</span>`;
  }
  document.getElementById("adminTable").innerHTML = html;
}

// Todo el estado del juego en este dispositivo vive bajo «taberna:»; solo se conserva lo que identifica al dispositivo y la mesa en vivo
const CONSERVAR = ["taberna:sala:clave", "taberna:sala:grupo", "taberna:sala:token", "taberna:sala:forzar", "taberna:sala:jugador"];
function reiniciarTodo() {
  try {
    Object.keys(localStorage).filter((k) => k.startsWith("taberna:") && !CONSERVAR.includes(k)).forEach((k) => localStorage.removeItem(k));
  } catch {}
  if (hayMaster()) ordenMaster({ t: "nueva" });
  setTimeout(() => location.reload(), 400);
}

export function initAdmin() {
  const reiniciar = document.getElementById("adminReiniciar");
  let seguro = false;
  reiniciar?.addEventListener("click", () => {
    if (!seguro) {
      seguro = true;
      reiniciar.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> ¿Seguro? Se borra todo el avance. Toca otra vez';
      setTimeout(() => { seguro = false; reiniciar.innerHTML = '<i class="fa-solid fa-rotate-left"></i> Reiniciar todo'; }, 6000);
      return;
    }
    reiniciarTodo();
  });

  document.getElementById("adminToggle").addEventListener("click", () => {
    const panel = document.getElementById("adminPanel");
    panel.style.display = panel.style.display === "none" ? "block" : "none";
  });

  document.getElementById("adminLogin").addEventListener("click", () => {
    const password = document.getElementById("adminPassword").value;
    if (password !== ADMIN_PASSWORD) {
      setPuzzleMsg("adminMessage", "Contraseña incorrecta.");
      document.getElementById("adminContent").style.display = "none";
      return;
    }
    setPuzzleMsg("adminMessage", "");
    renderAdminTable();
    document.getElementById("adminContent").style.display = "block";
  });
}
