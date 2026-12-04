(function () {
  var ENDPOINT = "https://abxaeyaetycoweftqvlv.supabase.co/functions/v1/site-chat";
  var LS_CONV = "tothChatConversaId";
  var LS_TOKEN = "tothChatToken";
  var LS_LAST = "tothChatLastSeen";

  var state = {
    conversaId: localStorage.getItem(LS_CONV) || null,
    token: localStorage.getItem(LS_TOKEN) || null,
    lastSeen: localStorage.getItem(LS_LAST) || "1970-01-01T00:00:00Z",
    open: false,
    pollTimer: null,
  };

  function api(action, extra) {
    var body = Object.assign({ action: action }, extra || {});
    return fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(function (r) { return r.json(); });
  }

  var css = ""
    + "#toth-chat-bubble{position:fixed;right:20px;bottom:20px;width:58px;height:58px;border-radius:50%;background:#008000;box-shadow:0 6px 18px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:999999;transition:transform .15s ease;}"
    + "#toth-chat-bubble:hover{transform:scale(1.06);}"
    + "#toth-chat-bubble svg{width:28px;height:28px;}"
    + "#toth-chat-panel{position:fixed;right:20px;bottom:90px;width:320px;max-width:calc(100vw - 32px);height:460px;max-height:calc(100vh - 140px);background:#fff;border-radius:16px;box-shadow:0 12px 36px rgba(0,0,0,.25);display:none;flex-direction:column;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;z-index:999999;}"
    + "#toth-chat-panel.open{display:flex;}"
    + "#toth-chat-head{background:#008000;color:#fff;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;}"
    + "#toth-chat-head div.title{font-weight:700;font-size:14.5px;}"
    + "#toth-chat-head div.sub{font-size:11.5px;opacity:.85;margin-top:2px;}"
    + "#toth-chat-close{cursor:pointer;background:none;border:none;color:#fff;font-size:20px;line-height:1;padding:4px;}"
    + "#toth-chat-body{flex:1;overflow-y:auto;padding:14px;background:#F6F5F0;display:flex;flex-direction:column;gap:8px;}"
    + ".toth-chat-msg{max-width:82%;padding:8px 12px;border-radius:14px;font-size:13px;line-height:1.4;white-space:pre-wrap;word-break:break-word;}"
    + ".toth-chat-msg.cliente{align-self:flex-end;background:#008000;color:#fff;border-bottom-right-radius:4px;}"
    + ".toth-chat-msg.nos{align-self:flex-start;background:#fff;color:#1B2420;border:1px solid #E3E1D8;border-bottom-left-radius:4px;}"
    + "#toth-chat-form{padding:12px;border-top:1px solid #E3E1D8;flex-shrink:0;background:#fff;}"
    + "#toth-chat-form input,#toth-chat-form textarea{width:100%;box-sizing:border-box;border:1px solid #E3E1D8;border-radius:8px;padding:8px 10px;font-size:13px;font-family:inherit;margin-bottom:8px;resize:none;}"
    + "#toth-chat-form button{width:100%;background:#008000;color:#fff;border:none;border-radius:8px;padding:9px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;}"
    + "#toth-chat-form button:disabled{opacity:.6;cursor:default;}"
    + "#toth-chat-row{display:flex;gap:8px;}"
    + "#toth-chat-row textarea{flex:1;margin-bottom:0;height:38px;}"
    + "#toth-chat-row button{width:auto;padding:0 16px;}";
  var styleTag = document.createElement("style");
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  var bubble = document.createElement("div");
  bubble.id = "toth-chat-bubble";
  bubble.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
  document.body.appendChild(bubble);

  var panel = document.createElement("div");
  panel.id = "toth-chat-panel";
  panel.innerHTML =
    '<div id="toth-chat-head"><div><div class="title">TOTH Ambiental</div><div class="sub">Normalmente respondemos em breve</div></div><button id="toth-chat-close">×</button></div>' +
    '<div id="toth-chat-body"></div>' +
    '<div id="toth-chat-form"></div>';
  document.body.appendChild(panel);

  var body = panel.querySelector("#toth-chat-body");
  var formWrap = panel.querySelector("#toth-chat-form");

  function renderStartForm() {
    formWrap.innerHTML =
      '<input id="toth-f-nome" type="text" placeholder="Seu nome" />' +
      '<input id="toth-f-telefone" type="tel" placeholder="Seu telefone (opcional)" />' +
      '<input id="toth-f-email" type="email" placeholder="Seu e-mail (opcional)" />' +
      '<textarea id="toth-f-msg" rows="2" placeholder="Como podemos ajudar?"></textarea>' +
      '<button id="toth-f-send">Iniciar conversa</button>';
    document.getElementById("toth-f-send").onclick = function () {
      var nome = document.getElementById("toth-f-nome").value.trim();
      var telefone = document.getElementById("toth-f-telefone").value.trim();
      var email = document.getElementById("toth-f-email").value.trim();
      var texto = document.getElementById("toth-f-msg").value.trim();
      if (!texto) return;
      var btn = document.getElementById("toth-f-send");
      btn.disabled = true;
      btn.textContent = "Enviando...";
      api("start", { nome: nome, telefone: telefone, email: email, texto: texto }).then(function (res) {
        if (res.error || !res.conversaId) {
          btn.disabled = false;
          btn.textContent = "Iniciar conversa";
          alert("Não foi possível enviar sua mensagem. Tente novamente.");
          return;
        }
        state.conversaId = res.conversaId;
        state.token = res.token;
        localStorage.setItem(LS_CONV, state.conversaId);
        localStorage.setItem(LS_TOKEN, state.token);
        addMsg("cliente", texto);
        renderChatForm();
        startPolling();
      });
    };
  }

  function renderChatForm() {
    formWrap.innerHTML =
      '<div id="toth-chat-row"><textarea id="toth-f-reply" rows="1" placeholder="Escreva uma mensagem..."></textarea><button id="toth-f-reply-send">Enviar</button></div>';
    var textarea = document.getElementById("toth-f-reply");
    var sendBtn = document.getElementById("toth-f-reply-send");
    function send() {
      var texto = textarea.value.trim();
      if (!texto) return;
      sendBtn.disabled = true;
      api("send", { conversaId: state.conversaId, token: state.token, texto: texto }).then(function (res) {
        sendBtn.disabled = false;
        if (res.error) { alert("Não foi possível enviar. Tente novamente."); return; }
        addMsg("cliente", texto);
        textarea.value = "";
      });
    }
    sendBtn.onclick = send;
    textarea.onkeydown = function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
    };
  }

  function addMsg(remetente, texto) {
    var div = document.createElement("div");
    div.className = "toth-chat-msg " + remetente;
    div.textContent = texto;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function poll() {
    if (!state.conversaId || !state.token) return;
    api("poll", { conversaId: state.conversaId, token: state.token, after: state.lastSeen }).then(function (res) {
      if (!res.mensagens) return;
      res.mensagens.forEach(function (m) {
        if (m.remetente === "nos") addMsg("nos", m.texto);
        state.lastSeen = m.criado_em;
      });
      if (res.mensagens.length) localStorage.setItem(LS_LAST, state.lastSeen);
    });
  }

  function startPolling() {
    if (state.pollTimer) return;
    poll();
    state.pollTimer = setInterval(poll, 4000);
  }

  bubble.onclick = function () {
    state.open = !state.open;
    panel.classList.toggle("open", state.open);
    if (!state.open) return;
    if (state.conversaId && state.token) {
      renderChatForm();
      startPolling();
    } else {
      renderStartForm();
    }
  };
  panel.querySelector("#toth-chat-close").onclick = function () {
    state.open = false;
    panel.classList.remove("open");
  };
})();
