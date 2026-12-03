// Клик по номеру пункта копирует ссылку на него
document.addEventListener("click", function (e) {
  var num = e.target.closest(".rule > p:first-child > strong:first-child");
  if (!num) return;
  var rule = num.closest(".rule");
  if (!rule.id) return;
  history.replaceState(null, "", "#" + rule.id);
  if (navigator.clipboard) navigator.clipboard.writeText(location.href).catch(function () {});

  rule.classList.add("flash");
  setTimeout(function () { rule.classList.remove("flash"); }, 1200);

  var t = document.querySelector(".rule-toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "rule-toast";
    t.textContent = "Ссылка скопирована";
    document.body.appendChild(t);
  }
  t.classList.add("show");
  setTimeout(function () { t.classList.remove("show"); }, 1500);
});
