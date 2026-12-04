import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as A from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import * as F from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// GANTI dengan konfigurasi dari Firebase Console (Project settings > Your apps > Web)
const cfg = { apiKey: "ISI_DI_SINI", authDomain: "ISI.firebaseapp.com", projectId: "ISI", appId: "ISI" };

const app = initializeApp(cfg);
export const auth = A.getAuth(app), db = F.getFirestore(app);
export { A, F };
export const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
export async function hash(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
export function chart(c, d) {
  if (!c) return;
  const x = c.getContext("2d"), w = c.width = c.clientWidth * 2, h = c.height = c.clientHeight * 2;
  x.clearRect(0, 0, w, h);
  if (d.length < 2) return;
  const lo = Math.min(...d), r = (Math.max(...d) - lo) || 1;
  x.strokeStyle = d.at(-1) >= d[0] ? "#2ecc8f" : "#ff5c6c"; x.lineWidth = 4; x.beginPath();
  d.forEach((p, i) => { const px = i / (d.length - 1) * w, py = h - 12 - (p - lo) / r * (h - 24); i ? x.lineTo(px, py) : x.moveTo(px, py); });
  x.stroke();
}
