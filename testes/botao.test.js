// Roda o botão com uma página de mentira. Uso: node --test
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const vm = require("node:vm");

function abrir() {
 const itens = {}, copiado = [];
 const el = id => itens[id] ??= { textContent: "", value: "", ouvintes: [],
  addEventListener(_, f) { this.ouvintes.push(f); }, select() {},
  async clicar() { for (const f of this.ouvintes) await f(); } };
 const location = { href: "" };
 vm.runInNewContext(fs.readFileSync(__dirname + "/../manutencao.js", "utf8"), {
  document: { getElementById: el }, location, encodeURIComponent,
  navigator: { clipboard: { writeText: async t => copiado.push(t) } } });
 return { el, location, copiado };
}

test("o botão abre o Claude com o pedido escrito", async () => {
 const p = abrir();
 await p.el("limpar").clicar();
 const [endereco, q] = p.location.href.split("?q=");
 assert.equal(endereco, "claude://code/new");
 assert.match(decodeURIComponent(q), /ETAPA 1: só olhe/);
});

test("se não abrir, dá para copiar o pedido em inglês", async () => {
 const p = abrir();
 await p.el("en").clicar();
 await p.el("copiar").clicar();
 assert.match(p.copiado[0], /STEP 1: only look/);
});
