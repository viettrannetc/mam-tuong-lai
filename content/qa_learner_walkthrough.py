"""Exercise Mầm sequentially in two clean Chromium profiles. No real pupil data."""
import argparse
import functools
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('output', type=Path, help='Directory for the two JSON transcripts')
parser.add_argument('--before', action='store_true', help='Capture the old lesson layout')
parser.add_argument('--site', type=Path, default=ROOT/'dist', help='Directory containing the built site')
parser.add_argument('--ai-only', action='store_true')
parser.add_argument('--grades', default='1-12')
args = parser.parse_args()
args.output.mkdir(parents=True, exist_ok=True)
first, last = map(int, args.grades.split('-'))
assert 1 <= first <= last <= 12


class LocalServer(ThreadingHTTPServer):
    request_queue_size = 128


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Use actual hash routes and read only visible elements. One learner follows the
# text in order. The other looks for a worked example, then revisits the rule.
WALK = r'''async ({grade, reader, before}) => {
 const [a,c,en,r,intro] = await Promise.all(['all-grades-data','course-data','english-data','reasoning','learning-data'].map(f=>import('./'+f+'.js')));
 const units=Object.entries({...a.allGrades.units,...c.course.units,...r.REASONING_RICH_ALL,...en.englishCourse.units}).filter(([id,u])=>(u.grade??(id.startsWith('LOG')?Number(id.split('-')[1]):4))===grade);
 if(!before && !window.simulatedAudio){
  window.simulatedAudio=[];
  // Deterministic substitute only for the voice device. Exercise real web handlers.
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.simulatedAudio.push(u)}}});
 }
 const seen=[], $=(s,scope=document)=>scope.querySelector(s), many=(s,scope=document)=>Array.from(scope.querySelectorAll(s));
 const text=el=>el?.innerText?.trim()||'';
 const check=(ok,msg)=>{if(!ok)throw Error(location.hash+' '+msg)};
 async function go(path){
  if(location.hash!=='#'+path){const done=new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}));location.hash=path;await done;}
  check($('#main')&&Number($('#grade-select').value)===grade, 'grade '+grade+' got '+$('#grade-select').value);
 }
 const open=el=>{if(!el.open)$('summary',el).click();check(el.open,'cannot open lesson')};
 const read=el=>{if(!el)return '';el.scrollIntoView({block:'center',behavior:'instant'});return text(el)};
 function collect(key,root,title,body,example,trap,kind,extra={}){
  const y=Math.round(root.getBoundingClientRect().top+scrollY);
  const order=reader==='Mai'?[body,example,trap]:[example,body,trap];
  const parts=new Map(order.filter(Boolean).map(el=>[el,read(el)]));
  const row={key,grade,kind,route:location.hash.slice(1),title,body:parts.get(body)||'',example:parts.get(example)||'',trap:parts.get(trap)||'',y,...extra};
  check(row.body && row.example && title,'empty '+key);
  row.overflow=Math.max(0,document.documentElement.scrollWidth-innerWidth,...[body,example,trap].filter(Boolean).map(el=>el.scrollWidth-el.clientWidth));
  row.height=Math.round(root.getBoundingClientRect().height);
  if(!before){
   const snapshot=JSON.stringify(localStorage);
   verifyReader(root,row);
   check(JSON.stringify(localStorage)===snapshot,'reader wrote progress '+key);
   check(row.overflow<=2 && !row.repeated && !row.duplicateAudioId,'overflow or duplicate '+key);
  }
  seen.push(row);
 }
 function verifyReader(root,row){
  const guide=$('[data-reading]',root);check(guide && guide.dataset.reading===row.key,'missing reading guide '+row.key);
  const btn=$('[data-reading-start]',guide);check(btn && btn.getClientRects().length,'missing start');
  btn.click();const pane=$('[data-reading-pane]',guide);
  const next=$('[data-reading-next]',guide),back=$('[data-reading-back]',guide),firstPage=read(pane);
  check(firstPage && pane.getClientRects().length && back.disabled,'no initial prompt');
  row.start=firstPage;row.pages=1;let longest=0;const all=[];row.maxHeight=0;const seenSketches=new Set();
  const card=$('.reader-card',guide);
  const listen=$('[data-speak-text]',guide);
  if(row.kind==='en'){
   check(listen && listen.dataset.speakText===row.sample,'lost audio '+row.key);
   if(row.key.endsWith('-2')&&![5,6].includes(grade))check(!listen.getClientRects().length,'answer audio too soon');
  }
  while(true){
   for(const pic of many('.math-sketch',card)){
    if(!pic.getClientRects().length)continue;
    seenSketches.add(pic);
    const phase=pic.dataset.sketch==='card-pairs'?'Cách hiểu':pic.dataset.sketch==='buttons'?'Cách làm':'Ví dụ';
    check($('.reader-label',guide).textContent.startsWith(phase),'unexpected picture '+row.key);
    for(const item of many('svg text',pic)){
     const box=item.getBoundingClientRect(),canvas=item.ownerSVGElement.getBoundingClientRect();
     check(box.left>=canvas.left-1&&box.top>=canvas.top-1&&box.right<=canvas.right+1&&box.bottom<=canvas.bottom+1,'cropped '+row.key+' '+item.textContent);
    }
    for(const el of [pic,...many('span,div,figcaption',pic)])check(!el.clientWidth||el.scrollWidth<=el.clientWidth+2,'picture too wide '+row.key);
   }
   const current=read(pane);check(current.length>0,'blank page');all.push(current);
   longest=Math.max(longest,current.split(/\s+/u).length);
   row.overflow=Math.max(row.overflow,document.documentElement.scrollWidth-innerWidth,pane.scrollWidth-pane.clientWidth);
   row.maxHeight=Math.max(row.maxHeight,Math.ceil(card.getBoundingClientRect().height));
   if(listen&&row.pages===3){
    check(listen.getClientRects().length,'audio inaccessible');listen.click();
    const speech=window.simulatedAudio.at(-1),status=$('[data-audio-status]',guide);
    check(speech.text===row.sample&&status.innerText.includes('Đang đọc'),'wrong audio');
    check(many('[data-audio-status]').filter(s=>s.textContent.includes('Đang đọc')).length===1,'stale playback');
    speech.onend();check(status.innerText.includes('Đã đọc xong'),'wrong status');
    window.simulatedAudio.length=0;
   }
   if(next.disabled)break;
   next.click();row.pages++;check(row.pages<=100,'next cycle');
  }
  for(const sketch of many('.math-sketch',card)){
   check(seenSketches.has(sketch),'never displayed picture '+row.key);
   const captions=many('[aria-label]',sketch).map(el=>el.getAttribute('aria-label'));
   const description=[...captions,...many('.tick-line,.sketch-row,.sketch-flow,figcaption',sketch).map(el=>el.children.length?[...el.children].map(t=>t.textContent).join(' '):el.textContent.trim())].join(' ');
   check(description,'missing sketch description '+row.key);
   row.sketch=[row.sketch,description].filter(Boolean).join(' ');
  }
  row.longest=longest;row.hint=all[1];row.worked=all[2];
  check(row.maxHeight<=innerHeight, 'oversize card '+row.key+' '+row.maxHeight);
  check(row.pages>=5 && row.start!==row.worked,'missing steps');
  if(reader!=='Mai'){
   while(!back.disabled)back.click();check(read(pane)===firstPage,'cannot read first part again');
  }
  if(row.pages>=10){
   const menu=$('[data-reading-section]',guide);
   if(back.disabled){next.click();next.click();}
   check(menu.getClientRects().length && menu.options.length>=4,'missing section navigation');
   menu.selectedIndex=menu.options.length-1;menu.dispatchEvent(new Event('change'));
   check(read(pane)===all[Number(menu.value)],'wrong section');
  }
  const flatten=t=>t.normalize('NFC').replace(/[\s•]+/gu,'');
  const captured=flatten(all.slice(3).join(''));
  for (const part of [row.body,row.example,row.trap]) if(part) check(captured.includes(flatten(part)),row.key+' lost text: '+part.slice(0,72));
  if(row.kind==='skill')check(captured.includes(flatten(row.method)),row.key+' lost method');
  if(row.sections)for(const content of row.sections)check(captured.includes(flatten(content))||flatten(root.innerText).includes(flatten(content)),row.key+' lost section '+content.slice(0,42));
  btn.click();check(pane.closest('[hidden]'),'unable to leave guide');
  if(listen)check(listen.getClientRects().length && !guide.contains(listen),'audio not restored');
 }
 if(grade===4&&!before){
  location.hash='topic/G12T01/theory';await new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}));
  await go('lesson/m1');check($('[data-reading="m1"]'),'grade 4 entry from grade 12');
 }
 for(const [id,u] of units){
  const logic=id.startsWith('LOG'),isEn=id.startsWith('EN');
  const route=logic?`reasoning/${grade}/${id.split('-')[2]}`:isEn?`english-unit/${id}/theory`:`topic/${id}/theory`;
  await go(route);
  const lessons=many('details.lesson-accordion');check(lessons.length===u.lessons.length,'lesson cards '+lessons.length);
  const audios=many('[data-speak-text]');
  if(!before){
   const jump=$('.reader-jump');check(jump,'no shortcut');jump.click();const opened=$('details.lesson-accordion[open]');
   check(opened&&$('[data-reading-pane]',opened).getClientRects().length,'shortcut did not open lesson');
   $('[data-reading-start]',opened).click();
  }
  for(const [i,lesson] of lessons.entries()){
   open(lesson);const root=$('.lesson-accordion-body',lesson);
   const title=text($('summary h3',lesson)),body=$('.theory-prose',root),example=$('.course-worked',root),trap=$('.theory-trap',root);
   collect(id+'-'+i,root,title,body,example,trap,logic?'logic':isEn?'en':'math',{sample:$('[data-speak-text]',root)?.dataset.speakText||'', repeated:i>0&&u.lessons[i].example===u.lessons[i-1].example, duplicateAudioId:!!audios.length&&many('#course-audio-status').length>1});
   $('summary',lesson).click();
  }
  for (const skill of u.skills||[]){
   const el=document.getElementById(skill.id);check(el,'missing skill '+skill.id);open(el);
   const method=read($('.theory-prose',el));check(method,'missing method');
   await go(`topic/${id}/practice/${skill.id}`);
   const exercise=document.getElementById(skill.id);open(exercise);const criteria=$('[data-show-criteria]',exercise);
   if(!before){
    const btn=$('[data-reading-start]',exercise);btn.click();const next=$('[data-reading-next]',exercise);let limit=100;
    while(true){
     check(--limit>0&&criteria.nextElementSibling.hidden&&!$('.reader-label',exercise).textContent.includes('Tự đối chiếu'),'skill exposed criteria');
     if(next.disabled)break;next.click();
    }
    btn.click();
   }
   criteria.click();
   const solution=criteria.nextElementSibling;
   collect(skill.id,exercise,skill.title,$('.theory-prose',exercise),solution,null,'skill',{method});
   await go(route);
  }
  if(u.workshop){
   const root=$('section.year-theory');check(root,'missing workshop');open($('details',root));
   collect(id+'-workshop',root,text($('h2',root)),$(':scope > p',root),$('details p',root),$('details p:last-child',root),'workshop');
  }
 }
 if(!before){
  for (const row of seen.filter(x=>['en','math'].includes(x.kind))){
   const path=(row.kind==='en'?'english-lesson':'learn')+'/'+row.key.slice(0,-2)+'/'+row.key.slice(-1);
   await go(path);const el=$('article.year-theory');check(el&&text($('.theory-prose',el))===row.body&&text($('.course-worked',el))===row.example,'wrong direct URL');
   const direct={...row,sketch:undefined};verifyReader(el,direct);check(direct.sketch===row.sketch&&direct.start===row.start&&direct.hint===row.hint&&direct.worked===row.worked,'direct content mismatch');row.direct=path;
  }
 }
 if(grade===4){
  for(const l of intro.lessons){
   await go('lesson/'+l.id);const el=$('article.lesson-content');check(el,'no intro');
   collect(l.id,el,l.title,$('.objective p',el),$('.worked p',el),null,'intro',{sections:many('section',el).map(read)});
  }
  if(!before)for(const row of seen.filter(x=>x.kind==='intro' && x.key.startsWith('e'))){
   const path='english-topic/'+row.key+'/theory';await go(path);const el=$('article.year-theory');const btn=$('[data-reading-start]',el);btn.click();
   check(text($('[data-reading-pane]',el))===row.start,'alias missing');btn.click();row.direct=path;
  }
  await go('year-lesson');const el=$('article.year-theory');const sections=many('section',el);
  collect('year-lesson',el,text($('#main h1')),$('p',sections[0]),$('p',sections[1]),null,'year',{sections:sections.map(el=>many('h2,p,li',el).map(read).join(' '))});
 }
 // Shared reference cards are catalogued separately from the lessons.
 await go('methods');
 const keys=many('.course-method a[href^="#methods/"]').map(a=>a.hash.slice(9));
 check(keys.length>0,'method index');
 for(const id of keys.filter(id=>id.startsWith('LOG-')?Number(id.split('-')[1])===grade:grade===4)){
  await go('methods/'+id);const el=$('.course-method');
  collect('method-'+id,el,text($('h2',el)),$('p',el),$('.course-worked',el),$(':scope > p:last-child',el),'method',{sections:many('ol li',el).map(read)});
 }
 check(new Set(seen.map(x=>x.key)).size===seen.length,'duplicate lesson');
 return seen;
}'''


AI_WALK = r'''({grade,reader,before})=>{
 const $=s=>document.querySelector(s), text=s=>$(s).innerText.trim(), seen=[];
 $(`[data-grade="${grade-1}"]`).click();
 for(let i=0;i<4;i++){
  $(`[data-lesson="${i}"]`).click();const panel=$('#child-panel'),key=`AI-${grade}-${i}`;
  if(!$('#lesson').open || !$('#explanation').hidden)throw Error(key+' answer exposed');
  const steps=Array.from(panel.querySelectorAll('ol li'));
  const row={grade,key,route:'ai-journey.html',kind:i===3?'project':'ai',title:text('#lesson-title'),body:text('#child-panel > p'),task:steps.map(x=>x.innerText).join('\n'),question:text('.self-check > p'),height:panel.scrollHeight,overflow:Math.max(0,panel.scrollWidth-panel.clientWidth),y:0};
  if(!before){
   const next=$('[data-ai-next]'),back=$('[data-ai-back]'),show=$('[data-ai-start]');show.click();const parts=[];
   for(const [n,step] of steps.entries()){
    const visible=steps.filter(s=>s.getClientRects().length);if(visible.length!==1||visible[0]!==step)throw Error(key+' wrong step');
    if(!$('#explanation').hidden)throw Error(key+' answer exposed while reading');
    parts.push(step.innerText);if(n<steps.length-1)next.click();
   }
   if(reader==='Nam'){while(!back.disabled)back.click();if(!steps[0].getClientRects().length)throw Error(key+' back');}
   show.click();if(parts.join('\n')!==row.task||steps.some(x=>!x.getClientRects().length))throw Error(key+' lost text');
   row.pages=parts.length;row.start=parts[0];row.longest=Math.max(...parts.map(x=>x.split(/\s+/).length));row.hint=parts[1];if(row.overflow>2)throw Error(key+' overflow');
  }
  for(const el of reader==='Mai'?[panel,...steps,$('.self-check')]:[$('.self-check'),...steps,panel])el.scrollIntoView({block:'center',behavior:'instant'});
  $('#reveal').click();row.example=text('#explanation');if(!row.example||!row.task||!row.body||$('#finish').checked)throw Error(key+' missing content or marked complete');
  $('#parent-view').click();if(!panel.hidden||!text('#parent-panel'))throw Error(key+' parent');$('#child-view').click();
  seen.push(row);$('#lesson .close').click();
 }
 return seen;
}'''


DEEP_WALK = r"""async ({reader,before})=>{
 const $=sel=>document.querySelector(sel), seen=[],check=(x,msg)=>{if(!x)throw Error('0002 '+msg)};
 const read=el=>{el.scrollIntoView({block:'center',behavior:'instant'});return el.innerText.trim()};
 const keys=[...document.querySelectorAll('[data-practice]')].map(b=>b.dataset.practice);
 check(keys.length===8,'missing questions');
 for(const id of keys){
  $(`[data-practice="${id}"]`).click();$('#deep-confirm-start').click();
  const el=$('.deep-question'),image=$('.deep-question img');if(image)await image.decode();
  const old=JSON.stringify(localStorage);
  const body=[...el.querySelectorAll(':scope > p:not([class])')].map(read).join('\n');
  const row={key:'deep-'+id,grade:4,kind:'deep',route:'deep-0002.html',title:read($('h1')),body,
    height:el.scrollHeight,overflow:Math.max(0,el.scrollWidth-el.clientWidth),y:el.offsetTop};
  check(body&&!$('.deep-hint')&&!$('.deep-solution'),'hints exposed');
  if(!before){
   const toggle=$('.deep-reading summary');toggle.click();const lines=[...el.querySelectorAll('.deep-reading li')];
   check(lines.length>=2&&lines.every(li=>li.getClientRects().length),'reading list');
   row.start=read(lines[0]);row.worked=lines.map(read).join(' ');row.pages=lines.length;
   if(reader==='Nam'){toggle.click();toggle.click();check(read(lines[0])===row.start,'reopen')}
   check(!$('.deep-hint')&&!$('.deep-solution')&&JSON.stringify(localStorage)===old,'restatement changed score');
  }
  const hints=[];
  for(let j=1;j<=3;j++){
   $('[data-hint]').click();const opened=document.querySelectorAll('.deep-hint');check(opened.length===j&&!$('.deep-solution'),'hint order');hints.push(read(opened[j-1].querySelector('p')));
   if(!before)check($('.deep-reading').open,'lost restatement');
  }
  row.hint=hints[0];row.trap=hints.join(' ');$('[data-submit]').click();$('#deep-confirm-submit').click();
  check(!$('.deep-solution'),'auto solution');$('[data-solution]').click();row.example=read($('.deep-solution'));
  check(row.example&&row.overflow<=2,'missing review');$('[data-home]').click();seen.push(row);
 }
 $('[data-exam]').click();$('#deep-confirm-start').click();
 for(const [i,key] of keys.entries()){
  $(`[data-index="${i}"]`).click();check(!$('.deep-reading, [data-hint], .deep-solution')&&$('h1').innerText.startsWith('Câu '+key+'.'),'exam leaks');
  const img=$('.deep-question img');if(img)await img.decode();
 }
 return seen;
}"""


def main():
    if not args.ai_only and (args.output/'completed.json').exists():
        raise ValueError('Choose a new directory to preserve the previous completed run')
    server = LocalServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=str(args.site)))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    errors = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True)
            for name, width, height in [('Mai', 390, 844), ('Nam', 1280, 900)]:
                context = browser.new_context(viewport={'width':width, 'height':height}, reduced_motion='reduce')
                page = context.new_page()
                page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
                page.on('pageerror',lambda e:errors.append(str(e)))
                page.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
                page.on('requestfailed',lambda r:errors.append(f'{r.failure} {r.url}'))
                base = f'http://127.0.0.1:{server.server_port}/'
                page.goto(base+'ai-journey.html', wait_until='networkidle')
                for grade in range(first,last+1):
                    rows=page.evaluate(AI_WALK, {'grade':grade,'reader':name,'before':args.before})
                    (args.output/f'AI-{name}-{grade}.json').write_text(json.dumps(rows, ensure_ascii=False,indent=1),'utf8')
                print(name,'AI', (last-first+1)*4,'items')
                if args.ai_only:
                    context.close()
                    continue
                if first <= 4 <= last:
                    page.goto(base+'deep-0002.html',wait_until='networkidle')
                    deep=page.evaluate(DEEP_WALK, {'reader':name,'before':args.before})
                    (args.output/f'Deep-{name}-4.json').write_text(json.dumps(deep, ensure_ascii=False,indent=1),'utf8')
                page.goto(base, wait_until='networkidle')
                for grade in range(first,last+1):
                    rows = page.evaluate(WALK, {'grade':grade, 'reader':name, 'before':args.before})
                    print(name,grade,len(rows),'overflow',sum(r['overflow']>2 for r in rows),flush=True)
                    (args.output/f'{name}-{grade}.json').write_text(json.dumps(rows, ensure_ascii=False,indent=1),'utf8')
                if not args.before:
                    page.evaluate('''async()=>{
                      const go=async dest=>{location.hash=dest;await new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}))};
                      const $=sel=>document.querySelector(sel);
                      await go('topic/G01T01/theory');$('.reader-jump').click();
                      $('[data-read="G01T01-0"]').click();
                      if(!$('.reader-jump').innerText.includes('bài 2')||!$('[data-read="G01T01-0"]').getClientRects().length)throw Error('mark read and resume');
                      await go('english-unit/EN01T01/theory');
                      const buttons=[...document.querySelectorAll('[data-speak-text]')];
                      buttons[0].closest('details').open=true;buttons[1].closest('details').open=true;buttons[0].click();buttons[1].click();
                      if(window.simulatedAudio[0].onend||!buttons[1].closest('.course-listen').innerText.includes('Đang đọc'))throw Error('stale speech');
                      window.simulatedAudio[1].onerror();
                      if(!buttons[1].closest('.course-listen').innerText.includes('thử lại'))throw Error('missing error message');
                      await go('check/G01T01');if($('[data-reading],.reader-jump'))throw Error('exam should not show reader');
                    }''')
                page.wait_for_load_state('networkidle')
                context.close()
            browser.close()
        if errors:
            raise AssertionError(errors[:6])
        if not args.ai_only:
            (args.output/'completed.json').write_text(json.dumps(dict(first=first,last=last,before=args.before,profiles=['Mai','Nam'])), 'utf8')
    finally:
        server.shutdown()
        server.server_close()
        thread.join()
        (args.output/('ai-errors.json' if args.ai_only else 'errors.json')).write_text(json.dumps(errors,ensure_ascii=False),'utf8')
        if errors:print(errors[:5])


if __name__=='__main__':
    main()
