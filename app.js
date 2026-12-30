
const sampleMode=!!banks[0].items[0].sample
if(sampleMode){
 document.title='南林 · 专注森林'
 document.getElementById('versionNote').textContent='南林 · 专注森林　学生个人作品，非校方网站。公开版含 20 道原创练习题，进度保存在当前浏览器。'
}
const $=s=>document.getElementById(s),types=['单选','多选','判断'],tabs=['考点地图','模拟组卷','原题检索','错题复盘','每日复习']
const empty=()=>({log:{},scores:[],run:null})
let store=[empty(),empty()],c=0,tab=0,B,S,timer,kw='',filter=-1
try{store=JSON.parse(localStorage.getItem('rescue-26v1'))||store}catch{}
function save(){try{localStorage.setItem('rescue-26v1',JSON.stringify(store))}catch{$('msg').textContent='浏览器无法保存，请在关闭前完成练习。'}}
function btn(label,action,css=''){return '<button class="'+css+'" onclick="'+action+'">'+label+'</button>'}
const qAt=id=>B.items[id-1],miss=q=>S.log[q.id]===false,shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function source(q){if(q.sample)return B.name+' · 练习题 '+q.id;return B.name+' · 原题 '+q.id+' · 第 '+q.p+(q.p===q.end?'':'–'+q.end)+' 页'}
function pic(q){if(q.sample)return '<div class="words">'+esc(q.lines)+'</div>';return '<img onclick="enlarge(this)" title="点击放大" style="cursor:zoom-in" class="pic" role="button" tabindex="0" onkeydown="if(event.key===&quot;Enter&quot;||event.key===&quot; &quot;){event.preventDefault();this.click()}" alt="原题 '+q.id+'" src="data:image/webp;base64,'+pictures[c][q.id-1]+'">'}
function enlarge(img){$('zoom').querySelector('img').src=img.src;$('zoom').showModal()}
function markButtons(){
 document.querySelectorAll('.options button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('on'))))
 document.querySelectorAll('.dots button').forEach(b=>b.setAttribute('aria-label','第 '+b.textContent+' 题'+(b.classList.contains('good')?' 答对':b.classList.contains('bad')?' 未得分':b.classList.contains('on')?' 已选':'')+(b.classList.contains('flagMark')?' 存疑':'')))
}
function show(html){$('screen').innerHTML=html;scrollTo(0,0)}
function course(i){c=i;B=banks[c];S=store[c];filter=-1;kw='';$('courses').innerHTML=banks.map((b,j)=>btn(b.name,'course('+j+')',j===i?'on':'')).join('');page(0)}
const uiIcons=["<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0ZM12 6v14\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 5H5v16h14V5h-3M9 3h6v4H9zM8 12h8m-8 4h5\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 8H2V4m1 4a10 10 0 0 1 18 4 9 9 0 0 1-16 6M12 7v6l3 2\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M8 15l3 3 5-5\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7h5m4 0h7M4 17h10m4 0h2M13 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9.6 9a2.5 2.5 0 1 1 4 2c-1.5 1-1.6 1.5-1.6 2.5M12 16.7v.1\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20Q8 11 17 7M7 16C1 7 14 4 21 3c0 8-1 17-11 15\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 13h5l3-8 4 14 3-6h5\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 7-10 13-10 13Z\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 11a9 9 0 1 1 3 7l-3 2 1-5ZM8 11h8M8 15h5\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 8l8-5 8 5-8 5ZM4 12l8 5 8-5M4 16l8 5 8-5\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3v18M3 12h18M5 5l14 14M5 19 19 5\"/></svg>", "<svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 17l5-5 4 3 8-10m-5 0h5v5\"/></svg>"]
function page(i){document.body.classList.remove('studying');$('profileOpen').hidden=false;
 if(!$('garden').hidden)toggleGrove()
 clearInterval(timer);tab=i;$('tabs').innerHTML=tabs.map((t,j)=>btn(uiIcons[j]+'<span>'+t+'</span>','page('+j+')',j===i?'on':'')).join('')
 $('tabs').children[i].setAttribute('aria-current','page')
 Array.from($('courses').children).forEach((b,j)=>b.setAttribute('aria-pressed',String(c===j)))
 let resume=S.run?'<article class="row split"><b>'+esc(S.run.title)+' · '+Object.keys(S.run.mark).filter(k=>S.run.mark[k]).length+' / '+S.run.ids.length+' 已作答</b>'+btn(S.run.done?'查看上次结果':'继续作答','play()','alt')+'</article>':''
 show((i===0?"":resume)+[home,setup,search,review,daily][i]());if(i===2){$('query').value=kw;findQ()}
}
const prefsKey='njfu-personal-v1'
let me={name:'南林同学',daily:20,batch:10,aim:90,dates:['',''],theme:'spring',interest:'battery',first:0}
try{Object.assign(me,JSON.parse(localStorage.getItem(prefsKey))||{})}catch{}
const paths={battery:['储能','手机电池上的 mAh 和 Wh 有什么区别？'],chip:['半导体','为什么硅里掺一点磷，导电性就会变化？'],git:['编程','git add 和 git commit 分别做了什么？']}
function personal(){
 const d=dayNum(),date=me.dates[c],left=date?Math.round(Date.parse(date)/86400000)-d:null
 const count=store.reduce((n,t)=>n+Object.values(t.memory||{}).filter(x=>x.day===d).length,0)
 const h=new Date().getHours(),greeting=h<6?'夜深了':h<11?'早上好':h<14?'中午好':h<18?'下午好':'晚上好'
 const deadline=left===null||left<0?'':(left===0?'今天考试':left>60?date.replaceAll('-','.')+' 考试':date.slice(5).replace('-',' 月 ')+' 日考试 · 还有 '+left+' 天')
 const pending=B.items.filter(due).length, fresh=B.items.filter(q=>!(q.id in S.log)).length
 const size=Math.min(me.batch,pending+fresh), r=S.run, active=r&&!r.done
 const plan=pending?'待订正或到期 '+pending+' 题，优先复习 '+Math.min(size,pending)+' 题'+(size>pending?'，再练 '+(size-pending)+' 道新题':''):fresh?'今天没有待复习题，可选 '+size+' 道新题':'今天没有待复习题，新题也练完了'
 const remaining=active?r.ids.filter(id=>!r.mark[id]).length:0
 const label=active?(remaining?'继续作答 · 剩 '+remaining+' 题':'检查答案并交卷'):pending?'继续今日复习 · 本轮 '+size+' 题':fresh?'开始练习 · '+size+' 道新题':'查看复习记录'
 const status=active?'上次的「'+esc(r.title)+'」还没交卷':plan
 return (deadline?'<small>'+deadline+'</small>':'')+'<h1>'+greeting+'，'+esc(me.name)+'</h1><div class="mine">两科今日已练 '+count+' / '+me.daily+' 题'+(count>=me.daily?'　✓ 目标达成':'')+'</div><div class="track"><i style="width:'+Math.min(100,count*100/me.daily)+'%"></i></div><div class="mine">'+status+'</div>'+btn(label,active?'play()':size?'doDaily()':'page(4)','primary')
}
function personalLinks(){
 let t=paths[me.interest]
 return '<article class="route"><div><small>课间加餐　/　'+t[0]+'</small><br><b>'+t[1]+'</b></div><div class="row"><a target="_blank" rel="noopener" href="./随身抽背卡.html#'+me.interest+'">翻卡自测 ↗</a><a target="_blank" rel="noopener" href="./樱花路Git练习场.html#'+me.interest+'">做 Git 名片 ↗</a></div></article>'
}
function settings(){
 for(let k of ['name','daily','batch','aim','theme','interest','first'])$('p_'+k).value=me[k]
 me.dates.forEach((d,i)=>$('exam'+i).value=d)
 $('person').showModal()
}
function theme(){
 document.body.dataset.season=me.theme
 const scene=$('garden').shadowRoot?.querySelector('.scene')
 if(scene)scene.style.filter=me.theme==='sunset'?'sepia(.26) saturate(1.3) hue-rotate(-18deg)':me.theme==='night'?'brightness(.78) hue-rotate(25deg)':''
}
$('profileForm').onsubmit=e=>{
 e.preventDefault()
 for(let k of ['daily','batch','aim','first'])me[k]=+$('p_'+k).value
 for(let k of ['name','theme','interest'])me[k]=$('p_'+k).value.trim()||'南林同学'
 me.dates=[$('exam0').value,$('exam1').value]
 try{localStorage.setItem(prefsKey,JSON.stringify(me))}catch{$('msg').textContent='个人设置仅本次有效。'}
 $('person').close();theme();page(0)
}

function home(){
 let count=B.items.length,done=Object.keys(S.log).length,wrong=B.items.filter(miss).length
 let groups=B.topics.map(([title,words,note],g)=>({title,note,g,qs:B.items.filter(q=>q.g===g)})).sort((a,b)=>b.qs.length-a.qs.length)
 return '<div class="hero"><div class="copy">'+(sampleMode?'<small>公开体验版 · 20 道原创练习题</small>':'')+personal()+'</div><div class="view"><svg class="nj" viewBox="0 56 640 286" preserveAspectRatio="xMidYMid slice" aria-label="南林老图书馆和樱花大道插画"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b9e3f4"/><stop offset="1" stop-color="#fff7da"/></linearGradient><pattern id="windows" width="24" height="31" patternUnits="userSpaceOnUse"><path fill="#647f82" d="M4 4h11v19H4Z"/><path stroke="#f9e5bc" stroke-width="2" d="M3 12h13M10 4v19"/><path stroke="#ce9869" stroke-width="3" d="M2 24h15"/></pattern><g id="pine"><ellipse rx="21" ry="5" fill="#285942" opacity=".18"/><path d="M0 0V-32" stroke="#865d40" stroke-width="6"/><path fill="#246148" d="M0-76-22-36h8l-14 23h56L14-36h8Z"/><path fill="#489467" d="M0-76-22-36h8l-14 23H0Z"/><path fill="#7db777" d="M0-76-17-46H0Z"/></g><g id="broad"><ellipse rx="23" ry="5" fill="#285942" opacity=".18"/><path fill="#805943" d="M-3 0v-36h6V0Z"/><g fill="currentColor"><circle cy="-49" r="22"/><circle cx="-12" cy="-33" r="18"/><circle cx="10" cy="-34" r="20"/></g><path fill="white" opacity=".21" d="M-24-35Q-14-69 5-65L-4-44Z"/><path d="M0-13v-30m0 16 12-10m-12 17-12-12" stroke="#694634" stroke-width="3" fill="none"/></g><g id="cloud" fill="#fffefa"><rect width="95" height="15" rx="8"/><circle cx="25" r="13"/><circle cx="50" cy="-6" r="21"/><circle cx="71" r="12"/></g><g id="sakura"><ellipse rx="34" ry="6" fill="#4e6339" opacity=".19"/><path d="M-5 0L-2-31 -27-56 -20-55 0-41 6-77 10-73 7-46 35-69 32-59 5-33 5 0Z" fill="#754635"/><circle cx="-30" cy="-55" r="21" fill="#dc859c"/><circle cx="-31" cy="-64" r="11" fill="#f6a0b6"/><circle cx="-36" cy="-53" r="7" fill="#ffc4ce"/><circle cx="-43" cy="-54" r="9" fill="#ffaaba"/><circle cx="-35" cy="-48" r="9" fill="#ffc4ce"/><circle cx="-28" cy="-56" r="11" fill="#ffd7de"/><circle cx="-33" cy="-48" r="8" fill="#ffd7de"/><circle cx="-36" cy="-69" r="11" fill="#ffc4ce"/><circle cx="-31" cy="-54" r="9" fill="#ffaaba"/><circle cx="-41" cy="-48" r="7" fill="#ffd7de"/><circle cx="-28" cy="-52" r="11" fill="#ffc4ce"/><circle cx="-37" cy="-53" r="7" fill="#ffc4ce"/><circle cx="-12" cy="-74" r="22" fill="#dc859c"/><circle cx="-8" cy="-80" r="8" fill="#ffaaba"/><circle cx="-23" cy="-86" r="7" fill="#f6a0b6"/><circle cx="-8" cy="-83" r="10" fill="#ffaaba"/><circle cx="-2" cy="-77" r="10" fill="#ffaaba"/><circle cx="-15" cy="-82" r="11" fill="#f6a0b6"/><circle cx="-16" cy="-74" r="6" fill="#ffaaba"/><circle cx="-19" cy="-75" r="11" fill="#ffc4ce"/><circle cx="-5" cy="-86" r="9" fill="#f6a0b6"/><circle cx="-17" cy="-81" r="8" fill="#ffd7de"/><circle cx="-6" cy="-79" r="8" fill="#ffd7de"/><circle cx="-21" cy="-71" r="6" fill="#ffd7de"/><circle cx="13" cy="-79" r="22" fill="#dc859c"/><circle cx="19" cy="-80" r="6" fill="#ffc4ce"/><circle cx="21" cy="-75" r="6" fill="#ffaaba"/><circle cx="1" cy="-85" r="11" fill="#ffd7de"/><circle cx="13" cy="-87" r="11" fill="#ffc4ce"/><circle cx="16" cy="-88" r="7" fill="#f6a0b6"/><circle cx="19" cy="-83" r="10" fill="#f6a0b6"/><circle cx="12" cy="-89" r="6" fill="#ffc4ce"/><circle cx="1" cy="-72" r="8" fill="#f6a0b6"/><circle cx="1" cy="-90" r="11" fill="#ffd7de"/><circle cx="24" cy="-74" r="6" fill="#ffd7de"/><circle cx="5" cy="-80" r="7" fill="#ffd7de"/><circle cx="32" cy="-61" r="20" fill="#dc859c"/><circle cx="20" cy="-69" r="7" fill="#ffaaba"/><circle cx="30" cy="-64" r="9" fill="#ffc4ce"/><circle cx="35" cy="-71" r="11" fill="#ffd7de"/><circle cx="39" cy="-61" r="6" fill="#f6a0b6"/><circle cx="30" cy="-66" r="11" fill="#ffd7de"/><circle cx="22" cy="-64" r="6" fill="#f6a0b6"/><circle cx="40" cy="-58" r="11" fill="#ffaaba"/><circle cx="33" cy="-63" r="8" fill="#ffd7de"/><circle cx="29" cy="-54" r="7" fill="#ffd7de"/><circle cx="24" cy="-66" r="6" fill="#ffc4ce"/><circle cx="36" cy="-72" r="8" fill="#f6a0b6"/><circle cx="9" cy="-58" r="23" fill="#dc859c"/><circle cx="11" cy="-53" r="6" fill="#ffaaba"/><circle cx="12" cy="-60" r="6" fill="#ffaaba"/><circle cx="15" cy="-51" r="9" fill="#f6a0b6"/><circle cx="11" cy="-71" r="11" fill="#ffd7de"/><circle cx="17" cy="-58" r="11" fill="#ffaaba"/><circle cx="3" cy="-57" r="8" fill="#ffc4ce"/><circle cx="20" cy="-59" r="6" fill="#ffaaba"/><circle cx="2" cy="-52" r="9" fill="#ffd7de"/><circle cx="1" cy="-58" r="6" fill="#ffc4ce"/><circle cx="18" cy="-55" r="9" fill="#f6a0b6"/><circle cx="16" cy="-61" r="7" fill="#ffd7de"/><circle cx="-16" cy="-52" r="18" fill="#dc859c"/><circle cx="-18" cy="-66" r="9" fill="#f6a0b6"/><circle cx="-5" cy="-63" r="7" fill="#ffd7de"/><circle cx="-20" cy="-45" r="11" fill="#f6a0b6"/><circle cx="-22" cy="-57" r="11" fill="#ffd7de"/><circle cx="-15" cy="-58" r="8" fill="#ffaaba"/><circle cx="-6" cy="-62" r="11" fill="#ffc4ce"/><circle cx="-12" cy="-47" r="10" fill="#f6a0b6"/><circle cx="-22" cy="-53" r="7" fill="#ffaaba"/><circle cx="-12" cy="-47" r="11" fill="#ffc4ce"/><circle cx="-7" cy="-51" r="6" fill="#ffc4ce"/><circle cx="-18" cy="-61" r="8" fill="#ffc4ce"/><path d="M5 -60q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-22 -81q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M4 -60q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-31 -84q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-3 -54q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-10 -67q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M14 -61q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-2 -61q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-16 -61q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M27 -79q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-37 -70q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M35 -63q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M27 -68q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-8 -73q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-14 -62q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M7 -84q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-11 -69q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-12 -83q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M38 -57q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-23 -81q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-17 -75q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M34 -69q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M21 -72q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M36 -73q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-18 -71q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M28 -61q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-32 -51q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M17 -70q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-17 -79q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M15 -68q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-24 -60q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-26 -73q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-28 -80q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M34 -77q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M30 -57q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M31 -55q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-4 -66q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-28 -57q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M35 -59q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-16 -67q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-1 -47q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/><path d="M-37 -50q6 -4 4 1q-3 4-4-1" fill="#fff0ea"/></g></defs><path fill="url(#sky)" d="M0 0h640v234H0Z"/><circle fill="#fff4bd" cx="531" cy="72" r="40"/><g class="cloud"><use href="#cloud" transform="translate(283 62) scale(.8)"/><use href="#cloud" transform="translate(478 114)"/><use href="#cloud" transform="translate(42 128) scale(.7)"/></g><path d="M183 112q7-6 14 1 5-8 12-6m10-16q6-5 12 0 6-8 12-6" stroke="#476967" stroke-width="2" fill="none"/><path fill="#98c8ae" d="M0 156Q58 95 155 162Q236 112 337 157Q450 119 498 160Q580 113 640 145V255H0Z"/><path fill="#689d7e" d="M0 178Q112 130 220 187T433 175T640 177V256H0Z"/><path fill="#9cc892" d="M0 215h640v68H0Z"/><path fill="#f3d8b4" d="M140 160H500V241H140Z"/><path fill="#a74d43" d="M125 161l28-34H487l28 34Z"/><path fill="#cf7151" d="M141 150l14-22H485l16 22Z"/><path fill="url(#windows)" d="M151 163h337v78H151Z"/><path fill="#ebbc93" d="M250 141h140v101H250Z"/><path fill="#fff0d1" d="M260 141h120v98H260Z"/><path fill="#a94d3b" d="M235 143L320 94 405 143Z"/><path fill="#ffe4bf" d="M250 141L320 103 390 141Z"/><path fill="#ce684d" d="M281 133L320 111 359 133Z"/><path fill="#965444" d="M237 141h166v6H237Z"/><text x="320" y="169" text-anchor="middle" font-size="19" font-family="KaiTi,serif" font-weight="bold" fill="#883c32">图 书 馆</text><path fill="#446967" d="M272 179h96v58h-96Z"/><path stroke="#ecbc90" stroke-width="3" d="M272 202H368M272 213H368M320 179v58M283 180v57M357 180v57"/><path stroke="#fff1d6" stroke-width="10" d="M267 176v61M298 176v61M342 176v61M373 176v61"/><path stroke="#d7ab82" stroke-width="5" d="M254 238H386M249 244H391M244 250H396"/><path fill="#bbd990" d="M0 246H640V470H0Z"/><path fill="#96c77a" d="M0 390Q150 318 300 402T640 340V470H0Z"/><path fill="#fff0ce" d="M289 253h62L427 470H213Z"/><path fill="#e9c6ab" d="M294 253h52L414 470H226Z"/><path stroke="#f7dbc5" stroke-width="2" d="M284 286h72M272 325h96M257 371h126M238 433h164"/><use href="#sakura" transform="translate(210 249) scale(0.88)"/><use href="#sakura" transform="translate(430 249) scale(0.88)"/><use href="#sakura" transform="translate(146 254) scale(1.17)"/><use href="#sakura" transform="translate(494 254) scale(1.17)"/><use href="#sakura" transform="translate(45 269) scale(1.55)"/><use href="#sakura" transform="translate(595 269) scale(1.55)"/><use href="#sakura" transform="translate(258 269) scale(0.66)"/><use href="#sakura" transform="translate(382 269) scale(0.66)"/><use href="#sakura" transform="translate(231 296) scale(0.89)"/><use href="#sakura" transform="translate(409 296) scale(0.89)"/><ellipse cx="298" cy="455" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="283" cy="443" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="360" cy="324" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="269" cy="301" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="384" cy="438" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="379" cy="321" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="255" cy="403" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="280" cy="443" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="263" cy="305" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="325" cy="406" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="299" cy="317" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="394" cy="342" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="373" cy="451" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="394" cy="426" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="317" cy="323" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="362" cy="295" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="266" cy="435" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="389" cy="424" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="277" cy="343" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="389" cy="461" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="350" cy="421" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="387" cy="335" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="290" cy="432" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="394" cy="380" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="370" cy="376" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="393" cy="317" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="336" cy="347" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="308" cy="362" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="368" cy="390" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="354" cy="440" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="273" cy="331" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="379" cy="434" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="259" cy="318" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="315" cy="425" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="309" cy="436" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="249" cy="427" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="321" cy="464" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="249" cy="397" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="314" cy="383" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="300" cy="419" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="359" cy="356" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="251" cy="296" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="304" cy="344" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="282" cy="423" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="382" cy="441" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="271" cy="365" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="316" cy="303" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="323" cy="313" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="362" cy="429" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="307" cy="334" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="370" cy="379" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="257" cy="308" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="266" cy="429" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="395" cy="385" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="354" cy="332" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="347" cy="345" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="351" cy="380" rx="3.5" ry="1.8" fill="#ffa7b0"/><ellipse cx="347" cy="364" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="275" cy="314" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="332" cy="406" rx="3.5" ry="1.8" fill="#fff6ed"/><ellipse cx="321" cy="306" rx="3.5" ry="1.8" fill="#ffdfdf"/><ellipse cx="262" cy="426" rx="3.5" ry="1.8" fill="#ffdfdf"/><g id="flowers"></g><g id="trees"></g></svg><span>南林 · 樱花大道</span></div></div><div class="summaryline"><div><h2>'+B.name+'专题</h2><small>共 '+count+' 题　已练 '+done+'　待订正 '+wrong+'　目标 '+me.aim+' 分</small></div><div class="row">'+(S.run?.done?btn('查看上次结果','play()'):'')+btn('开始诊断 →','exam([5,3,2],10)')+'</div></div><div class="grid">'+groups.map(({title,note,g,qs})=>{
 let n=qs.filter(q=>q.id in S.log).length,w=qs.filter(miss).length
 return '<article class="topic"><div class="topicTop"><div class="topicIcon">'+uiIcons[[8,9,10,11,12,13,7,0][g%8]]+'</div><h2>'+title+'</h2><span class="tag">'+qs.length+' 题</span></div><p>'+note+'</p><small>已练 '+n+' / '+qs.length+'　待订正 '+w+'</small><div class="bar"><i style="width:'+100*n/qs.length+'%"></i></div><div class="actions">'+btn('练 '+Math.min(10,qs.length)+' 题','drill('+g+')','alt')+btn('看原题','filter='+g+';kw=\'\';page(2)')+'</div></article>'
 }).join('')+'</div>'+personalLinks()
}
function setup(){return '<article><h2>'+B.name+'模拟卷</h2><p>默认 '+(sampleMode?'10':'50')+' 题，每题等分，满分 100。多选须全部选对，漏选、错选、未答均不得分。配比与时间可按老师要求修改。</p><div class="row">'+(sampleMode?[5,3,2,10]:[25,15,10,45]).map((v,i)=>'<label>'+(types[i]||'分钟')+'<input type="number" id="n'+i+'" min="0" value="'+v+'"></label>').join('')+'</div><div class="note">每卷随机抽取不同题号。交卷后显示得分和专题提示。计时结束自动交卷，离开页面后在恢复作答时检查时间。</div>'+btn('生成并开始','exam([0,1,2].map(i=>+$(\'n\'+i).value),+$(\'n3\').value)','go')+'</article>'+historyBox()}
function outcome(r,id){return !r.mark[id]?'blank':r.mark[id]===qAt(id).a?'correct':'wrong'}
function detail(r,id){
 const q=qAt(id),v=r.mark[id]||''
 if(!v)return '未作答'
 if(v===q.a)return '答对了'
 if(q.t!==1)return '选错了'
 const diff=(a,b)=>[...a].filter(x=>!b.includes(x)).join('、')
 const missing=diff(q.a,v),extra=diff(v,q.a)
 return [missing?'漏选 '+missing:'',extra?'多选了 '+extra:''].filter(Boolean).join('，')
}
function marked(r,id){return !!r.flags?.[id]}
function flag(){
 const r=S.run,id=r.ids[r.pos];r.flags??={};r.flags[id]=!r.flags[id];save();play(false)
}
function matches(r,id,f){
 const kind=outcome(r,id)
 return f==='all'||(f==='flag'?marked(r,id):f==='lost'?kind!=='correct':f===kind)
}
function seek(f){
 const r=S.run
 for(let i=1;i<=r.ids.length;i++){
  const j=(r.pos+i)%r.ids.length
  if(matches(r,r.ids[j],f)){jump(j);return}
 }
}
function toolsForRun(r){
 const blank=r.ids.filter(id=>!r.mark[id]).length,flags=r.ids.filter(id=>marked(r,id)).length
 if(r.done)return ''
 return '<div class="row qtools">'+btn(marked(r,r.ids[r.pos])?'⚑ 取消存疑':'⚐ 标为存疑','flag()',marked(r,r.ids[r.pos])?'flagged':'')+(blank?btn('找未答 · '+blank,"seek('blank')"):'')+(flags?btn('找存疑 · '+flags,"seek('flag')"):'')+'</div>'
}
function snapshot(r){
 return {ids:[...r.ids],mark:{...r.mark},flags:{...r.flags},score:r.score,right:r.right,aim:r.aim,at:r.at,title:r.title}
}
function historyBox(){
 return '<article><h2>近 10 次测验</h2>'+(S.scores.map((x,i)=>typeof x==='string'?'<p>'+esc(x)+' <small>旧版仅有成绩</small></p>':'<div class="past row split"><div><b>'+x.score+' 分</b>　答对 '+x.right+' / '+x.ids.length+'<br><small>'+new Date(x.at).toLocaleString()+'</small></div>'+btn('查看原卷','openRecap('+i+')','alt')+'</div>').join('')||'完成诊断或模拟卷后，这里会显示成绩。')+'</article>'
}
function report(r,index=-1,modal=false){
 const total=r.ids.length,goal=r.aim??me.aim,wrong=r.ids.filter(id=>outcome(r,id)==='wrong').length,blank=total-r.right-wrong,lost=wrong+blank
 const stats=types.map((name,t)=>{
 let ids=r.ids.filter(id=>qAt(id).t===t),n=ids.length,k=ids.filter(id=>outcome(r,id)==='correct').length
 return {name,n,k,loss:n-k}
 }).filter(x=>x.n)
 const top=Math.max(...stats.map(x=>x.loss)),focus=stats.filter(x=>x.loss===top).map(x=>x.name).join('、')
 const deficit=Math.max(0,Math.ceil(total*goal/100)-r.right)
 const advice=!lost?'本轮全对，可以换一批题。':(blank===lost?'这次失分都来自未答题。':focus+(stats.filter(x=>x.loss===top).length>1?'并列失分最多，各有 ':'失分最多，共有 ')+top+' 道未得分。')+(deficit?'再答对 '+deficit+' 道可达到或超过 '+goal+' 分。':'')
 return '<article class="recap"><div class="row split"><div><small>'+B.name+'　/　'+esc(r.title)+'　·　'+total+' 题</small><h2><strong>'+r.score+'</strong> 分　'+(deficit?'目标 '+goal+' 分':'目标达成')+'</h2></div><div class="resultCount">答对 '+r.right+'　<span>答错 '+wrong+'</span>　未答 '+blank+'</div></div><div class="metrics">'+stats.map(x=>'<div>'+x.name+' <b>'+x.k+'/'+x.n+'</b><div class="bar"><i style="width:'+100*x.k/x.n+'%"></i></div></div>').join('')+'</div><p>'+advice+'</p><div class="row">'+(lost?btn('重练本卷失分题 · '+lost,'retryPaper('+index+')','go'):'')+(!modal?btn('逐题回看','openRecap(-1)','alt')+btn('复盘错题','page(3)','alt')+btn('再组一卷','page(1)'):'')+'</div></article>'
}
function retryPaper(index){
 const r=index===-1?S.run:S.scores[index],items=r.ids.filter(id=>matches(r,id,'lost')).map(qAt)
 if(!items.length)return
 if($('archive').open)$('archive').close()
 start(items,'本卷失分题重练')
}
let archiveIndex=-1
function openRecap(index){
 const r=index===-1?S.run:S.scores[index];archiveIndex=index
 $('summary').innerHTML=report(r,index,true)
 renderFilter(r.right===r.ids.length?'all':'lost')
 $('archive').showModal();$('archive').scrollTop=0
}
function renderFilter(f,j=-1){

 const r=archiveIndex===-1?S.run:S.scores[archiveIndex],all=r.ids.map((id,i)=>i),keep=k=>all.filter(i=>matches(r,r.ids[i],k)),rows=keep(f)
 if(j<0)j=rows[0]
 $('filters').innerHTML=[['lost','失分'],['wrong','答错'],['blank','未答'],['flag','存疑'],['all','全部']].map(([k,label])=>keep(k).length?btn(label+' '+keep(k).length,"renderFilter('"+k+"')",f===k?'on':''):'').join('')
 $('numbers').innerHTML=rows.map(i=>btn(i+1,"renderFilter('"+f+"',"+i+")",i===j?'cur':'')).join('')
 const id=r.ids[j],q=qAt(id),idx=rows.indexOf(j)
 $('historic').innerHTML='<small>第 '+(j+1)+' 题　·　'+source(q)+(marked(r,id)?'　⚑ 存疑':'')+'</small>'+reader(q)+'<div class="note '+(outcome(r,id)==='correct'?'good':'bad')+'"><b>'+detail(r,id)+'</b>　原作答 '+(r.mark[id]||'—')+'　答案 '+q.a+'</div><p>'+B.topics[q.g][0]+' · '+B.topics[q.g][2]+'</p><div class="row split">'+(idx?btn('上一题',"renderFilter('"+f+"',"+rows[idx-1]+")"):'')+'<small>'+(idx+1)+' / '+rows.length+'</small>'+(idx+1<rows.length?btn('下一题',"renderFilter('"+f+"',"+rows[idx+1]+")",'go'):btn('看完了',"document.getElementById('archive').close()"))+'</div>'
 if(!sampleMode)$('historic').querySelector('img').onclick=e=>enlarge(e.currentTarget)
 $('numbers').querySelector('.cur')?.scrollIntoView({block:'nearest'})
}
function exam(ns,min){
 if(![...ns,min].every(x=>Number.isInteger(x)&&x>=0)||min<1||min>300||ns.reduce((a,b)=>a+b,0)<1||ns.reduce((a,b)=>a+b,0)>150)return alert('请输入整数，总题数 1–150，时间 1–300 分钟。')
 if(sampleMode&&ns.some((n,i)=>n>[5,3,2][i]))return alert('每科最多可选 5 道单选、3 道多选和 2 道判断。')
 start(ns.flatMap((n,i)=>shuffle(B.items.filter(q=>q.t===i)).slice(0,n)),'模拟测验',min)
}
function drill(g){start(shuffle(B.items.filter(q=>q.g===g)).sort((a,b)=>Number(a.id in S.log)-Number(b.id in S.log)).slice(0,10),B.topics[g][0])}
function start(items,title,min=0){
 if(!items.length)return
 if(S.run&&!S.run.done&&!confirm('新练习会替换当前未交卷的进度，继续吗？'))return
 S.run={title,ids:items.map(q=>q.id),pos:0,mark:{},checked:{},end:min?Date.now()+min*60000:0,done:false};save();play()
}
function jump(i){S.run.pos=i;save();play();if(S.run.done)$('screen').children[1]?.scrollIntoView()}
function pick(letter){
 if(S.run.end&&!S.run.done&&Date.now()>=S.run.end)return finish(true)
 let r=S.run,q=qAt(r.ids[r.pos]),v=r.mark[q.id]||''
 if(r.done||r.checked[q.id])return
 let fromKey=document.activeElement?.matches('.options button');r.mark[q.id]=q.t===1?(v.includes(letter)?v.replace(letter,''):[...v,letter].sort().join('')):letter
 save();play(false);if(fromKey)document.querySelectorAll(".options button")[letter.charCodeAt(0)-65]?.focus()
}
function dayNum(){let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
function info(id){return (S.memory??={})[id]??={level:0,wrong:0}}
function grade(id){
 const r=S.run;if(r.checked[id])return
 r.checked[id]=true
 const ok=S.log[id]=r.mark[id]===qAt(id).a,m=info(id),d=dayNum()
 if(!ok){m.level=0;m.wrong++;m.due=d}
 else if(!m.due||m.due<=d){m.level=Math.min(m.level+1,5);m.due=d+[0,1,3,7,14,30][m.level]}
 m.day=d
}
function due(q){return miss(q)||(S.memory?.[q.id]?.due??Infinity)<=dayNum()}
function dailySet(n=me.batch){
 const a=shuffle(B.items),rank=q=>miss(q)?0:due(q)?1:!(q.id in S.log)?2:3
 return a.filter(q=>rank(q)<3).sort((x,y)=>rank(x)-rank(y)||(S.memory?.[x.id]?.due??Infinity)-(S.memory?.[y.id]?.due??Infinity)).slice(0,n)
}
function doDaily(){let items=dailySet();if(items.length)start(items,'每日复习');else alert('今天没有到期题了，可以练习收藏题或自主组卷。')}
function daily(){
 const a=B.items,d=dayNum(),seen=a.filter(q=>S.memory?.[q.id]?.day===d).length
 const stats=B.topics.map(([name],g)=>{let done=a.filter(q=>q.g===g&&q.id in S.log),n=done.length,w=done.filter(miss).length;return {name,g,n,w}}).filter(x=>x.n).sort((x,y)=>y.w/y.n-x.w/x.n||y.n-x.n)
 const marked=a.filter(q=>S.memory?.[q.id]?.star||S.memory?.[q.id]?.note)
 return '<article><div class="row split"><h2>'+B.name+' · 今日已练 '+seen+' 道不同题</h2>'+btn('开始今日复习','doDaily()','go')+'</div><p>待订正或到期 '+a.filter(due).length+' 题　·　剩余新题 '+a.filter(q=>!(q.id in S.log)).length+' 道</p><small>每轮最多 '+me.batch+' 题，先订正，再复习到期题，最后补新题。答对后依次隔 1、3、7、14、30 天再见，答错当天重练。旧版已答对的题从下次作答起排期。</small></article><div class="grid"><article><h2>哪里容易丢分</h2><small>按每道题最近一次结果计算错题率。题量少时仅供参考。</small>'+
 (stats.map(x=>'<div class="note"><div class="row split"><b>'+x.name+'</b>'+btn('练习','drill('+x.g+')')+'</div>已练 '+x.n+' · 错 '+x.w+' · 错题率 '+Math.round(100*x.w/x.n)+'%</div>').join('')||'<p>批改第一题后就有统计了。</p>')+'</article><article><h2>收藏与笔记 · '+marked.length+'</h2>'+
 (marked.length?btn('抽练收藏题','practiceStars()','alt')+btn('导出笔记','exportNotes()'):'在答题页点「收藏」，或批改后写下易错点。')+
 marked.map(q=>'<div class="note"><div class="row split">'+(info(q.id).star?'★ ':'')+source(q)+btn('重练','start([qAt('+q.id+')],\'笔记复习\')')+'</div><details><summary>'+B.topics[q.g][0]+'</summary>'+pic(q)+'题库答案 '+q.a+'<p style="white-space:pre-wrap">'+esc(info(q.id).note||'')+'</p></details></div>').join('')+'</article></div>'
}
function practiceStars(){let a=B.items.filter(q=>S.memory?.[q.id]?.star);if(a.length)start(shuffle(a).slice(0,10),'收藏练习');else alert('还没有收藏，点击笔记旁的重练也能单题练习。')}
function esc(text){return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function star(id,el){let m=info(id);m.star=!m.star;save();el.textContent=m.star?'★ 已收藏':'☆ 收藏'}
function notebook(q,seen){
 let m=info(q.id)
 return '<div class="row">'+btn(m.star?'★ 已收藏':'☆ 收藏','star('+q.id+',this)','alt')+(seen?'<small>累计错 '+m.wrong+' 次　'+(m.due>dayNum()?'下次复习 '+new Date(m.due*86400000).toISOString().slice(0,10):'待订正')+'</small>':'')+'</div>'+(seen?'<textarea aria-label="易错点" maxlength="400" style="width:100%;font:inherit;padding:9px;border-radius:10px;border:1px solid #cedbd3;margin:10px 0" placeholder="记一句易错点，自动保存到每日复习" oninput="info('+q.id+').note=this.value;save()">'+esc(m.note||'')+'</textarea>':'')
}
function exportNotes(){
 let a=document.createElement('a'),rows=B.items.filter(q=>S.memory?.[q.id]?.star||S.memory?.[q.id]?.note).map(q=>source(q)+'　'+B.topics[q.g][0]+'　答案 '+q.a+'\n'+(info(q.id).note||''))
 a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.join('\n\n')],{type:'text/plain;charset=utf-8'}));a.download=B.name+'复习笔记.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}

function check(){let r=S.run,id=r.ids[r.pos];if(!r.mark[id])return alert('请先选择答案。');let fresh=!r.checked[id];grade(id);save();if(fresh&&S.log[id])garden([id],B.name);play(false)}
function finish(auto=false){
 let r=S.run;if(r.done)return
 let left=r.ids.filter(id=>!r.mark[id]).length,uncertain=r.ids.filter(id=>marked(r,id)).length
 if(!auto&&!confirm((left?'还有 '+left+' 题未答，按错题计入。':'')+(uncertain?'标为存疑的有 '+uncertain+' 题。':'')+'确定交卷？'))return
 let fresh=r.ids.filter(id=>!r.checked[id]&&r.mark[id]===qAt(id).a);r.ids.forEach(grade);garden(fresh,B.name);r.done=true;let right=r.ids.filter(id=>S.log[id]).length
 r.score=+(100*right/r.ids.length).toFixed(1);r.right=right
 r.aim=me.aim;r.at=Date.now();if(r.end)S.scores=[snapshot(r),...S.scores].slice(0,10)
 r.pos=Math.max(0,r.ids.findIndex(id=>!S.log[id]));save();play()
}
function leaveSession(){
 if(!S.run.done&&!confirm('保存当前进度并退出？'+(S.run.end?'测验倒计时会继续。':'')))return
 save();page(tab)
}
function reader(q){
 if(q.sample)return '<div class="reading"><label>字号 <select aria-label="文字字号" onchange="fontQ(this.value)">'+[100,125,150,175,200].map(n=>'<option value="'+n+'" '+(n===me.font?'selected':'')+'>'+n+'%</option>').join('')+'</select></label>'+pic(q)+'</div>'
 let text=me.reader==='text'
 return '<div class="reading"><div class="row split"><div class="row">'+btn('原图',"modeQ(this,0)",text?'':'on')+btn('文字',"modeQ(this,1)",text?'on':'')+'</div><label '+(text?'':'hidden')+'>字号 <select aria-label="文字字号" onchange="fontQ(this.value)">'+[100,125,150,175,200].map(n=>'<option value="'+n+'" '+(n===me.font?'selected':'')+'>'+n+'%</option>').join('')+'</select></label></div><div class="scan" '+(text?'hidden':'')+'>'+pic(q)+'</div><div class="transcript" '+(text?'':'hidden')+'><small>自动识别可能有误，疑问请核对原图。</small><div class="words">'+esc(q.lines||q.full)+'</div></div></div>'
}
function storeReader(){try{localStorage.setItem(prefsKey,JSON.stringify(me))}catch{$('msg').textContent='阅读偏好仅本次有效。'}}
function fontQ(n){document.querySelectorAll('.reading select').forEach(el=>el.value=n);me.font=Number(n);document.documentElement.style.setProperty('--readsize',(me.font/100)+'rem');storeReader()}
function modeQ(el,n){
 me.reader=n?'text':'image';storeReader()
 document.querySelectorAll('.reading').forEach(box=>{
 box.querySelector('.scan').hidden=!!n;box.querySelector('.transcript').hidden=!n;box.querySelector('label').hidden=!n
 box.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('on',i===n);b.setAttribute('aria-pressed',String(i===n))})
 })
}
const storageKeys=['rescue-26v1',prefsKey,'studyGrove1']
function backupUI(){
 $('backupMsg').textContent='';$('backupInput').value='';$('backup').showModal()
}
function readBundle(){
 return {format:(sampleMode?'NJFU-public-1':'NJFU-study-7'),at:new Date().toISOString(),course:c,data:[store,me,JSON.parse(localStorage.getItem('studyGrove1')||'null')]}
}
function validBundle(x){
 const ensure=ok=>{if(!ok)throw Error('文件内容不完整或格式不匹配，原记录未改变。')}
 const obj=a=>a&&typeof a==='object'&&!Array.isArray(a),int=(n,k=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=k&&n<=max
 const str=v=>typeof v==='string',bool=v=>typeof v==='boolean'
 const map=(a,fn)=>{ensure(obj(a));for(let [k,v] of Object.entries(a))ensure(fn(k,v))}
 ensure(x?.format===(sampleMode?'NJFU-public-1':'NJFU-study-7')&&int(x.course,0,1)&&Array.isArray(x.data)&&x.data.length===3)
 const [list,p,g]=x.data
 ensure(Array.isArray(list)&&list.length===2)
 list.forEach((s,i)=>{
 const validId=k=>int(+k,1,banks[i].items.length)&&String(+k)===String(k)
 const run=(r,past)=>{
 ensure(obj(r)&&str(r.title)&&Array.isArray(r.ids)&&r.ids.length>0&&r.ids.length<=150&&r.ids.every(k=>typeof k==='number'&&validId(k))&&new Set(r.ids).size===r.ids.length)
 const contains=k=>validId(k)&&r.ids.includes(+k)
 map(r.mark,(k,v)=>contains(k)&&str(v)&&/^[A-F]{0,6}$/.test(v))
 map(r.flags??{},(k,v)=>contains(k)&&bool(v))
 if(!past){ensure(int(r.pos,0,r.ids.length-1)&&bool(r.done)&&int(r.end));map(r.checked,(k,v)=>contains(k)&&bool(v))}
 if(past||r.done)ensure(Number.isFinite(r.score)&&int(r.right,0,r.ids.length)&&(r.aim===undefined||int(r.aim,1,100)))
 if(past)ensure(int(r.at))
 }
 ensure(obj(s)&&Array.isArray(s.scores)&&s.scores.length<=10)
 map(s.log,(k,v)=>validId(k)&&bool(v))
 map(s.memory??{},(k,m)=>validId(k)&&obj(m)&&int(m.level,0,5)&&int(m.wrong)&&int(m.day??0,0,100000)&&int(m.due??0,0,100000)&&str(m.note??'')&&bool(m.star??false))
 if(s.run!==null)run(s.run,false)
 s.scores.forEach(v=>{if(!str(v))run(v,true)})
 })
 ensure(obj(p)&&str(p.name)&&int(p.daily,1,300)&&int(p.batch,1,50)&&int(p.aim,1,100)&&int(p.first,0,1)&&Array.isArray(p.dates)&&p.dates.length===2&&p.dates.every(v=>str(v)&&(!v||/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))))&&['spring','sunset','night'].includes(p.theme)&&['battery','chip','git'].includes(p.interest)&&[100,125,150,175,200].includes(p.font??100))
 if(g!==null){
 ensure(obj(g)&&Array.isArray(g.log)&&str(g.goal)&&int(g.min,1,180)&&bool(g.custom)&&g.log.every(r=>obj(r)&&int(r.at)&&int(r.min,0,180)&&str(r.goal)))
 if(g.run)ensure(int(g.run.end)&&(g.run.end>0||int(g.run.rest)))
 if(g.quiz){const q=g.quiz;ensure(int(q.count)&&Array.isArray(q.batch)&&q.batch.every(str)&&obj(q.seen)&&str(q.day))}
 }
 return x
}
function exportStudy(){
 try{
 const b=validBundle(readBundle()),a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(b)],{type:'application/json'}));a.download='南林学习存档-'+b.at.slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 $('backupMsg').textContent='已生成存档，请妥善保管下载的 JSON 文件。'
 }catch(e){$('backupMsg').textContent='导出失败，请检查浏览器存储。'+e.message}
}
async function importStudy(file){
 if(!file)return
 try{
 if(file.size>10000000)throw Error('请选择小于 10 MB 的学习存档。')
 const x=validBundle(JSON.parse(await file.text(),(k,v)=>{if(['__proto__','constructor','prototype'].includes(k))throw Error('文件字段异常');return v}))
 const [sets,p,g]=x.data
 if(!confirm('恢复存档将替换当前设备上的两科记录、计划和自习室数据。建议先导出当前存档。\n'+sets.map((s,i)=>banks[i].name+'已练 '+Object.keys(s.log).length+' 题，测验 '+s.scores.length+' 次').join('\n')+'\n共 '+(g?.log.length||0)+' 棵树。确定恢复？'))return
 const old=storageKeys.map(k=>localStorage.getItem(k)),write=(k,v)=>v===null?localStorage.removeItem(k):localStorage.setItem(k,v)
 try{storageKeys.forEach((k,i)=>write(k,x.data[i]===null?null:JSON.stringify(x.data[i])))}
 catch(e){storageKeys.forEach(k=>localStorage.removeItem(k));storageKeys.forEach((k,i)=>write(k,old[i]));throw Error('存储空间不足，已回退。')}
 try{sessionStorage.setItem('njfu-resumed',String(x.course))}catch{}
 location.reload()
 }catch(e){$('backupMsg').textContent='无法导入。'+(e instanceof SyntaxError?'请选择本系统导出的 JSON 文件。':e.message)}
 finally{$('backupInput').value=''}
}

function play(top=true){document.body.classList.toggle('studying',!S.run.done);$('profileOpen').hidden=true;
 if(!$('garden').hidden)toggleGrove()
 clearInterval(timer);let r=S.run,i=r.pos,id=r.ids[i],q=qAt(id),v=r.mark[id]||'',seen=r.checked[id],ok=v===q.a,L=r.ids.length
 let headline=r.done?report(r):''
 $('screen').innerHTML=headline+'<article class="session"><div class="row split topline">'+(!r.done?btn('退出','leaveSession()','leave'):'')+'<b>'+esc(r.title)+'　'+(i+1)+' / '+L+'</b><strong id="clock"></strong></div><div class="bar"><i style="width:'+100*r.ids.filter(x=>r.mark[x]).length/L+'%"></i></div><small>'+source(q)+'　'+types[q.t]+'</small>'+toolsForRun(r)+reader(q)+'<div class="row options">'+Array.from('ABCDEF'.slice(0,q.n),x=>btn(x,'pick(\''+x+'\')',v.includes(x)?'on':'')).join('')+'</div>'+
 (seen?'<div class="note '+(ok?'good':'bad')+'"><b>'+detail(r,id)+'　你的答案 '+(v||'未答')+'　题库答案 '+q.a+'</b><br>'+B.topics[q.g][0]+' · '+B.topics[q.g][2]+'</div>':'<p class="muted">'+(q.t===1?'可多选，再点取消。':'请选择一项。')+'</p>')+
 '<div class="row actionRow">'+(i?btn('上一题','jump('+(i-1)+')'):'')+(!r.end&&!seen?btn('核对答案','check()','alt'):'')+(i<L-1?btn('下一题','jump('+(i+1)+')','go'):'')+(!r.done?btn('交卷','finish()'):'')+(r.done?btn('返回','page(tab)'):'')+'</div>'+notebook(q,seen)+'</article><article><div class="row split"><b>答题卡</b>'+btn('打印空卷和答案','paper()')+'</div><div class="dots">'+r.ids.map((x,j)=>btn(j+1,'jump('+j+')',(r.checked[x]?(r.mark[x]===qAt(x).a?'good':'bad'):r.mark[x]?'on':'')+(i===j?' cur':'')+(marked(r,x)?' flagMark':''))).join('')+'</div></article>'
 markButtons();if(top)scrollTo(0,0)
 if(r.end&&!r.done){function tick(){let s=Math.ceil((r.end-Date.now())/1000);if(s<=0)return finish(true);$('clock').textContent='剩余 '+Math.floor(s/60)+' 分 '+s%60+' 秒'}timer=setInterval(tick,1000);tick()}
}
function paper(){
 let r=S.run;$('printout').innerHTML='<h2>'+B.name+' · '+esc(r.title)+'　共 '+r.ids.length+' 题</h2>'+r.ids.map((id,j)=>'<div class="paper">'+(j+1)+'．________　'+source(qAt(id))+pic(qAt(id))+'</div>').join('')+'<div class="key"><h2>参考答案 · 按卷内序号</h2>'+r.ids.map((id,j)=>(j+1)+'. '+qAt(id).a).map(x=>'<span style="display:inline-block;width:20%">'+x+'</span>').join('')+'</div>'
 Promise.all([...$('printout').querySelectorAll('img')].map(x=>x.decode())).then(()=>window.print())
}
function search(){return '<article><h2>按原题号或关键词查找</h2><div class="row"><input id="query" placeholder="例如 964 或 理想" oninput="kw=this.value;findQ()"><select aria-label="专题" onchange="filter=+this.value;findQ()"><option value="-1">全部专题</option>'+B.topics.map(([n],i)=>'<option value="'+i+'" '+(i===filter?'selected':'')+'>'+n+'</option>').join('')+'</select></div><div id="hits"></div></article>'}
function findQ(offset=0){
 let w=kw.trim(),a=B.items.filter(q=>(filter<0||q.g===filter)&&(!w||(/^\d+$/.test(w)?q.id===+w:(q.full.includes(w)||q.lines.includes(w)))))
 $('hits').innerHTML='<p>共 '+a.length+' 题</p>'+a.slice(offset,offset+8).map(q=>'<div class="note">'+source(q)+' · '+B.topics[q.g][0]+reader(q)+'<details><summary>核对答案</summary>'+q.a+'</details>'+btn('单题练习','start([qAt('+q.id+')],\'原题练习\')')+'</div>').join('')+(offset?btn('上一页','findQ('+(offset-8)+');scrollTo(0,0)'):'')+(a.length>offset+8?btn('下一页','findQ('+(offset+8)+');scrollTo(0,0)'):'')
}
function retry(g=-1){start(shuffle(B.items.filter(q=>miss(q)&&(g===-1||q.g===g))).slice(0,20),'错题重练')}
function review(){let a=B.items.filter(miss);return '<article><h2>'+a.length+' 道待订正</h2><p>按最近一次批改记录统计。重练答对后会移出错题本。</p>'+(a.length?btn('重练最多 20 题','retry()','go'):'可以先做一次 10 题诊断。')+B.topics.map(([n],g)=>({n,g,num:a.filter(q=>q.g===g).length})).sort((a,b)=>b.num-a.num).map(x=>x.num?'<div class="note row split">'+x.n+'　'+x.num+' 题'+btn('专项订正','retry('+x.g+')')+'</div>':'').join('')+'</article>'+historyBox()}

const garden=(()=>{
const root=document.getElementById('garden').attachShadow({mode:'open'})
root.innerHTML="<style>\n*{box-sizing:border-box}:host{margin:0;background:#f7f5ed;color:#213f36;font:15px/1.6 \"Microsoft YaHei\",sans-serif}main{max-width:1100px;padding:0;margin:auto}.row,header{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header,.between{justify-content:space-between}header{margin-bottom:24px}h1,h2,p{margin:0}h1{font-size:21px;letter-spacing:1px}h2{font-size:17px}small,footer{font-size:13px;color:#617469}button,input{font:inherit;color:inherit;border-radius:12px;border:1px solid #dce2d7;background:white;padding:10px 14px}button{cursor:pointer;font-weight:600;transition:.15s}button:hover{border-color:#368169;transform:translateY(-1px)}button:focus-visible,input:focus-visible{outline:3px solid #e8ae54}button:disabled{opacity:.5;cursor:default}.layout{display:grid;grid-template-columns:1.65fr 1fr;gap:18px}article,.garden{border-radius:24px;background:#fffefa;border:1px solid #e6e6db;min-width:0;overflow:hidden}.garden{background:#c6e8f5;position:relative;min-height:465px}.scene{position:absolute;inset:0;width:100%;height:100%}.caption{position:absolute;top:24px;left:26px}.caption b{display:block;font-size:26px;letter-spacing:1px}.caption span{color:#355a53}.pill{border-radius:30px;background:#ffffffdd;font-size:13px;position:absolute;bottom:15px;left:50%;transform:translateX(-50%);padding:7px 14px;white-space:nowrap;max-width:98%}article{padding:24px}.timer{text-align:center}.timer input{width:100%;margin:12px 0}.presets{display:flex;gap:6px}.presets button{flex:1;padding:7px 2px;font-size:14px}.active{background:#e1efdc;border-color:#b4d2ad}.dial{width:204px;height:204px;margin:19px auto;border-radius:100%;background:conic-gradient(#418263 var(--p,0%),#e8eee5 0);padding:9px}.inner{height:100%;border-radius:100%;background:#fffefa;display:flex;flex-direction:column;align-items:center;justify-content:center}#digits{font:bold 48px/1.3 Consolas,monospace;letter-spacing:-2px}.go{background:#235f48;border-color:#235f48;color:white;flex:1;font-size:16px}.soft{background:transparent;border:none;color:#527060;padding:6px}.lower{margin-top:18px;grid-template-columns:1fr 1.15fr}.bars{height:135px;display:flex;gap:7px;align-items:end;margin-top:16px}.bars div{flex:1;text-align:center;font-size:12px}.bars i{display:block;background:#bed7af;margin:5px auto;border-radius:6px;width:68%}.entry{padding:11px 0;border-bottom:1px solid #eceee6;display:flex;align-items:center;gap:10px}.entry div{flex:1;overflow-wrap:anywhere}.entry span{font-size:14px}.entry svg{width:32px;height:38px}#log{max-height:200px;overflow:auto;margin-top:10px}.empty{padding:35px 10px;text-align:center;color:#6b776e}footer{margin-top:16px}.logo{background:#235f48;color:white;border-radius:13px;width:39px;height:39px;display:grid;place-items:center}.logo svg{width:30px}#warn{color:#9f4716}#custom{margin:8px 0 0}.cloud{animation:drift 25s ease-in-out infinite alternate}@keyframes drift{to{transform:translateX(38px)}}@media(prefers-reduced-motion:reduce){.cloud{animation:none}}@media(max-width:820px){.layout{grid-template-columns:1fr}.garden{min-height:0;aspect-ratio:1.36}.caption{top:12px;left:15px}.caption b{font-size:19px}.caption span,.pill{font-size:12px}.pill{bottom:6px;padding:4px 10px}main{padding:0}header{margin-bottom:14px}article{padding:18px}.dial{width:164px;height:164px;margin:13px auto}#digits{font-size:41px}.layout{gap:12px}.lower{margin-top:12px}}\n.caption b{font-size:clamp(16px,3vw,24px)}.caption{top:12px;left:16px}.caption span{font-size:12px}\n:host{font:1rem/1.55 var(--font);background:var(--bg);color:var(--fg)}\nbutton,input{background:var(--fill);color:var(--fg);border:1px solid transparent;min-width:44px;min-height:44px;border-radius:14px}\nbutton{border-radius:30px}button.go{background:var(--blue);color:var(--onBlue)}.active{background:var(--soft);color:var(--blue);border-color:var(--blue)}\narticle,.inner{background:var(--card);border:0;box-shadow:var(--shadow)}.dial{background:conic-gradient(var(--blue) var(--p,0%),var(--fill) 0)}\n.garden{border:0;color:#16382f}.caption{padding:6px 12px;background:#ffffffed;border-radius:16px}.pill{color:#16382f}\nsmall,footer,.empty{color:var(--sub)}.soft{color:var(--blue)}.entry{border-color:var(--line)}.logo{background:var(--blue)}#digits{font-family:var(--font);font-variant-numeric:tabular-nums}\n::placeholder{color:var(--sub);opacity:1} [hidden]{display:none!important} button:focus-visible,input:focus-visible{outline:3px solid var(--blue)}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n@media(prefers-reduced-transparency:reduce){.pill,.caption{background:#fff}}\n@media(max-width:560px){.caption{font-size:13px;padding:3px 9px;top:8px;left:8px}.caption b{font-size:14px}.presets{flex-wrap:wrap}.pill{white-space:normal;text-align:center;width:max-content}}\n</style><main>\n<header><div class=\"row\"><div class=\"logo\"><svg viewBox=\"0 0 32 32\"><path fill=\"#dcf1a7\" d=\"M16 2 7 15h4L4 24h24l-7-9h4Z\"/><path stroke=\"#fff\" stroke-width=\"3\" d=\"M16 22v7\"/></svg></div><h1>南林小树自习室</h1></div><small id=\"date\"></small></header>\n<div id=\"warn\" role=\"alert\"></div>\n<div class=\"layout\"><div class=\"garden\">\n<svg class=\"scene\" viewBox=\"0 0 640 470\" preserveAspectRatio=\"none\" aria-label=\"南林老图书馆和樱花大道插画\">\n<defs>\n<linearGradient id=\"sky\" x2=\"0\" y2=\"1\"><stop stop-color=\"#b9e3f4\"/><stop offset=\"1\" stop-color=\"#fff7da\"/></linearGradient>\n<pattern id=\"windows\" width=\"24\" height=\"31\" patternUnits=\"userSpaceOnUse\"><path fill=\"#647f82\" d=\"M4 4h11v19H4Z\"/><path stroke=\"#f9e5bc\" stroke-width=\"2\" d=\"M3 12h13M10 4v19\"/><path stroke=\"#ce9869\" stroke-width=\"3\" d=\"M2 24h15\"/></pattern>\n<g id=\"pine\"><ellipse rx=\"21\" ry=\"5\" fill=\"#285942\" opacity=\".18\"/><path d=\"M0 0V-32\" stroke=\"#865d40\" stroke-width=\"6\"/><path fill=\"#246148\" d=\"M0-76-22-36h8l-14 23h56L14-36h8Z\"/><path fill=\"#489467\" d=\"M0-76-22-36h8l-14 23H0Z\"/><path fill=\"#7db777\" d=\"M0-76-17-46H0Z\"/></g>\n<g id=\"broad\"><ellipse rx=\"23\" ry=\"5\" fill=\"#285942\" opacity=\".18\"/><path fill=\"#805943\" d=\"M-3 0v-36h6V0Z\"/><g fill=\"currentColor\"><circle cy=\"-49\" r=\"22\"/><circle cx=\"-12\" cy=\"-33\" r=\"18\"/><circle cx=\"10\" cy=\"-34\" r=\"20\"/></g><path fill=\"white\" opacity=\".21\" d=\"M-24-35Q-14-69 5-65L-4-44Z\"/><path d=\"M0-13v-30m0 16 12-10m-12 17-12-12\" stroke=\"#694634\" stroke-width=\"3\" fill=\"none\"/></g>\n<g id=\"cloud\" fill=\"#fffefa\"><rect width=\"95\" height=\"15\" rx=\"8\"/><circle cx=\"25\" r=\"13\"/><circle cx=\"50\" cy=\"-6\" r=\"21\"/><circle cx=\"71\" r=\"12\"/></g>\n<g id=\"sakura\"><ellipse rx=\"34\" ry=\"6\" fill=\"#4e6339\" opacity=\".19\"/><path d=\"M-5 0L-2-31 -27-56 -20-55 0-41 6-77 10-73 7-46 35-69 32-59 5-33 5 0Z\" fill=\"#754635\"/><circle cx=\"-30\" cy=\"-55\" r=\"21\" fill=\"#dc859c\"/><circle cx=\"-31\" cy=\"-64\" r=\"11\" fill=\"#f6a0b6\"/><circle cx=\"-36\" cy=\"-53\" r=\"7\" fill=\"#ffc4ce\"/><circle cx=\"-43\" cy=\"-54\" r=\"9\" fill=\"#ffaaba\"/><circle cx=\"-35\" cy=\"-48\" r=\"9\" fill=\"#ffc4ce\"/><circle cx=\"-28\" cy=\"-56\" r=\"11\" fill=\"#ffd7de\"/><circle cx=\"-33\" cy=\"-48\" r=\"8\" fill=\"#ffd7de\"/><circle cx=\"-36\" cy=\"-69\" r=\"11\" fill=\"#ffc4ce\"/><circle cx=\"-31\" cy=\"-54\" r=\"9\" fill=\"#ffaaba\"/><circle cx=\"-41\" cy=\"-48\" r=\"7\" fill=\"#ffd7de\"/><circle cx=\"-28\" cy=\"-52\" r=\"11\" fill=\"#ffc4ce\"/><circle cx=\"-37\" cy=\"-53\" r=\"7\" fill=\"#ffc4ce\"/><circle cx=\"-12\" cy=\"-74\" r=\"22\" fill=\"#dc859c\"/><circle cx=\"-8\" cy=\"-80\" r=\"8\" fill=\"#ffaaba\"/><circle cx=\"-23\" cy=\"-86\" r=\"7\" fill=\"#f6a0b6\"/><circle cx=\"-8\" cy=\"-83\" r=\"10\" fill=\"#ffaaba\"/><circle cx=\"-2\" cy=\"-77\" r=\"10\" fill=\"#ffaaba\"/><circle cx=\"-15\" cy=\"-82\" r=\"11\" fill=\"#f6a0b6\"/><circle cx=\"-16\" cy=\"-74\" r=\"6\" fill=\"#ffaaba\"/><circle cx=\"-19\" cy=\"-75\" r=\"11\" fill=\"#ffc4ce\"/><circle cx=\"-5\" cy=\"-86\" r=\"9\" fill=\"#f6a0b6\"/><circle cx=\"-17\" cy=\"-81\" r=\"8\" fill=\"#ffd7de\"/><circle cx=\"-6\" cy=\"-79\" r=\"8\" fill=\"#ffd7de\"/><circle cx=\"-21\" cy=\"-71\" r=\"6\" fill=\"#ffd7de\"/><circle cx=\"13\" cy=\"-79\" r=\"22\" fill=\"#dc859c\"/><circle cx=\"19\" cy=\"-80\" r=\"6\" fill=\"#ffc4ce\"/><circle cx=\"21\" cy=\"-75\" r=\"6\" fill=\"#ffaaba\"/><circle cx=\"1\" cy=\"-85\" r=\"11\" fill=\"#ffd7de\"/><circle cx=\"13\" cy=\"-87\" r=\"11\" fill=\"#ffc4ce\"/><circle cx=\"16\" cy=\"-88\" r=\"7\" fill=\"#f6a0b6\"/><circle cx=\"19\" cy=\"-83\" r=\"10\" fill=\"#f6a0b6\"/><circle cx=\"12\" cy=\"-89\" r=\"6\" fill=\"#ffc4ce\"/><circle cx=\"1\" cy=\"-72\" r=\"8\" fill=\"#f6a0b6\"/><circle cx=\"1\" cy=\"-90\" r=\"11\" fill=\"#ffd7de\"/><circle cx=\"24\" cy=\"-74\" r=\"6\" fill=\"#ffd7de\"/><circle cx=\"5\" cy=\"-80\" r=\"7\" fill=\"#ffd7de\"/><circle cx=\"32\" cy=\"-61\" r=\"20\" fill=\"#dc859c\"/><circle cx=\"20\" cy=\"-69\" r=\"7\" fill=\"#ffaaba\"/><circle cx=\"30\" cy=\"-64\" r=\"9\" fill=\"#ffc4ce\"/><circle cx=\"35\" cy=\"-71\" r=\"11\" fill=\"#ffd7de\"/><circle cx=\"39\" cy=\"-61\" r=\"6\" fill=\"#f6a0b6\"/><circle cx=\"30\" cy=\"-66\" r=\"11\" fill=\"#ffd7de\"/><circle cx=\"22\" cy=\"-64\" r=\"6\" fill=\"#f6a0b6\"/><circle cx=\"40\" cy=\"-58\" r=\"11\" fill=\"#ffaaba\"/><circle cx=\"33\" cy=\"-63\" r=\"8\" fill=\"#ffd7de\"/><circle cx=\"29\" cy=\"-54\" r=\"7\" fill=\"#ffd7de\"/><circle cx=\"24\" cy=\"-66\" r=\"6\" fill=\"#ffc4ce\"/><circle cx=\"36\" cy=\"-72\" r=\"8\" fill=\"#f6a0b6\"/><circle cx=\"9\" cy=\"-58\" r=\"23\" fill=\"#dc859c\"/><circle cx=\"11\" cy=\"-53\" r=\"6\" fill=\"#ffaaba\"/><circle cx=\"12\" cy=\"-60\" r=\"6\" fill=\"#ffaaba\"/><circle cx=\"15\" cy=\"-51\" r=\"9\" fill=\"#f6a0b6\"/><circle cx=\"11\" cy=\"-71\" r=\"11\" fill=\"#ffd7de\"/><circle cx=\"17\" cy=\"-58\" r=\"11\" fill=\"#ffaaba\"/><circle cx=\"3\" cy=\"-57\" r=\"8\" fill=\"#ffc4ce\"/><circle cx=\"20\" cy=\"-59\" r=\"6\" fill=\"#ffaaba\"/><circle cx=\"2\" cy=\"-52\" r=\"9\" fill=\"#ffd7de\"/><circle cx=\"1\" cy=\"-58\" r=\"6\" fill=\"#ffc4ce\"/><circle cx=\"18\" cy=\"-55\" r=\"9\" fill=\"#f6a0b6\"/><circle cx=\"16\" cy=\"-61\" r=\"7\" fill=\"#ffd7de\"/><circle cx=\"-16\" cy=\"-52\" r=\"18\" fill=\"#dc859c\"/><circle cx=\"-18\" cy=\"-66\" r=\"9\" fill=\"#f6a0b6\"/><circle cx=\"-5\" cy=\"-63\" r=\"7\" fill=\"#ffd7de\"/><circle cx=\"-20\" cy=\"-45\" r=\"11\" fill=\"#f6a0b6\"/><circle cx=\"-22\" cy=\"-57\" r=\"11\" fill=\"#ffd7de\"/><circle cx=\"-15\" cy=\"-58\" r=\"8\" fill=\"#ffaaba\"/><circle cx=\"-6\" cy=\"-62\" r=\"11\" fill=\"#ffc4ce\"/><circle cx=\"-12\" cy=\"-47\" r=\"10\" fill=\"#f6a0b6\"/><circle cx=\"-22\" cy=\"-53\" r=\"7\" fill=\"#ffaaba\"/><circle cx=\"-12\" cy=\"-47\" r=\"11\" fill=\"#ffc4ce\"/><circle cx=\"-7\" cy=\"-51\" r=\"6\" fill=\"#ffc4ce\"/><circle cx=\"-18\" cy=\"-61\" r=\"8\" fill=\"#ffc4ce\"/><path d=\"M5 -60q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-22 -81q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M4 -60q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-31 -84q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-3 -54q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-10 -67q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M14 -61q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-2 -61q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-16 -61q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M27 -79q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-37 -70q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M35 -63q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M27 -68q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-8 -73q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-14 -62q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M7 -84q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-11 -69q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-12 -83q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M38 -57q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-23 -81q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-17 -75q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M34 -69q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M21 -72q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M36 -73q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-18 -71q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M28 -61q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-32 -51q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M17 -70q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-17 -79q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M15 -68q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-24 -60q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-26 -73q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-28 -80q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M34 -77q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M30 -57q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M31 -55q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-4 -66q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-28 -57q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M35 -59q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-16 -67q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-1 -47q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/><path d=\"M-37 -50q6 -4 4 1q-3 4-4-1\" fill=\"#fff0ea\"/></g></defs>\n<path fill=\"url(#sky)\" d=\"M0 0h640v234H0Z\"/><circle fill=\"#fff4bd\" cx=\"531\" cy=\"72\" r=\"40\"/>\n<g class=\"cloud\"><use href=\"#cloud\" transform=\"translate(283 62) scale(.8)\"/><use href=\"#cloud\" transform=\"translate(478 114)\"/><use href=\"#cloud\" transform=\"translate(42 128) scale(.7)\"/></g>\n<path d=\"M183 112q7-6 14 1 5-8 12-6m10-16q6-5 12 0 6-8 12-6\" stroke=\"#476967\" stroke-width=\"2\" fill=\"none\"/>\n<path fill=\"#98c8ae\" d=\"M0 156Q58 95 155 162Q236 112 337 157Q450 119 498 160Q580 113 640 145V255H0Z\"/>\n<path fill=\"#689d7e\" d=\"M0 178Q112 130 220 187T433 175T640 177V256H0Z\"/>\n<path fill=\"#9cc892\" d=\"M0 215h640v68H0Z\"/>\n<path fill=\"#f3d8b4\" d=\"M140 160H500V241H140Z\"/>\n<path fill=\"#a74d43\" d=\"M125 161l28-34H487l28 34Z\"/><path fill=\"#cf7151\" d=\"M141 150l14-22H485l16 22Z\"/>\n<path fill=\"url(#windows)\" d=\"M151 163h337v78H151Z\"/>\n<path fill=\"#ebbc93\" d=\"M250 141h140v101H250Z\"/>\n<path fill=\"#fff0d1\" d=\"M260 141h120v98H260Z\"/>\n<path fill=\"#a94d3b\" d=\"M235 143L320 94 405 143Z\"/><path fill=\"#ffe4bf\" d=\"M250 141L320 103 390 141Z\"/>\n<path fill=\"#ce684d\" d=\"M281 133L320 111 359 133Z\"/>\n<path fill=\"#965444\" d=\"M237 141h166v6H237Z\"/>\n<text x=\"320\" y=\"169\" text-anchor=\"middle\" font-size=\"19\" font-family=\"KaiTi,serif\" font-weight=\"bold\" fill=\"#883c32\">图 书 馆</text>\n<path fill=\"#446967\" d=\"M272 179h96v58h-96Z\"/>\n<path stroke=\"#ecbc90\" stroke-width=\"3\" d=\"M272 202H368M272 213H368M320 179v58M283 180v57M357 180v57\"/>\n<path stroke=\"#fff1d6\" stroke-width=\"10\" d=\"M267 176v61M298 176v61M342 176v61M373 176v61\"/>\n<path stroke=\"#d7ab82\" stroke-width=\"5\" d=\"M254 238H386M249 244H391M244 250H396\"/>\n<path fill=\"#bbd990\" d=\"M0 246H640V470H0Z\"/><path fill=\"#96c77a\" d=\"M0 390Q150 318 300 402T640 340V470H0Z\"/>\n<path fill=\"#fff0ce\" d=\"M289 253h62L427 470H213Z\"/><path fill=\"#e9c6ab\" d=\"M294 253h52L414 470H226Z\"/>\n<path stroke=\"#f7dbc5\" stroke-width=\"2\" d=\"M284 286h72M272 325h96M257 371h126M238 433h164\"/><use href=\"#sakura\" transform=\"translate(210 249) scale(0.88)\"/><use href=\"#sakura\" transform=\"translate(430 249) scale(0.88)\"/><use href=\"#sakura\" transform=\"translate(146 254) scale(1.17)\"/><use href=\"#sakura\" transform=\"translate(494 254) scale(1.17)\"/><use href=\"#sakura\" transform=\"translate(45 269) scale(1.55)\"/><use href=\"#sakura\" transform=\"translate(595 269) scale(1.55)\"/><use href=\"#sakura\" transform=\"translate(258 269) scale(0.66)\"/><use href=\"#sakura\" transform=\"translate(382 269) scale(0.66)\"/><use href=\"#sakura\" transform=\"translate(231 296) scale(0.89)\"/><use href=\"#sakura\" transform=\"translate(409 296) scale(0.89)\"/><ellipse cx=\"298\" cy=\"455\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"283\" cy=\"443\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"360\" cy=\"324\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"269\" cy=\"301\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"384\" cy=\"438\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"379\" cy=\"321\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"255\" cy=\"403\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"280\" cy=\"443\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"263\" cy=\"305\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"325\" cy=\"406\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"299\" cy=\"317\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"394\" cy=\"342\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"373\" cy=\"451\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"394\" cy=\"426\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"317\" cy=\"323\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"362\" cy=\"295\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"266\" cy=\"435\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"389\" cy=\"424\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"277\" cy=\"343\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"389\" cy=\"461\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"350\" cy=\"421\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"387\" cy=\"335\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"290\" cy=\"432\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"394\" cy=\"380\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"370\" cy=\"376\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"393\" cy=\"317\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"336\" cy=\"347\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"308\" cy=\"362\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"368\" cy=\"390\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"354\" cy=\"440\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"273\" cy=\"331\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"379\" cy=\"434\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"259\" cy=\"318\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"315\" cy=\"425\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"309\" cy=\"436\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"249\" cy=\"427\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"321\" cy=\"464\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"249\" cy=\"397\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"314\" cy=\"383\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"300\" cy=\"419\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"359\" cy=\"356\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"251\" cy=\"296\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"304\" cy=\"344\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"282\" cy=\"423\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"382\" cy=\"441\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"271\" cy=\"365\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"316\" cy=\"303\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"323\" cy=\"313\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"362\" cy=\"429\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"307\" cy=\"334\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"370\" cy=\"379\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"257\" cy=\"308\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"266\" cy=\"429\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"395\" cy=\"385\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"354\" cy=\"332\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"347\" cy=\"345\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"351\" cy=\"380\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffa7b0\"/><ellipse cx=\"347\" cy=\"364\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"275\" cy=\"314\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"332\" cy=\"406\" rx=\"3.5\" ry=\"1.8\" fill=\"#fff6ed\"/><ellipse cx=\"321\" cy=\"306\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><ellipse cx=\"262\" cy=\"426\" rx=\"3.5\" ry=\"1.8\" fill=\"#ffdfdf\"/><g id=\"flowers\"></g><g id=\"trees\"></g>\n</svg>\n<div class=\"caption\"><b id=\"forest\">南林 · 樱花大道</b><span id=\"today\"></span></div><div class=\"pill\" id=\"hint\"></div></div>\n<article class=\"timer\"><div class=\"row between\"><h2>这一轮，做点什么？</h2><button class=\"soft\" id=\"suggest\">换个灵感 ↻</button></div>\n<input id=\"goal\" maxlength=\"65\" aria-label=\"学习目标\" placeholder=\"例如，做 10 道思法选择题\"><div class=\"presets\" id=\"times\"></div>\n<input type=\"number\" id=\"custom\" min=\"1\" max=\"180\" value=\"15\" aria-label=\"自定义分钟数\" hidden>\n<div class=\"dial\" id=\"dial\"><div class=\"inner\"><b id=\"digits\">25:00</b><small id=\"state\">准备好就开始</small></div></div><div class=\"row\"><button class=\"go\" id=\"act\">开始专注</button><button id=\"stop\" hidden>结束</button></div></article></div>\n<div class=\"layout lower\"><article><div class=\"row between\"><h2>近 7 天专注分钟</h2><small id=\"total\"></small></div><div class=\"bars\" id=\"bars\"></div></article>\n<article><div class=\"row between\"><h2>种树日记</h2><button id=\"download\" class=\"soft\">导出日记 ↓</button></div><div id=\"log\"></div></article></div>\n<footer>进度保存在当前浏览器，换浏览器或移动文件可能无法读取。关掉页面后计时仍按实际时间计算，回来确认完成即可种树。</footer><details><summary>导入旧版小树自习室的计时记录</summary><p>若旧树没有自动显示，请先在原版小树自习室导出迁移文件，随后在此选择。相同时间的记录只导入一次。</p><input type=\"file\" id=\"legacy\" accept=\".json\"></details>\n</main>"

const $=id=>root.getElementById(id),put=(id,s)=>$(id).textContent=s,key='studyGrove1'
let db={log:[],run:null,min:25,custom:false,goal:''}
try{db=JSON.parse(localStorage.getItem(key))||db}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{put('warn','浏览器不允许保存，关闭前请导出日记。')}}
const pad=n=>String(n).padStart(2,'0'),date=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())
const colors=['#649e4d','#f0ae41','#e98b78','#609c61','#cb7245']
function tree(x,y,i,z=1){return '<use href="#'+(i%5===1?'sakura':i%3?'broad':'pine')+'" color="'+colors[i%5]+'" transform="translate('+x+' '+y+') scale('+z+')"/>'}
let spots=[[182, 322], [451, 321], [65, 337], [558, 355], [160, 386], [493, 389], [49, 426], [602, 435], [211, 421], [442, 430], [28, 298], [107, 298], [229, 298], [409, 298], [518, 298], [614, 298], [28, 345], [107, 345], [229, 345], [409, 345], [518, 345], [614, 345], [28, 394], [107, 394], [229, 394], [409, 394], [614, 394], [107, 445], [409, 445], [518, 445]]
$('flowers').innerHTML=Array.from({length:112},(_,i)=>{let x=i*83%640,y=320+(i*39%147);return x>204&&x<411?'':'<circle cx="'+x+'" cy="'+y+'" r="'+(1+i%3)+'" fill="'+['#fff9d9','#fcda75','#6ca463'][i%3]+'"/>'}).join('')
let lastDay
function render(){
 let now=new Date(),n=db.log.length;lastDay=date(now)
 put('date',(now.getMonth()+1)+' 月 '+now.getDate()+' 日　星期'+'日一二三四五六'[now.getDay()])
 put('forest',n?'南林 · 樱花大道 · '+n+' 棵树':'南林 · 樱花大道')
 let sum=0
 $('bars').innerHTML=Array.from({length:7},(_,i)=>{let d=new Date(now);d.setDate(d.getDate()-6+i);let m=db.log.filter(r=>date(new Date(r.at))===date(d)).reduce((a,r)=>a+r.min,0);sum+=m;return {m,d}}).map(({m,d},i,a)=>{if(i===6)put('today','今天已专注 '+m+' 分钟');return '<div>'+m+'<i style="height:'+Math.max(4,82*m/Math.max(25,...a.map(s=>s.m)))+'px;'+(i===6?'background:#377b57':'')+'"></i>'+(i===6?'今天':(d.getMonth()+1)+'/'+d.getDate())+'</div>'}).join('')
 put('total','共 '+sum+' 分钟')
 let start=n?Math.floor((n-1)/30)*30:0
 $('trees').innerHTML=spots.slice(0,n-start).map(([x,y],i)=>({y,s:tree(x,y,start+i+1,0.61+(y-260)/535)})).sort((a,b)=>a.y-b.y).map(t=>t.s).join('')
 put('hint',n?'第 '+(1+start/30)+' 片林地　·　'+(n-start)+' / 30 棵':'答对 5 题或完成一次专注即可种树')
 $('log').innerHTML=n?'':'<p class="empty">把第一棵樱花树种在老图书馆前吧。</p>'
 $('download').disabled=!n
 db.log.slice().reverse().forEach((r,i)=>{let el=document.createElement('div'),d=new Date(r.at);el.className='entry';el.innerHTML='<svg viewBox="-34 -80 68 90">'+tree(0,0,n-i)+'</svg><div><b></b><br><small>'+date(d)+'　'+pad(d.getHours())+':'+pad(d.getMinutes())+logMode(r)+'</small></div><span>'+r.min+' 分钟</span>';el.querySelector('b').textContent=r.goal;$('log').append(el)})
}
const panel=$('dial').closest('article')
panel.insertAdjacentHTML('afterbegin',`<style>
.focusModes{display:flex;gap:3px;padding:4px;border-radius:16px;background:var(--fill,#edf2eb);margin:4px 0 9px}
.focusModes button{flex:1;min-width:0;transition:none;border:0;padding:8px 1px;min-height:42px;font-size:15px;background:transparent;border-radius:13px}
.focusModes button[aria-pressed=true]{background:var(--card,white);color:var(--blue,#186443);box-shadow:0 1px 5px #112b4021}
#modeHint,#bridge{display:block;text-align:left;line-height:1.55;margin:5px 0;font-size:13px;overflow-wrap:anywhere}
#bridge:empty{display:none}#bridge{color:var(--blue,#186443)}
#returnCount{font-size:14px;margin-top:10px;color:var(--sub,#47665b)}
#fullFocus{margin:8px 0 0;min-height:42px}
.timer input{font-size:16px}.timer .row button{min-height:44px}
.timer.live #times,.timer.live #suggest,.timer.live #custom{display:none}
.timer.live #goal{opacity:1;text-align:center;background:transparent;margin:0;font-weight:600}
.timer.live h2{display:none}
.timer.live .dial{width:clamp(190px,58vw,244px);height:clamp(190px,58vw,244px)}
.timer.live .focusModes button[aria-pressed=false]{display:none}
.timer.live .focusModes button{opacity:1}
@media(max-width:820px){.timer{grid-row:1}.timer.live+.garden{display:none}.timer{padding:16px}.timer h2{font-size:16px}.timer .presets button{min-height:44px;min-width:0}.timer .presets{gap:4px}}
</style>`)
$('dial').insertAdjacentHTML('beforebegin',`<div class="focusModes" role="group" aria-label="专注模式"><button>自由</button><button>深度</button><button>严格</button></div><small id="modeHint"></small><small id="bridge" role="status"></small>`)
panel.insertAdjacentHTML('beforeend','<div id="returnCount"></div><button id="fullFocus" class="soft" hidden>进入全屏</button>')
const choices=[...panel.querySelectorAll('.focusModes button')]
const mode=()=>[1,2].includes(db.run?db.run.mode:db.mode)?(db.run?db.run.mode:db.mode):0
const helper=document.querySelector('meta[name="forest-local"]')?.content
let chain=Promise.resolve()
function signal(){
 if(!helper)return
 const end=db.run?.end&&left()&&mode()?db.run.end:0
 chain=chain.then(async()=>{
 try{
 let res=await fetch('/timer/'+end,{method:'POST',headers:{'X-Forest':helper}})
 if(!res.ok)throw Error()
 put('bridge',await res.text())
 }catch{put('bridge','助手未连接。请检查电脑助手中的限制状态，网页计时仍可用。')}
 })
}
function showModes(){
 choices.forEach((b,i)=>{b.disabled=!!db.run;b.setAttribute('aria-pressed',String(i===mode()));b.onclick=()=>{db.mode=i;save();showModes()}})
 put('modeHint',['随时暂停，完成一轮种一棵树。','记录切到后台的次数，可暂停。','记录离开次数，不可暂停。提前结束需确认两次。'][mode()]+(mode()?(helper?' 由电脑助手管理已勾选的应用。':' 网页无法锁住其他应用，锁屏也可能计次。'):''))
 panel.classList.toggle('live',!!db.run)
}
function focusTick(r,s){
 if(!s&&r&&helper)put('bridge','计时结束，应用限制已解除。')
 $('act').hidden=!!(r?.end&&s&&mode()===2)
 $('fullFocus').hidden=!(r&&s&&mode()&&document.fullscreenEnabled)
 put('fullFocus',document.fullscreenElement?'退出全屏':'进入全屏')
 put('returnCount',r&&mode()?'离开页面 '+(Number(r.away)||0)+' 次'+(!s?' · 已到时间':''):'')
}
$('fullFocus').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{put('bridge','浏览器不支持全屏，可继续计时。')}}
function endView(){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
let unloading=false
window.addEventListener('pagehide',()=>unloading=true)
window.addEventListener('pageshow',()=>unloading=false)
document.addEventListener('visibilitychange',()=>{
 if(unloading)return
 if(document.hidden&&mode()&&db.run?.end&&left()>0){db.run.away=(Number(db.run.away)||0)+1;save()}
 tick()
})
function logMode(r){return r.mode===1||r.mode===2?' · '+(r.mode===1?'深度':'严格')+' · 离开 '+(Number(r.away)||0)+' 次':''}

function left(){let r=db.run;return r?r.end?Math.max(0,r.end-Date.now()):r.rest:db.min*60000}
function tick(){
 if(date(new Date())!==lastDay)render()
 let r=db.run,s=Math.ceil(left()/1000),digits=pad(Math.floor(s/60))+':'+pad(s%60)
 put('digits',digits);syncBar(db,r,s,digits);document.title=r?(s?digits+' · 专注中':'可以种树啦！'):'期末自救 · 小树自习室'
 $('dial').style.setProperty('--p',100*(1-s/(db.min*60))+'%')
 put('state',!r?'准备好就开始':!s?'时间到，完成目标了吗？':r.end?'正在专注':'已暂停')
 put('act',!r?'开始专注':!s?'完成，种下小树':r.end?'暂停':'继续专注')
 focusTick(r,s);$('stop').hidden=!r;put('stop',s?'结束':'不记录')
}
function controls(){showModes();
 $('goal').value=db.goal;$('custom').hidden=!db.custom;$('custom').value=db.min
 $('times').innerHTML=''
 for(let v of [5,15,25,45,0]){let b=document.createElement('button');b.textContent=v?v+' 分':'自定义';b.disabled=!!db.run;b.className=(db.custom?0:db.min)===v?'active':'';b.onclick=()=>{db.custom=!v;db.min=v||db.min;save();controls();if(!v)$('custom').select()};$('times').append(b)}
 for(let id of ['custom','goal','suggest'])$(id).disabled=!!db.run
 tick()
}
$('custom').oninput=()=>{if($('custom').checkValidity()&&$('custom').value){db.min=+$('custom').value;save();tick()}}
$('goal').oninput=()=>{db.goal=$('goal').value;save()}
let k=0
$('suggest').onclick=()=>{db.goal=[paths[me.interest][1],'做 10 道心理题，标出拿不准的选项','复习昨天错的 3 道思法题','不看答案重做一道高数例题','给自己的 GitHub 主页写三句介绍','用自己的话解释手机为什么能充电','背 8 个英语单词，合上书默写','在老图书馆读完一节高数，写下一个疑问'][k++%8];controls();save()}
$('act').onclick=()=>{
 let r=db.run
 if(!r){
 if(db.custom&&(!$('custom').value||!$('custom').reportValidity()))return $('custom').focus()
 db.goal=db.goal.trim()||'自由自习';db.run={end:Date.now()+db.min*60000,mode:mode(),away:0};panel.scrollIntoView({block:'start'})
 }else if(!left()){
 endView();db.log.push({at:r.end||Date.now(),goal:db.goal,min:db.min,mode:mode(),away:Number(r.away)||0});db.run=null;db.goal='';render();bloom();put('hint','种树成功！这是你的第 '+db.log.length+' 棵树')
 }else if(r.end){if(mode()===2)return;r.rest=left();r.end=0}else r.end=Date.now()+r.rest
 save();controls();signal()
}
$('stop').onclick=()=>{
 if(!confirm('结束这一轮且不记录本次时间？'))return
 if(mode()===2&&left()&&!confirm('还没到时间。确定提前结束严格专注？'))return
 endView();db.run=null;save();controls();signal()
}
$('download').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff小树自习室 · 种树日记\n\n'+db.log.map((r,i)=>'第 '+(i+1)+' 棵　'+new Date(r.at).toLocaleString()+'　'+(r.quiz?'刷题奖励':r.min+' 分钟')+logMode(r)+'\n'+r.goal).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.download='自习日记-'+lastDay+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){db=JSON.parse(e.newValue);render();controls()}})


let cached='',notice
function syncBar(data,r,s,digits){
 const q=data.quiz||{count:0}, n=q.count%5
 const value='再答对 '+(5-n)+' 题种树'
 const time=r?(s?(r.end?'专注 ':'暂停 ')+digits:'专注完成，去种树'):'小树自习室'
 const stamp=value+time
 if(stamp===cached)return
 cached=stamp
 document.getElementById('wood').textContent=value
 document.getElementById('segments').innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(i<n?'lit':'')+'"></i>').join('')
 document.getElementById('visit').textContent=time
}
function notify(msg){
 let el=document.getElementById('reward')
 el.classList.toggle('grown',msg.includes('种下'));el.textContent=msg;el.hidden=false;clearTimeout(notice);notice=setTimeout(()=>el.hidden=true,4500)
}
$('legacy').onchange=async e=>{
 try{
 let rows=JSON.parse(await e.target.files[0].text())
 if(!Array.isArray(rows)||!rows.every(r=>typeof r.goal==='string'&&Number.isSafeInteger(r.at)&&r.at>0&&r.at<1e13&&Number.isInteger(r.min)&&r.min>0&&r.min<=180))throw Error()
 let dates=new Set(db.log.map(r=>r.at)),n=0
 for(let {at,goal,min} of rows)if(!dates.has(at)){dates.add(at);db.log.push({at,goal,min});n++}
 db.log.sort((a,b)=>a.at-b.at);save();render();tick();alert('导入 '+n+' 条记录')
 }catch{alert('请选择从旧版导出的迁移 JSON 文件。')}
}
render();controls();if(db.run&&helper)put('bridge','计时已恢复，应用限制状态请查看电脑助手。');setInterval(tick,350)
return function credit(ids,subject){
 if(!ids.length)return
 let q=db.quiz??={count:0,day:'',seen:{},batch:[]},d=date(new Date())
 if(q.day!==d){q.day=d;q.seen={}}
 let add=0,before=db.log.length
 for(let id of ids){
 let k=subject+' #'+id
 if(q.seen[k])continue
 q.seen[k]=true;q.count++;add++;q.batch.push(k)
 if(q.count%5===0){db.log.push({at:Date.now(),min:0,quiz:true,goal:'答对 5 题 · '+q.batch.join('、')});q.batch=[]}
 }
 if(!add)return notify('这些题今天已记过，明天再练也能种树。')
 let gain=db.log.length-before
 save();if(gain){render();bloom()}tick()
 notify('本次新答对 '+add+' 题'+(gain?'，种下 '+gain+' 棵树！':'，再答对 '+(5-q.count%5)+' 题就能种树。'))
}
})()
function bloom(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let i=0;i<26;i++){
 let p=document.createElement('i');p.className='petal';p.style.left=Math.random()*96+'vw';p.style.animationDelay=Math.random()+'s';p.style.opacity=.5+Math.random()*.5
 document.body.append(p);setTimeout(()=>p.remove(),4300)
 }
}
function toggleGrove(){
 const open=$('garden').hidden
 $('garden').hidden=!open;$('screen').hidden=open
 $('backQuiz').hidden=!open;$('visit').hidden=open;scrollTo(0,0)
}

let renderedDay=dayNum()
setInterval(()=>{if(dayNum()!==renderedDay){renderedDay=dayNum();if($('screen').querySelector('.hero')&&$('garden').hidden&&!$('person').open)page(0)}},15000)
let resumed=null;try{resumed=sessionStorage.getItem('njfu-resumed');sessionStorage.removeItem('njfu-resumed')}catch{}
document.documentElement.style.setProperty('--readsize',((me.font||100)/100)+'rem')
course(resumed===null?me.first:Number(resumed));theme();if(resumed!==null)$('msg').textContent='已恢复学习存档。';document.getElementById('visit').disabled=false;if(location.hash==='#garden')toggleGrove()
