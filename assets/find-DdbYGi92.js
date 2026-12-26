import{A as e,C as t,D as n,E as r,L as i,N as a,O as o,S as s,T as c,b as l,c as u,k as d,u as f,v as p,w as m,x as h,y as g}from"./main-D7oZnjSK.js";import{X as _,Y as v}from"./lines-AF23amBe.js";var y=[[`h`,`hotel hotels inn accommodation 호텔 숙소 ホテル 旅館 酒店 宾馆 旅馆 旅店 饭店`],[`h`,`hostel hostels guesthouse guesthouses 호스텔 게스트하우스 ゲストハウス ホステル 民宿 青年旅舍`,!0],[`h`,`motel motels 모텔 モーテル`,!0],[`m`,`hospital hospitals clinic clinics 병원 의원 의료원 病院 クリニック 医院 诊所`],[`u`,`university universities college univ 대학교 대학 大学`],[`o`,`embassy embassies consulate 대사관 영사관 大使館 領事館`,!0],[`s`,`museum museums gallery galleries 박물관 미술관 기념관 갤러리 博物館 美術館 美术馆`,!0],[`c`,`theater theatre theaters theatres 극장 공연장 劇場 剧院 剧场`,!0],[`c`,`cinema cinemas 영화관 시네마 映画館 电影院 影城`,!0],[`b`,`mall malls departmentstore 백화점 쇼핑몰 百貨店 デパート 百货 百货商店 商场 购物中心`,!0],[`b`,`dutyfree 면세점 免税店`,!0],[`b`,`market markets 시장 市場`,!0],[`p`,`park parks 공원 公園`],[`f`,`temple temples 사찰 寺庙 寺院`,!0],[`f`,`church churches cathedral 교회 성당 教会 聖堂 教堂`,!0],[`f`,`mosque モスク 모스크 清真寺`,!0],[`t`,`terminal 터미널 ターミナル 客运站`],[`t`,`ferry pier 선착장 여객터미널 船着場 乗り場 码头`,!0]],b={};for(let[e,t,n]of y){let r=t.split(` `).map(e=>/^[a-z]/.test(e)?e:m(e));for(let t of r)b[t]={kind:e,words:r,...n?{named:n}:{}}}var x={h:{ko:`숙소`,en:`Place to stay`,ja:`宿泊施設`,zh:`住宿`},s:{ko:`명소·박물관`,en:`Sight or museum`,ja:`名所・博物館`,zh:`景点・博物馆`},m:{ko:`병원`,en:`Hospital`,ja:`病院`,zh:`医院`},u:{ko:`대학교`,en:`University`,ja:`大学`,zh:`大学`},o:{ko:`대사관·관공서`,en:`Embassy or public office`,ja:`大使館・官公庁`,zh:`使馆・政府机关`},c:{ko:`공연장·영화관`,en:`Theatre, hall or cinema`,ja:`劇場・映画館`,zh:`剧场・电影院`},b:{ko:`쇼핑·시장`,en:`Shopping or market`,ja:`ショッピング・市場`,zh:`购物・市场`},p:{ko:`공원`,en:`Park`,ja:`公園`,zh:`公园`},f:{ko:`종교 시설`,en:`Place of worship`,ja:`宗教施設`,zh:`宗教场所`},t:{ko:`터미널·선착장`,en:`Bus terminal or pier`,ja:`ターミナル・船着場`,zh:`客运站・码头`},k:{ko:`건물·거리`,en:`Building or street`,ja:`建物・通り`,zh:`建筑・街道`}},ee=/\b(?:(?:near(?:by|est)?|close)(?:\s+(?:to\s+)?(?:me|here))?|around\s+(?:me|here))\b|근처의?|주변의?|부근의?|가까운|(?:近く|周辺|付近)の?|最寄りの?|附近的?|周边的?/gi,S=new Set([`the`,`of`,`in`,`at`,`by`,`near`,`to`,`a`,`seoul`,`korea`,`south`,`republic`,`서울`,`한국`,`근처`,m(`ソウル`),`首尔`,`韩国`]),C=`united states|american|america|usa|us|미국|アメリカ|米国|美国
united kingdom|british|britain|uk|english|영국|イギリス|英国
canada|canadian|캐나다|カナダ|加拿大
australia|australian|호주|오스트레일리아|オーストラリア|澳大利亚|澳洲
new zealand|뉴질랜드|ニュージーランド|新西兰
ireland|irish|아일랜드|アイルランド|爱尔兰
japan|japanese|일본|日本
china|chinese|중국|中国
taiwan|taiwanese|taipei|타이베이|대만|台湾|台北
hong kong|홍콩|香港
mongolia|mongolian|몽골|モンゴル|蒙古
france|french|프랑스|フランス|法国
germany|german|독일|ドイツ|德国
italy|italian|이탈리아|イタリア|意大利
spain|spanish|스페인|スペイン|西班牙
portugal|portuguese|포르투갈|ポルトガル|葡萄牙
netherlands|dutch|holland|네덜란드|オランダ|荷兰
belgium|belgian|벨기에|ベルギー|比利时
switzerland|swiss|스위스|スイス|瑞士
austria|austrian|오스트리아|オーストリア|奥地利
sweden|swedish|스웨덴|スウェーデン|瑞典
norway|norwegian|노르웨이|ノルウェー|挪威
denmark|danish|덴마크|デンマーク|丹麦
finland|finnish|핀란드|フィンランド|芬兰
poland|polish|폴란드|ポーランド|波兰
czech|체코|チェコ|捷克
slovakia|slovak|슬로바키아|スロバキア|斯洛伐克
hungary|hungarian|헝가리|ハンガリー|匈牙利
romania|romanian|루마니아|ルーマニア|罗马尼亚
bulgaria|bulgarian|불가리아|ブルガリア|保加利亚
greece|greek|hellenic|그리스|ギリシャ|希腊
turkey|turkish|turkiye|튀르키예|터키|トルコ|土耳其
russia|russian|러시아|ロシア|俄罗斯
ukraine|ukrainian|우크라이나|ウクライナ|乌克兰
kazakhstan|kazakh|카자흐스탄|カザフスタン|哈萨克斯坦
uzbekistan|uzbek|우즈베키스탄|ウズベキスタン|乌兹别克斯坦
india|indian|인도|インド|印度
pakistan|pakistani|파키스탄|パキスタン|巴基斯坦
bangladesh|bangladeshi|방글라데시|バングラデシュ|孟加拉
sri lanka|스리랑카|スリランカ|斯里兰卡
nepal|nepali|nepalese|네팔|ネパール|尼泊尔
myanmar|burmese|미얀마|ミャンマー|缅甸
thailand|thai|태국|タイ|泰国
vietnam|vietnamese|viet nam|베트남|ベトナム|越南
cambodia|cambodian|캄보디아|カンボジア|柬埔寨
laos|lao|라오스|ラオス|老挝
malaysia|malaysian|말레이시아|マレーシア|马来西亚
singapore|singaporean|싱가포르|シンガポール|新加坡
indonesia|indonesian|인도네시아|インドネシア|印度尼西亚|印尼
philippines|philippine|filipino|필리핀|フィリピン|菲律宾
israel|israeli|이스라엘|イスラエル|以色列
saudi arabia|saudi|사우디아라비아|サウジアラビア|沙特阿拉伯|沙特
united arab emirates|uae|emirati|아랍에미리트|アラブ首長国連邦|阿联酋
qatar|qatari|카타르|カタール|卡塔尔
kuwait|kuwaiti|쿠웨이트|クウェート|科威特
iran|iranian|이란|イラン|伊朗
iraq|iraqi|이라크|イラク|伊拉克
jordan|jordanian|요르단|ヨルダン|约旦
egypt|egyptian|이집트|エジプト|埃及
morocco|moroccan|모로코|モロッコ|摩洛哥
algeria|algerian|알제리|アルジェリア|阿尔及利亚
nigeria|nigerian|나이지리아|ナイジェリア|尼日利亚
ghana|ghanaian|가나|ガーナ|加纳
kenya|kenyan|케냐|ケニア|肯尼亚
ethiopia|ethiopian|에티오피아|エチオピア|埃塞俄比亚
south africa|south african|남아프리카공화국|南アフリカ|南非
mexico|mexican|멕시코|メキシコ|墨西哥
brazil|brazilian|브라질|ブラジル|巴西
argentina|argentine|argentinian|아르헨티나|アルゼンチン|阿根廷
chile|chilean|칠레|チリ|智利
peru|peruvian|페루|ペルー|秘鲁
colombia|colombian|콜롬비아|コロンビア|哥伦比亚`.split(`
`).map(e=>e.split(`|`).map(e=>/^[a-z]/.test(e)?e:m(e))),w=null,T=[],E=new Map,D=new Map,O=!1,k=null,A=()=>O,j=()=>(w==null?void 0:w.date)??``,te=()=>new Promise(e=>{typeof requestIdleCallback==`function`?requestIdleCallback(()=>e(),{timeout:200}):setTimeout(e,0)}),ne=6,M=()=>k??=Promise.all([i(()=>import(`./places-osm-BZlRw34H.js`),[]),f()]).then(async([e])=>{w=e.default;let t=performance.now();for(let e of w.rows){var n;for(let t=3;t<7;t++)e[t].includes(`;`)&&(e[t]=e[t].split(`;`)[0].trim());_.has((n=e[9][0])==null?void 0:n[0])&&(F(e),performance.now()-t<ne||(await te(),t=performance.now()))}return O=!0},()=>(k=null,!1)),N=/^[a-z0-9]+$/,P=(e,t)=>`${e.toFixed(5)},${t.toFixed(5)}`;function F(e){let[,t,n,i,a,o,s,l]=e,u=[...new Set([i,a,o,s].filter(Boolean).map(m))].filter(Boolean),d=l?l.split(`|`):[],f=[...new Set([i,a,o,s,...d].flatMap(e=>e?r(e):[]))];for(let e of f)e.length>3&&N.test(e)&&E.set(e,(E.get(e)??0)+1);let p=new Set(d.map(m));!o&&i&&p.add(m(c(i))),T.push({row:e,words:` ${f.join(` `)} `,keys:`|${u.join(`|`)}|`,more:`|${[...p].join(`|`)}|`,short:Math.min(...u.map(e=>e.length))});let h=P(t,n),g=D.get(h);g?g.push(e):D.set(h,[e])}function I(e){let[t,n,r,i,a,o,s,,c,[[l,u,d],f]]=e,p=f&&_.get(f[0]);return{name:{ko:i||a,en:a||i,ja:o||a||i,zh:s||a||i},ko:i,kind:t,at:[n,r],osm:c,station:_.get(l),metres:d,...u?{exit:u}:{},...p?{second:{station:p,metres:f[2],...f[1]?{exit:f[1]}:{}}}:{}}}function L(e,t,n){let r=w==null?void 0:w.spots[`${e}|${t}`],i=r&&n?u(e,n):void 0;return r?{at:r,...i?{metres:Math.round(a(i,r))}:{}}:{}}function R(e,t){var n;let r=(n=D.get(P(...t)))==null?void 0:n.find(t=>[t[3],t[4],t[5],t[6]].some(t=>t&&t.startsWith(e)));return r&&I(r)}var z=null;function B(t,n){if(t.length<(/^[ -~]+$/.test(t)?4:2)&&!n)return[];z??=v.stations.filter(e=>e.lat).map(t=>{var n;return{at:[t.lat,t.lon],keys:[...Object.values(t.name).map(m),...(((n=e[t.id])==null?void 0:n.split(`|`))??[]).map(m),m(c(t.name.ko.replace(/역$/,``)))]}});let r=e=>e===t||!n&&e.startsWith(t),i=z.filter(e=>e.keys.some(r));return!i.length&&N.test(t)&&(i=z.filter(e=>e.keys.some(e=>N.test(e)&&o(e)===o(t)))),i.length>12?[]:i.map(e=>e.at)}var V=900,H=Object.keys(b).filter(e=>!N.test(e)).sort((e,t)=>t.length-e.length),U=/^(station|stn|sta|역|駅|驿|站)$/;function W(e){var t;let n=d(e.replace(ee,` `).replace(/\b(guest)\s+(houses?)\b|\b(department)\s+(stores?)\b|\b(duty)\s+(free)\b/gi,e=>e.replace(/\s+/g,``))),r=[],i=e=>{var t;if(!e)return;let n=N.test(e),a=b[e];if(a)return void r.push({text:e,latin:n,kind:a});if(S.has(e))return void r.push({text:e,latin:n,generic:!0});let o=!n&&H.find(t=>e.length>t.length&&(e.endsWith(t)||e.startsWith(t))),s=o?e.endsWith(o)?e.slice(0,-o.length).replace(/(.)[ノ的]$/,`$1`):e.slice(o.length):``;if(o&&!S.has(s)&&!b[s]){i(s),r.push({text:o,latin:n,kind:b[o]});return}let c=(t=C.find(t=>t.includes(e)))==null?void 0:t.filter(t=>t!==e);r.push({text:e,latin:n,near:B(e,!1),...c?{same:c}:{}})};n.forEach((e,t)=>{if(U.test(e)){for(let e=Math.min(4,t);e>0;e--){let i=B(m(n.slice(t-e,t).join(` `)),!0);if(i.length){r.splice(Math.max(0,r.length-e),e,{text:n[t-e],latin:!0,near:i,sure:!0});break}}return}let a=!N.test(e)&&/.[역駅驿站]$/.test(e)?B(m(e),!0):[];a.length?r.push({text:m(e),latin:!1,near:a,sure:!0}):i(N.test(e)?e:m(e))});for(let e of r)(t=e.kind)!=null&&t.named&&(/[ft]/.test(e.kind.kind)||e.kind.kind===`o`&&!r.some(e=>e.same))&&(e.strict=!0);return r}var G=(e,t,n)=>e.words.some(e=>N.test(e)?t.includes(` ${e} `):n.includes(e)),K=(e,t)=>{var n;return!!((n=e.near)!=null&&n.some(e=>a(e,[t.row[1],t.row[2]])<V))},re=(e,t)=>t.words.split(` `).some(t=>t.length>1&&e.startsWith(t)),q=!1;function ie(e,t){var n,r;let i=e.latin?t.words.includes(` ${e.text} `)?1:e.text.length>2&&t.words.includes(` ${e.text}`)?.85:e.text.length>3&&(t.keys.includes(e.text)||t.more.includes(e.text))&&re(e.text,t)?.4:0:t.keys.includes(e.text)?.95:t.more.includes(e.text)?.85:0;if(q=!1,e.kind)return i?.9:e.kind.kind===t.row[0]&&(!e.strict||G(e.kind,t.words,t.keys))?.6:0;if(e.generic)return i||.3;if(q=i>0,i>=.85&&!e.sure)return i;if(t.row[0]===`o`&&(n=e.same)!=null&&n.some(e=>N.test(e.replace(/ /g,``))?t.words.includes(` ${e} `):t.keys.includes(e))||(r=e.meant)!=null&&r.some(e=>t.words.includes(` ${e} `)))return q=!0,e.meant?.7:.9;let a=K(e,t);return e.sure?+a:a?Math.max(i,.6):i}var ae=5,oe=12;function J(e,t,n,r=0){let i=[],a=n.some(e=>!e.kind&&!e.generic)||n.filter(e=>e.kind).length>1,o=n.some(e=>e.kind),s=n.find(e=>!e.kind&&!e.generic&&!e.sure),c=e.length>=(/^[ -~]+$/.test(e)?4:2);for(let l of T){let u=0,d=!1;if(l.keys.includes(`|${e}|`)?[u,d]=[100,!0]:l.more.includes(`|${e}|`)?[u,d]=[94,!0]:l.keys.includes(`|${t}`)?u=72+10*Math.min(1,e.length/l.short):l.more.includes(`|${t}`)&&(u=64),u<72&&a&&(c||l.words.includes(` ${e} `))){let t=0,i=o&&!r,a=0,c=0;for(let e of n){let o=ie(e,l);if(!o&&(++a>r||e===s))break;t+=o,i||=o>0&&q&&!(r&&(E.get(e.text)??0)>oe),n.length>1&&o&&q&&!c&&K(e,l)&&(c=7)}a<=r&&i&&(u=Math.max(u,42+28*t/n.length+6*Math.min(1,e.length/l.short)+c))}u&&i.push({row:l.row,score:u+(l.row[8]||d?ae*l.row[8]:-6)-Math.min(4,l.row[9][0][2]/400),whole:d})}return i.sort((e,t)=>t.score-e.score)}function se(e){let t=!1;for(let r of e){if(r.kind||r.generic||r.sure||!r.latin||r.text.length<4||E.has(r.text))continue;let e=r.text.length<5?0:r.text.length<9?1:2,i=o(r.text),a=e+1,s=[];for(let t of E.keys()){if(t[0]!==r.text[0]||Math.abs(t.length-r.text.length)>2)continue;let c=o(t)===i?0:e?n(r.text,t)+ +(Math.abs(t.length-r.text.length)>e):9;c<a?[a,s]=[c,[t]]:c===a&&c<=e&&s.push(t)}s.length&&(r.meant=s,t=!0)}return t}var ce={places:[],whole:!1,similar:!1};function Y(e,t=12,n){var r;let i=m(e);if(!T.length||i.length<2)return ce;let o=W(e),s=o.filter(e=>e.kind);if(s.length===1&&o.every(e=>e.kind||e.generic)){let e=o.length>1?T.filter(e=>e.keys.includes(`|${i}|`)||e.more.includes(`|${i}|`)).map(e=>I(e.row)):[];return{places:ue(s[0].kind,n),whole:!1,similar:!1,kind:s[0].kind.kind,...e.length?{exact:e}:{}}}let c=m(`${e} x`).slice(0,-1),l=J(i,c,o),u=!1;!l.length&&i.length>3&&(se(o)&&(l=J(i,c,o)),!l.length&&o.filter(e=>!e.generic&&!e.kind).length>1&&(l=J(i,c,o,1)),u=!!l.length);let d=[];for(let{row:e}of l)if(!d.some(t=>t.ko===e[3]&&(t.ko||t.name.en===e[4])&&a(t.at,[e[1],e[2]])<150)&&d.push(I(e))>=t)break;return{places:d,whole:!!((r=l[0])!=null&&r.whole),similar:u}}function X(e,t){let n=W(e);return!n.some(e=>e.kind)||!n.some(e=>{var t;return(t=e.near)==null?void 0:t.length})||!n.every(e=>{var t;return e.kind||e.generic||((t=e.near)==null?void 0:t.length)})?[]:t.filter(e=>{let t=Object.values(e.name),i=` ${t.flatMap(r).join(` `)} `,o=t.map(m).join(`|`);return e.at&&n.every(t=>t.generic||(t.kind?G(t.kind,i,o):t.near.some(t=>a(t,e.at)<V)))})}var le=e=>e.kind&&x[e.kind];function ue(e,t){let n=T.filter(t=>t.row[0]===e.kind&&t.row[8]>0&&(!e.named||G(e,t.words,t.keys))).map(e=>e.row),r=e=>p(a(t,[e[1],e[2]]),e[8]);return n.sort(t?(e,t)=>r(e)-r(t):(e,t)=>t[8]-e[8]),n.slice(0,8).map(I)}var Z=(e,t)=>(m(e.name.en)===m(t.name.en)||m(e.name.ko)===m(t.name.ko))&&!!e.at&&!!t.at&&a(e.at,t.at)<400,Q=e=>({...e,...L(e.station.id,e.name.ko,e.exit)});function de(e){let t=[];for(let n of e){let e=t.findIndex(e=>e.name.ko===n.name.ko&&!e.second&&e.station!==n.station);e<0||n.metres===void 0?t.push(n):t[e]={...t[e],second:{station:n.station,metres:n.metres,...n.exit?{exit:n.exit}:{}}}}return t}var fe=/^\s*(?:(?:exit|gate|출구|出口)\s*(?:no\.?\s*|#\s*)?\d*(?:-\d*)?|\d+(?:-\d+)?\s*(?:번|番|号|號)?\s*(?:출구|出口)|\d+(?:-\d+)?\s*(?:번|番|号|號))\s*$/i;function $(e,n){let r=l(e),i=/(역|駅|驿|站|station)\s*$/i.test(e.trim())&&r.best.station===g.name,o=t(e).station,c=fe.test(e)?Y(``):Y(o,12,n);c.similar&&h(e).length&&(c.places=[]);let u=r.places.filter(e=>!i||e.station===r.stations[0]),d=c.kind?[]:X(o,s().filter(e=>!u.includes(e)).map(Q)),f=de([...u.map(Q),...d]),_=i?r.stations[0]:void 0,v=c.places.filter(e=>{var t;return!f.some(t=>Z(t,e))&&(!_||e.station===_||((t=e.second)==null?void 0:t.station)===_)});d.length&&!r.best.station&&(r.stations=r.stations.filter(e=>!d.some(t=>t.station===e)));let y=e=>({station:e}),b=e=>({place:e});if(c.kind){let e=e=>p(a(n,e.at),e.osm??3),{exact:t=[]}=c,i=+(r.best.station===g.name),o=[...f,...v.filter(e=>!t.some(t=>Z(t,e)))].filter(e=>!n||e.at);return n&&o.sort((t,n)=>e(t)-e(n)),{rows:[...r.stations.slice(0,i).map(y),...t.map(b),...r.stations.slice(i).map(y)],similar:[],...o.length?{kind:{by:n?`near`:`known`,places:o.slice(0,10)}}:{}}}let x=[...r.stations.slice(0,+!!r.stationFirst).map(y),...f.map(b),...r.stations.slice(+!!r.stationFirst).map(y)];if(r.similar)return c.similar||!v.length?{rows:[],similar:[...x,...v.slice(0,3).map(b)]}:{rows:v.map(b),similar:x};if(!x.length){let t=e.trim().replace(/^(서울시?|首尔市?|首爾市?|ソウル市?)\s*(?=.{2})/,``);if(t!==e.trim()&&l(t).best.station===g.name)return $(t,n)}if(!x.length)return c.similar?{rows:[],similar:v.map(b)}:{rows:v.map(b),similar:[]};if(c.similar||!v.length)return{rows:x,similar:[]};if(c.whole&&Math.max(r.best.station,r.best.place)<g.nameStart)return{rows:[...v.map(b),...x],similar:[]};if(r.stationFirst&&r.best.station>=g.nameStart){let t=m(e),n=r.stations.slice(1),i=n.filter(e=>Object.values(e.name).some(e=>m(e).startsWith(t))).slice(0,4);return{rows:[y(r.stations[0]),...f.map(b),...i.map(y),...v.slice(0,4).map(b),...n.filter(e=>!i.includes(e)).map(y)],similar:[]}}return{rows:[...f.map(b),...v.map(b),...r.stations.map(y)],similar:[]}}export{$ as find,X as inQuarter,le as kindName,M as loadOsm,j as osmDate,A as osmHere,R as osmPlace,Y as searchOsm,L as spotOf};