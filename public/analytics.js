// Google Analytics (GA4). Ad features off.
// The ID is public. Skipped on local and preview addresses, so tests don't count as visits.
(function () {
  var host = location.hostname
  if (!host.includes('.') || /^[\d.]+$/.test(host) || /-bucaa\.vercel\.app$/.test(host)) return
  window.dataLayer = window.dataLayer || []
  function gtag() { dataLayer.push(arguments) }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  // Settings go in 'set', before 'config': newer GA properties ignore them as 'config' options.
  gtag('set', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  })
  gtag('js', new Date())
  gtag('config', 'G-R4TE5Z8W68')
  var s = document.createElement('script')
  s.async = true
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-R4TE5Z8W68'
  document.head.appendChild(s)
})()
