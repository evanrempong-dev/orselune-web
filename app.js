(function () {
  var number = (window.ORSELUNE_BOT_WHATSAPP_NUMBER || "").replace(/[^0-9]/g, "");
  var greeting = window.ORSELUNE_BOT_GREETING || "Halo ORSELUNE";
  var links = document.querySelectorAll(".wa-link");
  if (!number) return;
  var url = "https://wa.me/" + number + "?text=" + encodeURIComponent(greeting);
  links.forEach(function (link) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
  });
  ["wa-note", "wa-note-2"].forEach(function (id) {
    var note = document.getElementById(id);
    if (note) note.textContent = "Tombol di atas membuka chat WhatsApp ORSELUNE.";
  });
})();
