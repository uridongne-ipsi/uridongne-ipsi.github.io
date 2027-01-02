/* 2026-12-28 모든 페이지 공통 위쪽 메뉴(우리동네 입시연구소) — 홈페이지 첫 화면(index.html)의 위쪽 메뉴와 같은 모양·같은 순서.
   쓰는 곳: 홈페이지의 하위 페이지들과 정시분석기(uridongne-jeongsi.pages.dev). 메뉴를 바꾸면 index.html #site-nav·#site-drawer와 여기를 함께 고침.
   페이지에 있던 머리줄(이름·← 홈페이지·밝기 단추)은 숨기고, 밝기는 그 페이지의 단추를 대신 눌러 줌(기억하는 방식 그대로). */
(function(){
  if(window.__udMenu||window.self!==window.top)return;window.__udMenu=1;
  var H="https://uridongne-ipsi.co.kr",AN="https://uridongne-jeongsi.pages.dev/",d=document,root=d.documentElement,now=Date.now();
  var isAn=/uridongne-jeongsi/.test(location.hostname)||window.UD_MENU_AN===1,B=isAn?H:"";
  if(window.UD_MENU_BASE!==undefined)B=window.UD_MENU_BASE;
  var seg=(location.pathname.match(/\/([a-z0-9]+)\/(index\.html)?$/)||[])[1]||"";
  var cur=isAn?"an":({chuhap:"ch",jeongsi:"an",report:"an",seomyeon:"an",book:"paid",firstanswer:"paid",realanswer:"paid",shortanswer:"paid",parents:"paid","try":"solve",balpyo:"bp","2028":"d28",ask:"ask"})[seg]||"";
  /* 날짜 코드 — index.html과 같음 */
  var J8=window.UD_MENU_0108===1||now>=Date.parse("2027-01-08T00:00:00+09:00"),CH=now<Date.parse("2026-12-30T22:00:00+09:00");
  /* 정시 추합(/balpyo/)·2028 대입안내판(/2028/)이 올라간 뒤에만 true로 — 1/6에 첫 화면을 올릴 때 함께 바꿈 */
  var READY_BP=false,READY_28=false;
  var A=["an",AN,"정시분석기","메뉴_정시분석기"],M=[];
  var swap=J8&&READY_BP;
  if(swap){M.push(["bp",B+"/balpyo/","정시 추합","메뉴_정시추합"]);if(READY_28)M.push(["d28",B+"/2028/","2028 대입안내판","메뉴_대입안내판"]);}else M.push(A);
  if(CH)M.push(["ch",B+"/chuhap/","수시 추합","메뉴_수시추합"]);
  M.push(["calc",B+"/#calc","내신 계산","메뉴_내신계산"],["imosu",B+"/#imosu","모의고사 라인","메뉴_모의고사라인"],["info",B+"/#info","입시 정보","메뉴_입시정보"],["jaryo",B+"/#jaryo","자료함","메뉴_자료함"],["paid",B+"/#paid","책·학습 PDF","메뉴_책학습PDF"],["solve",B+"/#solve","풀어 보기","메뉴_풀어보기"],["ask",B+"/ask/","물어보기","메뉴_물어보기"]);
  function li(m){return '<a class="um-i'+(m[0]===cur?' on" aria-current="page':'')+'" data-k="'+m[0]+'" data-t="'+m[3]+'" href="'+m[1]+'">'+m[2]+'</a>';}
  var DR=[["home",B+"/","홈","메뉴_홈"]].concat(M,[["about",B+"/#about","운영자 소개","메뉴_운영자소개"]],swap?[A]:[]);
  var css='.um{--b:#F6F2E9;--k:#16233F;--l:#E3DCCC;--s:#F8F4EB;--p:#FFFDF8;--a:#A84D1F;--m:#55607A;--n:#16233F;--ni:#F6F2E9;--gl:rgba(22,35,63,.16);position:sticky;top:0;z-index:'+(isAn?8:20)+';background:rgba(246,242,233,.94);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid var(--l);font:400 15px/1.55 "IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;color:var(--k);word-break:keep-all}'
  +'[data-theme=dark] .um{--b:#202A3F;--k:#F5F1E8;--l:#4B5A78;--s:#232E45;--p:#34425E;--a:#F0A679;--m:#BCC4D4;--n:#F5F1E8;--ni:#202A3F;--gl:rgba(245,241,232,.2);background:rgba(32,42,63,.94)}'
  +'.um *{box-sizing:border-box}.um [hidden]{display:none!important}'
  +'.um-in{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:10px;padding:10px 20px;min-height:60px;box-sizing:border-box}'
  +'.um-br{display:flex;align-items:center;gap:10px;color:var(--k);text-decoration:none;font-family:"Gowun Batang","Nanum Myeongjo","AppleMyungjo",serif;font-weight:700;font-size:15.9px;white-space:nowrap;flex:none}.um-br svg{width:36px;height:36px;flex:none}'
  +'.um-nav{display:flex;gap:2px;flex:1;min-width:0;justify-content:center}'
  +'.um-i{padding:8px 7px;border-radius:999px;color:var(--k);text-decoration:none;font-size:12.9px;white-space:nowrap}.um-i:hover{background:var(--s)}.um .um-i.on{background:var(--n);color:var(--ni);font-weight:700}'
  +'.um-t{display:flex;align-items:center;gap:8px;flex:none}.um-app{padding:8px 13px;border:1.5px solid var(--a);border-radius:999px;color:var(--a);text-decoration:none;font-size:12.9px;font-weight:700;white-space:nowrap}'
  +'.um-th,.um-mb{width:38px;height:38px;border:1px solid var(--l);background:var(--p);color:var(--k);cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;border-radius:50%;margin:0}.um-th svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}.um-th .mo{fill:currentColor;stroke:none}.um-th .su{display:none}[data-theme=dark] .um-th .su{display:block}[data-theme=dark] .um-th .mo{display:none}'
  +'.um-mb{display:none;border-radius:12px;width:40px;height:40px;flex-direction:column;gap:4px}.um-mb span{display:block;width:17px;height:2px;border-radius:2px;background:var(--k)}'
  +'.um-dr{max-width:1180px;margin:0 auto;padding:6px 16px 14px;display:grid;grid-template-columns:1fr 1fr;gap:6px}.um-dr .um-i{background:var(--p);border:1px solid var(--l);border-radius:12px;padding:11px 12px;font-size:13.8px}.um-dr .um-i.on{border-color:var(--n)}'
  +'.um-ex{grid-column:1/-1;display:flex;gap:14px;justify-content:center;padding-top:6px}.um-ex a{color:var(--m);font-size:12.9px}'
  +'.um :focus-visible{outline:2px solid var(--a);outline-offset:2px}'
  +'.um-home{align-self:flex-start;display:inline-block;width:auto;border:1px solid #E3DCCC;background:#FFFDF8;color:#16233F!important;border-radius:8px;padding:7px 12px;font:400 12.9px/1.55 "IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;text-decoration:none!important}.um-home:hover{border-color:#A84D1F;color:#A84D1F!important}'
  +'[data-theme=dark] .um-home{border-color:#4B5A78;background:#34425E;color:#F5F1E8!important}[data-theme=dark] .um-home:hover{border-color:#F0A679;color:#F0A679!important}'
  +'.um-old{display:none!important}html{scroll-padding-top:72px}.srch{top:60px!important}'
  +'@media(max-width:1079px){.um-nav,.um-app{display:none}.um-mb{display:flex}.um-in{padding:8px 14px;min-height:56px;justify-content:space-between}.um-br{font-size:14.7px}.um-br svg{width:32px;height:32px}.srch{top:56px!important}}'
  +'@media(max-width:380px){.um-br{font-size:13.5px}.um-t{gap:5px}}@media print{.um,.um-home{display:none!important}}';
  function run(){
    if(root.classList.contains("embed")||d.body.classList.contains("embed"))return;
    var st=d.createElement("style");st.id="um-css";st.textContent=css;d.head.appendChild(st);
    if(!d.querySelector('link[href*="Gowun"]')){var f=d.createElement("link");f.rel="stylesheet";f.href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@700&family=IBM+Plex+Sans+KR:wght@400;700&display=swap";d.head.appendChild(f);}
    var h=d.createElement("div");h.className="um";h.setAttribute("role","banner");
    h.innerHTML='<div class="um-in"><a class="um-br" href="'+B+'/" data-t="홈으로_로고" aria-label="우리동네 입시연구소 홈"><svg viewBox="0 0 96 96" fill="none" aria-hidden="true"><rect x="2" y="2" width="92" height="92" rx="20" stroke-width="3" fill="var(--p)" stroke="var(--gl)"/><path d="M33.33 2V94M62.67 2V94M2 33.33H94M2 62.67H94" stroke-width="1.5" stroke="var(--l)"/><path d="M20 74C34 72 44 60 52 45C59 32 68 25 75 21" stroke-width="6" stroke-linecap="round" stroke="var(--k)"/><circle cx="75" cy="21" r="7.4" fill="var(--a)"/></svg><span>우리동네 입시연구소</span></a>'
      +'<nav class="um-nav" id="site-nav" aria-label="메뉴">'+M.map(li).join("")+'</nav><div class="um-t"><a class="um-app" href="'+H+'/app/?from=menu" target="_blank" rel="noopener" data-t="메뉴_앱받기">앱 받기</a>'
      +'<button class="um-th" type="button" data-t="메뉴_밝기" aria-label="화면 밝기 바꾸기"><svg class="mo" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="su" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg></button>'
      +'<button class="um-mb" type="button" data-t="메뉴_열기" aria-label="메뉴 열기" aria-expanded="false"><span></span><span></span><span></span></button></div></div>'
      +'<nav class="um-dr" id="site-drawer" hidden aria-label="전체 메뉴">'+DR.map(li).join("")+'<div class="um-ex"><a href="'+H+'/app/?from=menu" target="_blank" rel="noopener">앱 받기 ↗</a><a href="https://blog.naver.com/kwon_th" target="_blank" rel="noopener">블로그 ↗</a><a href="https://www.youtube.com/@uridongne_ipsi" target="_blank" rel="noopener">유튜브 ↗</a></div></nav>';
    d.body.insertBefore(h,d.body.firstChild);
    /* 예전 머리줄 → 「← 홈으로」 단추(내신 계산·입시 정보 화면과 같은 단추) */
    var hb=d.createElement("a");hb.className="um-home";hb.href=B+"/";hb.textContent="← 홈으로";hb.setAttribute("data-t","홈으로_위");
    var top=d.querySelector("header.top"),br=d.querySelector(".wrap>.brand"),an=isAn&&d.querySelector(".wrap>header");
    var old=top||br||an;
    if(top){var w=d.querySelector("main.wrap")||d.querySelector("main");if(w){hb.style.cssText="margin:18px 0 0";w.insertBefore(hb,w.firstChild);}}
    else if(old){if(an)hb.style.margin="4px 0 14px";old.parentNode.insertBefore(hb,old);}
    if(old)old.classList.add("um-old");
    var tb=d.getElementById("themebtn")||d.getElementById("tg")||d.getElementById("theme");
    h.querySelector(".um-th").addEventListener("click",function(){if(tb)tb.click();});
    var mb=h.querySelector(".um-mb"),dr=h.querySelector(".um-dr");
    function shut(){dr.hidden=true;mb.setAttribute("aria-expanded","false");}
    mb.addEventListener("click",function(){dr.hidden=!dr.hidden;mb.setAttribute("aria-expanded",String(!dr.hidden));});
    d.addEventListener("click",function(e){if(e.isTrusted&&!dr.hidden&&!h.contains(e.target))shut();});
    d.addEventListener("keydown",function(e){if(e.key==="Escape")shut();});
    /* 정시분석기로 갈 때 지금 밝기와 들어온 곳(ref)을 함께 — 첫 화면과 같음 */
    var r="";try{var o=JSON.parse(localStorage.getItem("ud_ref")||"null");if(o&&now-o.t<30*864e5&&o.r)r="&ref="+encodeURIComponent(o.r);}catch(_){}
    function th(){h.querySelectorAll('[data-k="an"]').forEach(function(a){a.href=isAn?AN:AN+"?theme="+(root.dataset.theme==="dark"?"dark":"light")+r;});}
    th();new MutationObserver(th).observe(root,{attributes:true,attributeFilter:["data-theme"]});
    if(location.hash.length>1&&old){try{var t=d.querySelector(location.hash);if(t)t.scrollIntoView();}catch(_){}}
  }
  if(d.body)run();else d.addEventListener("DOMContentLoaded",run);
})();
