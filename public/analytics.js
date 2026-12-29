// Google Analytics (GA4). Ad features off.
// The ID is public. Skipped on local and preview addresses, so tests don't count as visits.
(function () {
  var host = location.hostname
  if (!host.includes('.') || /^[\d.]+$/.test(host) || /-bucaa\.vercel\.app$/.test(host)) return
  window.dataLayer = window.dataLayer || []
  function gtag() { dataLayer.push(arguments) }
  gtag('js', new Date())
  gtag('config', 'G-R4TE5Z8W68', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  })
  var s = document.createElement('script')
  s.async = true
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-R4TE5Z8W68'
  document.head.appendChild(s)
})()
