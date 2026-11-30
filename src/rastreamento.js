/* ====== Rastreamento (GA4) ======
   Eventos: whatsapp_click (+ generate_lead), instagram_click, phone_click, email_click,
   triagem_usada, filtro_servicos, faq_aberta, secao_vista.
   Em GA4 > Administrador > Eventos, marque "generate_lead" como evento principal (conversão). */
(function(){
  function ev(nome, params){
    try{ if(typeof gtag==="function") gtag("event", nome, Object.assign({transport_type:"beacon"}, params||{})); }catch(e){}
  }
  /* Pixel da Meta (só dispara se o visitante aceitou: o fbq só existe depois do consentimento) */
  function fb(nome, params, custom){
    try{ if(window.fbq && !window.__tothPixelOff) fbq(custom ? "trackCustom" : "track", nome, params || {}); }catch(e){}
  }
  function onde(el){
    if(el.closest("header.top")) return "cabecalho";
    if(el.classList.contains("float-wa")) return "botao_flutuante";
    var s = el.closest("section, .hero");
    if(s) return s.id || (s.classList.contains("hero") ? "hero" : "outro");
    return el.closest("footer") ? "rodape" : "outro";
  }
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a[href]"); if(!a) return;
    var h = a.href || "", local = onde(a), txt = (a.textContent||"").replace(/\s+/g," ").trim().slice(0,60);
    if(h.indexOf("wa.me/") > -1){
      var tri = a.id === "res-wa";
      ev("whatsapp_click", {link_location: local, link_text: txt, via_triagem: tri ? "sim" : "nao"});
      ev("generate_lead", {method: "whatsapp", link_location: local});
      fb("Lead", {content_name: "whatsapp", content_category: local});
    } else if(h.indexOf("instagram.com/") > -1){
      ev("instagram_click", {link_location: local});
    } else if(h.indexOf("tel:") === 0){
      ev("phone_click", {link_location: local}); ev("generate_lead", {method: "telefone", link_location: local});
      fb("Lead", {content_name: "telefone", content_category: local});
    } else if(h.indexOf("mailto:") === 0){
      ev("email_click", {link_location: local}); ev("generate_lead", {method: "email", link_location: local});
      fb("Lead", {content_name: "email", content_category: local});
    }
  }, true);

  /* triagem: só depois que a pessoa mexe (não na renderização inicial) */
  var f = document.getElementById("triagem-form");
  if(f) f.addEventListener("change", function(){
    ev("triagem_usada", {setor: f.elements.setor.value, situacao: f.elements.situacao.value});
    fb("Triagem", {setor: f.elements.setor.value, situacao: f.elements.situacao.value}, true);
  });

  /* filtro de serviços */
  document.querySelectorAll(".filters button").forEach(function(b){
    b.addEventListener("click", function(){ ev("filtro_servicos", {filtro: b.dataset.f}); });
  });

  /* FAQ: pergunta aberta */
  document.querySelectorAll(".faq details").forEach(function(d){
    d.addEventListener("toggle", function(){
      if(d.open){ var s=d.querySelector("summary"); ev("faq_aberta", {pergunta: (s?s.textContent:"").trim().slice(0,90)}); }
    });
  });

  /* seções vistas (uma vez cada) */
  if("IntersectionObserver" in window){
    var vistas = {};
    var io = new IntersectionObserver(function(es){
      es.forEach(function(x){
        if(x.isIntersecting && !vistas[x.target.id]){ vistas[x.target.id]=1; ev("secao_vista", {secao: x.target.id}); io.unobserve(x.target); }
      });
    }, {threshold:.35});
    document.querySelectorAll("main section[id]").forEach(function(s){ io.observe(s); });
  }
})();
