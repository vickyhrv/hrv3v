// Version floater for the static legacy pages; mirrors the React VersionSwitcher used by the redesigns.
// Rendered in a shadow root so the legacy stylesheets cannot restyle it.
;(function () {
  if (document.querySelector('hrv-version-switch')) return
  var match = location.pathname.match(/^\/(existing|enhanced|v2|v3)(?=\/|$)/)
  var page = match ? location.pathname.slice(match[0].length) || '/' : location.pathname
  var current = match ? match[1] : 'v1'

  var host = document.createElement('hrv-version-switch')
  var shadow = host.attachShadow({ mode: 'open' })
  var style = document.createElement('style')
  style.textContent =
    ':host{all:initial}' +
    'nav{position:fixed;z-index:2147483000;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;flex-direction:row;gap:2px;margin:0;padding:4px;max-width:calc(100vw - 24px);overflow-x:auto;scrollbar-width:none;border-radius:999px;background:rgb(18 18 20/.8);border:1px solid rgb(255 255 255/.12);box-shadow:0 16px 40px -12px rgb(0 0 0/.45);-webkit-backdrop-filter:saturate(1.4) blur(16px);backdrop-filter:saturate(1.4) blur(16px);font:500 13.6px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:-.01em}' +
    'a{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;color:rgb(255 255 255/.72);text-decoration:none;white-space:nowrap;transition:background .25s,color .25s}' +
    'a:hover{color:#fff}a[aria-current="true"]{background:#fff;color:#111}' +
    'a:focus-visible{outline:2px solid #f26a21;outline-offset:2px}.s{display:none}' +
    '@media (max-width:480px){a{padding:0 12px}.f{display:none}.s{display:inline}}@media print{nav{display:none}}'
  shadow.appendChild(style)

  var nav = document.createElement('nav')
  nav.setAttribute('aria-label', 'Site version')
  ;[
    ['existing', 'Existing', '/existing' + page, 'Old'],
    ['enhanced', 'Enhanced', '/enhanced' + page, 'Old+'],
    ['v1', 'Version 1', page, 'V1'],
    ['v2', 'Version 2', '/v2' + page, 'V2'],
    ['v3', 'Version 3', '/v3' + page, 'V3'],
  ].forEach(function (o) {
    var a = document.createElement('a')
    a.href = o[2]
    a.setAttribute('aria-label', o[1])
    var full = document.createElement('span')
    full.className = 'f'
    full.textContent = o[1]
    var short = document.createElement('span')
    short.className = 's'
    short.setAttribute('aria-hidden', 'true')
    short.textContent = o[3]
    a.appendChild(full)
    a.appendChild(short)
    if (o[0] === current) a.setAttribute('aria-current', 'true')
    nav.appendChild(a)
  })
  shadow.appendChild(nav)
  document.body.appendChild(host)
})()
