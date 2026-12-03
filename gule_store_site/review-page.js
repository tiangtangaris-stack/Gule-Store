const KEY='gule-store-review-data-v1';
const base={plus:0,minus:0,comments:[]};
function getData(){try{return {...base,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...base}}}
let data=getData(),myVote=null;
const $=id=>document.getElementById(id);
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function render(){
  $('plusCount').textContent=data.plus;$('minusCount').textContent=data.minus;
  $('commentCount').textContent=`${data.comments.length} ความคิดเห็น`;
  $('plusVote').classList.toggle('selected',myVote==='plus');$('minusVote').classList.toggle('selected',myVote==='minus');
  $('commentList').replaceChildren();
  if(!data.comments.length){const empty=document.createElement('div');empty.className='empty-comments';empty.textContent='ยังไม่มีความคิดเห็น มาเป็นคนแรกที่รีวิว Gule Store กันนะคะ ♡';$('commentList').append(empty);return}
  [...data.comments].reverse().forEach(c=>{
    const article=document.createElement('article');article.className='comment-item';
    const top=document.createElement('div');top.className='comment-top';
    const av=document.createElement('div');av.className='comment-avatar';av.textContent=c.anonymous?'♡':(c.name||'?').trim().charAt(0);
    const meta=document.createElement('div');meta.className='comment-meta';
    const name=document.createElement('b');name.textContent=c.name;
    const date=document.createElement('small');date.textContent=new Date(c.createdAt).toLocaleString('th-TH');
    meta.append(name,date);top.append(av,meta);
    const body=document.createElement('p');body.className='comment-body';body.textContent=c.text;
    article.append(top,body);$('commentList').append(article);
  });
}
function vote(type){
  if(myVote===type){$('voteMessage').textContent='คุณให้คะแนนนี้ไปแล้ว ♡';return}
  if(myVote)data[myVote]=Math.max(0,data[myVote]-1);
  data[type]++;myVote=type;
  $('voteMessage').textContent=type==='plus'?'ขอบคุณสำหรับคะแนน +1 นะคะ ♡':'รับทราบความคิดเห็นของคุณแล้วค่ะ ♡';
  save();
}
$('plusVote').addEventListener('click',()=>vote('plus'));
$('minusVote').addEventListener('click',()=>vote('minus'));
$('commentForm').addEventListener('submit',e=>{
  e.preventDefault();const typedName=$('customerName').value.trim(),text=$('commentText').value.trim();
  if(!text)return;
  const name=typedName || 'ไม่ระบุตัวตน';
  data.comments.push({name,text,createdAt:Date.now(),anonymous:!typedName});save();e.target.reset();
});
window.addEventListener('storage',e=>{if(e.key===KEY){data=getData();render()}});
render();

// Cute blue heart icon effect follows every click/tap.
document.addEventListener('click', event => {
  const heart = document.createElement('span');
  heart.className = 'heart-pop';
  document.body.appendChild(heart);
  heart.style.left = event.clientX + 'px';
  heart.style.top = event.clientY + 'px';
  window.setTimeout(() => heart.remove(), 850);
});
