(function () {
  var tree = window.BOT_FLOW;
  var root = document.querySelector("[data-bot]");
  if (!tree || !root || !tree.start) return;

  var log = root.querySelector(".tg-log");
  var keys = root.querySelector(".tg-keys");
  var resetBtn = document.querySelector("[data-bot-reset]");
  var state = {};
  var busy = false;
  var timer = 0;

  function fill(text) {
    return String(text).replace(/\{(\w+)\}/g, function (_, key) {
      return Object.prototype.hasOwnProperty.call(state, key) ? state[key] : "—";
    });
  }

  function addMsg(text, kind) {
    var p = document.createElement("p");
    p.className = "msg msg-" + kind;
    p.textContent = text;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  }

  function clearState() {
    Object.keys(state).forEach(function (key) {
      delete state[key];
    });
  }

  function renderNode(id) {
    var node = tree[id];
    if (!node) return;
    if (id === "start") clearState();
    addMsg(fill(node.text), "bot");
    keys.replaceChildren();
    (node.options || []).forEach(function (option) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = option.label;
      button.addEventListener("click", function () {
        choose(option);
      });
      keys.appendChild(button);
    });
    log.scrollTop = log.scrollHeight;
  }

  function choose(option) {
    if (busy) return;
    busy = true;
    if (option.set && option.set.length === 2) {
      state[option.set[0]] = option.set[1];
    }
    addMsg(option.label, "me");
    Array.prototype.forEach.call(keys.querySelectorAll("button"), function (button) {
      button.disabled = true;
    });
    var typing = addMsg("rašo…", "typing");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      typing.remove();
      busy = false;
      renderNode(option.next);
    }, reduce ? 0 : 420);
  }

  function reset() {
    window.clearTimeout(timer);
    busy = false;
    clearState();
    log.replaceChildren();
    keys.replaceChildren();
    renderNode("start");
  }

  if (resetBtn) resetBtn.addEventListener("click", reset);
  renderNode("start");
})();
