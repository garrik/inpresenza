// Lo script evita che l'app sia usata contemporaneamente da diverse schede.
// Non potendo evitare l'apertura o forzare la chiusura delle schede,
// quando viene aperta un nuova scheda quelle già aperte sono rese inutilizzabili.
//
// Su Chrome Android le schede in background vengono congelate o scartate
// (es. quando il tablet va in sleep) e possono perdere eventuali messaggi.
// Per questo non si usano messaggi ma uno stato salvato:
// - sessionStorage contiene l'id della scheda, sopravvive al reload della scheda
//   (anche quello automatico dopo che Chrome l'ha scartata), quindi una scheda
//   vecchia che viene ricaricata resta disattivata
// - localStorage contiene l'id della scheda attiva, scritto solo quando viene
//   aperta una scheda nuova
// Lo stato viene ricontrollato ogni volta che la pagina torna visibile.

const ACTIVE_KEY = 'ipp-active-page'
const TAB_KEY = 'ipp-tab-id'

let tabId = sessionStorage.getItem(TAB_KEY)
if (!tabId) {
  // scheda nuova (non un reload o un ripristino): diventa quella attiva
  tabId = crypto.randomUUID()
  // ogni tab ha il suo sessionStorage, che le altre tab non vedono
  sessionStorage.setItem(TAB_KEY, tabId)
  // localStorage è unico per l'origine: 
  // tutte le tab che aprono lo stesso file leggono e scrivono lo stesso valore
  localStorage.setItem(ACTIVE_KEY, tabId)
}

let overlay = null

function check() {
  if (localStorage.getItem(ACTIVE_KEY) !== tabId) {
    disablePage()
  }
}

function disablePage() {
  if (overlay) return
  document.title += ' - disabilitata'
  overlay = document.createElement('div')
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    align-items: center;
    color: white;
    background: rgba(0,0,0,0.8);
  `
  overlay.innerHTML = `
    <h2>⚠️ L'app è aperta in un'altra pagina</h2>
    <p>Puoi chiudere questa</p>
  `
  document.body.appendChild(overlay)
}

// Quando una tab modifica ACTIVE_KEY, le altre tab vive ricevono l'evento storage
// quindi si disattivano subito senza aspettare di tornare visibili.
window.addEventListener('storage', (event) => {
  if (event.key === ACTIVE_KEY) check()
})
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) check()
})
document.addEventListener('resume', check)   // Chrome: pagina scongelata
window.addEventListener('pageshow', check)   // anche ripristino da bfcache
window.addEventListener('focus', check)

if (document.body) {
  check()
}
else {
  document.addEventListener('DOMContentLoaded', check)
}
