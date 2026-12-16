/* ===== utilidades ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={g(k,d){try{const v=localStorage.getItem('sti_'+k);return v?JSON.parse(v):d}catch(e){return d}},s(k,v){try{localStorage.setItem('sti_'+k,JSON.stringify(v));return true}catch(e){return false}}};
const DB={};['cats','procs','ips','boxes','progs'].forEach(k=>DB[k]=LS.g(k,SEED[k]));['fav','hist'].forEach(k=>DB[k]=LS.g(k,[]));['prog','notes'].forEach(k=>DB[k]=LS.g(k,{}));
DB.boxes.forEach(b=>{const s=SEED.boxes.find(x=>x.num===b.num);if(s&&s.p&&!b.p)b.p=s.p});
const save=(...k)=>(k.length?k:Object.keys(DB)).forEach(x=>LS.s(x,DB[x]));
const IC={monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',printer:'<path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/>',scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',gauge:'<path d="M12 14l4-4M3.300 19a10 10 0 1 1 17.400 0"/>',folder:'<path d="M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',network:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-2h12v2"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.300 2.700-6 6-6s6 2.700 6 6M17 11a3 3 0 1 0 0-6M21 20c0-2.500-1.500-4.500-4-5"/>',star:'<path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.500-3.500"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5"/>',moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',download:'<path d="M12 3v12M7 11l5 5 5-5M5 21h14"/>',plus:'<path d="M12 5v14M5 12h14"/>',edit:'<path d="M12 20h9M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>',wrench:'<path d="M14.700 6.300a4 4 0 0 0-5 5L3 18l3 3 6.700-6.700a4 4 0 0 0 5-5l-2.700 2.700-2.500-.5-.5-2.500z"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||IC.book}</svg>`;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),1800)}
async function copy(v,l){try{await navigator.clipboard.writeText(v)}catch(e){const a=document.createElement('textarea');a.value=v;document.body.append(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove()}toast('Copiado: '+(l??v))}
const D=$('#dlg');
function form(title,fields,onOk,ok='Salvar',intro=''){
 D.innerHTML=`<form method="dialog" id="df"><h2 style="margin-top:0">${title}</h2>${intro?`<p class="mut">${intro}</p>`:''}${fields.map(f=>`<label>${f.l}${f.t==='area'?`<textarea name="${f.k}" ${f.r?'required':''}>${esc(f.v)}</textarea>`:f.t==='select'?`<select name="${f.k}">${f.o.map(o=>`<option value="${esc(o[0])}" ${o[0]===f.v?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`:`<input name="${f.k}" type="${f.t||'text'}" value="${esc(f.v)}" ${f.r?'required':''} ${f.t==='password'?'autocomplete="off" inputmode="numeric"':''}>`}</label>`).join('')}<p class="err" id="derr" role="alert"></p><div class="row"><button type="button" class="btn ghost" id="dno">Cancelar</button><button class="btn">${ok}</button></div></form>`;
 D.showModal();$('#dno').onclick=()=>D.close();
 $('#df').onsubmit=async e=>{e.preventDefault();const r=await onOk(Object.fromEntries(new FormData(e.target)));if(r)$('#derr').textContent=r;else if($('#df')===e.target)D.close()}}
const sure=(msg,fn,ok='Excluir')=>form('Confirmar',[],()=>{fn()},ok,msg);
/* ===== cofre criptografado (AES-GCM, chave derivada do PIN) ===== */
const te=new TextEncoder(),td=new TextDecoder();
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const derive=async(pin,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},await crypto.subtle.importKey('raw',te.encode(pin),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
async function seal(key,o){const iv=crypto.getRandomValues(new Uint8Array(12));return{iv:b64(iv),d:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(o))))}}
async function unseal(key,v){return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub(v.iv)},key,ub(v.d))))}
let K=null,ITEMS=[],SALT=null,LT;
function relock(){clearTimeout(LT);LT=setTimeout(()=>{K=null;ITEMS=[];toast('Cofre bloqueado por inatividade');route()},300000)}
async function saveVault(){LS.s('vault',{salt:b64(SALT),...await seal(K,ITEMS)})}
function unlock(cb){
 if(K){relock();return cb()}
 if(!window.crypto||!crypto.subtle){toast('O cofre precisa de https (GitHub Pages).');return}
 const v=LS.g('vault',null);
 if(v)form('Desbloquear',[{k:'pin',l:'PIN de administrador',t:'password',r:1}],async x=>{try{const s=ub(v.salt),k=await derive(x.pin,s);ITEMS=await unseal(k,v);K=k;SALT=s;relock();cb()}catch(e){return 'PIN incorreto.'}},'Entrar');
 else form('Criar PIN de administrador',[{k:'pin',l:'Novo PIN (mínimo 6 dígitos ou caracteres)',t:'password',r:1},{k:'pin2',l:'Repita o PIN',t:'password',r:1}],async x=>{if(x.pin.length<6)return 'Use pelo menos 6 caracteres.';if(x.pin!==x.pin2)return 'Os PINs não conferem.';SALT=crypto.getRandomValues(new Uint8Array(16));K=await derive(x.pin,SALT);ITEMS=[];await saveVault();relock();cb()},'Criar','Este PIN protege o cofre e a edição. Se você esquecer, não há como recuperar o cofre.')}
/* ===== telas ===== */
const cat=id=>DB.cats.find(c=>c.id===id);
const procsOf=c=>DB.procs.filter(p=>p.c===c);
const cpc=(l,v)=>`<div class="cp"><div><small>${esc(l)}</small><b>${esc(v)}</b></div><button class="btn s" data-copy="${esc(v)}" aria-label="Copiar ${esc(l)}">${ic('copy')}Copiar</button></div>`;
const pct=p=>{const pr=DB.prog[p.id];return pr?Math.round(pr.done.length/p.s.length*100):0};
function procCard(p){return `<a class="card cat" href="#/p/${p.id}"><span class="ico">${ic(cat(p.c)?.i)}</span><span>${esc(p.t)}<small class="mut sm" style="display:block;font-weight:400">${esc(p.d)}${pct(p)&&!(DB.prog[p.id]||{}).fin?` · ${pct(p)}% feito`:''}</small></span></a>`}
function viewHome(){const h=new Date().getHours(),g=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
 const fav=DB.fav.map(i=>DB.procs.find(p=>p.id===i)).filter(Boolean),going=DB.procs.filter(p=>{const r=DB.prog[p.id];return r&&r.done.length&&!r.fin}),rec=DB.hist.map(i=>DB.procs.find(p=>p.id===i)).filter(Boolean).slice(0,5);
 return `<p class="mut">${g}</p><h1>Central de Suporte TI</h1><p class="mut sm" style="margin-top:.3rem"><span class="badge">${DB.procs.length} procedimentos</span> <span class="badge">${DB.ips.length} impressoras</span></p>
 ${going.length?`<h2>Continuar de onde parou</h2><div class="grid">${going.map(procCard).join('')}</div>`:''}
 <h2>Categorias</h2><div class="grid">${DB.cats.map(c=>`<a class="card cat" href="#/c/${c.id}"><span class="ico">${ic(c.i)}</span>${esc(c.n)}</a>`).join('')}</div>
 <h2>Atalhos rápidos</h2><div class="row" style="margin-top:0"><button class="btn ghost s" data-copy="192.168.10.1">${ic('copy')}Gateway</button><button class="btn ghost s" data-copy="192.168.10.2">${ic('copy')}DNS</button><button class="btn ghost s" data-copy="255.255.254.0">${ic('copy')}Máscara</button><a class="btn ghost s" target="_blank" rel="noopener" href="https://support.lenovo.com/br/pt/solutions/ht103653">${ic('ext')}Lenovo</a><a class="btn ghost s" href="#/ips">${ic('network')}IPs</a><a class="btn ghost s" href="#/caixas">${ic('folder')}Caixas</a></div>
 <h2>Favoritos</h2>${fav.length?`<div class="grid">${fav.map(procCard).join('')}</div>`:'<p class="mut">Toque na estrela dentro de um procedimento para favoritar.</p>'}
 <h2>Últimos acessados</h2>${rec.length?`<div class="grid">${rec.map(procCard).join('')}</div>`:'<p class="mut">Nenhum procedimento acessado ainda.</p>'}`}
function viewCat(id){const c=cat(id);if(!c)return nf();if(id==='ips')return viewIps();const L=procsOf(id);
 if(L.length===1&&['formatacao','impressoras','agenda','desempenho','caixa','ad'].includes(id)){location.replace('#/p/'+L[0].id);return ''}
 return `<h1>${esc(c.n)}</h1><div class="grid" style="margin-top:1rem">${L.map(procCard).join('')||'<p class="mut">Nenhum procedimento nesta categoria.</p>'}</div><div class="row"><button class="btn" data-newp="${id}">${ic('plus')}Novo procedimento</button></div>`}
function viewProc(id){const p=DB.procs.find(x=>x.id===id);if(!p)return nf();
 DB.hist=[id,...DB.hist.filter(x=>x!==id)].slice(0,8);save('hist');
 const pr=DB.prog[id]||(DB.prog[id]={done:[],ck:{},cur:0}),n=p.s.length,cu=Math.min(pr.cur||0,n-1),s=p.s[cu],fav=DB.fav.includes(id);
 const ckL=(s.ck||[]).map((t,i)=>`<label class="ck"><input type="checkbox" data-ck="${id}|${cu}|${i}" ${pr.ck[cu+'|'+i]?'checked':''}><span>${esc(t)}</span></label>`).join('');
 let w='';
 if(s.w==='patrimonio')w=`<label>Número do patrimônio<input id="pat" inputmode="numeric" placeholder="Ex.: 1250"></label><div class="cp"><div><small>Nome do computador</small><b id="patn">PC-[NÚMERO]</b></div><button class="btn s" data-copyid="patn">${ic('copy')}Copiar</button></div>`;
 if(s.w==='programas')w=`<div style="margin-top:.6rem">${DB.progs.map((x,i)=>`<label class="ck"><input type="checkbox" data-pg="${i}" ${x.d?'checked':''}><span style="flex:1">${esc(x.t)}</span><button class="btn s ghost" data-pgdel="${i}" aria-label="Remover ${esc(x.t)}">${ic('trash')}</button></label>`).join('')}</div><div class="row"><button class="btn s ghost" data-pgadd>${ic('plus')}Adicionar programa</button></div>`;
 if(s.w==='cofre')w=`<div class="row"><a class="btn ghost s" href="#/admin">${ic('lock')}Abrir o Cofre</a></div>`;
 return `<a href="#/" class="sm" style="color:var(--pri)">← Dashboard</a>
 <div style="display:flex;gap:.8rem;align-items:center;margin-top:.8rem"><span class="ico">${ic(cat(p.c)?.i)}</span><div style="flex:1"><h1>${esc(p.t)}</h1><p class="mut sm">${esc(p.d)}${p.tm?` · ⏱ ${esc(p.tm)}`:''}</p></div><button class="ib" data-fav="${id}" aria-pressed="${fav}" aria-label="Favoritar" style="${fav?'color:#e0a100':''}">${ic('star')}</button></div>
 <div class="bar2" style="margin-top:1rem" role="progressbar" aria-valuenow="${pct(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct(p)}%"></i></div><p class="mut sm">${pr.done.length} de ${n} etapas concluídas${pr.fin?' · procedimento concluído ✓':''}</p>
 <div class="chips">${p.s.map((_,i)=>`<button class="chip ${pr.done.includes(i)?'d':''}" data-step="${i}" ${i===cu?'aria-current="step"':''} aria-label="Etapa ${i+1}">${pr.done.includes(i)?'✓':i+1}</button>`).join('')}</div>
 <div class="card"><span class="badge">Etapa ${cu+1} de ${n}</span><h2 style="margin-top:.5rem">${esc(s.t)}</h2>
 ${Array.isArray(s.d)?`<ol>${s.d.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:`<p>${esc(s.d)}</p>`}
 ${(s.f||[]).map(([l,v])=>cpc(l,v)).join('')}${s.link?(s.link[1][0]==='#'?`<div class="row"><a class="btn" href="${s.link[1]}">${esc(s.link[0])}</a></div>`:`<div class="row"><a class="btn" target="_blank" rel="noopener" href="${esc(s.link[1])}">${ic('ext')}${esc(s.link[0])}</a></div>`):''}
 ${w}${s.al?`<div class="al">⚠ ${esc(s.al)}</div>`:''}${ckL}
 <div class="row"><label class="ck" style="border:0;margin:0;padding:0"><input type="checkbox" data-done="${cu}" ${pr.done.includes(cu)?'checked':''}><span>Marcar etapa como concluída</span></label></div></div>
 <div class="row"><button class="btn ghost" data-nav="-1" ${cu===0?'disabled style="opacity:.4"':''}>← Voltar</button>${cu<n-1?`<button class="btn" data-nav="1">Avançar →</button>`:`<button class="btn" data-finish="${id}">Concluir procedimento</button>`}<button class="btn ghost s" data-reset="${id}">Reiniciar</button></div>
 <h2>Notas pessoais</h2><textarea data-note="${id}" placeholder="Particularidades, modelos, lembretes...">${esc(DB.notes[id]||'')}</textarea>
 <div class="row"><button class="btn ghost s" data-editp="${id}">${ic('edit')}Editar procedimento</button><button class="btn ghost s" data-delp="${id}" style="color:#b3261e;border-color:#b3261e">${ic('trash')}Excluir</button></div>`}
function viewIps(){const q=(viewIps.q||'').toLowerCase(),L=DB.ips.filter(x=>[x.s,x.ip,x.m,x.l,x.o].join(' ').toLowerCase().includes(q));
 return `<h1>IP das impressoras</h1><div class="row"><input id="ipq" placeholder="Buscar setor, IP ou modelo" value="${esc(viewIps.q||'')}" style="max-width:340px"><button class="btn" data-ipadd>${ic('plus')}Nova impressora</button></div>
 <div class="grid" style="margin-top:1rem">${L.map(x=>`<div class="card"><b style="font-size:1.1rem">${esc(x.s)}</b>${x.m?`<p class="mut sm">${esc(x.m)}${x.l?' · '+esc(x.l):''}</p>`:x.l?`<p class="mut sm">${esc(x.l)}</p>`:''}<div class="cp"><div><small>IP</small><b>${esc(x.ip)}</b></div></div>${x.o?`<p class="sm" style="margin-top:.5rem">${esc(x.o)}</p>`:''}<div class="row"><button class="btn s" data-copy="${esc(x.ip)}">${ic('copy')}Copiar</button><a class="btn s ghost" target="_blank" rel="noopener" href="http://${esc(x.ip)}">${ic('ext')}Abrir</a><button class="btn s ghost" data-ipedit="${x.id}" aria-label="Editar">${ic('edit')}</button><button class="btn s ghost" data-ipdel="${x.id}" aria-label="Excluir" style="color:#b3261e;border-color:#b3261e">${ic('trash')}</button></div></div>`).join('')||'<p class="mut">Nenhuma impressora encontrada.</p>'}</div>`}
function viewBoxes(){const q=(viewBoxes.q||'').toLowerCase(),L=DB.boxes.filter(x=>(x.n+' '+x.num).toLowerCase().includes(q));
 return `<h1>Caixas de documentos</h1><p class="mut sm" style="margin-top:.3rem">Impressão personalizada: o documento só sai depois de digitar o número da caixa e a senha na impressora.</p>
 <div class="card" style="margin-top:.8rem"><p class="sm"><b>Impressoras:</b> TASKalfa 2553ci (Comunicação) e TASKalfa 6003i (Sala de Xerox).</p><div class="row" style="margin-top:.5rem"><a class="btn s ghost" href="#/ips">${ic('network')}IPs das impressoras</a><a class="btn s ghost" href="#/p/caixa">${ic('folder')}Como criar uma caixa</a></div></div>
 <div class="row"><input id="bq" placeholder="Buscar nome ou número da caixa" value="${esc(viewBoxes.q||'')}" style="max-width:340px"><button class="btn" data-badd>${ic('plus')}Nova caixa</button></div>
 <div class="grid" style="margin-top:1rem">${L.map(x=>`<div class="card"><b style="font-size:1.05rem">${esc(x.n)}</b><div class="cp"><div><small>Número da caixa</small><b>${esc(x.num)}</b></div><button class="btn s" data-copy="${esc(x.num)}" aria-label="Copiar número">${ic('copy')}</button></div>
 ${x.p?`<div class="cp"><div><small>Senha</small><b id="bp${x.id}">••••</b></div><div class="row" style="margin:0"><button class="btn s ghost" data-bpshow="${x.id}">Mostrar</button><button class="btn s" data-bpcopy="${x.id}" aria-label="Copiar senha">${ic('copy')}</button></div></div>`:`<div class="row"><button class="btn s ghost" data-bset="${x.id}">${ic('plus')}Definir senha</button></div>`}
 <div class="row"><button class="btn s ghost" data-bedit="${x.id}" aria-label="Editar">${ic('edit')}</button><button class="btn s ghost" data-bdel="${x.id}" aria-label="Excluir" style="color:#b3261e;border-color:#b3261e">${ic('trash')}</button></div></div>`).join('')||'<p class="mut">Nenhuma caixa encontrada.</p>'}</div>`}
function viewAdmin(){
 const vault=K?`<div class="card" style="margin-top:.8rem">${ITEMS.map((x,i)=>`<div class="cp"><div><small>${esc(x.l)}</small><b id="vv${i}">••••••••</b></div><div class="row" style="margin:0"><button class="btn s ghost" data-vshow="${i}">Mostrar</button><button class="btn s" data-vcopy="${i}">${ic('copy')}</button><button class="btn s ghost" data-vdel="${i}" aria-label="Excluir">${ic('trash')}</button></div></div>`).join('')||'<p class="mut">Cofre vazio. Sugestões: senha do Administrador local, usuário e senha do Scanner, credencial para ingressar no domínio.</p>'}<div class="row"><button class="btn" data-vadd>${ic('plus')}Adicionar item</button><button class="btn ghost" data-vlock>${ic('lock')}Bloquear agora</button></div></div>`:`<div class="card" style="margin-top:.8rem"><p>O cofre guarda senhas <b>criptografadas</b> neste aparelho. Elas nunca ficam no código nem no GitHub.</p><div class="row"><button class="btn" data-vopen>${ic('lock')}Desbloquear cofre</button>${LS.g('vault',null)?`<button class="btn ghost s" data-vreset>Esqueci o PIN (apagar cofre)</button>`:''}</div></div>`;
 return `<h1>Admin e Cofre</h1><h2>Cofre de senhas</h2>${vault}
 <h2>Conteúdo</h2><div class="row" style="margin-top:0"><button class="btn" data-newp="">${ic('plus')}Novo procedimento</button><button class="btn ghost" data-newc>${ic('plus')}Nova categoria</button></div>
 <h2>Categorias (ordem)</h2><div class="card">${DB.cats.map((c,i)=>`<div class="cp"><div><b style="font-family:inherit">${esc(c.n)}</b></div><div class="row" style="margin:0"><button class="btn s ghost" data-cup="${i}" aria-label="Subir">↑</button><button class="btn s ghost" data-cdn="${i}" aria-label="Descer">↓</button><button class="btn s ghost" data-cdel="${i}" aria-label="Excluir" style="color:#b3261e;border-color:#b3261e">${ic('trash')}</button></div></div>`).join('')}</div>
 <h2>Backup</h2><p class="mut sm">Os dados ficam só neste aparelho. Exporte para guardar ou levar para outro celular (o cofre vai criptografado).</p><div class="row"><button class="btn ghost" data-exp>Exportar dados</button><label class="btn ghost" style="margin:0;cursor:pointer">Importar dados<input type="file" accept="application/json" id="imp" hidden></label></div>`}
function viewSearch(){return `<h1>Resultados</h1><div id="res">${results()}</div>`}
function results(){const q=($('#q').value||'').trim().toLowerCase();if(!q)return '<p class="mut">Digite para pesquisar procedimentos, etapas, notas e IPs.</p>';
 const P=DB.procs.filter(p=>[p.t,p.d,DB.notes[p.id],...p.s.map(s=>s.t+' '+(Array.isArray(s.d)?s.d.join(' '):s.d))].join(' ').toLowerCase().includes(q)),I=DB.ips.filter(x=>[x.s,x.ip,x.m,x.l,x.o].join(' ').toLowerCase().includes(q)),B=DB.boxes.filter(x=>(x.n+' '+x.num).toLowerCase().includes(q));
 return `${P.length?`<div class="grid">${P.map(procCard).join('')}</div>`:''}${I.length?`<h2>Impressoras</h2><div class="grid">${I.map(x=>`<a class="card cat" href="#/ips" onclick="viewIps.q='${esc(x.ip)}'"><span class="ico">${ic('printer')}</span><span>${esc(x.s)}<small class="mut sm" style="display:block;font-weight:400">${esc(x.ip)}</small></span></a>`).join('')}</div>`:''}${B.length?`<h2>Caixas de documentos</h2><div class="grid">${B.map(x=>`<a class="card cat" href="#/caixas" onclick="viewBoxes.q='${esc(x.num)}'"><span class="ico">${ic('folder')}</span><span>${esc(x.n)}<small class="mut sm" style="display:block;font-weight:400">Caixa ${esc(x.num)}</small></span></a>`).join('')}</div>`:''}${P.length||I.length||B.length?'':'<p class="mut">Nada encontrado.</p>'}`}
const nf=()=>'<h1>Página não encontrada</h1><p><a href="#/">Voltar ao início</a></p>';
/* ===== formulários de edição ===== */
const stepTxt=s=>s.map(x=>x.t+' :: '+(Array.isArray(x.d)?x.d.join(' ; '):x.d)).join('\n');
function procForm(p,catId){const nw=!p;
 form(nw?'Novo procedimento':'Editar procedimento',[{k:'t',l:'Título',v:p?.t,r:1},{k:'d',l:'Descrição curta',v:p?.d},{k:'tm',l:'Tempo estimado',v:p?.tm},{k:'c',l:'Categoria',t:'select',v:p?.c||catId||DB.cats[0]?.id,o:DB.cats.map(c=>[c.id,c.n])},{k:'s',l:'Etapas (uma por linha: Título :: descrição; use ; para separar itens de lista)',t:'area',v:p?stepTxt(p.s):'Primeira etapa :: Descreva aqui',r:1}],
 x=>{const old=p?.s||[];const s=x.s.split('\n').map(l=>l.trim()).filter(Boolean).map((l,i)=>{const [t,...r]=l.split('::'),d=r.join('::').trim(),a=d.includes(';')?d.split(';').map(z=>z.trim()).filter(Boolean):d;return{...(old[i]||{}),t:t.trim(),d:a}});if(!s.length)return 'Inclua ao menos uma etapa.';
  if(nw)DB.procs.push({id:'x'+Date.now(),c:x.c,t:x.t,d:x.d,tm:x.tm,s});else Object.assign(p,{c:x.c,t:x.t,d:x.d,tm:x.tm,s});save('procs');route()})}
function ipForm(ip){form(ip?'Editar impressora':'Nova impressora',[{k:'s',l:'Setor / nome',v:ip?.s,r:1},{k:'ip',l:'Endereço IP',v:ip?.ip,r:1},{k:'m',l:'Modelo',v:ip?.m},{k:'l',l:'Localização',v:ip?.l},{k:'o',l:'Observação',t:'area',v:ip?.o}],x=>{if(!/^\d{1,3}(\.\d{1,3}){3}$/.test(x.ip.trim()))return 'IP inválido (ex.: 192.168.10.10).';x.ip=x.ip.trim();if(ip)Object.assign(ip,x);else DB.ips.push({id:'ip'+Date.now(),...x});save('ips');route()})}
function boxForm(b){form(b?'Editar caixa':'Nova caixa',[{k:'n',l:'Nome (setor / vereador)',v:b?.n,r:1},{k:'num',l:'Número da caixa',v:b?.num,r:1},{k:'p',l:'Senha',v:b?.p}],x=>{x.n=x.n.trim();x.num=x.num.trim();x.p=x.p.trim();if(DB.boxes.some(y=>y!==b&&y.num===x.num))return 'Já existe uma caixa com esse número.';
 if(b)Object.assign(b,x);else DB.boxes.push({id:'bx'+Date.now(),...x});save('boxes');route()})}
/* ===== roteamento e eventos ===== */
function route(){const[a,b]=location.hash.slice(2).split('/');let h;
 try{h=!a?viewHome():a==='p'?viewProc(decodeURIComponent(b)):a==='c'?viewCat(b):a==='ips'?viewIps():a==='caixas'?viewBoxes():a==='admin'?viewAdmin():a==='busca'?viewSearch():nf()}catch(e){h='<p>Erro ao abrir a página.</p>';console.error(e)}
 if(h==null)return;$('#app').innerHTML=h;
 $$('#side a,#tabs a').forEach(l=>{const t=l.getAttribute('href').slice(2),on=(!a&&!t)||(t&&(t===(a+(b?'/'+b:''))||t.split('/')[0]===a&&a!=='c'&&a!=='p'));l.toggleAttribute('aria-current',!!on)});
 window.scrollTo(0,0);const pc=$('#pat');if(pc)pc.oninput=()=>{$('#patn').textContent='PC-'+(pc.value.trim()||'[NÚMERO]')}}
function nav(){$('#side').innerHTML=`<div class="logo"><img src="logo.png" alt="">Suporte TI</div><a href="#/">${ic('home')}Início</a><a href="#/caixas">${ic('folder')}Caixas de documentos</a><h4>Categorias</h4>${DB.cats.map(c=>`<a href="#/c/${c.id}">${ic(c.i)}${esc(c.n)}</a>`).join('')}<h4>Sistema</h4><a href="#/admin">${ic('lock')}Admin e Cofre</a>`;
 $('#tabs').innerHTML=`<a href="#/">${ic('home')}Início</a><a href="#/busca" id="tsb">${ic('search')}Buscar</a><a href="#/ips">${ic('network')}IPs</a><a href="#/caixas">${ic('folder')}Caixas</a><a href="#/admin">${ic('lock')}Admin</a>`;
 $('#tsb').onclick=e=>{e.preventDefault();location.hash='#/busca';$('#q').focus()}}
const theme=t=>{document.documentElement.dataset.theme=t;LS.s('theme',t);$('#tg').innerHTML=ic(t==='dark'?'sun':'moon');$('meta[name=theme-color]').content=t==='dark'?'#0b1c2e':'#16324f'};
theme(LS.g('theme',matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#tg').onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');
$('#q').oninput=()=>{if(location.hash!=='#/busca')location.hash='#/busca';else{const r=$('#res');if(r)r.innerHTML=results()}};
const need=fn=>unlock(fn);
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset,pid=()=>location.hash.split('/')[2];
 if(d.copy!==undefined)copy(d.copy);
 else if(d.copyid)copy($('#'+d.copyid).textContent);
 else if(d.fav){DB.fav=DB.fav.includes(d.fav)?DB.fav.filter(x=>x!==d.fav):[...DB.fav,d.fav];save('fav');route()}
 else if(d.step!==undefined){DB.prog[pid()].cur=+d.step;save('prog');route()}
 else if(d.nav){const pr=DB.prog[pid()];pr.cur=Math.max(0,(pr.cur||0)+ +d.nav);save('prog');route()}
 else if(d.finish){const p=DB.procs.find(x=>x.id===d.finish),pr=DB.prog[d.finish];if(pr.done.length<p.s.length)sure(`Ainda há ${p.s.length-pr.done.length} etapa(s) sem marcar. Concluir mesmo assim?`,()=>{pr.fin=1;save('prog');route();toast('Procedimento concluído')},'Concluir');else{pr.fin=1;save('prog');route();toast('Procedimento concluído')}}
 else if(d.reset)sure('Reiniciar o progresso e os checklists deste procedimento?',()=>{delete DB.prog[d.reset];save('prog');route()},'Reiniciar');
 else if(d.editp)need(()=>procForm(DB.procs.find(x=>x.id===d.editp)));
 else if(d.newp!==undefined)need(()=>procForm(null,d.newp));
 else if(d.delp)need(()=>sure('Excluir este procedimento? Isso não pode ser desfeito.',()=>{DB.procs=DB.procs.filter(x=>x.id!==d.delp);DB.fav=DB.fav.filter(x=>x!==d.delp);delete DB.prog[d.delp];save();location.hash='#/'}));
 else if(d.pgadd!==undefined)form('Novo programa',[{k:'t',l:'Nome do programa',r:1}],x=>{DB.progs.push({t:x.t,d:0});save('progs');route()},'Adicionar');
 else if(d.pgdel!==undefined)sure('Remover este programa da lista?',()=>{DB.progs.splice(+d.pgdel,1);save('progs');route()},'Remover');
 else if(d.ipadd!==undefined)need(()=>ipForm());
 else if(d.ipedit)need(()=>ipForm(DB.ips.find(x=>x.id===d.ipedit)));
 else if(d.ipdel)need(()=>sure('Excluir esta impressora da lista?',()=>{DB.ips=DB.ips.filter(x=>x.id!==d.ipdel);save('ips');route()}));
 else if(d.newc!==undefined)need(()=>form('Nova categoria',[{k:'n',l:'Nome',r:1},{k:'i',l:'Ícone',t:'select',o:[['wrench','Ferramenta'],['monitor','Computador'],['printer','Impressora'],['network','Rede'],['users','Usuários'],['folder','Pasta'],['book','Livro'],['gauge','Desempenho']]}],x=>{DB.cats.push({id:'c'+Date.now(),n:x.n,i:x.i});save('cats');nav();route()}));
 else if(d.cup!==undefined||d.cdn!==undefined){const i=+(d.cup??d.cdn),j=d.cup!==undefined?i-1:i+1;if(j>=0&&j<DB.cats.length){[DB.cats[i],DB.cats[j]]=[DB.cats[j],DB.cats[i]];save('cats');nav();route()}}
 else if(d.cdel!==undefined)need(()=>sure('Excluir esta categoria? Os procedimentos dela continuam salvos.',()=>{DB.cats.splice(+d.cdel,1);save('cats');nav();route()}));
 else if(d.vopen!==undefined)unlock(route);
 else if(d.vlock!==undefined){K=null;ITEMS=[];route()}
 else if(d.vreset!==undefined)sure('Apagar o cofre? Todas as senhas guardadas serão perdidas.',()=>{localStorage.removeItem('sti_vault');K=null;ITEMS=[];route()},'Apagar');
 else if(d.vadd!==undefined)form('Novo item do cofre',[{k:'l',l:'Nome (ex.: Senha do Administrador local)',r:1},{k:'v',l:'Valor',t:'password',r:1}],async x=>{ITEMS.push({l:x.l,v:x.v});await saveVault();route()},'Guardar');
 else if(d.vshow!==undefined){const el=$('#vv'+d.vshow);el.textContent=el.textContent.startsWith('•')?ITEMS[+d.vshow].v:'••••••••';relock()}
 else if(d.vcopy!==undefined){copy(ITEMS[+d.vcopy].v);relock()}
 else if(d.vdel!==undefined)sure('Excluir este item do cofre?',async()=>{ITEMS.splice(+d.vdel,1);await saveVault();route()});
 else if(d.badd!==undefined)need(()=>boxForm());
 else if(d.bedit)need(()=>boxForm(DB.boxes.find(x=>x.id===d.bedit)));
 else if(d.bdel)need(()=>sure('Excluir esta caixa da lista?',()=>{DB.boxes=DB.boxes.filter(x=>x.id!==d.bdel);save('boxes');route()}));
 else if(d.bset){const b=DB.boxes.find(x=>x.id===d.bset);form('Senha da caixa '+b.num,[{k:'v',l:'Senha',t:'password',r:1}],x=>{b.p=x.v.trim();save('boxes');route()},'Guardar')}
 else if(d.bpshow){const b=DB.boxes.find(x=>x.id===d.bpshow),el=$('#bp'+b.id);el.textContent=el.textContent.startsWith('•')?b.p:'••••'}
 else if(d.bpcopy){const b=DB.boxes.find(x=>x.id===d.bpcopy);copy(b.p,'senha da caixa '+b.num)}
 else if(d.exp!==undefined){const o={v:1,cats:DB.cats,procs:DB.procs,ips:DB.ips,boxes:DB.boxes,progs:DB.progs,fav:DB.fav,prog:DB.prog,notes:DB.notes,vault:LS.g('vault',null)},a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));a.download='suporte-ti-backup.json';a.click()}});
document.addEventListener('change',e=>{const c=e.target,d=c.dataset;
 if(d.ck){const[id,s,i]=d.ck.split('|');DB.prog[id].ck[s+'|'+i]=c.checked;save('prog')}
 else if(d.done!==undefined){const pr=DB.prog[location.hash.split('/')[2]];pr.done=c.checked?[...new Set([...pr.done,+d.done])]:pr.done.filter(x=>x!==+d.done);save('prog');route()}
 else if(d.pg!==undefined){DB.progs[+d.pg].d=c.checked?1:0;save('progs')}
 else if(c.id==='imp'&&c.files[0]){const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o.cats||!o.procs)throw 0;sure('Importar substitui os dados atuais deste aparelho. Continuar?',()=>{['cats','procs','ips','boxes','progs','fav','prog','notes'].forEach(k=>{if(o[k])DB[k]=o[k]});save();if(o.vault)LS.s('vault',o.vault);K=null;ITEMS=[];nav();route();toast('Dados importados')},'Importar')}catch(x){toast('Arquivo inválido')}};r.readAsText(c.files[0])}});
document.addEventListener('input',e=>{const c=e.target;if(c.dataset.note){DB.notes[c.dataset.note]=c.value;save('notes')}else if(c.id==='bq'){viewBoxes.q=c.value;const p=c.selectionStart;route();const n=$('#bq');n.focus();n.setSelectionRange(p,p)}else if(c.id==='ipq'){viewIps.q=c.value;const p=c.selectionStart;route();const n=$('#ipq');n.focus();n.setSelectionRange(p,p)}});
addEventListener('hashchange',route);
/* ===== app: instalação, offline, atualização, bloqueio do cofre ===== */
let DP;
$('#inst').innerHTML=ic('download');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();DP=e;$('#inst').hidden=false});
$('#inst').onclick=async()=>{if(!DP)return;DP.prompt();await DP.userChoice;DP=null;$('#inst').hidden=true};
addEventListener('appinstalled',()=>{$('#inst').hidden=true;toast('Aplicativo instalado')});
addEventListener('offline',()=>toast('Sem conexão: funcionando offline'));
addEventListener('online',()=>toast('Conexão restabelecida'));
let HT;document.addEventListener('visibilitychange',()=>{clearTimeout(HT);if(document.hidden&&K)HT=setTimeout(()=>{K=null;ITEMS=[];route()},60000)});
if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
if('serviceWorker'in navigator){const had=!!navigator.serviceWorker.controller;
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)toast('Aplicativo atualizado para a versão mais recente')})}
nav();route();
