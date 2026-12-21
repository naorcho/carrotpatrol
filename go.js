// Smart store link. carrotpatrol.com/go/<source> (e.g. /go/youtube, /go/facebook) sends a phone straight to
// its store with <source> attached, so the stores report where installs came from:
//   App Store Connect → App Analytics → Sources → Campaigns (ct = source, pt = provider token)
//   Play Console → User acquisition (utm_source = source)
// A computer stays on the page and gets a QR code for the same link. The home page (/) uses source "site"
// and never redirects; its buttons carry the source too. Same idea as matbea.co.il/go/<source>.
(function () {
  var APP_ID = "6837397329", PROVIDER = "637183", PKG = "com.naormelamed.carrotpatrol";

  var m = location.pathname.match(/^\/go\/([^\/]+)/);
  var redirect = !!m;
  var raw = m ? decodeURIComponent(m[1]) : (new URLSearchParams(location.search).get("src") || "site");
  var source = raw.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30) || "direct";

  var ua = navigator.userAgent;
  var platform = /android/i.test(ua) ? "android"
    : (/iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) ? "ios"   // iPadOS reports as a Mac
    : "desktop";

  var ios = "https://apps.apple.com/app/id" + APP_ID + "?pt=" + PROVIDER + "&ct=" + encodeURIComponent(source) + "&mt=8";
  var android = "https://play.google.com/store/apps/details?id=" + PKG + "&referrer=" +
    encodeURIComponent("utm_source=" + source + "&utm_medium=web&utm_campaign=carrotpatrol.com");
  document.getElementById("ios").href = ios;
  document.getElementById("android").href = android;

  if (platform === "desktop") {
    var box = document.getElementById("qr");
    if (box && window.qrcode) {
      var qr = qrcode(0, "M");
      qr.addData("https://carrotpatrol.com/go/" + source);
      qr.make();
      document.getElementById("qrcode").innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
      box.hidden = false;
    }
    return;
  }
  if (!redirect) return;
  // Let the page load first so the visit is counted, then go to the store. The buttons stay on screen in
  // case the store does not open (some in-app browsers block it).
  var status = document.getElementById("status");
  if (status) status.hidden = false;
  var go = function () { setTimeout(function () { location.replace(platform === "ios" ? ios : android); }, 300); };
  if (document.readyState === "complete") go(); else window.addEventListener("load", go);
})();
