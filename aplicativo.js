const textos={
 pt:{titulo:"Seu PC com problema? Vamos cuidar dele.",sub:"Diagnóstico, cuidar e conserto guiado, um toque por vez. Sem cadastro.",entrar:"Começar o diagnóstico",pergunta:"O que está acontecendo?",proximo:"Feito, próximo passo",passo:"Passo",de:"de",fim:"Pronto. Se o problema continuar, anote o que aconteceu e procure técnico. Nunca abra a máquina.",diag:"Diagnóstico",diagt:"Escolha o sintoma e receba a causa provável.",cuidar:"Cuidar",cuidart:"Limpeza de arquivos, atualizações e espaço livre.",conserto:"Conserto guiado",consertot:"Passo a passo seguro, sem abrir a máquina.",seg:"Segurança: nunca abra a máquina nem mexa em parte elétrica. Cheiro de queimado, faísca, líquido ou bateria inchada: pare e procure técnico."},
 en:{titulo:"PC trouble? Let us take care of it.",sub:"Diagnosis, care and guided repair, one tap at a time. No signup.",entrar:"Start diagnosis",pergunta:"What is happening?",proximo:"Done, next step",passo:"Step",de:"of",fim:"Done. If the problem continues, write down what happened and call a technician. Never open the machine.",diag:"Diagnosis",diagt:"Pick the symptom and get the likely cause.",cuidar:"Care",cuidart:"File cleanup, updates and free space.",conserto:"Guided repair",consertot:"Safe step by step, without opening the machine.",seg:"Safety: never open the machine or touch electrical parts. Burning smell, sparks, liquid or swollen battery: stop and call a technician."}
};
const casos={
 pt:[
 {nome:"PC lento",passos:["Feche programas que não usa.","Reinicie o PC uma vez.","Apague arquivos da lixeira e downloads antigos.","Atualize o Windows e reinicie de novo."]},
 {nome:"Não liga",passos:["Confira se o cabo está firme na tomada e no PC, sem abrir nada.","Teste outra tomada.","Segure o botão de ligar por 10 segundos e tente de novo.","Se nada acender, pare e procure técnico."]},
 {nome:"Sem internet",passos:["Desligue o Wi-Fi, espere 10 segundos e ligue de novo.","Reinicie o roteador tirando da tomada por 30 segundos.","Reinicie o PC.","Se outros aparelhos também falham, ligue para a operadora."]},
 {nome:"Esquentando ou barulho",passos:["Feche jogos e programas pesados.","Deixe as saídas de ar livres, sem pano em cima.","Use em mesa firme, não na cama.","Se desligar sozinho ou cheirar queimado, pare e procure técnico."]},
 {nome:"Cuidar: manutenção",passos:["Atualize o sistema e os programas.","Faça cópia dos arquivos importantes.","Libere espaço apagando o que não precisa.","Reinicie uma vez por semana."]}
],
 en:[
 {nome:"Slow PC",passos:["Close programs you are not using.","Restart the PC once.","Empty the recycle bin and remove old downloads you do not need.","Update Windows and restart again."]},
 {nome:"Does not turn on",passos:["Check that the cable is firm in the wall and in the PC, without opening anything.","Try another outlet.","Hold the power button for 10 seconds and try again.","If nothing lights up, stop and call a technician."]},
 {nome:"No internet",passos:["Turn Wi-Fi off, wait 10 seconds and turn it on.","Unplug the router for 30 seconds.","Restart the PC.","If other devices also fail, call your provider."]},
 {nome:"Overheating or noise",passos:["Close games and heavy programs.","Keep the air vents free, nothing on top.","Use it on a firm table, not on the bed.","If it shuts down by itself or smells burnt, stop and call a technician."]},
 {nome:"Care: maintenance",passos:["Update the system and programs.","Back up important files.","Free space by deleting what you do not need.","Restart once a week."]}
]};
let lang="pt",atual=null,i=0;
const $=id=>document.getElementById(id);
const fixos=["titulo","sub","entrar","proximo","diag","diagt","cuidar","cuidart","conserto","consertot","seg"];
function idioma(l){lang=l;document.documentElement.lang=l==="pt"?"pt-BR":"en";fixos.forEach(k=>$(k).textContent=textos[l][k]);$("pergunta").textContent=textos[l].pergunta;if(!$("app").hidden){opcoes();if(atual!==null)mostrar();}}
function opcoes(){$("opcoes").innerHTML="";casos[lang].forEach((c,n)=>{const b=document.createElement("button");b.textContent=c.nome;b.onclick=()=>{atual=n;i=0;mostrar();};$("opcoes").appendChild(b);});}
function mostrar(){const t=textos[lang],p=casos[lang][atual].passos,fim=i>=p.length;$("passo").textContent=fim?t.fim:t.passo+" "+(i+1)+" "+t.de+" "+p.length+": "+p[i];$("proximo").hidden=fim;}
$("pt").onclick=()=>idioma("pt");$("en").onclick=()=>idioma("en");
$("entrar").onclick=()=>{$("app").hidden=false;opcoes();$("app").scrollIntoView({behavior:"smooth"});};
$("proximo").onclick=()=>{i++;mostrar();};
idioma("pt");
