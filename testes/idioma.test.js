// Uso: node --test
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const vm = require("node:vm");

function abrir() {
 const itens = {};
 const novo = () => ({ textContent: "", hidden: false, filhos: [],
  set innerHTML(_) { this.filhos = []; }, appendChild(f) { this.filhos.push(f); }, scrollIntoView() {} });
 const el = id => itens[id] ??= novo();
 el("app").hidden = true;
 vm.runInNewContext(fs.readFileSync(__dirname + "/../aplicativo.js", "utf8"),
  { document: { getElementById: el, createElement: novo, documentElement: {} } });
 return el;
}

test("o inglês traduz os problemas e o passo aberto", () => {
 const el = abrir();
 el("entrar").onclick();
 el("opcoes").filhos[0].onclick();
 el("en").onclick();
 assert.equal(el("opcoes").filhos[0].textContent, "Slow PC");
 assert.match(el("passo").textContent, /^Step 1 of 4: Close/);
 assert.match(el("seg").textContent, /^Safety/);
});
