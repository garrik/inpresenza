// Lo script evita che l'app sia usata contemporaneamente da diverse schede.
// Non potendo evitare l'apertura o forzare la chiusura delle schede,
// quando viene aperta un nuova scheda quelle già aperte sono rese inutilizzabili.
// Non impedisce all'utente di fare un reload invece di chiudere

// prevent use of the same app from multiple pages
const pageId = crypto.randomUUID();
const bc = new BroadcastChannel("new-page");
const graceful = true
bc.onmessage = (event) => {
  if (graceful) {
    disablePage();
  }
  else {
    // window.close does not work, clear page content
    window.location.href = 'about:blank'
  }
};
bc.postMessage("page id " + pageId);

function disablePage(){
  document.title += ' - disabilitata'
  const overlay = document.createElement('div')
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
    background: rgba(0,0,0,0.9);
  `
  overlay.innerHTML = `
    <h2>⚠️ L'app è aperta in un'altra pagina</h2>
    <p>Puoi chiudere questa</p>
  `
  document.body.appendChild(overlay)
}