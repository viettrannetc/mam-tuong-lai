"""Capture Mầm in reading order, before showing any hints or answer panels.

Usage: python content/qa_first_read.py OUTPUT_DIR
The browser opens each expandable lesson, without marking it read. Keep worked
examples in a separate file. Only independently verified stems may be reused.
"""
import argparse
from collections import Counter
from functools import partial
import json
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
from qa_exam_reading import LocalServer, Quiet, ROOT

WALK = r'''async grade=>{
 const [a,c,en,r,intro]=await Promise.all(['all-grades-data','course-data','english-data','reasoning','learning-data'].map(f=>import('./'+f+'.js')));
 const items=Object.entries({...a.allGrades.units,...c.course.units,...r.REASONING_RICH_ALL,...en.englishCourse.units}).filter(([id,u])=>(u.grade??(id.startsWith('LOG')?Number(id.split('-')[1]):4))===grade);
 const rows=[], held=[], $=(s,e=document)=>e.querySelector(s), all=(s,e=document)=>[...e.querySelectorAll(s)], txt=e=>e?.innerText?.trim().normalize('NFC')||'';
 const check=(test,msg)=>{if(!test)throw Error(location.hash+' '+msg)};
 const open=e=>{check(e,'missing accordion');if(!e.open)$('summary',e).click();check(e.open,'closed')};
 async function go(path){
   if(location.hash!=='#'+path){const done=new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}));location.hash=path;await done;}
   check($('#main')&&Number($('#grade-select').value)===grade, 'wrong grade '+grade);
 }
 let key,title,seq,previous;
 function start(id,heading){key=id;title=heading;seq=0;previous='';check(title,'no title '+key)}
 function write(part,body,context=''){
   check(body, 'empty '+key+' '+part);
   rows.push({grade,key,seq:seq++,route:location.hash.slice(1),title,part,context,body});previous=body;
 }
 function add(part,e,context=''){
   check(e?.getClientRects().length,'hidden '+key+' '+part);
   check(!e.closest('.course-worked,[hidden],[data-reading-pane],.worked,.explain-box,.answer,.hints'),'answer leakage');
   write(part,txt(e),context);
 }
 function prose(part,root){
   const paras=all('p,li',root);if(!paras.length)return add(part,root);
   paras.forEach((el,i)=>add(part,el,i?previous:''));
 }
 function withhold(e){
   if(!e)return;
   const text=txt(e), paragraphs=text.split(/\n+/u).map(x=>x.trim()).filter(Boolean);
   const first=paragraphs[0]||'';
   const separated=/^Bước 1(?:\s|[.:])/u.test(paragraphs[1]||'') && /^Ví dụ/u.test(first)
     && !/(?:[⇒→]|đáp (?:số|án)|lời giải|kết luận|gợi ý|Bước \d|nên ta|vậy ta)/iu.test(first);
   // Standalone questions were reviewed separately from the numbered worked steps.
   // Remove parenthetical method labels before preparing the unsolved version.
   const standalone=paragraphs.length>1&&first.endsWith('?')&&!/(?:[⇒→]|đáp (?:số|án)|lời giải|kết luận|gợi ý|Bước \d|nên ta|vậy ta)/iu.test(first);
   const stem=(separated||standalone)&&!first.endsWith(':')?first.replace(/^Ví dụ(?: \d+)?(?: \([^:]*\))?:\s*/u,''):'';
   held.push({grade,key,title,route:location.hash.slice(1),text,paragraphs,stem,firstStep:stem?1:0});
 }
 async function picture(root){
   const img=$('img',root);let svg=$('svg',root);
   if(img?.src.endsWith('.svg')){
     const f=await fetch(img.src);check(f.ok,'image');svg=new DOMParser().parseFromString(await f.text(),'image/svg+xml').documentElement;
   }
   const labels=svg?all('text',svg).map(x=>x.textContent.trim()).filter(Boolean):[];
   const caption=img?.alt||svg?.getAttribute('aria-label')||$('title',svg||root)?.textContent;
   return [caption,...labels].filter(Boolean).join(' · ');
 }
 function starter(root){
   const button=$('[data-reading-start]',root);check(button,'no reader '+key);button.click();
   const pane=$('[data-reading-pane]',root);check(pane.getClientRects().length && $('[data-reading-back]',root).disabled,'first screen');
   write('start',txt(pane));button.click();
 }
 for(const [id,u] of items){
   const logic=id.startsWith('LOG'), isEn=id.startsWith('EN');
   const route=logic?`reasoning/${grade}/${id.split('-')[2]}`:isEn?`english-unit/${id}/theory`:`topic/${id}/theory`;
   await go(route);const heading=txt($('#main h1'));start(id,heading);
   const scene=$('[data-story]');check(scene?.dataset.story===id,'missing story');
   const opening=['[data-scene]','[data-goal]','[data-story-question]'].map(sel=>txt($(sel,scene)));
   check(opening.every(Boolean)&&$('#story-discovery',scene).hidden,'story before attempt');
   write('opening',opening.join('\n'));
   const more=$('[data-more-examples]');check(!more.open,'example already open');
   const next=$('[data-story-next]',scene),panel=$('#story-discovery',scene);
   const memory=JSON.stringify(localStorage),steps=[];
   check(!panel.childElementCount,'solution before a click');
   if(id==='LOG-6-3'){
     const input=$('[data-ticket-count]',scene),play=$('[data-ticket-play]',scene),out=$('[data-round]',scene);
     for(const total of [0,3,4,9,10,15,16]){
       input.value=String(total);input.dispatchEvent(new Event('input',{bubbles:true}));play.click();
       if(total<1||total>15){check(input.getAttribute('aria-invalid')==='true','invalid ticket count');continue;}
       const counts=all('.fair-row strong',out).map(e=>Number(txt(e)));
       check(counts.length===3&&counts.every(v=>v>=0&&v<=5)&&counts.reduce((x,y)=>x+y)===total,'lost marbles');
       check((Math.max(...counts)>=4)===!txt(out).includes('Chưa trúng'),'win mismatch');
     }
     input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));
   }else{
     const scratch=$('[data-think]',scene);scratch.click();const field=$('textarea',scene);
     check(field.getClientRects().length,'hidden draft');field.value='nháp';scratch.click();
   }
   for(let n=1;n<=3;n++){
     next.click();check(!panel.hidden&&all('.story-step',panel).length===n,'step count');
     const step=all('.story-step',panel).at(-1);steps.push(txt($('p',step)));
     check(steps.at(-1)&&!more.open,'lost story text');
     if($('.story-takeaway',panel))break;
   }
   const takeaway=txt($('.story-takeaway p',panel));check(steps.length>=2&&takeaway,'missing takeaway');
   if(id==='LOG-6-3'){
     for(const [i,b] of all('[data-final-ball]',panel).entries()){
       b.click();const counts=all('[data-last-draw] strong',panel).map(e=>Number(txt(e)));
       check(counts.length===3&&counts.every((n,j)=>n===(i===j?4:3)),'wrong last colour');
     }
   }
   const intro=opening.join('\n');
   for(const [i,body] of steps.entries())write('discovery',body,[intro,...steps.slice(0,i)].join('\n'));
   write('storyTakeaway',takeaway,[intro,...steps].join('\n'));
   next.click();check(panel.hidden&&!panel.childElementCount&&memory===JSON.stringify(localStorage),'reset or progress');
   open(more);
   add('core',$('.pilot-core-idea p'));
   const guide=$('[data-guide]');check(guide?.dataset.guide===id,'missing illustration');
   const visual=await picture(guide);write('picture',visual,previous);
   add('caption',$('.pilot-image-why p',guide),visual);
   const q=$('.figure-check > p',guide);
   if(q){
     const self=q.parentElement;
     check(!$('details',self).open,'revealed');
     const own=$(':scope > svg,:scope > img',self);
     // A different exercise must not inherit the example's solved state.
     const same=/trong hình|trên hình|hình trên|theo hình|sơ đồ|tia số|che hết chấm|hình vẽ|trên bảng|theo bảng|trong bảng|biểu đồ|nhìn hình|câu trên|ở trên|vừa xem|vừa đọc|ví dụ trên|hình này/iu.test(txt(q));
     const source=own?await picture(self):same?visual:'';
     add('check',q,source);
     for(const extra of all(':scope > p:not([hidden])',self).slice(1))add('check',extra,source);
     const colours=all('[data-marble]',self);
     if(colours.length){
       const total=$('[data-draw-total]',self);check(total.hidden,'total too soon');
       for(const b of colours){
         b.click();add('check',$('[data-draw-question]',self));
         check(!$('details',self).open,'draw answer');
       }
       add('check',$('[data-draw-why]',self));add('check',total);$('[data-draw-reset]',self).click();check(await picture(self)===source,'draw reset');
     }
     const move=$('[data-egg-move]',self);
     if(move){
       const follow=$('[data-egg-question]',self);
       check(follow.hidden,'follow-up already visible');
       for(const steps of [1,3,2]){
         if(steps!==1)add('check',q,await picture(self));
         for(let j=0;j<steps;j++){
           check(!move.disabled&&follow.hidden,'tray before move');move.click();
         }
         check(move.disabled&&!follow.hidden&&!$('details',self).open,'tray');
         add('check',follow);
         write('picture',await picture(self),txt(follow));
         $('[data-egg-reset]',self).click();
         $('[data-egg-next]',self).click();
       }
       check(await picture(self)===source,'tray reset');
     }
   }
   const cards=$('.card-practice',guide);
   if(cards){
     open(cards);
     // This activity switches from marbles to cards. Use the active heading
     // so that the earlier question is not asked again with every move.
     const lessonTitle=title;
     title=txt($('summary',cards));check(title.includes('thẻ'),'card activity heading');
     const firstPrompt=txt($('[data-card-prompt]',cards)), seen=new Set();
     do{
       const prompt=$('[data-card-prompt]',cards);
       check(!seen.has(txt(prompt))&&seen.size<12&&$('[data-card-end]',cards).hidden,'unexpected card state');
       seen.add(txt(prompt));add('check',prompt);
       const size=Number(txt(prompt).match(/^Có (\d+) thẻ/u)[1]),target=Number(txt(prompt).match(/tổng bằng (\d+)/u)[1]);
       const buttons=()=>all('.number-hand button:enabled',cards);
       check(buttons().length===size,'size');
       while(buttons().length){
         const [a,...rest]=buttons(), b=rest.find(el=>+el.textContent + +a.textContent===target);
         a.click();(b||$('[data-single]',cards)).click();check(buttons().length<=rest.length && a.disabled,'place');
       }
       const take=$('[data-card-end]',cards), panel=$('details',take);
       check(!take.hidden && panel.hidden,'premature explanation');
       while(panel.hidden){
         const b=$('[data-take-card]',take);check(b,'no row');
         add('check',$('[data-take-prompt]',take));b.click();
       }
       check(!panel.open,'answer shown');add('check',$('[data-take-prompt]',take));
       const extra=all('[data-take-card]',take);
       if(extra.length){
         extra.at(-1).click();check(!panel.open,'premature pair');add('check',$('[data-take-prompt]',take));
       }else add('check',$('[data-no-pair]',take));
       $('[data-card-next]',cards).click();
     }while(txt($('[data-card-prompt]',cards))!==firstPrompt);
     check(seen.size===6,'card sets');$('summary',cards).click();title=lessonTitle;
   }
   for(const cmp of all('.claim-example',guide)){
     check(!cmp.open,'comparison revealed');add('counterexample',$('summary',cmp));
   }
   for(const app of all('.pilot-apply-card',document)){
     const parts=all('li',app);check(parts.length,'no links');parts.forEach((p,i)=>add('application',p,i?previous:''));
   }
   const lessons=all('details.lesson-accordion');check(lessons.length===u.lessons.length,'lesson count');
   for(const [i,l] of lessons.entries()){
     open(l);start(id+'-'+i,txt($('summary h3',l)));const box=$('.lesson-accordion-body',l);
     starter(box);
     const concept=$('.lesson-body-block > .math-sketch[data-sketch=card-pairs]',box);
     if(concept){
       write('picture',await picture(concept),txt($('summary p',l)));
       add('check',$('figcaption',concept),previous);
     }
     prose('lesson',$('.theory-prose',box));
     withhold($('.course-worked',box));
     prose('pitfall',$('.theory-trap',box));$('summary',l).click();
   }
   for(const s of u.skills||[]){
     const card=document.getElementById(s.id);open(card);start(s.id,s.title);prose('skill',$('.theory-prose',card));
     const sketch=$(':scope > .math-sketch',card);if(sketch)write('picture',await picture(sketch),previous);
     await go(`topic/${id}/practice/${s.id}`);const exercise=document.getElementById(s.id);open(exercise);
     check($('[data-show-criteria]',exercise).nextElementSibling.hidden,'criteria visible');starter(exercise);
     prose('exercise',$('.theory-prose',exercise));await go(route);
   }
   if(u.workshop){const workshop=$('section.year-theory');start(id+'-workshop',txt($('h2',workshop)));starter(workshop);add('workshop',$(':scope > p',workshop));}
   start(id+'-recap',heading);
   for(const e of all('.pilot-takeaway-list li'))add('takeaway',e);
   if(isEn)check(all('details.method-accordion').length===([5,6].includes(grade)?3:1),'English methods missing');
   for(const [i,method] of all('details.method-accordion').entries()){
     open(method);start(id+'-method-'+i,txt($('summary h3',method)));
     if(isEn&&u.readingMethod){
       check(title===u.readingMethod.title&&txt($('.course-worked p',method))===u.readingMethod.example,'wrong English method');
     }
     const parts=all('.method-block p, .method-block li, .method-limit',method);check(parts.length,'no steps');
     parts.forEach((e,j)=>add('strategy',e,j?previous:''));withhold($('.course-worked',method));
   }
   const life=$('.pilot-life-section')?.closest('details.story-more');if(life)open(life);
   start(id+'-life',heading);for(const e of all('.life-q-list li'))add('life',e);
 }
 if(grade===4){
   for(const l of intro.lessons){await go('lesson/'+l.id);const el=$('article.lesson-content');start(l.id,l.title);starter(el);
     for(const e of all('section p,section li',el)){if(e.closest('.worked'))withhold(e);else add('intro',e)}
   }
   await go('year-lesson');start('year-lesson',txt($('#main h1')));const el=$('article.year-theory');starter(el);
   for(const [i,e] of all('section',el).entries()){if(i===1)withhold(e);else prose('year',e)}
 }
 await go('methods');const keys=all('.course-method a[href^="#methods/"]').map(a=>a.hash.slice(9));check(keys.length,'method index');
 for(const id of keys.filter(k=>k.startsWith('LOG-')?Number(k.split('-')[1])===grade:grade===4)){
   await go('methods/'+id);const el=$('.course-method');start('method-'+id,txt($('h2',el)));
   add('method',$('p',el));for(const e of all('ol li',el))add('step',e,previous);withhold($('.course-worked',el));add('limit',$(':scope > p:last-child',el));
 }
 return {rows,held};
}'''

AI = r'''grade=>{
 const $=s=>document.querySelector(s), rows=[]; $(`[data-grade="${grade-1}"]`).click();
 for(let i=0;i<4;i++){
   $(`[data-lesson="${i}"]`).click();const title=$('#lesson-title').innerText.trim(), key=`AI-${grade}-${i}`;
   if(!$('#lesson').open||!$('#explanation').hidden)throw Error('answer exposed '+key);
   const lines=[$('#child-panel > p'),...document.querySelectorAll('#child-panel ol li'),$('.self-check > p')];
   lines.forEach((e,seq)=>{
     if(!e?.innerText.trim())throw Error('blank '+key);
     rows.push({grade,key,seq,route:'ai-journey.html',title,part:seq===lines.length-1?'selfCheck':'ai',context:seq?lines[seq-1].innerText.trim():'',body:e.innerText.trim()});
   });$('#lesson .close').click();
 }return rows;
}'''


def capture(folder, widths, grades):
    folder.mkdir(parents=True, exist_ok=True)
    server = LocalServer(('127.0.0.1', 0), partial(Quiet, directory=str(ROOT/'dist')))
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f'http://127.0.0.1:{server.server_port}/'
    errors = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for width in widths:
                context = browser.new_context(viewport={'width':width, 'height':912}, reduced_motion='reduce')
                page, ai = context.new_page(), context.new_page()
                for tab, path in [(page,''),(ai,'ai-journey.html')]:
                    tab.on('console', lambda m: errors.append(m.text) if m.type=='error' else None)
                    tab.on('pageerror', lambda e: errors.append(str(e)))
                    tab.on('response', lambda r: errors.append([r.status,r.url]) if r.status>=400 else None)
                    tab.on('requestfailed', lambda r: errors.append([r.url,r.failure]))
                    tab.goto(base+path,wait_until='networkidle')
                totals = Counter()
                for grade in grades:
                    snap = page.evaluate(WALK, grade)
                    rows = snap['rows'] + ai.evaluate(AI, grade)
                    totals.update(r['part'] for r in rows)
                    assert len({(r['key'],r['seq']) for r in rows})==len(rows)
                    for kind, value in [('pages',rows),('held',snap['held'])]:
                        dest=folder/f'{kind}-{width}-{grade:02}.json'
                        dest.write_text(json.dumps(value,ensure_ascii=False,indent=1),'utf8')
                    print(width,grade,len(rows),len(snap['held']),flush=True)
                print(width,totals,flush=True)
                if len(grades)==12:
                    assert totals['core']==totals['caption']==totals['opening']==283 and totals['picture']>=283
                    assert totals['storyTakeaway']==283 and 566 <= totals['discovery'] <= 849
                    assert totals['method']==55 and totals['selfCheck']==48
                page.wait_for_load_state('networkidle')
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join()
        (folder/'browser-errors.json').write_text(json.dumps(errors,ensure_ascii=False),'utf8')
    assert not errors,errors[:5]


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('folder',type=Path)
    parser.add_argument('--grades',type=int,nargs='+',default=list(range(1,13)))
    parser.add_argument('--widths',type=int,nargs='+',default=[390,1280])
    opts=parser.parse_args()
    capture(opts.folder,opts.widths,opts.grades)
