(function () {
  var q = new URLSearchParams(location.search);
  var clean = function (v, d) { v = (v || d).toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30); return v || d; };
  var src = clean(q.get('s'), 'web');
  var camp = clean(q.get('c'), 'none');
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  var apple = 'https://apps.apple.com/app/apple-store/id6829046073?pt=126521146&ct=' + encodeURIComponent(src + '-' + camp) + '&mt=8';
  var play = 'https://play.google.com/store/apps/details?id=de.simono.goodtimestatemap&referrer=' +
    encodeURIComponent('utm_source=' + src + '&utm_medium=paid&utm_campaign=' + camp);
  document.getElementById('ios').href = apple;
  document.getElementById('android').href = play;
  if (ios) { location.replace(apple); } else if (android) { location.replace(play); }
})();
