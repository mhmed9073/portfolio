(function(){
  var views=["info","skills","projets","contact"], btns=document.querySelectorAll("nav.pill button");
  function show(v){
    document.querySelector("header").classList.toggle("solo",v!=="work");
    btns.forEach(function(b){
      if(b.dataset.v===v)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
    });
  }
  btns.forEach(function(b){b.addEventListener("click",function(){document.getElementById(b.dataset.v).scrollIntoView()})});
  var chips=document.querySelectorAll(".filters button"), rows=document.querySelectorAll(".projects .row");
  chips.forEach(function(c){c.addEventListener("click",function(){
    var k=c.dataset.k;
    chips.forEach(function(x){x.setAttribute("aria-pressed",x===c?"true":"false")});
    rows.forEach(function(r){r.hidden=(k!=="all"&&r.dataset.cat!==k)});
  })});
  var ids=["work"].concat(views), tick=false, cur="";
  function spy(){
    tick=false;
    var y=window.innerHeight*0.45, c=ids[0];
    ids.forEach(function(n){if(document.getElementById(n).getBoundingClientRect().top<=y)c=n});
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)c="contact";
    if(c!==cur){cur=c;show(c)}
  }
  window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(spy)}},{passive:true});
  window.addEventListener("resize",spy);
  var lang="fr", tr=[], EN={
    "Développeur full stack":"Full stack developer","Développeur full stack.":"Full stack developer.",
    "co-fondateur & co-ceo de MMTStudio":"co-founder & co-CEO of MMTStudio",
    "Projets":"Projects","Domaines":"Expertise","Mes domaines":"My expertise",
    "Je transforme mes idées en projets qui marchent, dans quatre domaines.":"I turn my ideas into projects that work, across four areas.",
    "Développement web":"Web development",
    "Développeur full stack : sites et applications web, comme ce portfolio et ma plateforme de chat.":"Full stack developer: websites and web apps, like this portfolio and my chat platform.",
    "Jeux Roblox":"Roblox games",
    "Création et scripting de jeux en Luau, comme Mining Simulator.":"Building and scripting games in Luau, like Mining Simulator.",
    "Électronique connectée":"Connected electronics",
    "Cartes Arduino et capteurs, comme mon radar infrarouge qui affiche les objets détectés.":"Arduino boards and sensors, like my infrared radar that plots detected objects.",
    "Applications Android":"Android apps",
    "Applications mobiles pour mon usage perso, comme mon lecteur de musique.":"Mobile apps for my own use, like my music player.","Tous":"All","Jeux":"Games","Électronique":"Electronics","CV ↗":"Resume ↗",
    "Je développe des logiciels, des jeux & des":"I develop software, games &","systèmes.":"systems.",
    "Du web à l’électronique connectée, en passant par le développement de jeux sur Roblox.":"From the web to connected electronics, and developing games on Roblox.",
    "Langages et technologies que j’utilise.":"Languages and technologies I use.",
    "Plateforme de chat":"Chat platform",
    "Une application de discussion en ligne avec communautés, salons et messages en temps réel.":"An online chat app with communities, channels and real-time messages.",
    "Temps réel":"Real time","Jouer sur Roblox ↗":"Play on Roblox ↗",
    "Un simulateur de minage en ligne : on mine des rochers, on vend ses minerais et on débloque toutes les zones du canyon.":"An online mining simulator: mine rocks, sell your ores and unlock every canyon zone.",
    "Lecteur de musique":"Music player",
    "Une appli Android inspirée d’Amerigo, capable de télécharger une playlist entière.":"An Android app inspired by Amerigo, able to download a whole playlist at once.",
    "Radar infrarouge":"Infrared radar",
    "Un radar fait maison : le capteur repère les objets et l’écran les affiche en temps réel.":"A homemade radar: the sensor spots objects and the screen shows them in real time.",
    "Infrarouge":"Infrared",
    "Mon propre drive : un serveur de fichiers en Node.js avec connexion, upload, dossiers et lecture vidéo, accessible depuis le navigateur.":"My own drive: a Node.js file server with sign-in, uploads, folders and video playback, accessible from the browser.",
    "Sans dépendance":"No dependencies",
    "Je suis développeur full stack et je transforme mes idées en projets qui marchent, du logiciel système aux jeux en passant par l’électronique.":"I’m a full stack developer, and I turn my ideas into projects that work, from system software to games to electronics.",
    "J’aime comprendre comment les choses fonctionnent en dessous, puis les rendre simples à utiliser.":"I like understanding how things work underneath, then making them simple to use.",
    "Langages":"Languages","Écris-moi sur l’une de ces plateformes.":"Message me on any of these platforms.",
    "Copier le pseudo":"Copy username","Voir le profil":"View profile"
  };
  var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT), tn;
  while((tn=tw.nextNode())){var tt=tn.nodeValue.trim();if(EN[tt])tr.push({n:tn,fr:tn.nodeValue,k:tt})}
  var lb=document.getElementById("lang");
  function setLang(l){
    lang=l;
    tr.forEach(function(o){o.n.nodeValue=lang==="en"?o.fr.replace(o.k,EN[o.k]):o.fr});
    document.documentElement.lang=lang;
    document.title="mhmed9073";
    lb.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===lang?"true":"false")});
    if(curP&&mo.classList.contains("open"))fill(PD[curP][lang]);
  }
  lb.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){if(b.dataset.l!==lang)setLang(b.dataset.l)})});
  var PD={
    drive:{fr:{t:"Mon Drive",d:"Un drive personnel qui tourne sur mon ordinateur : je me connecte depuis un navigateur et je gère mes fichiers.",p:["Serveur HTTP écrit en Node.js, sans aucune dépendance","Connexion par mot de passe et sessions par cookie","Envoi de fichiers volumineux en streaming, avec reprise et lecture vidéo (requêtes Range)","Dossiers, renommage, déplacement et suppression","Interface responsive en HTML, CSS et JavaScript, avec thèmes clair et sombre","Protection contre les chemins qui sortent du dossier partagé"],g:["Node.js","JavaScript","HTTP"]},
      en:{t:"My Drive",d:"A personal drive running on my own computer: I sign in from a browser and manage my files.",p:["HTTP server written in Node.js with no dependencies","Password sign-in with cookie sessions","Large file uploads via streaming, with resume and video playback (Range requests)","Folders, renaming, moving and deleting","Responsive HTML, CSS and JavaScript interface, with light and dark themes","Protection against paths escaping the shared folder"],g:["Node.js","JavaScript","HTTP"]}},
    chat:{fr:{t:"Plateforme de chat",d:"Une application de discussion en ligne, pensée autour de trois idées.",p:["Des communautés qui regroupent des salons","Des salons de discussion","Des messages en temps réel"],g:["Web","Temps réel"]},
      en:{t:"Chat platform",d:"An online chat app built around three ideas.",p:["Communities that group channels","Discussion channels","Real-time messages"],g:["Web","Real time"]}},
    roblox:{fr:{t:"Mining Simulator",d:"Un simulateur de minage sur Roblox : mine, vends tes minerais et débloque toutes les zones du canyon.",u:"https://www.roblox.com/fr/games/130172806233810/Mining-Simulator",img:"mining-simulator-banner.webp",p:["On mine les rochers à la pioche, puis on vend les minerais","Progression par zones : le canyon se débloque au fil des gains","Pioche et sac s’améliorent aux stands, pour miner plus et porter plus","Des œufs donnent des pets qui augmentent les gains","Un minerai géant apparaît toutes les 5 minutes : à attraper avant les autres"],g:["Roblox Studio","Luau"]},
      en:{t:"Mining Simulator",d:"A Roblox mining simulator: mine, sell your ores and unlock every canyon zone.",u:"https://www.roblox.com/fr/games/130172806233810/Mining-Simulator",img:"mining-simulator-banner.webp",p:["Mine rocks with the pickaxe, then sell the ores","Zone-based progress: the canyon unlocks as you earn","Pickaxe and bag improve at the stands, to mine more and carry more","Eggs give pets that boost your earnings","A giant ore appears every 5 minutes: grab it before the others"],g:["Roblox Studio","Luau"]}},
    music:{fr:{t:"Lecteur de musique",d:"Une appli Android de lecteur de musique pour mon usage perso, inspirée d’Amerigo.",p:["Télécharger une playlist entière d’un coup","Cible : Android (d’abord pensée pour iPhone)","Usage personnel uniquement"],g:["Android","Mobile"]},
      en:{t:"Music player",d:"An Android music player app for my own use, inspired by Amerigo.",p:["Download a whole playlist at once","Target: Android (first designed for iPhone)","Personal use only"],g:["Android","Mobile"]}},
    radar:{fr:{t:"Radar infrarouge",d:"Un radar fait maison : le capteur infrarouge repère les objets et un écran les dessine comme sur un radar.",img:"radar-infrarouge.webp",fit:1,p:["Capteur infrarouge branché sur une carte Arduino Uno R4","Les objets détectés s’affichent sur un écran en forme de radar","Anneaux et repères d’angle, comme sur un vrai radar","La carte envoie ses données à l’ordinateur par un câble USB"],g:["Arduino Uno R4","Infrarouge"]},
      en:{t:"Infrared radar",d:"A homemade radar: the infrared sensor spots objects and a screen draws them like on a radar.",img:"radar-infrarouge.webp",fit:1,p:["Infrared sensor wired to an Arduino Uno R4 board","Detected objects appear on a radar-shaped screen","Rings and angle marks, like on a real radar","The board sends its data to the computer over a USB cable"],g:["Arduino Uno R4","Infrared"]}}
  };
  var mo=document.getElementById("modal"), lastF=null, curP=null;
  function fill(d){
    document.getElementById("mt").textContent=d.t;
    document.getElementById("md").textContent=d.d;
    var ul=document.getElementById("ml");ul.textContent="";
    d.p.forEach(function(x){var li=document.createElement("li");li.textContent=x;ul.appendChild(li)});
    var tg=document.getElementById("mtags");tg.textContent="";
    d.g.forEach(function(x){var s=document.createElement("span");s.textContent=x;tg.appendChild(s)});
    var mi=document.getElementById("mimg");
    if(d.img){mi.setAttribute("src",d.img);mi.alt=d.t;mi.hidden=false;mi.classList.toggle("fit",!!d.fit)}else{mi.hidden=true;mi.classList.remove("fit");mi.removeAttribute("src")}
    var pl=document.getElementById("mplay");
    if(d.u){pl.setAttribute("href",d.u);pl.hidden=false}else{pl.hidden=true;pl.removeAttribute("href")}
    document.getElementById("mclose").setAttribute("aria-label",lang==="en"?"Close":"Fermer");
  }
  function openP(id){
    curP=id;fill(PD[id][lang]);
    lastF=document.activeElement;mo.classList.add("open");document.documentElement.style.overflow="hidden";
    document.getElementById("mclose").focus();
  }
  function closeP(){mo.classList.remove("open");document.documentElement.style.overflow="";curP=null;if(lastF)lastF.focus()}
  document.querySelectorAll(".projects .row").forEach(function(r){r.addEventListener("click",function(e){
    if(r.dataset.p==="roblox"&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;
    e.preventDefault();openP(r.dataset.p)
  })});
  mo.addEventListener("click",function(e){if(e.target===mo)closeP()});
  document.getElementById("mclose").addEventListener("click",closeP);
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&mo.classList.contains("open"))closeP()});
  spy();
  document.querySelectorAll(".copy").forEach(function(cp){
  cp.addEventListener("click",function(){
    var t=cp.dataset.copy;
    function ok(){cp.firstChild.nodeValue=lang==="en"?"Copied!":"Copié !";setTimeout(function(){cp.firstChild.nodeValue=lang==="en"?"Copy username":"Copier le pseudo"},1800)}
    function fb(){var a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){}document.body.removeChild(a)}
    if(navigator.clipboard){navigator.clipboard.writeText(t).then(ok,fb)}else fb();
  });
  });
})();
