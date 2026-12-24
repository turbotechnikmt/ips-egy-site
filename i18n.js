/* IPS footer translations (G05/G07/I05), footer-scoped and deterministic.
   The shared dictionary from turbotechnikmt.com still handles the rest of
   the site; this file only sets known footer nodes on language change.
   No document-wide scanning and no timers. */
(function(){
var F={
g07:{en:"An integrated group of specialist businesses connecting marine, offshore and power expertise with intelligent automation and technical supply.",ar:"مجموعة متكاملة من الشركات المتخصصة تربط خبرات البحرية والمنشآت البحرية والطاقة بالأتمتة الذكية والتوريد الفني.",ru:"Интегрированная группа специализированных компаний, объединяющая экспертизу в морской, офшорной и энергетической сферах с интеллектуальной автоматизацией и техническими поставками.",zh:"一个由专业企业组成的综合集团，将海事、海上和电力专业知识与智能自动化和技术供应相结合。"},
ips:{en:"IPS Egypt | New Cairo, Egypt — Specialist trading and technical supply for technology, marine and industrial requirements.",ar:"IPS مصر | القاهرة الجديدة، مصر — تجارة متخصصة وتوريد فني لمتطلبات التكنولوجيا والبحرية والصناعة.",ru:"IPS Egypt | Новый Каир, Египет — специализированная торговля и технические поставки для технологических, морских и промышленных потребностей.",zh:"IPS Egypt | 埃及新开罗 — 为技术、海事和工业需求提供专业贸易和技术供应。"},
turbo:{en:"TurboTechnik | Dubai, UAE — Marine, offshore and power equipment, spare parts and technical supply.",ar:"TurboTechnik | دبي، الإمارات — معدات بحرية ومنشآت بحرية وطاقة وقطع غيار وتوريد فني.",ru:"TurboTechnik | Дубай, ОАЭ — морское, офшорное и энергетическое оборудование, запасные части и технические поставки.",zh:"TurboTechnik | 阿联酋迪拜 — 海事、海上和电力设备、备件和技术供应。"},
smart:{en:"Smart Cloud | Riyadh, Saudi Arabia — Intelligent automation and integrated technology systems.",ar:"Smart Cloud | الرياض، المملكة العربية السعودية — أتمتة ذكية وأنظمة تكنولوجية متكاملة.",ru:"Smart Cloud | Эр-Рияд, Саудовская Аравия — интеллектуальная автоматизация и интегрированные технологические системы.",zh:"Smart Cloud | 沙特阿拉伯利雅得 — 智能自动化和综合技术系统。"},
i05:{en:"Innovation Platform Solutions (IPS) operates exclusively through its registered entity in the Arab Republic of Egypt, with no branches or offices outside Egypt. All transactions with IPS must be conducted through its registered Egyptian entity and official bank account.",ar:"تعمل Innovation Platform Solutions (IPS) حصريًا من خلال كيانها المسجل في جمهورية مصر العربية، وليس لها فروع أو مكاتب خارج مصر. يجب إجراء جميع المعاملات مع IPS من خلال كيانها المصري المسجل وحسابها المصرفي الرسمي.",ru:"Innovation Platform Solutions (IPS) работает исключительно через своё зарегистрированное юридическое лицо в Арабской Республике Египет, не имея филиалов или офисов за пределами Египта. Все операции с IPS должны проводиться через её зарегистрированное египетское юридическое лицо и официальный банковский счёт.",zh:"Innovation Platform Solutions (IPS) 仅通过其在阿拉伯埃及共和国注册的实体运营，在埃及境外没有分支机构或办事处。与 IPS 的所有交易必须通过其注册的埃及实体和官方银行账户进行。"},
supply:{en:"Marine and ELV/AV supply for the Egyptian market — New Cairo, Egypt.",ar:"توريد بحري وأنظمة الجهد المنخفض والصوتيات والمرئيات للسوق المصرية — القاهرة الجديدة، مصر.",ru:"Морские поставки и поставки ELV/AV для египетского рынка — Новый Каир, Египет.",zh:"为埃及市场提供海事和 ELV/AV 供应 — 埃及新开罗。"},links:{en:["Our Companies","About Us","Contact"],ar:["شركاتنا","من نحن","اتصل بنا"],ru:["Наши компании","О нас","Контакты"],zh:["我们的公司","关于我们","联系我们"]}
};
F.links={en:["Our Companies","About Us","Contact"],ar:["شركاتنا","من نحن","اتصل بنا"],ru:["Наши компании","О нас","Контакты"],zh:["我们的公司","关于我们","联系我们"]};var lang='en',applying=false;
function setText(el,text){if(el&&el.textContent!==text)el.textContent=text;}
function applyFooter(){
  var footer=document.querySelector('footer');if(!footer||applying)return;applying=true;
  try{
    var ps=footer.querySelectorAll('p');
    setText(ps[0],F.g07[lang]);setText(ps[1],F.supply[lang]);
    var links=footer.querySelectorAll('.fgroup-links a');
    for(var i=0;i<links.length&&i<3;i++)setText(links[i],F.links[lang][i]);
    var uls=footer.querySelectorAll('ul'),group=uls[uls.length-1];
    if(group){var lis=group.querySelectorAll('li');
      if(lis[0])setText(lis[0].querySelector('a')||lis[0],F.turbo[lang]);
      setText(lis[1],F.smart[lang]);setText(lis[2],F.ips[lang]);}
    setText(footer.querySelector('.legal'),F.i05[lang]);
  }finally{applying=false;}
}
function setLang(l){if(F.g07[l]){lang=l;applyFooter();}}
/* Deterministic language-change handling, scoped to the footer. */
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('button,a');if(!b)return;
  var t=(b.textContent||'').trim().toUpperCase();
  var map={EN:'en',AR:'ar',RU:'ru',ZH:'zh'};if(map[t])setLang(map[t]);
});
new MutationObserver(function(){
  var l=(document.documentElement.lang||'en').slice(0,2);if(l!==lang)setLang(l);else applyFooter();
}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',applyFooter);else applyFooter();
/* Shared dictionary for the rest of the site (compatibility). */
var s=document.createElement('script');s.src='https://turbotechnikmt.com/i18n.js';
s.onload=function(){var el=document.querySelector('.lang-switch');
  if(el){el.style.cssText='position:fixed;bottom:14px;inset-inline-end:14px;z-index:9999;box-shadow:0 8px 24px #0006';document.body.appendChild(el);}
  var l=(document.documentElement.lang||'en').slice(0,2);setLang(l);};
document.head.appendChild(s);
})();
