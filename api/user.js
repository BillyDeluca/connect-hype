<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Connect Hype · Painel</title>
<style>
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);
--bg:#f6f3f7;--card:#fff;--tx:#1c1220;--mut:#76687d;--bd:#e3d9e7;--pk:#d6247f;--gr:#12a150;--rd:#d8343b;--bl:#2a78d6;--in:#f1ecf3}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0d0a10;--card:#171019;--tx:#f3eaf6;--mut:#9d8ca6;--bd:#2c1f33;--pk:#ff3d9a;--gr:#22d27a;--rd:#ff5560;--bl:#4da3ff;--in:#20162a}}
:root[data-theme="dark"]{--bg:#0d0a10;--card:#171019;--tx:#f3eaf6;--mut:#9d8ca6;--bd:#2c1f33;--pk:#ff3d9a;--gr:#22d27a;--rd:#ff5560;--bl:#4da3ff;--in:#20162a}
*{box-sizing:border-box}html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--tx);font:15px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--bd);background:var(--card)}
h1{font-size:16px;margin:0;letter-spacing:.08em;text-transform:uppercase}h1 b{color:var(--pk)}
nav{display:flex;gap:6px;padding:10px 14px;overflow-x:auto}
nav button{white-space:nowrap}
main{padding:0 14px 40px;max-width:1000px;margin:auto}
button,.btn{background:var(--in);color:var(--tx);border:1px solid var(--bd);border-radius:8px;padding:8px 12px;font:inherit;cursor:pointer}
button.on,button.pri{background:var(--pk);color:#fff;border-color:var(--pk)}
button.dng{color:var(--rd)}button.sm{padding:4px 8px;font-size:13px}
input,select,textarea{width:100%;background:var(--in);color:var(--tx);border:1px solid var(--bd);border-radius:8px;padding:9px;font:inherit}
label{display:block;font-size:13px;color:var(--mut);margin:10px 0 0}label input,label select,label textarea{margin-top:4px;color:var(--tx)}
fieldset{border:1px solid var(--bd);border-radius:8px;margin:10px 0 0;padding:6px 10px}legend{font-size:13px;color:var(--mut)}
.chk{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:2px 10px}.chk label{display:flex;gap:6px;align-items:center;margin:2px 0;color:var(--tx)}.chk input{width:auto;margin:0}
.card{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:14px;margin-top:12px}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.sp{flex:1}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}.stat{background:var(--card);border:1px solid var(--bd);border-radius:12px;text-align:center;padding:12px 4px}.stat b{display:block;font-size:26px}.stat span{font-size:11px;color:var(--mut);letter-spacing:.1em}
.tw{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:8px 6px;border-bottom:1px solid var(--bd);vertical-align:top}th{color:var(--mut);font-size:12px;font-weight:600}
.tag{display:inline-block;padding:1px 8px;border-radius:99px;font-size:12px;border:1px solid var(--bd);margin:1px}
.t0{color:var(--rd);border-color:var(--rd)}.t1{color:var(--bl);border-color:var(--bl)}.tc{color:var(--gr);border-color:var(--gr)}.tk{color:var(--pk);border-color:var(--pk)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:560px){.two{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,1fr)}}
.mut{color:var(--mut)}.lbl{font-size:11px;letter-spacing:.1em;color:var(--mut);margin:10px 0 4px}.err{color:var(--rd);font-size:13px;margin-top:8px}
#md{position:fixed;inset:0;background:#000a;display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 16px) 12px 40px;z-index:5}
#md>div{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:16px;width:100%;max-width:520px}
.lg{max-width:360px;margin:12vh auto 0}
.app{display:flex}
aside{position:fixed;inset:0 auto 0 0;width:230px;background:var(--card);border-right:1px solid var(--bd);display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top,0px) + 16px) 12px calc(env(safe-area-inset-bottom,0px) + 12px);z-index:3}
.brand{font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:15px;padding:4px 10px 16px}.brand b{color:var(--pk)}
aside nav{display:flex;flex-direction:column;gap:2px;overflow-y:auto;flex:1;padding:0}
aside nav button{display:flex;align-items:center;gap:10px;text-align:left;border:0;background:transparent;padding:10px;border-radius:10px;color:var(--mut)}
aside nav button.on{background:var(--pk);color:#fff}aside nav button:hover:not(.on){background:var(--in);color:var(--tx)}
.ic{width:22px;text-align:center}.me{border-top:1px solid var(--bd);padding-top:10px;display:flex;justify-content:space-between;align-items:center;gap:8px}.me .lb{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.app main{margin:0 0 0 230px;flex:1;min-width:0;max-width:none;padding:24px 28px 60px}.page{max-width:1040px;margin:0 auto}
.card{padding:16px;margin-top:14px;border-radius:14px}.gh{display:flex;align-items:center;gap:8px;margin:22px 0 -4px}.al{border-color:var(--rd)}.ok{border-color:var(--gr)}
td,th{padding:10px 8px}tr:last-child td{border-bottom:0}th{text-transform:uppercase;letter-spacing:.06em;font-size:11px}
@media(max-width:700px){aside{width:60px;padding-left:6px;padding-right:6px}.brand{display:none}aside .lb{display:none}.app main{margin-left:60px;padding:14px 12px 60px}aside nav button{justify-content:center}.me{justify-content:center}}
@media print{body>*:not(#md){display:none!important}#md{position:static;display:block!important;background:none;padding:0}#md>div{max-width:none;border:0;background:#fff;color:#000}.noprint{display:none!important}}
</style>
</head>
<body>
<div id="app"><p class="mut" style="padding:20px">Carregando…</p></div>
<div id="md"><div id="mb"></div></div>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
<script>
const SBURL="https://znscdjqrlzuiihbwqlro.supabase.co",SBKEY="sb_publishable_fEEMnmdqWPrFSXEJc4mHlg_gPKAaCkW";
const SB=supabase.createClient(SBURL,SBKEY),PUB=SBURL+"/storage/v1/object/public/fotos/";
const LADOS=["Irmandade","Del Cartel"],TIPOS=["RP","Evento","Reunião"],MODELOS=["Contrato","Ticket"];
const PERMS=[["rps_ver","Ver RPs"],["rps_edit","Registrar RPs"],["fam","Gerenciar famílias"],["prod","Gerenciar produtos"],["usr","Gerenciar usuários"],["dom","Gerenciar Dominas"],["loc","Gerenciar mapas"],["srv","Gerenciar lados"],["fam_ver","Ver famílias (só leitura)"],["prod_ver","Ver produtos (só leitura)"],["loc_ver","Ver mapas e CDS (só leitura)"]];
const PRESET={Admin:PERMS.map(p=>p[0]),Staff:["rps_ver","rps_edit","fam","prod","dom","loc","srv"],"Criador":["rps_ver","rps_edit","fam_ver","prod_ver","loc_ver"]};
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&","<":"<",">":">","\u0022":""","\u0027":"'"}[c]));
const fmt=d=>d?d.split("-").reverse().join("/"):"";
const today=new Date().toISOString().slice(0,10);
let db=null,me=null,shown=0,tab="painel",S={families:[],products:[],rps:[],users:[],dominas:[],locais:[],lados:[],temp:[]},got={},per={a:today.slice(0,8)+"01",b:today},sid="";
try{sid=sessionStorage.getItem("ch_u")||""}catch(e){}
async function sha(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("ch:"+t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
const U=id=>S.users.find(u=>u.id===id),F=id=>S.families.find(f=>f.id===id);
const can=p=>me&&(me.nivel==="Admin"||(me.perms||[]).includes(p));
const wk=()=>{const d=new Date(),m=new Date(d);m.setDate(d.getDate()-((d.getDay()+6)%7));const e=new Date(m);e.setDate(m.getDate()+6);return[m.toLocaleDateString("sv"),e.toLocaleDateString("sv")]};
const need=f=>f.modelo==="Contrato"?2:f.modelo==="Ticket"?1:0;
const pend=()=>{const[a,b]=wk(),c={};S.rps.filter(r=>r.tipo==="RP"&&r.data>=a&&r.data<=b).forEach(r=>(r.fams||[]).forEach(i=>c[i]=(c[i]||0)+1));return S.families.filter(f=>need(f)&&(c[f.id]||0)<need(f)).map(f=>({f,n:c[f.id]||0,need:need(f)}))};
const alertHtml=()=>{const p=pend(),ex=S.temp.filter(t=>t.enc!=="Sim"&&tEnd(t)<new Date());let h="";
 if(p.length)h+=`<div class="card al"><b style="color:var(--rd)">⚠️ Faltam RPs nesta semana (${p.length})</b><div class="mut" style="font-size:12px">Contrato: 2 por semana · Ticket: 1 por semana (segunda a domingo)</div><div style="margin-top:8px">${p.map(x=>`<div class="row"><span class="sp">${esc(x.f.nome)} ${tag(x.f.modelo,x.f.modelo==="Contrato"?"tc":"tk")}</span><b>${x.n}/${x.need}</b></div>`).join("")}</div></div>`;
 if(ex.length)h+=`<div class="card al"><b style="color:var(--rd)">⏰ Produtos temporários vencidos (${ex.length})</b><div style="margin-top:8px">${ex.map(t=>`<div class="row"><span class="sp">${esc(t.produto)}</span><span class="mut">${(t.fams||[]).map(i=>esc(F(i)?.nome||"?")).join(", ")}</span></div>`).join("")}</div><div class="mut" style="font-size:12px;margin-top:6px">Marque como "Encerrado" na aba Produtos temporários para parar de avisar.</div></div>`;
 return h||'<div class="card ok">✅ Tudo em dia: RPs da semana e produtos temporários.</div>'};
const items=p=>p.itens||(p.subs||[]).map(n=>({n}));
const money=(v,u)=>v==null?"":u==="%"?v+"%":"R$ "+Number(v).toLocaleString("pt-BR");
const rng=(i,u)=>i.min==null?"":(i.max==null||i.max===i.min?money(i.min,u):money(i.min,u)+" – "+money(i.max,u));
const prodOpts=()=>S.products.map(p=>p.nome);
const userOpts=()=>S.users.map(u=>[u.id,u.nome]);
const famOpts=()=>S.families.map(f=>[f.id,f.nome+" ("+(f.lado||"-")+")"]);
const tag=(t,c="")=>t?`<span class="tag ${c}">${esc(t)}</span>`:"";
const lc=l=>["t0","t1","tc","tk"][Math.max(0,LADOS.indexOf(l))%4];

const LOCCD=[["cd_bunker","Bunker"],["cd_gar","Garagem"],["cd_bau","Baú"],["cd_rota","NPC de rota"],["cd_farm","NPC de farm"],["cd_lite","Lite game"],["cd_roupa","Loja de roupa"],["cd_dep","Loja de departamento"],["cd_craft","Mesa de craft"]];
const SERV=["Polícia","Bombeiros","Hospital","Milícia","Cúpula"];
function syncLados(){const L=[...S.lados].sort((a,b)=>(a.ord||0)-(b.ord||0)||(a.nome||"").localeCompare(b.nome||""));if(!L.length)return;LADOS.splice(0,LADOS.length,...L.filter(x=>x.tipo!=="Serviço").map(x=>x.nome));SERV.splice(0,SERV.length,...L.filter(x=>x.tipo==="Serviço").map(x=>x.nome))}
const ilOpts=()=>S.families.filter(f=>f.tablet).sort((a,b)=>a.tablet.localeCompare(b.tablet)).map(f=>[f.id,f.tablet+" · "+f.nome+" ("+(f.lado||"-")+")"]);
const fOf=p=>S.families.filter(f=>[f.p1,f.p2].some(x=>x&&(x===p.nome||x.startsWith(p.nome+" › "))));
const tEnd=t=>{const d=new Date((t.inicio||today)+"T23:59:59");d.setDate(d.getDate()+(Number(t.dias)||7));return d};
const tLeft=t=>Math.max(0,Math.ceil((tEnd(t)-new Date())/864e5));
let fso="tablet";
const famSort=(a,b)=>{const k=fso==="lado"?[a.lado,b.lado]:fso==="prod"?[a.p1,b.p1]:[a.tablet,b.tablet];return(k[0]||"zzz").localeCompare(k[1]||"zzz")||(a.tablet||"").localeCompare(b.tablet||"")};
const famSel=()=>`<select id="fso" style="width:auto">${[["tablet","Ilegal"],["lado","Lado do crime"],["prod","Produtos"]].map(([v,l])=>`<option value="${v}"${fso===v?" selected":""}>Ordenar: ${l}</option>`).join("")}</select>`;
let mso="nome";
const mapSort=(a,b)=>{const ta=F(a.fam)?.tablet||"",tb=F(b.fam)?.tablet||"";let c=0;if(mso==="ilegal")c=(ta||"zzz").localeCompare(tb||"zzz");else if(mso==="tipo")c=(a.tipo||"").localeCompare(b.tipo||"");else if(mso==="status")c=(F(a.fam)?1:0)-(F(b.fam)?1:0);return c||(a.nome||"").localeCompare(b.nome||"")};
const mapSel=()=>`<select id="mso" style="width:auto">${[["nome","Nome"],["ilegal","Ilegal"],["tipo","Tipo"],["status","Livre / ocupada"]].map(([v,l])=>`<option value="${v}"${mso===v?" selected":""}>Ordenar: ${l}</option>`).join("")}</select>`;
const freeIl=()=>{const used=new Set(S.families.map(f=>f.tablet)),fr=Array.from({length:70},(_,i)=>"Ilegal"+String(i+1).padStart(2,"0")).filter(t=>!used.has(t));return`<div class="card"><b>Ilegais livres</b> <span class="tag tc">${fr.length} de 70</span><div style="margin-top:8px">${fr.map(t=>`<span class="tag tc">${t.slice(6)}</span>`).join("")||'<span class="mut">Nenhum livre</span>'}</div></div>`};
async function setLados(l){if(l.length)await save("config","lados",{lista:l})}
const ladosCard=()=>`<div class="card"><b>Lados do crime</b><div style="margin:8px 0">${LADOS.map(l=>`<span class="tag ${lc(l)}">${esc(l)} <button class="sm" data-rl="${esc(l)}" style="border:0;background:none;padding:0 2px;color:inherit">×</button></span>`).join("")}</div><div class="row"><input id="nl" placeholder="Novo lado (ex.: Anonymous)" style="flex:1;width:auto"><button data-al="1">Adicionar</button></div></div>`;
let curFotos=[],editId="";
const tabOpts=()=>Array.from({length:70},(_,i)=>{const t="Ilegal"+String(i+1).padStart(2,"0"),u=S.families.find(f=>f.tablet===t&&f.id!==editId);return[t,u?t+" (em uso: "+u.nome+")":t]});
const fotosHtml=()=>curFotos.map(i=>`<span style="position:relative;display:inline-block;margin:2px"><img src="${PUB}${esc(i)}" style="height:64px;border-radius:6px"><button class="sm dng" data-rf="${esc(i)}" style="position:absolute;top:0;right:0;padding:0 5px">×</button></span>`).join("")||'<span class="mut">Sem fotos</span>';
const CFG={
 families:{t:"Família",perm:"fam",f:[
  {k:"nome",l:"Nome da família",r:1},{k:"tablet",l:"Tablet (Ilegal01 a Ilegal70)",t:"sel",o:tabOpts,r:1},{k:"lado",l:"Lado",t:"sel",o:LADOS},{k:"modelo",l:"Modelo (contrato ou ticket)",t:"sel",o:MODELOS},
  {k:"lider",l:"Líder"},{k:"idl",l:"ID"},{k:"tel",l:"Telefone"},{k:"local",l:"Local"},
  {k:"p1",l:"Produto 1",t:"sel",o:prodOpts},{k:"p2",l:"Produto 2",t:"sel",o:prodOpts},{k:"donates",l:"Donates",t:"num"}],
  h:["Ilegal","Família","Lado","Modelo","Produtos","Líder"],
  r:f=>[`<b>${esc(f.tablet||"—")}</b>`,esc(f.nome),tag(f.lado,lc(f.lado)),tag(f.modelo,f.modelo==="Contrato"?"tc":"tk"),[f.p1,f.p2].filter(Boolean).map(n=>esc(n.split(" › ")[0])).join(", ")||"—",esc(f.lider)],sort:(a,b)=>(a.nome||"").localeCompare(b.nome||"")},
 products:{t:"Produto",perm:"prod",f:[{k:"nome",l:"Nome do produto",r:1},{k:"un",l:"Unidade dos valores (R$ ou %)"},{k:"itens",l:"Subprodutos (um por linha: Nome ; valor mín ; valor máx)",t:"items"}],
  h:["Produto","Subprodutos (valores)","Famílias por lado"],r:p=>[`<b>${esc(p.nome)}</b>`,items(p).map(i=>`<div>${esc(i.n)} <span class="mut">${rng(i,p.un)}</span></div>`).join("")||'<span class="mut">—</span>',LADOS.map(l=>tag(l+": "+fOf(p).filter(f=>f.lado===l).length,lc(l))).join("")+`<br><span class="mut">Total: ${fOf(p).length}</span>`],sort:(a,b)=>(a.nome||"").localeCompare(b.nome||"")},
 rps:{t:"RP",perm:"rps_edit",f:[
  {k:"data",l:"Data",t:"date",r:1},{k:"tipo",l:"Tipo",t:"sel",o:TIPOS,r:1},{k:"lado",l:"Lado do crime",t:"sel",o:()=>[...LADOS,"Ambos"]},
  {k:"fams",l:"Famílias envolvidas",t:"multi",o:famOpts},{k:"ausentes",l:"Famílias ausentes (chamadas, mas não compareceram)",t:"multi",o:famOpts},{k:"recusou",l:"Famílias que não quiseram participar",t:"multi",o:famOpts},{k:"srv",l:"Serviços usados no conteúdo",t:"multi",o:SERV},{k:"criadores",l:"Criadores de conteúdo",t:"multi",o:userOpts},
  {k:"aux",l:"Auxiliares",t:"multi",o:userOpts},{k:"obs",l:"Descrição do RP",t:"area",r:1}],
  h:["Data","Tipo","Lado","Famílias","Criador / aux."],
  r:x=>[fmt(x.data),tag(x.tipo,"tk"),tag(x.lado,lc(x.lado)),(x.fams||[]).map(i=>tag(F(i)?.nome||"?")).join(""),esc(U(x.criador)?.nome||"—")+((x.aux||[]).length?`<br><span class="mut">${(x.aux||[]).map(i=>esc(U(i)?.nome||"?")).join(", ")}</span>`:"")],sort:(a,b)=>(b.data||"").localeCompare(a.data||"")},
 locais:{t:"Mapa",title:"Mapas",perm:"loc",f:[{k:"fam",l:"Ilegal (deixe em branco se o mapa estiver livre; o lado vem da família)",t:"sel",o:ilOpts},{k:"nome",l:"Nome do mapa",r:1},{k:"tipo",l:"Tipo",t:"sel",o:["Favela","QG","Gueto"],r:1},{k:"fotos",l:"Fotos do local",t:"fotos"},...LOCCD.map(([k,l])=>({k,l:"CDS · "+l})),{k:"obs",l:"Observações",t:"area"}],
  h:["Mapa","Tipo","Ilegal","Fotos","CDs"],
  r:x=>[`<b>${esc(x.nome)}</b>`,tag(x.tipo,"tk")+tag(F(x.fam)?.lado||x.lado,lc(F(x.fam)?.lado||x.lado)),F(x.fam)?`<b>${esc(F(x.fam).tablet||"")}</b><br><span class="mut">${esc(F(x.fam).nome)}</span>`:'<span class="tag tc">● Livre</span>',(x.fotos||[]).map(i=>`<img src="${PUB}${esc(i)}" style="height:48px;border-radius:6px;margin:1px">`).join("")||'<span class="mut">—</span>',LOCCD.filter(([k])=>x[k]).map(([k,l])=>`<div><span class="mut">${l}:</span> ${esc(x[k])}</div>`).join("")||'<span class="mut">—</span>'],sort:(a,b)=>(a.nome||"").localeCompare(b.nome||"")},
 temp:{t:"Produto temporário",title:"Produtos temporários",perm:"prod",f:[{k:"produto",l:"Produto",r:1},{k:"fams",l:"Famílias com o produto",t:"multi",o:famOpts},{k:"inicio",l:"Data de início",t:"date",r:1},{k:"dias",l:"Duração (dias)",t:"num"},{k:"enc",l:"Encerrado? (Sim para parar de avisar)",t:"sel",o:["Não","Sim"]},{k:"obs",l:"Observações",t:"area"}],
  h:["Produto","Famílias","Início","Fim","Situação"],
  r:t=>[`<b>${esc(t.produto)}</b>`,(t.fams||[]).map(i=>tag(F(i)?.nome||"?")).join("")||"—",fmt(t.inicio),fmt(tEnd(t).toLocaleDateString("sv")),t.enc==="Sim"?tag("Encerrado"):tEnd(t)<new Date()?tag("Vencido","t0"):tag("Faltam "+tLeft(t)+" dia(s)","tc")],sort:(a,b)=>(b.inicio||"").localeCompare(a.inicio||"")},
 lados:{t:"Lado",title:"Lados",perm:"srv",f:[{k:"nome",l:"Nome do lado (não dá para renomear depois)",r:1},{k:"tipo",l:"Tipo",t:"sel",o:["Crime","Serviço"],r:1},{k:"resp",l:"Responsável"},{k:"tel",l:"Contato"},{k:"obs",l:"Observações",t:"area"}],
  h:["Lado","Tipo","Responsável","Contato","Famílias","RPs / usos no conteúdo"],
  r:x=>[`<b>${esc(x.nome)}</b>`,tag(x.tipo,x.tipo==="Serviço"?"tc":lc(x.nome)),esc(x.resp)||"—",esc(x.tel)||"—",x.tipo==="Serviço"?"—":S.families.filter(f=>f.lado===x.nome).length,x.tipo==="Serviço"?S.rps.filter(r=>(r.srv||[]).includes(x.nome)).length:S.rps.filter(r=>r.lado===x.nome).length],sort:(a,b)=>(a.ord||0)-(b.ord||0)},
 dominas:{t:"Domina",perm:"dom",f:[{k:"data",l:"Data (sexta-feira)",t:"date",r:1},{k:"fams",l:"Famílias participantes e membros presentes",t:"fmem",o:famOpts},{k:"obs",l:"Observações",t:"area"}],
  h:["Data","Famílias (membros)","Prêmio (30+ membros)"],
  r:d=>[fmt(d.data),(d.fams||[]).map(x=>tag((F(x.f)?.nome||"?")+" · "+x.m,x.m>=30?"tc":"")).join(""),(d.fams||[]).filter(x=>x.m>=30).map(x=>tag("🏆 "+(F(x.f)?.nome||"?"),"tc")).join("")||'<span class="mut">—</span>'],sort:(a,b)=>(b.data||"").localeCompare(a.data||"")},
 users:{t:"Usuário",title:"Criadores e acessos",perm:"usr",f:[
  {k:"nome",l:"Nome",r:1},{k:"idj",l:"ID"},{k:"tel",l:"Telefone"},{k:"lado",l:"Lado do crime",t:"sel",o:LADOS},{k:"perso",l:"Personagem"},
  {k:"login",l:"Login",r:1},{k:"senha",l:"Senha (em branco mantém a atual)",t:"pwd"},
  {k:"nivel",l:"Nível de acesso",t:"sel",o:Object.keys(PRESET),r:1},{k:"perms",l:"Permissões individuais",t:"multi",o:PERMS}],
  h:["Nome","Login","Nível","Lado","Personagem"],
  r:u=>[`<b>${esc(u.nome)}</b>`,esc(u.login),tag(u.nivel,"tk")+`<br><span class="mut">${u.nivel==="Admin"?"acesso total":(u.perms||[]).map(p=>esc(PERMS.find(x=>x[0]===p)?.[1]||p)).join(", ")}</span>`,tag(u.lado,lc(u.lado)),esc(u.perso)],sort:(a,b)=>(a.nome||"").localeCompare(b.nome||"")}
};
const TABS=[["painel","Painel",()=>me,"📊"],["rps","Conteúdo criado",()=>can("rps_ver"),"🎬"],["dominas","Dominas",()=>can("rps_ver"),"⚔️"],["families","Famílias",()=>can("fam")||can("fam_ver"),"👥"],["products","Produtos",()=>can("prod")||can("prod_ver"),"📦"],["temp","Produtos temporários",()=>can("prod")||can("prod_ver"),"⏳"],["locais","Mapas",()=>can("loc")||can("loc_ver"),"🗺️"],["lados","Lados",()=>can("rps_ver"),"🏴"],["users","Criadores e acessos",()=>can("usr"),"🔑"]];

function fieldHtml(f,v){const id="f_"+f.k,o=(typeof f.o==="function"?f.o():f.o||[]).map(x=>Array.isArray(x)?x:[x,x]);
 if(f.t==="fotos")return`<fieldset><legend>${f.l}</legend><div id="fl">${fotosHtml()}</div><input type="file" id="f_fotos_in" accept="image/*" multiple></fieldset>`;
 if(f.t==="items")return`<label>${f.l}<textarea id="${id}" rows="8" placeholder="FIVE ; 30000 ; 35000">${esc((v||[]).map(i=>i.n+" ; "+(i.min??"")+" ; "+(i.max??"")).join("\n"))}</textarea></label>`;
 if(f.t==="fmem")return`<fieldset><legend>${f.l}</legend><div id="${id}">${o.map(([a,b])=>{const x=(v||[]).find(y=>y.f===a);return`<div class="row" style="margin:3px 0"><label style="display:flex;gap:6px;align-items:center;margin:0;color:var(--tx);flex:1"><input type="checkbox" value="${esc(a)}" style="width:auto"${x?" checked":""}>${esc(b)}</label><input type="number" min="0" placeholder="membros" style="width:100px" value="${x?x.m:""}"></div>`}).join("")||'<span class="mut">Nada cadastrado ainda</span>'}</div></fieldset>`;
 if(f.t==="sel")return`<label>${f.l}<select id="${id}"><option value="">—</option>${o.map(([a,b])=>`<option value="${esc(a)}"${a===v?" selected":""}>${esc(b)}</option>`).join("")}</select></label>`;
 if(f.t==="multi")return`<fieldset><legend>${f.l}</legend><div class="chk" id="${id}">${o.map(([a,b])=>`<label><input type="checkbox" value="${esc(a)}"${(v||[]).includes(a)?" checked":""}>${esc(b)}</label>`).join("")||'<span class="mut">Nada cadastrado ainda</span>'}</div></fieldset>`;
 if(f.t==="area"||f.t==="lines")return`<label>${f.l}<textarea id="${id}" rows="3">${esc(f.t==="lines"?(v||[]).join("\n"):v||"")}</textarea></label>`;
 return`<label>${f.l}<input id="${id}" type="${f.t==="date"?"date":f.t==="num"?"number":f.t==="pwd"?"password":"text"}" value="${f.t==="pwd"?"":esc(v??"")}" autocomplete="off"></label>`}
function readField(f){const e=$("#f_"+f.k);if(f.t==="fotos")return curFotos.slice();if(f.t==="items"){const nm=x=>{x=String(x??"").trim();return x===""?undefined:Number(x.replace(/\./g,"").replace(",","."))};return e.value.split("\n").map(l=>l.split(";").map(s=>s.trim())).filter(p=>p[0]).map(p=>{const mn=nm(p[1]),mx=nm(p[2]);const o={n:p[0]};if(mn!=null&&!isNaN(mn))o.min=mn;o.max=(mx!=null&&!isNaN(mx))?mx:o.min;return o})}if(f.t==="fmem")return[...e.children].filter(r=>r.querySelector("input[type=checkbox]")?.checked).map(r=>({f:r.querySelector("input[type=checkbox]").value,m:Number(r.querySelector("input[type=number]").value)||0}));if(f.t==="multi")return[...e.querySelectorAll("input:checked")].map(i=>i.value);
 if(f.t==="lines")return e.value.split("\n").map(s=>s.trim()).filter(Boolean);if(f.t==="num")return Number(e.value)||0;return e.value.trim()}

function openForm(col,id){const c=CFG[col];let it=S[col].find(x=>x.id===id)||{};if(col==="rps"&&!it.criadores&&it.criador)it={...it,criadores:[it.criador]};if(col==="temp"&&!id)it={dias:7,inicio:today,enc:"Não"};curFotos=[...(it.fotos||[])];editId=id||"";
 $("#mb").innerHTML=`<h3 style="margin:0">${id?"Editar":"Novo"} · ${c.t}</h3>${c.f.map(f=>fieldHtml(f,it[f.k])).join("")}<div class="err" id="er"></div><div class="row" style="margin-top:14px"><button class="pri" id="sv">Salvar</button><button id="cx">Cancelar</button></div>`;
 $("#md").style.display="flex";$("#cx").onclick=closeM;
 if(col==="lados"&&id)$("#f_nome").readOnly=true;
 if(col==="users"){const n=$("#f_nivel");n.onchange=()=>{const p=PRESET[n.value]||[];$("#f_perms").querySelectorAll("input").forEach(i=>i.checked=p.includes(i.value))};if(!id)n.value="Criador",n.onchange()}
 $("#sv").onclick=async()=>{const o={};const fi=$("#f_fotos_in");if(fi&&fi.files.length){try{for(const fl of fi.files){const p=crypto.randomUUID()+"."+((fl.name.split(".").pop()||"jpg").toLowerCase());const{error}=await SB.storage.from("fotos").upload(p,fl,{contentType:fl.type});if(error)throw error;curFotos.push(p)}}catch(e){return $("#er").textContent="Falha no upload: "+(e.message||"")}}for(const f of c.f){o[f.k]=readField(f);if(f.r&&!o[f.k]&&f.t!=="pwd")return $("#er").textContent="Preencha: "+f.l}
  if(col==="locais")o.lado=F(o.fam)?.lado||"";
  if(col==="lados")o.ord=it.ord||Date.now();
  if(col==="rps"){if(!id){o.cad=new Date().toISOString();o.por=me.id}else if(it.cad){o.cad=it.cad;o.por=it.por}}
  if(col==="families"&&o.tablet&&S.families.find(x=>x.tablet===o.tablet&&x.id!==id))return $("#er").textContent="Esse tablet já está em uso por outra família";
  if(col==="users"){o.login=o.login.toLowerCase();const dup=S.users.find(u=>u.login===o.login&&u.id!==id);if(dup)return $("#er").textContent="Esse login já existe";
   if(!/^[a-z0-9._-]{2,30}$/.test(o.login))return $("#er").textContent="Login: use só letras minúsculas, números, ponto, hífen ou _";
   const pw=o.senha;delete o.senha;if(pw||!it.uid||it.login!==o.login){if(!pw)return $("#er").textContent="Defina uma senha (mín. 6 caracteres) para este login";try{o.uid=(await api("save",{login:o.login,senha:pw,uid:it.uid})).uid}catch(e){return $("#er").textContent=e.message}}else o.uid=it.uid}
  await save(col,id||crypto.randomUUID(),o);closeM()}}
async function save(col,id,o){try{await db.collection(col).doc(id).set(o)}catch(e){alert("Não foi possível salvar: "+(e.message||e.code))}}
const closeM=()=>{$("#md").style.display="none"};

let rq={q:"",f:"",t:"Todos",l:""},opn={};
function rpsCard(r){const ed=can("rps_edit"),cr=r.criadores||(r.criador?[r.criador]:[]),ax=r.aux||[],ob=r.obs||"",long=ob.length>220,op=opn[r.id];
 const chips=a=>a.map(i=>`<span class="tag tk">${esc(U(i)?.nome||"?")}</span>`).join("");
 const fch=(a,c="")=>a.map(i=>`<span class="tag ${c}">${esc(F(i)?.nome||"?")}</span>`).join("");
 const sec=(t,h)=>h?`<div class="lbl">${t}</div>${h}`:"";
 return`<div class="card"><div class="row" style="font-size:12px"><span class="tag tk">${esc(r.tipo)}</span><span class="mut">📅 ${fmt(r.data)}</span>${r.cad?`<span class="mut">· ${esc(new Date(r.cad).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"}))} por <b style="color:var(--tx)">${esc(U(r.por)?.login||"?")}</b></span>`:""}<span class="sp"></span>${ed?`<button class="sm" data-e="rps|${r.id}">Editar</button> <button class="sm dng" data-d="rps|${r.id}">Excluir</button>`:""}</div>
 <p style="white-space:pre-wrap;margin:10px 0 4px">${esc(long&&!op?ob.slice(0,220)+"…":ob)}</p>${long?`<button class="sm" data-ov="${r.id}">${op?"Ocultar":"Ver completo"}</button>`:""}
 ${sec("CRIADORES",chips(cr))}${sec("AUXILIARES",chips(ax))}${sec("FAMÍLIAS",fch(r.fams||[]))}${sec("AUSENTES",fch(r.ausentes||[],"t0"))}${sec("NÃO QUISERAM PARTICIPAR",fch(r.recusou||[],"t0"))}${sec("SERVIÇOS USADOS",(r.srv||[]).map(k=>`<span class="tag tc">${esc(k)}</span>`).join(""))}</div>`}
function rpsCards(){const q=rq.q.toLowerCase(),fq=rq.f.toLowerCase();
 const rs=[...S.rps].sort((a,b)=>(b.data||"").localeCompare(a.data||"")||(b.cad||"").localeCompare(a.cad||"")).filter(r=>(rq.t==="Todos"||r.tipo===rq.t)&&(!rq.l||(r.lado||"")===rq.l)&&(!q||(r.obs||"").toLowerCase().includes(q))&&(!fq||(r.fams||[]).some(i=>(F(i)?.nome||"").toLowerCase().includes(fq))));
 const keys=[...LADOS,...new Set(rs.map(r=>r.lado).filter(l=>l&&!LADOS.includes(l)))];
 const out=[...keys,""].map(k=>{const a=rs.filter(r=>(r.lado||"")===k);return a.length?`<div class="gh">${tag(k||"Sem lado",LADOS.includes(k)?lc(k):"")}<b>${a.length}</b></div>`+a.map(rpsCard).join(""):""}).join("");
 return out||'<div class="card mut">Nenhum registro encontrado.</div>'}
function rpsView(){const ed=can("rps_edit"),n=t=>S.rps.filter(r=>r.tipo===t).length;
 return`<div class="row" style="margin-top:12px"><h2 style="margin:0;font-size:18px">Conteúdo criado</h2><span class="tag">${S.rps.length} registros</span><span class="sp"></span>${ed?`<button class="pri" data-n="rps">+ Cadastrar</button>`:""}</div>
 <div class="row" style="margin-top:10px"><input id="rq" placeholder="Buscar por descrição…" value="${esc(rq.q)}" style="flex:2;min-width:160px;width:auto"><input id="rf" placeholder="Filtrar por família…" value="${esc(rq.f)}" style="flex:1;min-width:140px;width:auto"></div>
 <div class="row" style="margin-top:8px">${["Todos","RP","Evento","Reunião"].map(t=>`<button class="sm ${rq.t===t?"on":""}" data-rt="${t}">${t.toUpperCase()}</button>`).join("")}<span class="mut">|</span>${["all",...LADOS].map(l=>`<button class="sm ${(rq.l||"all")===l?"on":""}" data-rs="${esc(l)}">${l==="all"?"TODOS OS LADOS":esc(l).toUpperCase()}</button>`).join("")}</div>
 <div class="mut" style="font-size:12px;margin:10px 0"><b style="color:var(--tx)">${S.rps.length}</b> registros · <span style="color:var(--pk)">${n("RP")} RPs</span> · <span style="color:var(--bl)">${n("Evento")} Eventos</span> · ${n("Reunião")} Reuniões</div><div id="rl">${rpsCards()}</div>`}
function reportHtml(){const rs=S.rps.filter(r=>r.data>=per.a&&r.data<=per.b),n=t=>rs.filter(r=>r.tipo===t).length;
 const cnt=a=>{const m={};a.forEach(i=>{if(i)m[i]=(m[i]||0)+1});return Object.entries(m).sort((x,y)=>y[1]-x[1])};
 const lines=(e,nm)=>e.map(([i,v])=>`<div class="row"><span class="sp">${esc(nm(i))}</span><b>${v}</b></div>`).join("")||'<span class="mut">—</span>';
 const un=i=>U(i)?.nome||"?",fn=i=>F(i)?.nome||"?",fc=Object.fromEntries(cnt(rs.filter(r=>r.tipo==="RP").flatMap(r=>r.fams||[])));
 const sec=(t,h)=>`<h3 style="margin:16px 0 6px;font-size:13px;letter-spacing:.06em">${t}</h3>${h}`;
 return`<h2 style="margin:0">Relatório de atividade</h2><div class="mut">${fmt(per.a)} – ${fmt(per.b)} · Connect Hype</div>`
 +sec("RESUMO",`<div>RPs <b>${n("RP")}</b> · Eventos <b>${n("Evento")}</b> · Reuniões <b>${n("Reunião")}</b> · Total <b>${rs.length}</b></div>`)
 +sec("TOP CRIADORES",lines(cnt(rs.flatMap(r=>r.criadores||[r.criador])).slice(0,10),un))
 +sec("TOP AUXILIARES",lines(cnt(rs.flatMap(r=>r.aux||[])).slice(0,10),un))
 +LADOS.map(l=>sec("FAMÍLIAS · "+l.toUpperCase(),lines(S.families.filter(f=>f.lado===l).map(f=>[f.id,fc[f.id]||0]).sort((x,y)=>y[1]-x[1]).slice(0,10),fn))).join("")
 +sec("FAMÍLIAS AUSENTES",lines(cnt(rs.flatMap(r=>r.ausentes||[])),fn))
 +sec("NÃO QUISERAM PARTICIPAR",lines(cnt(rs.flatMap(r=>r.recusou||[])),fn))
 +sec("SEM PARTICIPAÇÃO EM RP",S.families.filter(f=>!fc[f.id]).map(f=>tag(f.nome+" · "+(f.lado||"-"))).join("")||'<span class="mut">—</span>')
 +sec("SERVIÇOS USADOS",lines(cnt(rs.flatMap(r=>r.srv||[])),x=>x))}
function openReport(){$("#mb").innerHTML=`<div id="rp">${reportHtml()}</div><div class="row noprint" style="margin-top:14px"><button class="pri" id="pr">Imprimir / salvar PDF</button><button id="cx">Fechar</button></div>`;$("#md").style.display="flex";$("#cx").onclick=closeM;$("#pr").onclick=()=>window.print()}
function listView(col){if(col==="rps")return rpsView();const c=CFG[col],rows=[...S[col]].sort(col==="families"?famSort:col==="locais"?mapSort:c.sort),ed=can(c.perm);
 return`<div class="row" style="margin-top:12px"><h2 style="margin:0;font-size:18px">${c.title||c.t+"s"} <span class="mut">(${rows.length})</span></h2><span class="sp"></span>${col==="families"?famSel():col==="locais"?mapSel():""}${ed?`<button class="pri" data-n="${col}">+ Novo</button>`:""}</div>
 ${col==="families"?freeIl():""}<div class="card tw"><table><tr>${c.h.map(h=>`<th>${h}</th>`).join("")}${ed?"<th></th>":""}</tr>${rows.map(x=>`<tr>${c.r(x).map(v=>`<td>${v}</td>`).join("")}${ed?`<td style="white-space:nowrap"><button class="sm" data-e="${col}|${x.id}">Editar</button> <button class="sm dng" data-d="${col}|${x.id}">Excluir</button></td>`:""}</tr>`).join("")||`<tr><td colspan="9" class="mut">Nada cadastrado ainda.</td></tr>`}</table></div>`}

function dash(){const rs=S.rps.filter(r=>r.data>=per.a&&r.data<=per.b),n=t=>rs.filter(r=>r.tipo===t).length;
 const cnt=(arr)=>{const m={};arr.forEach(i=>{if(i)m[i]=(m[i]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
 const top=(e)=>e.map(([i,v],k)=>`<div class="row"><span class="mut">${k+1}</span><span class="sp">${esc(U(i)?.nome||"?")}</span><b style="color:var(--pk)">${v}</b></div>`).join("")||'<span class="mut">Sem dados</span>';
 const fc=Object.fromEntries(cnt(rs.filter(r=>r.tipo==="RP").flatMap(r=>r.fams||[])));
 const side=l=>{const fs=S.families.filter(f=>f.lado===l).sort((a,b)=>(fc[b.id]||0)-(fc[a.id]||0)).slice(0,5);return`<div>${tag(l,lc(l))}${fs.map(f=>`<div class="row"><span class="sp">${esc(f.nome)}</span><b>${fc[f.id]||0}</b></div>`).join("")||'<div class="mut">—</div>'}</div>`};
 const sem=S.families.filter(f=>!fc[f.id]);
 return alertHtml()+`<div class="card row"><label style="margin:0">De<input type="date" id="pa" value="${per.a}"></label><label style="margin:0">Até<input type="date" id="pb" value="${per.b}"></label><span class="sp"></span><button class="pri" id="rel">📄 Gerar relatório</button></div>
 <div class="stats"><div class="stat"><b style="color:var(--pk)">${n("RP")}</b><span>RPS</span></div><div class="stat"><b style="color:var(--gr)">${n("Evento")}</b><span>EVENTOS</span></div><div class="stat"><b style="color:var(--bl)">${n("Reunião")}</b><span>REUNIÕES</span></div><div class="stat"><b>${rs.length}</b><span>TOTAL</span></div></div>
 <div class="two"><div class="card"><b>Top criadores</b><div style="margin-top:8px">${top(cnt(rs.flatMap(r=>r.criadores||[r.criador])).slice(0,5))}</div></div><div class="card"><b>Top auxiliares</b><div style="margin-top:8px">${top(cnt(rs.flatMap(r=>r.aux||[])).slice(0,5))}</div></div></div>
 <div class="card"><b>Top famílias por lado (RPs)</b><div style="margin-top:8px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">${LADOS.map(side).join("")}</div></div>
 ${(()=>{const ds=S.dominas.filter(d=>d.data>=per.a&&d.data<=per.b),pr=ds.flatMap(d=>(d.fams||[]).filter(x=>x.m>=30));return`<div class="card"><b>Dominas no período</b> <span class="tag">${ds.length}</span> <span class="tag tc">🏆 ${pr.length} premiações</span><div style="margin-top:8px">${pr.map(x=>tag((F(x.f)?.nome||"?")+" · "+x.m+" membros","tc")).join("")||'<span class="mut">Nenhuma família com 30+ membros</span>'}</div></div>`})()}
 ${(()=>{const ab={},rc={};rs.forEach(r=>{(r.ausentes||[]).forEach(i=>ab[i]=(ab[i]||0)+1);(r.recusou||[]).forEach(i=>rc[i]=(rc[i]||0)+1)});const ln=m=>Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([i,v])=>tag((F(i)?.nome||"?")+" · "+v,"t0")).join("")||'<span class="mut">Nenhuma</span>';return`<div class="two"><div class="card"><b>Famílias ausentes</b><div style="margin-top:8px">${ln(ab)}</div></div><div class="card"><b>Não quiseram participar</b><div style="margin-top:8px">${ln(rc)}</div></div></div>`})()}
 ${(()=>{const u={};rs.forEach(r=>(r.srv||[]).forEach(k=>u[k]=(u[k]||0)+1));return`<div class="card"><b>Serviços usados no conteúdo</b><div style="margin-top:8px">${SERV.map(k=>tag(k+" · "+(u[k]||0),u[k]?"tk":"")).join("")}</div></div>`})()}
 <div class="card"><b>Sem participação em RP</b> <span class="tag t0">${sem.length}</span><div style="margin-top:8px">${sem.map(f=>tag(f.nome+" · "+(f.lado||"-"))).join("")||'<span class="mut">Todas participaram</span>'}</div></div>`}

function render(){const a=$("#app");
 if(!uid)return login(a);
 if(!Object.keys(S).every(k=>got[k])){return}
 if(!me)me=S.users.find(u=>u.uid===uid)||null;
 if(!me)return login(a);
 if(me&&me.id&&!U(me.id)){me=null;return login(a)} me=U(me.id)||me;
 const vis=TABS.filter(t=>t[2]());if(!vis.find(t=>t[0]===tab))tab="painel";
 const body=tab==="painel"?dash():listView(tab);
 a.innerHTML=`<div class="app"><aside><div class="brand">Connect <b>Hype</b></div><nav>${vis.map(t=>`<button class="${t[0]===tab?"on":""}" data-t="${t[0]}"><span class="ic">${t[3]}</span><span class="lb">${t[1]}</span></button>`).join("")}</nav><div class="me"><span class="lb">${esc(me.nome)}</span><button class="sm" id="out" title="Sair">Sair</button></div></aside><main><div class="page">${body}</div></main></div>`;
 $("#out").onclick=()=>{SB.auth.signOut().then(()=>location.reload())};
 const rb=$("#rel");if(rb)rb.onclick=openReport;const pa=$("#pa");if(pa){pa.onchange=()=>{per.a=pa.value||per.a;render()};$("#pb").onchange=e=>{per.b=e.target.value||per.b;render()}}
 if(!shown){shown=1;if(pend().length||S.temp.some(t=>t.enc!=="Sim"&&tEnd(t)<new Date())){$("#mb").innerHTML=alertHtml()+'<button class="pri" id="cx" style="margin-top:12px">Entendi</button>';$("#md").style.display="flex";$("#cx").onclick=closeM}}}

let uid="",first=false;
async function api(action,body){const{data:{session}}=await SB.auth.getSession();const r=await fetch("/api/user",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+(session?.access_token||"")},body:JSON.stringify({action,...body})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||"Erro "+r.status);return j}
function mkDb(){return{collection:c=>({doc:id=>({set:async d=>{const{error}=await SB.from("docs").upsert({col:c,id,data:d});if(error)throw error},delete:async()=>{const{error}=await SB.from("docs").delete().eq("col",c).eq("id",id);if(error)throw error}}),
 onSnapshot:(next,err)=>{const load=async()=>{const{data,error}=await SB.from("docs").select("id,data").eq("col",c);if(error)return err&&err(error);next({docs:data.map(r=>({id:r.id,data:()=>r.data}))})};load();const ch=SB.channel("r_"+c).on("postgres_changes",{event:"*",schema:"public",table:"docs",filter:"col=eq."+c},load).subscribe();return()=>SB.removeChannel(ch)}})}}
function start(){db=mkDb();Object.keys(S).forEach(c=>db.collection(c).onSnapshot(sn=>{S[c]=sn.docs.map(d=>({id:d.id,...d.data()}));got[c]=1;if(c==="lados")syncLados();if($("#md").style.display!=="flex")render()},()=>{got[c]=1;render()}));setTimeout(()=>{Object.keys(S).forEach(c=>got[c]=1);render()},10000)}
function login(a){
 a.innerHTML=`<div class="card lg"><h1 style="margin-bottom:4px">Connect <b>Hype</b></h1><p class="mut" style="margin:0">${uid?"Seu acesso não tem perfil neste painel. Fale com o administrador.":first?"Primeiro acesso: informe o login do administrador e crie uma senha.":"Entre com seu login e senha."}</p>${uid?'<button id="out" style="margin-top:14px">Sair</button>':`${first?'<label>Nome<input id="ln"></label>':""}<label>Login<input id="lu" autocomplete="username" autocapitalize="none"></label><label>Senha<input id="lp" type="password" autocomplete="current-password"></label><div class="err" id="er"></div><button class="pri" id="go" style="width:100%;margin-top:14px">${first?"Criar administrador":"Entrar"}</button>`}</div>`;
 if(uid){$("#out").onclick=()=>SB.auth.signOut().then(()=>location.reload());return}
 const go=async()=>{const u=$("#lu").value.trim().toLowerCase(),p=$("#lp").value;if(!u||!p)return $("#er").textContent="Informe login e senha";$("#er").textContent="";
  try{let adopted=false;if(first)adopted=(await api("save",{login:u,senha:p,first:true,nome:($("#ln").value.trim()||u)})).adopted;
   const{data,error}=await SB.auth.signInWithPassword({email:u+"@connecthype.app",password:p});if(error)return $("#er").textContent="Login ou senha incorretos";
   uid=data.user.id;start();
   if(first&&!adopted){await db.collection("users").doc(crypto.randomUUID()).set({nome:($("#ln").value.trim()||u),login:u,uid,nivel:"Admin",perms:PRESET.Admin})}first=false}
  catch(e){$("#er").textContent=e.message}};
 $("#go").onclick=go;a.querySelectorAll("input").forEach(i=>i.onkeydown=e=>{if(e.key==="Enter")go()})}

document.addEventListener("change",e=>{if(e.target.id==="fso"){fso=e.target.value;render()}if(e.target.id==="mso"){mso=e.target.value;render()}});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="rq"){rq.q=t.value;$("#rl").innerHTML=rpsCards()}else if(t.id==="rf"){rq.f=t.value;$("#rl").innerHTML=rpsCards()}});
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.rf){curFotos=curFotos.filter(x=>x!==d.rf);$("#fl").innerHTML=fotosHtml()}else if(d.rt){rq.t=d.rt;render()}else if(d.ov){opn[d.ov]=!opn[d.ov];$("#rl").innerHTML=rpsCards()}else if(d.rs){rq.l=d.rs==="all"?"":d.rs;render()}else if(d.rl){setLados(LADOS.filter(x=>x!==d.rl))}else if(d.al){const v0=$("#nl").value.trim();if(v0&&!LADOS.includes(v0))setLados([...LADOS,v0])}else if(d.t){tab=d.t;render()}else if(d.n)openForm(d.n);else if(d.e)openForm(...d.e.split("|"));
 else if(d.d){if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="Confirmar?";setTimeout(()=>{b.dataset.arm="";b.textContent="Excluir"},3000);return}
  const[c,id]=d.d.split("|");if(c==="users"){const u0=U(id);if(u0?.uid)api("delete",{uid:u0.uid}).catch(()=>{})}if(c==="users"&&id===me.id)return alert("Você não pode excluir o próprio acesso.");db.collection(c).doc(id).delete().catch(x=>alert("Erro: "+(x.message||x.code)))}});

(async()=>{const{data:{session}}=await SB.auth.getSession();if(session){uid=session.user.id;start()}else{try{first=(await api("status")).first}catch(e){}}render()})();
</script>
</body>
</html>
