/* IPS footer translations (G05/G07/I05) for the master-content revision.
   The shared dictionary is loaded from turbotechnikmt.com; these rows are
   kept local to this site so a draft revision does not change production
   translations for the other group sites. Rows: [English, Arabic, Russian, Chinese]. */
(function(){
var R=[
["Our Companies","شركاتنا","Наши компании","我们的公司"],["About Us","من نحن","О нас","关于我们"],["IPS Egypt | New Cairo, Egypt — Specialist trading and technical supply for technology, marine and industrial requirements.","IPS Egypt | القاهرة الجديدة، مصر — تجارة متخصصة وتوريد فني لمتطلبات التكنولوجيا والقطاع البحري والصناعي.","IPS Egypt | Новый Каир, Египет — специализированная торговля и технические поставки для технологических, морских и промышленных потребностей.","IPS Egypt | 埃及新开罗 — 为技术、船舶与工业需求提供专业贸易与技术供应。"],
["An integrated group of specialist businesses connecting marine, offshore and power expertise with intelligent automation and technical supply.","مجموعة متكاملة من الشركات المتخصصة تربط خبرات القطاع البحري والمنشآت البحرية والطاقة بالأتمتة الذكية والتوريد الفني.","Интегрированная группа специализированных компаний, объединяющая экспертизу в морской, офшорной и энергетической сферах с интеллектуальной автоматизацией и техническими поставками.","一个由专业企业组成的综合集团，将船舶、海上与电力专业知识与智能自动化和技术供应相连接。"],
["TurboTechnik | Dubai, UAE — Marine, offshore and power equipment, spare parts and technical supply.","TurboTechnik | دبي، الإمارات العربية المتحدة — معدات وقطع غيار وتوريد فني للقطاع البحري والمنشآت البحرية والطاقة.","TurboTechnik | Дубай, ОАЭ — морское, офшорное и энергетическое оборудование, запасные части и технические поставки.","TurboTechnik | 阿联酋迪拜 — 船舶、海上与电力设备、备件及技术供应。"],
["Smart Cloud | Riyadh, Saudi Arabia — Intelligent automation and integrated technology systems.","Smart Cloud | الرياض، المملكة العربية السعودية — أتمتة ذكية وأنظمة تكنولوجية متكاملة.","Smart Cloud | Эр-Рияд, Саудовская Аравия — интеллектуальная автоматизация и интегрированные технологические системы.","Smart Cloud | 沙特阿拉伯利雅得 — 智能自动化与集成技术系统。"],
["Innovation Platform Solutions (IPS) operates exclusively through its registered entity in the Arab Republic of Egypt, with no branches or offices outside Egypt. All transactions with IPS must be conducted through its registered Egyptian entity and official bank account.","تعمل Innovation Platform Solutions (IPS) حصرياً من خلال كيانها المسجل في جمهورية مصر العربية، وليس لها فروع أو مكاتب خارج مصر. ويجب أن تتم جميع المعاملات مع IPS من خلال كيانها المصري المسجل وحسابها المصرفي الرسمي.","Innovation Platform Solutions (IPS) работает исключительно через своё зарегистрированное юридическое лицо в Арабской Республике Египет и не имеет филиалов или офисов за пределами Египта. Все операции с IPS должны осуществляться через её зарегистрированное египетское юридическое лицо и официальный банковский счёт.","Innovation Platform Solutions (IPS) 仅通过其在阿拉伯埃及共和国注册的实体运营，在埃及境外没有分支机构或办事处。与 IPS 的所有交易必须通过其注册的埃及实体和官方银行账户进行。"]
];
function li(){var l=(document.documentElement.lang||'en').slice(0,2);return {en:0,ar:1,ru:2,zh:3}[l]||0;}
function apply(){if(!document.body)return;var k=li(),w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var t=n.nodeValue.trim();for(var i=0;i<R.length;i++){if(R[i].indexOf(t)>-1){if(n.nodeValue!==R[i][k])n.nodeValue=R[i][k];break;}}}}
function run(){apply();var c=0,t=setInterval(function(){apply();if(++c>20)clearInterval(t);},300);}
var s=document.createElement('script');s.src='https://turbotechnikmt.com/i18n.js';
s.onload=function(){var el=document.querySelector('.lang-switch');if(el){el.style.cssText='position:fixed;top:76px;inset-inline-end:14px;z-index:9999;box-shadow:0 8px 24px #0006';document.body.appendChild(el);}run();};
document.head.appendChild(s);
document.addEventListener('click',function(){setTimeout(apply,50);setTimeout(apply,400);setTimeout(apply,900);});
})();
