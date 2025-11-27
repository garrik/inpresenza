// A funny animation for christmas
const html = `<svg width="200" height="200" viewBox="0 0 200 200"
     xmlns="http://www.w3.org/2000/svg">
  <style>
    /* Animazione di crescita dell'albero */
    @keyframes growFromDot {
      0% {
        transform: translateY(30px) scale(0.05, 0.05) skew(-50deg);
        opacity: 0;
      }
      100% {
        transform: translateY(0) scale(1, 1);
      }
    }
    
    /* Animazione per le palline */
    @keyframes ornamentGrow {
      0% {
        transform: scale(0);
        opacity: 0;
      }
      50% {
        transform: scale(1.2);
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }
    
    /* Animazione per la stella */
    @keyframes starGrow {
      0% {
        transform: scale(0);
        opacity: 0;
      }
      50% {
        transform: scale(1.4);
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }
    
    .tree {
      animation: growFromDot 0.8s ease-out forwards;
      transform-origin: 100px 150px;
    }
    
    /* Animazioni scaglionate per ogni pallina */
    .ornament {
      animation: ornamentGrow 0.4s ease-out forwards;
      opacity: 0;
    }
    
    /* Animazioni scaglionate per ogni pallina */
    .star {
      animation: starGrow 0.4s ease-out forwards;
      opacity: 0;
    }

    .ornament:nth-child(3) { animation-delay: 0.8s; }
    .ornament:nth-child(4) { animation-delay: 0.9s; }
    .ornament:nth-child(5) { animation-delay: 1s; }
    .ornament:nth-child(6) { animation-delay: 1.1s; }
    .ornament:nth-child(7) { animation-delay: 1.2s; }
    .ornament:nth-child(8) { animation-delay: 1.3s; }
    .ornament:nth-child(9) { animation-delay: 1.4s; }
    .ornament:nth-child(10) { animation-delay: 1.5s; }

    .star { animation-delay: 1.7s; }
  </style>

  <!-- Gruppo albero -->
  <g class="tree">
    <!-- Ombra con sfumatura -->
    <ellipse cx="100" cy="185" rx="80" ry="15" fill="url(#shadowGradient)"/>
    <!-- Tronco -->
    <rect x="90" y="150" width="20" height="30" fill="#8B5A2B"/>
    <!-- Chioma -->
    <polygon points="100,20 80,60 120,60" fill="#0B8A0B"/>
    <polygon points="100,50 60,110 140,110" fill="#0B8A0B"/>
    <polygon points="100,90 40,150 160,150" fill="#0B8A0B"/>
  </g>
  
  <!-- Palline asimmetriche - fuori dal gruppo tree -->
  <circle class="ornament" cx="92" cy="42"  r="6" fill="#D72626" style="transform-origin: 92px 42px"/>
  <circle class="ornament" cx="75" cy="92"  r="6" fill="#D72626" style="transform-origin: 75px 92px"/>
  <circle class="ornament" cx="125" cy="105" r="6" fill="#D72626" style="transform-origin: 125px 105px"/>
  <circle class="ornament" cx="55" cy="142" r="6" fill="#D72626" style="transform-origin: 55px 142px"/>
  <circle class="ornament" cx="115" cy="135" r="6" fill="#D72626" style="transform-origin: 115px 135px"/>
  <circle class="ornament" cx="90" cy="128" r="6" fill="#D72626" style="transform-origin: 90px 128px"/>
  <circle class="ornament" cx="108" cy="75"  r="6" fill="#D72626" style="transform-origin: 108px 75px"/>
  <circle class="ornament" cx="141"  cy="148" r="6" fill="#D72626" style="transform-origin: 141px 148px"/>

  <!-- Stella (compare dopo, sbocciando) -->
  <polygon class="star"
    points="100,5 104,17 117,17 106,25 110,37 100,30 90,37 94,25 83,17 96,17"
    fill="#FFD700" style="transform-origin: 100px 20px"/>
    
  <defs>
    <!-- Definizione del gradiente radiale per l'ombra -->
    <radialGradient id="shadowGradient" cx="50%" cy="50%">
      <stop offset="0%" style="stop-color:#000000;stop-opacity:0.3" />
      <stop offset="70%" style="stop-color:#000000;stop-opacity:0.1" />
      <stop offset="100%" style="stop-color:#000000;stop-opacity:0" />
    </radialGradient>
  </defs>

</svg>`

function merryChristmas(labelEl){
    //const labelEl = e.target.nextElementSibling
    const containerEl = labelEl.parentElement
    if (containerEl.querySelector('.christmas-animation')) {
        console.warn('Animation still there, do not add another one: skip.')
        return
    }
    const el = document.createElement('div')
    el.classList.add('christmas-animation')
    const animElWidth = 100 // hardcoded equal to svg width
    el.innerHTML = html
    el.style.transform = 'scale(0.5)'
    el.style.transformOrigin = 'bottom left'
    el.style.position = 'absolute'
    el.style.bottom = labelEl.offsetHeight / 5 + 'px'
    el.style.left = (labelEl.offsetWidth - animElWidth) + 'px'
    console.log(`label size: ${labelEl.offsetWidth}x${labelEl.offsetHeight}`)
    containerEl.style.position = 'relative'
    containerEl.appendChild(el)
    setTimeout(() => {
        containerEl.removeChild(el)
        containerEl.style.position = null
    }, 3000) 
}

export { merryChristmas }