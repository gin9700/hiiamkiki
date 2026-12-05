/* 商品文章：現在是否交易中（台灣時間）。時段與時間總表 /tradinghours/ 相同，更新時兩邊一起改。 */
(function(){
var el=document.querySelector('.mk-now');if(!el)return;
var WK=['日','一','二','三','四','五','六'];
function H(x){var a=x.split(':');return +a[0]*60+ +a[1]}
function SS(){return [].map.call(arguments,function(x){var a=x.split('-');var b=H(a[1]),c=H(a[0]);return [c,b<=c?b+1440:b]})}
var SC={
 tx:{d:0,s:SS('08:45-13:45','15:00-05:00'),lb:['日盤','夜盤'],tw:1},
 cme:{d:'us',s:SS('06:00-05:00'),lb:['交易時間'],hol:'us'},
 grain:{d:'us',s:SS('08:00-20:45','21:30-02:20'),lb:['交易時間'],br:{0:'暫停'},hol:'us'},
 jp:{d:0,s:SS('07:45-14:45','16:00-05:00'),lb:['日盤','夜盤'],hol:'jp'},
 twn:{d:0,s:SS('08:45-13:50','14:00-05:15'),lb:['日盤','夜盤']},
 eux:{d:'eu',s:SS('08:15-04:00'),lb:['交易時間'],fo:'08:15',hol:'eu'},
 cn:{d:0,s:SS('09:00-16:35','16:45-05:15'),lb:['日盤','夜盤']},
 hk:{d:0,s:SS('09:15-12:00','13:00-16:30','17:15-03:00'),lb:['日盤','日盤','夜盤'],br:{0:'午休'},hol:'hk'},
 tfx:{d:'us',s:SS('05:55-04:55'),lb:['交易時間'],mon:['06:10','06:10'],fri:['04:00','05:00'],hol:'jp'}
};
/* 假日：台灣（國內期貨休市）取自結算日頁；國外取自時間總表休市日 */
var HOL={
 tw:[["2026-12-25","行憲紀念日"],["2027-01-01","元旦"],["2027-02-02","春節休市"],["2027-02-03","春節休市"],["2027-02-04","春節休市"],["2027-02-05","除夕"],["2027-02-08","春節"],["2027-02-09","春節"],["2027-02-10","春節"],["2027-03-01","和平紀念日補假"],["2027-04-05","兒童節"],["2027-04-06","清明節"],["2027-04-30","勞動節補假"],["2027-06-09","端午節"],["2027-09-15","中秋節"],["2027-09-28","教師節"],["2027-10-11","國慶日補假"],["2027-10-25","光復節"],["2027-12-24","行憲紀念日補假"],["2027-12-31","元旦補假"]],
 us:[["2026-12-25","聖誕節"]],jp:[["2026-12-31","年末休市"]],hk:[["2026-12-25","聖誕節"]],
 eu:[["2026-12-24","聖誕夜"],["2026-12-25","聖誕節"],["2026-12-31","跨年夜"],["2027-01-01","元旦"],["2027-03-26","耶穌受難日"],["2027-03-29","復活節星期一"],["2027-12-24","聖誕夜"],["2027-12-31","跨年夜"]]
};
HOL.us=HOL.us.concat([["2027-01-01", "元旦"], ["2027-01-18", "馬丁路德金恩紀念日"], ["2027-02-15", "總統日"], ["2027-03-26", "耶穌受難日"], ["2027-05-31", "陣亡將士紀念日"], ["2027-06-18", "六月節（補假）"], ["2027-07-05", "獨立紀念日（補假）"], ["2027-09-06", "勞動節"], ["2027-11-25", "感恩節"], ["2027-11-26", "感恩節隔天"], ["2027-12-24", "聖誕節（補假）"]]);HOL.jp=HOL.jp.concat([["2027-01-01", "元日"], ["2027-01-11", "成人之日"], ["2027-02-11", "建國紀念日"], ["2027-02-23", "天皇誕辰"], ["2027-03-22", "春分之日（補假）"], ["2027-04-29", "昭和之日"], ["2027-05-03", "憲法紀念日"], ["2027-05-04", "綠之日"], ["2027-05-05", "兒童之日"], ["2027-07-19", "海之日"], ["2027-08-11", "山之日"], ["2027-09-20", "敬老之日"], ["2027-09-23", "秋分之日"], ["2027-10-11", "體育之日"], ["2027-11-03", "文化之日"], ["2027-11-23", "勤勞感謝日"], ["2027-12-31", "年末休市"]]);HOL.hk=HOL.hk.concat([["2027-01-01", "元旦"], ["2027-02-05", "農曆除夕"], ["2027-02-08", "農曆年初三"], ["2027-02-09", "農曆年初四"], ["2027-03-26", "耶穌受難節"], ["2027-03-29", "復活節星期一"], ["2027-04-05", "清明節"], ["2027-05-13", "佛誕"], ["2027-06-09", "端午節"], ["2027-07-01", "香港特區成立紀念日"], ["2027-09-16", "中秋節翌日"], ["2027-10-01", "國慶日"], ["2027-10-08", "重陽節"], ["2027-12-24", "聖誕節前夕"], ["2027-12-27", "聖誕節後第一個平日"], ["2027-12-31", "除夕"]]);
function twNow(){var d=new Date();return new Date(d.getTime()+d.getTimezoneOffset()*6e4+8*36e5)}
function usDST(t){var y=t.getFullYear();function nthSun(m,n){var d=new Date(y,m,1);var f=(7-d.getDay())%7;return 1+f+(n-1)*7}
 return t>=new Date(y,2,nthSun(2,2),15,0)&&t<new Date(y,10,nthSun(10,1),14,0)}
function euDST(t){var y=t.getFullYear();function lastSun(m){var d=new Date(y,m+1,0);return d.getDate()-d.getDay()}
 return t>=new Date(y,2,lastSun(2),9,0)&&t<new Date(y,9,lastSun(9),9,0)}
function fmt(x){x=((x%1440)+1440)%1440;return ('0'+Math.floor(x/60)).slice(-2)+':'+('0'+x%60).slice(-2)}
function ymd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function md(s){var a=s.split('-'),d=new Date(+a[0],+a[1]-1,+a[2]);return (+a[1])+'/'+(+a[2])+'（'+WK[d.getDay()]+'）'}
function dur(x){var d=Math.floor(x/1440),h=Math.floor(x%1440/60),m=x%60;return d?d+' 天'+(h?' '+h+' 小時':''):(h?h+' 小時'+(m?' '+m+' 分':''):m+' 分')}
function day(x){return x>=1440?(Math.floor(x/1440)===1?'明天 ':'週'+WK[(twNow().getDay()+Math.floor(x/1440))%7]+' '):'今天 '}
function daySess(c,dow,sm){var o=(c.d&&!sm)?60:0,S=c.s.map(function(x){return [x[0]+o,x[1]+o]});
 if(c.fo)S[0][0]=H(c.fo);
 if(c.mon&&dow===1)S[0][0]=H(c.mon[sm?0:1]);
 if(c.fri&&dow===5){var f=H(c.fri[sm?0:1]);S[S.length-1][1]=f<S[S.length-1][0]?f+1440:f}
 return S}
function stat(c,t,sm){var mins=t.getHours()*60+t.getMinutes(),dow=t.getDay();
 for(var bk=1;bk>=0;bk--){var d=(dow-bk+7)%7;if(d<1||d>5)continue;var S=daySess(c,d,sm);
  for(var i=0;i<S.length;i++){var x=mins+bk*1440;if(x>=S[i][0]&&x<S[i][1])return {open:true,end:S[i][1]-bk*1440,i:i,S:S,off:bk*1440}}}
 for(var fw=0;fw<=6;fw++){var d2=(dow+fw)%7;if(d2<1||d2>5)continue;var S2=daySess(c,d2,sm);
  for(var j=0;j<S2.length;j++){var a=S2[j][0]+fw*1440;if(a>mins)return {open:false,next:a,j:j,fw:fw}}}
 return {open:false}}
var css='.mk-now{margin:18px auto 0;display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;background:#fff;border:1.5px solid #e3e8ef;border-radius:14px;padding:12px 16px;font-size:15px;line-height:1.5}'
+'.mk-now .mk-k{font-size:13px;font-weight:700;color:#5b6b80;background:#eef2f7;border-radius:99px;padding:2px 10px;white-space:nowrap}'
+'.mk-now .mk-s{display:flex;align-items:center;gap:8px;font-weight:700;flex:1 1 220px}'
+'.mk-now .mk-s i{width:10px;height:10px;border-radius:50%;background:#9aa3ad;flex:none}'
+'.mk-now.op .mk-s{color:#1f7a4d}.mk-now.op .mk-s i{background:#2e9e62;box-shadow:0 0 0 4px rgba(46,158,98,.18)}'
+'.mk-now.cl .mk-s{color:#5b6470}'
+'.mk-now .mk-s small{display:block;font-weight:400;font-size:13px;color:#6b7280}'
+'.mk-now .mk-a{font-size:14px;font-weight:700;color:#b8321f;text-decoration:none;white-space:nowrap}'
+'.mk-now .mk-n{flex-basis:100%;font-size:13px;color:#8a5a12;background:#fff7e6;border-radius:8px;padding:6px 10px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function run(){var c=SC[el.dataset.k];if(!c)return;var t=twNow(),mins=t.getHours()*60+t.getMinutes(),sm=c.d==='us'?usDST(t):c.d==='eu'?euDST(t):true,tod=ymd(t);
 var zone=c.d==='us'?(sm?'美國夏令時間':'美國冬令時間'):c.d==='eu'?(sm?'歐洲夏令時間':'歐洲冬令時間'):'台灣時間';
 var h='<span class="mk-k">現在'+(c.d?'・'+zone:'')+'</span>',cls='cl',x=stat(c,t,sm);
 var lh=null;if(c.hol){var now=t.getTime();lh=HOL[c.hol].filter(function(z){var a=z[0].split('-'),b=new Date(+a[0],+a[1]-1,+a[2]).getTime()+(c.hol==='us'?12*36e5:c.hol==='eu'?7*36e5:0);return now>=b&&now<b+864e5})[0]||null}
 var twh=c.tw?HOL.tw.filter(function(z){return z[0]===tod})[0]:null;
 if(twh)h+='<span class="mk-s"><i></i><span>今天台灣休市・'+twh[1]+'<small>下次開盤時間以期交所公告為準</small></span></span>';
 else if(x.open&&!lh){cls='op';var S=x.S,i=x.i,br=(c.br||{})[i],nx=S[i+1],lb=c.lb[i]||'',ln=nx?(c.lb[i+1]||''):'';
  var main=day(x.end)+fmt(x.end)+(br?' '+br:(nx&&lb!==ln?' '+lb+'收盤':' 收盤'));
  var sub='還有 '+dur(x.end-mins)+(nx?'・'+fmt(nx[0]-x.off)+(br?' 繼續交易':' '+ln+'開盤'):'');
  h+='<span class="mk-s"><i></i><span>交易中・'+main+'<small>'+sub+'</small></span></span>'}
 else if(lh)h+='<span class="mk-s"><i></i><span>今天當地假日・'+lh[1]+'<small>交易時間以華南期貨公告為準</small></span></span>';
 else if(x.next!=null&&x.fw===0&&x.j>0&&(c.br||{})[x.j-1])h+='<span class="mk-s"><i></i><span>'+c.br[x.j-1]+'中・'+fmt(x.next)+' 繼續交易<small>再 '+dur(x.next-mins)+'</small></span></span>';
 else if(x.next!=null)h+='<span class="mk-s"><i></i><span>休息中・'+day(x.next)+fmt(x.next)+' 開盤<small>再 '+dur(x.next-mins)+'</small></span></span>';
 h+='<a class="mk-a" href="/tradinghours/#find">查其他商品 ›</a>';
 var L=c.tw?HOL.tw:(c.hol?HOL[c.hol]:[]),e7=ymd(new Date(t.getFullYear(),t.getMonth(),t.getDate()+7)),y1=ymd(new Date(t.getFullYear(),t.getMonth(),t.getDate()-1));
 var near=L.filter(function(z){return z[0]>=(c.tw?tod:y1)&&z[0]<=e7&&!(twh&&z[0]===tod)&&z!==lh});
 if(near.length)h+='<span class="mk-n">近期'+(c.tw?'台灣休市':'當地假日')+'：'+near.map(function(z){return md(z[0])+' '+z[1]}).join('、')+(c.tw?'，國內期貨休市。':'，交易時間可能調整，以華南期貨公告為準。')+'</span>';
 el.className='mk-now '+cls;el.innerHTML=h}
run();setInterval(run,60000);
})();
