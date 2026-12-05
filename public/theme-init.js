// pick the theme before first paint: a saved choice, else the visitor's time of day.
// Lives in its own file (not inline) so the Content-Security-Policy can forbid inline scripts.
;(function () {
  var t
  try {
    t = localStorage.getItem('theme')
  } catch {
    /* storage blocked: fall back to the time of day */
  }
  if (!/^(sunrise|sunset|night)$/.test(t || '')) {
    var h = new Date().getHours()
    t = h >= 5 && h < 16 ? 'sunrise' : h >= 16 && h < 19 ? 'sunset' : 'night'
  }
  document.documentElement.dataset.theme = t
})()
