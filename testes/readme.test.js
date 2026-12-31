// Uso: node --test
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");

test("os dois README têm o botão grande que leva ao site", () => {
 for (const nome of ["README.md", "README.pt-BR.md"]) {
  const texto = fs.readFileSync(__dirname + "/../" + nome, "utf8");
  assert.match(texto, /<a href="https:\/\/gazzire\.github\.io\/myGUIDE\/">\s*<img [^>]*width="420">/);
 }
});
