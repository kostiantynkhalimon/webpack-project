import "./styles/style.css";
import "./styles/extra.scss";
import "./styles/theme.less";
import logoUrl from "./assets/images/logo.svg";
import _ from "lodash";
import { formatGreeting } from "./utils/helper";

const features = [
  "DevServer",
  "CSS / SCSS / LESS",
  "TypeScript",
  "Babel",
  "ESLint",
  "Bundle Analyzer",
];

const app = document.getElementById("app");

app.innerHTML = `
  <main class="card">
    <img src="${logoUrl}" alt="Webpack Logo" />
    <h1>Webpack 5 Full Config</h1>
    <p>${_.join(features, " • ")}</p>
    <span class="badge">${formatGreeting("Збірка готова", features.length)}</span>
  </main>
`;
