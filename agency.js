const copyMail=document.getElementById('copyMail'), copied=document.getElementById('copied')
const emailLink=document.querySelector('.emailrow a')
let messageTimer
copyMail.addEventListener('click',async()=>{
  clearTimeout(messageTimer)
  try{
    await navigator.clipboard.writeText(emailLink.textContent)
    copied.textContent='メールアドレスをコピーしました。'
  }catch{
    const sel=window.getSelection(), r=document.createRange()
    r.selectNodeContents(emailLink);sel.removeAllRanges();sel.addRange(r)
    copied.textContent='選択したアドレスをコピーしてください。'
  }
  messageTimer=setTimeout(()=>{copied.textContent=''},4200)
})
const find=s=>document.querySelector(s),nav=find('nav'),menu=find('.menu'),dlg=find('#planner')
const toggle=state=>{nav.classList.toggle('open',state);menu.setAttribute('aria-expanded',String(state))}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
const genre=find('#genre'),duration=find('#duration'),result=find('#result'),out=find('output')
const topics={
virtual:['アバターの衣装や相棒を紹介。「この子の名前、何に見える？」と話しかけてみる。','好きなものや普段どんな活動をしているか、自分らしい口調で自己紹介。','コメントから気になる話題を一つ選ぶ。返事を待つ間は、衣装のこだわりを話してみよう。'],
game:['ゲーム名と今日の目標をひと言で紹介。声とゲーム音のバランスを確認。','まずは一度プレイ。今、何を狙っているのかを言葉にしながら進める。','次の作戦を二つ挙げてコメントを募集。反応がなければ自分のおすすめを試す。'],
chat:['あいさつの後、今日の話題を一つ紹介する。','最近ハマっていることを、きっかけから話す。','「みんなは最近、何にハマってる？」と聞く。返事を待つ間は自分の小さな失敗談を。'],
vote:['どんな企画かをひと言で説明。参加は自由で、見ているだけでも大歓迎と伝える。','AとBの二択を出して、コメントで投票してもらう。票がなければ自分で決めて実演。','途中から来た人にもルールをもう一度説明。お題を変えて2回目に挑戦。']}
function makePlan(){
const n=Number(duration.value),t=[0,Math.round(n/10),Math.round(n/2),n-Math.round(n/10),n]
const steps=[...topics[genre.value],'今日一番楽しかった場面を振り返り、次回やりたいことを話してお礼を伝える。']
result.value=genre.selectedOptions[0].text+' ／ '+n+'分\n\n'+steps.map((s,i)=>t[i]+'〜'+t[i+1]+'分　'+s).join('\n\n')
out.textContent=''}
genre.onchange=duration.onchange=makePlan;makePlan()
find('#plan').onclick=()=>{out.textContent='';dlg.showModal()}
find('.close').onclick=()=>dlg.close()
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}})
find('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(result.value);out.textContent='コピーしました。'}catch{result.focus();result.select();out.textContent='進行表を選択しました。端末のコピー機能をお使いください。'}}
find('#save').onclick=()=>{const a=document.createElement('a');a.download='初配信の進行表.txt';a.href=URL.createObjectURL(new Blob(['\uFEFF',result.value],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}

const head=find('.head')
const onScroll=()=>head.classList.toggle('solid',window.scrollY>50)
onScroll()
window.addEventListener('scroll',onScroll,{passive:true})
head.addEventListener('focusout',e=>{if(!head.contains(e.relatedTarget))toggle(false)})
window.matchMedia('(min-width: 901px)').addEventListener('change',()=>toggle(false))
