const textos={
 pt:{titulo:"Seu PC com problema? Vamos cuidar dele.",sub:"Diagnóstico, cuidar e conserto guiado, um toque por vez. Sem cadastro.",entrar:"Começar o diagnóstico",pergunta:"O que está acontecendo?",proximo:"Feito, próximo passo"},
 en:{titulo:"PC trouble? Let us take care of it.",sub:"Diagnosis, care and guided repair, one tap at a time. No signup.",entrar:"Start diagnosis",pergunta:"What is happening?",proximo:"Done, next step"}
};
const casos=[
 {nome:"PC lento",passos:["Feche programas que não usa.","Reinicie o PC uma vez.","Apague arquivos da lixeira e downloads antigos.","Atualize o Windows e reinicie de novo."]},
 {nome:"Não liga",passos:["Confira se o cabo está firme na tomada e no PC, sem abrir nada.","Teste outra tomada.","Segure o botão de ligar por 10 segundos e tente de novo.","Se nada acender, pare e procure técnico."]},
 {nome:"Sem internet",passos:["Desligue o Wi-Fi, espere 10 segundos e ligue de novo.","Reinicie o roteador tirando da tomada por 30 segundos.","Reinicie o PC.","Se outros aparelhos também falham, ligue para a operadora."]},
 {nome:"Esquentando ou barulho",passos:["Feche jogos e programas pesados.","Deixe as saídas de ar livres, sem pano em cima.","Use em mesa firme, não na cama.","Se desligar sozinho ou cheirar queimado, pare e procure técnico."]},
 {nome:"Cuidar: manutenção",passos:["Atualize o sistema e os programas.","Faça cópia dos arquivos importantes.","Libere espaço apagando o que não precisa.","Reinicie uma vez por semana."]}
];
let lang="pt",atual=null,i=0;
const $=id=>document.getElementById(id);
function idioma(l){lang=l;document.documentElement.lang=l==="pt"?"pt-BR":"en";$("titulo").textContent=textos[l].titulo;$("sub").textContent=textos[l].sub;$("entrar").textContent=textos[l].entrar;$("pergunta").textContent=textos[l].pergunta;$("proximo").textContent=textos[l].proximo;}
$("pt").onclick=()=>idioma("pt");$("en").onclick=()=>idioma("en");
$("entrar").onclick=()=>{$("app").hidden=false;$("pergunta").textContent=textos[lang].pergunta;$("opcoes").innerHTML="";casos.forEach(c=>{const b=document.createElement("button");b.textContent=c.nome;b.onclick=()=>{atual=c;i=0;mostrar();};$("opcoes").appendChild(b);});$("app").scrollIntoView({behavior:"smooth"});};
function mostrar(){$("passo").textContent="Passo "+(i+1)+" de "+atual.passos.length+": "+atual.passos[i];$("proximo").hidden=false;}
$("proximo").onclick=()=>{i++;if(i<atual.passos.length)mostrar();else{$("passo").textContent="Pronto. Se o problema continuar, anote o que aconteceu e procure técnico. Nunca abra a máquina.";$("proximo").hidden=true;}};
idioma("pt");
