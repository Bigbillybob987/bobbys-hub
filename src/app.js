import "./app.css";

const root = document.getElementById("root");

function section(title, contentHTML) {
  const el = document.createElement("div");
  el.className = "card";
  el.innerHTML = `
    <h3>${title}</h3>
    <div style="margin-top:10px">${contentHTML}</div>
  `;
  return el;
}

const container = document.createElement("div");
container.className = "container";

container.innerHTML = `
  <div class="header">
    <h2>Bobbys Hub</h2>
    <a href="#" class="button" id="closeBtn">Close</a>
  </div>
`;

container.appendChild(
  section("Games", `
    <ul>
      <li><a href="https://example-game1.com" target="_blank">Example Game 1</a></li>
      <li><a href="https://example-game2.com" target="_blank">Example Game 2</a></li>
    </ul>
  `)
);

container.appendChild(
  section("Tools", `
    <ul>
      <li><a href="/tool1.html" target="_blank">Tool 1</a></li>
      <li><a href="/tool2.html" target="_blank">Tool 2</a></li>
    </ul>
  `)
);

container.appendChild(
  section("Notes", `
    This UI runs inside an iframe injected by the bookmarklet.
    Add your own games and tools here.
  `)
);

root.appendChild(container);

// Close button sends message to bookmarklet overlay
document.getElementById("closeBtn").addEventListener("click", (ev) => {
  ev.preventDefault();
  if (window.parent !== window) {
    window.parent.postMessage({ type: "bobbys-hub-close" }, "*");
  }
});

