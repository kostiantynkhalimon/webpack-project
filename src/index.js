import "./styles/style.css";
import logoUrl from "./assets/images/logo.png";
import _ from "lodash";

const features = [
  "хешування файлів",
  "локальні шрифти",
  "зображення",
  "CSS стилі",
  "оптимізація бібліотек",
];

const app = document.getElementById("app");

app.innerHTML = `
  <main class="card">
    <img src="${logoUrl}" alt="Webpack Logo" />
    <h1>Webpack 5 Build</h1>
    <p>Підключено: ${_.join(features, ", ")}.</p>
  </main>
`;
