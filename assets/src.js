/* Carry a channel tag (?src=…) from the page a visitor landed on to the download
   buttons, so commandeck.app/get/ can tell which post or page brought the download.
   Nothing is stored or sent: this only rewrites this page's own links, and only when
   the address already carries ?src=. Mirrors docs/assets/src.js (same file).
   Links are read RESOLVED (a.pathname), so relative ones like ../download/ count too. */
(function () {
  var m = location.search.match(/[?&]src=([A-Za-z0-9._-]{1,40})(?:&|$)/);
  if (!m) return;
  var src = m[1];
  var A = document.getElementsByTagName("a");
  for (var i = 0; i < A.length; i++) {
    var a = A[i];
    if (!a.getAttribute("href")) continue;
    var host = a.hostname;
    if (host && host !== location.hostname && host !== "commandeck.app") continue;
    if (!/^\/((fr|es|it)\/)?(get\/|download\/)/.test(a.pathname)) continue;
    if (/[?&]src=/.test(a.search)) continue;
    a.search = (a.search ? a.search + "&" : "?") + "src=" + src;
  }
})();
