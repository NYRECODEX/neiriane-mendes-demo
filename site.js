(function(){
"use strict";
var D=window.NM||{},$=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}

/* WhatsApp: o número vem de dados.js */
if(/^\d{12,13}$/.test(D.whatsapp||"")){
  $$("[data-wa]").forEach(function(a){a.href=a.href.replace(/wa\.me\/\d+/,"wa.me/"+D.whatsapp)});
  var n=D.whatsapp.slice(2);$$("[data-num]").forEach(function(a){a.lastChild.textContent="("+n.slice(0,2)+") "+n.slice(2,-4)+"-"+n.slice(-4)});
}

/* Valores */
function valor(e,v){e.textContent=v;if(D.precosSaoExemplo)e.appendChild(el("small",null,"valor de exemplo"));return e}
if(D.avaliacao){$("#av-nome").textContent=D.avaliacao.nome;$("#av-det").textContent=D.avaliacao.detalhe;valor($("#av-val"),D.avaliacao.valor)}
(D.precos||[]).forEach(function(p){var l=el("li"),a=el("div");a.appendChild(el("h3",null,p.nome));a.appendChild(el("p",null,p.detalhe));l.appendChild(a);l.appendChild(valor(el("p","preco"),p.valor));$("#precos").appendChild(l)});
if(!D.precosSaoExemplo)$("#nota-preco").textContent="O valor é confirmado na avaliação. Resultados variam de pessoa para pessoa.";

/* Horários */
(D.horarios||[]).forEach(function(h){var l=el("li");l.appendChild(el("span",null,h.dia));l.appendChild(el("span",null,h.hora));$("#horas").appendChild(l)});
if(!D.horariosSaoExemplo)$("#nota-hora").hidden=true;

/* Depoimentos */
var T=$("#trilho"),dep=D.depoimentos||[],atual=0;
dep.forEach(function(d){var f=el("figure");f.appendChild(el("blockquote",null,"“"+d.texto+"”"));var c=el("figcaption",null,d.nome);c.appendChild(el("span",null,d.servico+(D.depoimentosSaoExemplo?", depoimento de exemplo":"")));f.appendChild(c);T.appendChild(f)});
if(!D.depoimentosSaoExemplo)$("#nota-depo").hidden=true;
function conta(){$("#conta").textContent=(atual+1)+" de "+dep.length}
function vai(i){atual=(i+dep.length)%dep.length;T.scrollTo({left:atual*T.clientWidth,behavior:calmo?"auto":"smooth"});conta()}
if(dep.length){
  conta();$("#ant").onclick=function(){vai(atual-1)};$("#prox").onclick=function(){vai(atual+1)};
  var t;T.addEventListener("scroll",function(){clearTimeout(t);t=setTimeout(function(){atual=Math.round(T.scrollLeft/T.clientWidth);conta()},140)},{passive:true});
  T.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){e.preventDefault();vai(atual+1)}if(e.key==="ArrowLeft"){e.preventDefault();vai(atual-1)}});
  addEventListener("resize",function(){T.scrollLeft=atual*T.clientWidth});
}else $("#depoimentos").hidden=true;

/* Antes e depois */
var S=$("#slider"),R=S.querySelector("input");function corta(){S.style.setProperty("--p",R.value+"%")}R.addEventListener("input",corta);corta();

/* Menu */
var M=$("#menu");$(".abre").onclick=function(){M.showModal()};$(".fecha").onclick=function(){M.close()};
M.addEventListener("click",function(e){if(e.target.closest("a"))M.close()});

/* Dúvidas */
$$(".q button").forEach(function(b){b.onclick=function(){var a=b.getAttribute("aria-expanded")==="true";$$(".q button").forEach(function(o){o.setAttribute("aria-expanded","false")});b.setAttribute("aria-expanded",String(!a))}});

/* Entradas suaves e botão flutuante */
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(v){v.forEach(function(x){if(x.isIntersecting){x.target.classList.add("ok");io.unobserve(x.target)}})},{threshold:.1});
  $$(".surge").forEach(function(e){io.observe(e)});
  var vis=[],alvos=[$(".hero .btn"),$(".convite"),$(".destaque .btn")],fl=$("#flutua");
  var fo=new IntersectionObserver(function(v){v.forEach(function(x){vis[alvos.indexOf(x.target)]=x.isIntersecting});fl.classList.toggle("on",!vis.some(Boolean))});
  alvos.forEach(function(a){fo.observe(a)});
}else{$$(".surge").forEach(function(e){e.classList.add("ok")});$("#flutua").classList.add("on")}
})();
