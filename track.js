/* 2026-12-05 사이트 누름 기록(우리동네 입시연구소): 홈페이지·하위 페이지에서 누른 링크·단추를 애널리틱스 site_click으로 보냄.
   보내는 값: 어느 화면(screen)·어느 자리(where)·무엇(target — id/data-값/단추 글자 40자)·링크 주소(link). 입력한 성적·이름·글은 보내지 않음. */
(function(){
  if(window.__udTrack)return;window.__udTrack=1;
  function clean(t){return t.replace(/\s+/g," ").replace(/\d+\.\d+/g,"#").trim().slice(0,40);}
  function label(a){
    if(a.dataset&&a.dataset.t)return a.dataset.t.slice(0,40); /* 2026-12-09 칸 이름표(data-t) — 사진 확대 누름도 */
    if(a.classList.contains("an-link"))return "analyzer";
    var t=clean(a.getAttribute("aria-label")||a.textContent||""),d=a.dataset||{};
    if(d.del!==undefined)return "삭제";
    var K=["k","s","done","day","a"];for(var j=0;j<K.length;j++)if(d[K[j]]!==undefined&&d[K[j]]!=="")return K[j]+"="+String(d[K[j]]).slice(0,20);
    var G=["go","jstype","i"];for(j=0;j<G.length;j++)if(d[G[j]]!==undefined&&d[G[j]]!=="")return (t?t.slice(0,28)+" · ":"")+G[j]+"="+String(d[G[j]]).slice(0,12);
    if(t&&!/^#?$/.test(t))return t;
    return a.id?"#"+a.id:(a.getAttribute("href")||"").slice(0,40);
  }
  function where(a){
    if(a.closest("#site-nav"))return "top_menu";if(a.closest("#site-drawer"))return "drawer";if(a.closest("#site-hero"))return "hero";
    if(a.classList.contains("m-an"))return "home_mobile";
    var s=a.parentElement&&a.parentElement.closest("[id]");return s&&s!==document.body?s.id.slice(0,30):"page";
  }
  document.addEventListener("click",function(e){
    if(!e.isTrusted||typeof gtag!=="function")return;
    var a=e.target.closest&&e.target.closest("[data-t],a,button,[data-go],[role=button]");if(!a)return;
    var h=a.getAttribute("href")||"";if(/^(blob|data):/.test(h))return;
    gtag("event","site_click",{screen:(location.pathname+location.hash).slice(0,40),where:where(a),target:label(a),link:/^(javascript:|#$)/.test(h)?"":h.split("?")[0].slice(0,80)});
  },true);
})();
