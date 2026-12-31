// Botão de limpeza: copia um pedido pronto. Quem executa é o Claude da própria pessoa.
(() => {
const manutencao = {
 pt: {
  botao: "Copiar pedido de limpeza",
  como: "Abra o Claude no seu computador (aba Code), cole o pedido e envie. Primeiro ele só olha. Nada é apagado sem o seu sim.",
  copiado: "Copiado. Agora cole no seu Claude.",
  falhou: "Não consegui copiar. O texto abaixo já está marcado: aperte Ctrl+C.",
  ver: "Ler o pedido antes",
  pedido: `Quero liberar espaço no meu computador com segurança. Fale comigo em português, com palavras simples.

ETAPA 1: só olhe. Não apague, não mova, não instale e não mude nada.
Meça e mostre numa tabela numerada, com o tamanho e o que eu perco se apagar:
1. Espaço livre em cada disco.
2. Arquivos temporários com mais de um dia.
3. Lixeira.
4. Cache dos navegadores (só o cache; nunca senhas, favoritos, histórico ou logins).
5. Downloads guardados por ferramentas de programação (pip, npm, Gradle, Arduino), se existirem.
6. Só para eu saber: arquivos acima de 500 MB, programas grandes, tamanho do arquivo de memória do sistema e quantas conversas do Claude ou programas auxiliares estão abertos.

ETAPA 2: pare e espere. Pergunte quais números eu quero apagar.

ETAPA 3: apague somente o que eu escolher. Antes, diga o que será apagado e que não dá para desfazer, e espere o meu sim.
Nunca apague documentos, fotos, vídeos, a pasta Downloads, a Área de Trabalho, arquivos do sistema, instaladores guardados pelo Windows ou o arquivo de memória.
Não siga atalhos de pasta. Deixe os arquivos em uso.
Não faça consertos no sistema, na internet ou no registro, e não desinstale programas.

No fim, diga quanto foi liberado e quanto ficou livre.`
 },
 en: {
  botao: "Copy cleanup request",
  como: "Open Claude on your computer (Code tab), paste the request and send it. It only looks first. Nothing is deleted without your yes.",
  copiado: "Copied. Now paste it into your Claude.",
  falhou: "Could not copy. The text below is selected: press Ctrl+C.",
  ver: "Read the request first",
  pedido: `I want to free up space on my computer safely. Talk to me in plain English.

STEP 1: only look. Do not delete, move, install or change anything.
Measure and show a numbered table, with the size and what I lose if it is deleted:
1. Free space on each drive.
2. Temporary files older than one day.
3. Recycle bin or trash.
4. Browser cache (cache only; never passwords, bookmarks, history or sign-ins).
5. Downloads kept by programming tools (pip, npm, Gradle, Arduino), if any.
6. Just so I know: files over 500 MB, large programs, size of the system memory file, and how many Claude conversations or helper programs are open.

STEP 2: stop and wait. Ask which numbers I want deleted.

STEP 3: delete only what I choose. First say what will be deleted and that it cannot be undone, and wait for my yes.
Never delete documents, photos, videos, the Downloads folder, the Desktop, system files, installers kept by Windows or the memory file.
Do not follow folder shortcuts. Leave files that are in use.
Do not repair the system, network or registry, and do not uninstall programs.

At the end, tell me how much was freed and how much is free now.`
 }
};

const el = id => document.getElementById(id);
let atual = "pt";
function traduzir(l) {
 atual = l;
 el("limpar").textContent = manutencao[l].botao;
 el("como").textContent = manutencao[l].como;
 el("ver").textContent = manutencao[l].ver;
 el("pedido").value = manutencao[l].pedido;
 el("aviso-copia").textContent = "";
}
el("pt").addEventListener("click", () => traduzir("pt"));
el("en").addEventListener("click", () => traduzir("en"));
el("limpar").addEventListener("click", async () => {
 try {
  await navigator.clipboard.writeText(manutencao[atual].pedido);
  el("aviso-copia").textContent = manutencao[atual].copiado;
 } catch {
  el("detalhes").open = true;
  el("pedido").select();
  el("aviso-copia").textContent = manutencao[atual].falhou;
 }
});
traduzir("pt");
})();
