"""Check real question and feedback routes, including the hidden transfer item."""
import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class LocalServer(ThreadingHTTPServer):
    request_queue_size = 128


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


READ = r"""async () => {
 const [{questionPicture},{installReasoning},{allGrades},{course},{generateMathBankExam},{englishCourse}]=await Promise.all(['question-pictures','reasoning','all-grades-data','course-data','math-exam-gen','english-data'].map(k=>import('./'+k+'.js')));
 const {installSchoolExams}=await import('./school-exams-5to6.js');
 const {promptParts}=await import('./question-reading.js');
 const bank={...allGrades.questions,...course.questions,...englishCourse.questions};installReasoning(bank,{});
 const archive={};installSchoolExams(archive);for(const id of ['TDN23-B3A','TDN23-B3B'])bank[id]=archive[id];
 for(let n=1;n<=35;n++)for (const g of [4,5,6])for(const tier of ['basic','advanced','challenge','breakthrough'])generateMathBankExam(g,tier,n,bank);
 const $=s=>document.querySelector(s), check=(ok,msg)=>{if(!ok)throw Error(msg+' '+location.hash)};
 const go=async(path)=>{if(location.hash==='#'+path)return;const ready=new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}));location.hash=path;await ready;};
 const overflow=[];let forms=0,reviewed=0;const kinds=new Set();const grades=new Set();const samples=new Map();
 for(const q of Object.values(bank)){
  const html=questionPicture(q);if(!html&&q.id!=='EN06T06-R1')continue;
  const kind=!html?'audio-review':html.match(/data-sketch="([a-z-]+)"/)[1];kinds.add(kind);grades.add(q.grade||4);
  const key=q.reasoning||q.schoolExam?q.id:(q.mathBankExam?'exam-':'')+kind+q.prompt.replace(/[\d−.,]+/gu,'#');
  if(!samples.has(key))samples.set(key,q);
 }
 function measure(where){
  const sketch=$(where);check(sketch&&sketch.getClientRects().length,'missing figure '+where);
  const over=[sketch,...sketch.querySelectorAll('span,div,figcaption')].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2);
  const text=Array.from(sketch.querySelectorAll('svg text')).filter(el=>{let r=el.getBoundingClientRect(),p=el.ownerSVGElement.getBoundingClientRect();return r.left<p.left-1||r.right>p.right+1||r.top<p.top-1||r.bottom>p.bottom+1});
  if(over.length||text.length||document.documentElement.scrollWidth>innerWidth+2)overflow.push([location.hash,over.map(el=>el.innerText.slice(0,16)),text.map(t=>t.textContent),document.documentElement.scrollWidth]);
 }
 for(const q of samples.values()){
  const [,g,tier,n,slot]=q.id.split('-');
  await go(q.mathBankExam?`math-bank-exam/${g}/${tier}/${n}`:'solve/'+q.id);if(!$('[data-start]'))throw Error('cannot start '+q.id+' '+$('#main').innerText.slice(0,150));$('[data-start]').click();
  if(q.mathBankExam)$(`[data-question="${slot-1}"]`).click();
  check($('.course-prompt').innerText.replace(/\s+/g,' ')===promptParts(q).text.replace(/\s+/g,' '),'wrong prompt '+q.id);
  if(q.listeningOnly)check(!$('#course-form .math-sketch'),'audio leak');else measure('#course-form .math-sketch');forms++;
  if(q.id==='LOG-6-0-4'){
   check(document.querySelectorAll('#course-form .stamp').length===7,'incorrect preview');
   check(!$('#course-form .math-sketch').innerText.includes('16'),'answer before submit');
   const field=$('#course-form input:not([type=hidden])');field.value='15';field.dispatchEvent(new Event('input',{bubbles:true}));
  }
  const ready=new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}));$('#course-form').requestSubmit();$('#course-confirm-submit')?.click();await ready;
  check(!$('.explain-box[open]'),'spoiler');const card=document.querySelectorAll('.result-card')[q.mathBankExam?slot-1:0];card.querySelector('.explain-box summary').click();measure('.explain-box[open] .explain-steps .math-sketch');reviewed++;
  if(q.id==='LOG-6-0-4'){
   check($('.result-card.is-wrong')&&document.querySelectorAll('.explain-steps .stamp').length===16,'wrong correction');
   card.querySelector('[data-review-toggle]')?.click();
   check($('.explain-steps .theory-prose').innerText.includes('1 + 15 = 16'),'lost position');
  }
 }
 for(const [route,slot,value,valid,expected] of [
  ['math-bank-exam/5/advanced/31',2,'12',false,'12 × 9 = 108'],
  ['solve/G05T09-T1',0,'16',false,'64 cm²'],
  ['math-bank-exam/5/advanced/31',2,'45',true,'45 × 9 = 405'],
  ['solve/G02T06-V1',0,'4',false,'1 hành khách chưa có chỗ'],
  ['solve/G05T09-T1',0,'16 cm',false,'64 cm²'],
  ['solve/G05T09-T1',0,'8 kg',false,'đơn vị cm'],
  ['solve/G05T09-T1',0,'8 cm',true,'32 cm², đúng'],
  ['solve/G02T06-V1',0,'5 xe',true,'ít nhất 5 xe']
 ]){
  await go(route);$('[data-start]').click();if(slot)$(`[data-question="${slot}"]`).click();
  const input=$('#course-form input:not([type=hidden])');input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));
  check(!$('#course-form [data-answer-check]')&&!$('#course-form').innerText.includes(expected),'premature feedback');
  const ready=new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}));$('#course-form').requestSubmit();$('#course-confirm-submit')?.click();await ready;
  const card=document.querySelectorAll('.result-card')[slot],note=card.querySelector('[data-answer-check]');
  check(card.classList.contains(valid?'is-correct':'is-wrong')&&note&&!note.checkVisibility(),'incorrect review state '+route);
  card.querySelector('.explain-box summary').click();
  check(note.checkVisibility()&&note.innerText.includes(expected),'unexpected review '+note.innerText);
  check(note.scrollWidth<=note.clientWidth+2&&document.documentElement.scrollWidth<=innerWidth+2,'review overflow');
 }
 await go('reasoning/6/0');const section=$('[data-reading="LOG-6-0-1"]');section.closest('details').open=true;
 const next=section.querySelector('[data-reading-next]');section.querySelector('[data-reading-start]').click();
 check(!section.querySelector('.math-sketch').getClientRects().length,'spoiler in reader');
 let visible=false;while(!next.disabled){next.click();const fig=section.querySelector('.math-sketch');if(fig.getClientRects().length){check(section.querySelector('.reader-label').textContent.startsWith('Ví dụ'),'figure at wrong step');visible=true;}}
 check(visible,'missing reader figure');section.querySelector('[data-reading-start]').click();
 for(const [key,kind,part] of [['G01T05-2','turn','Ví dụ'],['G01T06-0','bundles','Ví dụ'],['G01T04-2','flow','Ví dụ'],['LOG-6-3-1','card-pairs','Cách hiểu'],['LOG-6-3-1','card-example','Ví dụ'],['skill-2-12','buttons','Cách làm']]){
  await go(key.startsWith('LOG')?'reasoning/6/3':`topic/${key.startsWith('skill')?'G02T04':key.slice(0,6)}/theory`);
  const selector=`[data-reading="${key}"]`, reader=$(selector);check(reader,'missing reader '+key);
  const host=reader.closest('details');host.open=true;
  if(kind==='card-pairs'){
   const original=host.querySelector('.lesson-body-block > [data-sketch=card-pairs]');
   check(original?.nextElementSibling.matches('.theory-prose'),'drawing must precede explanation');
   check(original.querySelector('svg').getAttribute('aria-label')==='Thẻ 8 đứng riêng vì không có thẻ 0. Thẻ 4 đứng riêng vì không có thẻ 4 thứ hai. Thẻ 1 ghép với thẻ 7. Thẻ 2 ghép với thẻ 6. Thẻ 3 ghép với thẻ 5','missing or duplicated card');
  }
  const art=reader.querySelector(`[data-sketch="${kind}"]`);check(art,'missing drawing '+key);
  reader.querySelector('[data-reading-start]').click();const advance=reader.querySelector('[data-reading-next]');
  let shown=false;
  for(;;){
   const label=reader.querySelector('.reader-label').textContent;
   const visible=!!art.getClientRects().length;
   check(visible===label.startsWith(part),`wrong art ${kind} at ${label}`);
   check([...host.querySelectorAll('.math-sketch')].every(fig=>reader.contains(fig)||!fig.getClientRects().length),'original still visible');
   if(visible&&!shown){measure(`${selector} [data-sketch="${kind}"]`);shown=true;}
   if(advance.disabled)break;
   advance.click();
  }
  check(shown,'no visible drawing '+key);reader.querySelector('[data-reading-start]').click();
 }
 check(kinds.has('notebooks')&&samples.has('TDN23-B3A')&&samples.has('TDN23-B3B'),'missing exam figures');
 for(const kind of ['ladder','chord','sequence','factories','packing','division','three-cards','boxes','flag','chairs','annulus','base-heights','trees','insert-zero'])check(kinds.has(kind),'missing '+kind);
 check(grades.size===12,'grade coverage');return {forms,reviewed,grades:[...grades].sort((a,b)=>a-b),kinds:[...kinds],overflow};
}"""


# Exercise native image decoding as well as SVG text layout. Deduplicate the
# actual data URI, since many different papers reuse an identical illustration.
GENERATED = r"""async () => {
 const {generateMathBankExam}=await import('./math-exam-gen.js');
 const unique=new Map();let uses=0;
 for (let g=1;g<=12;g++)for(const t of ['basic','advanced','challenge','breakthrough'])for(let n=1;n<=500;n++){
  const bank={};generateMathBankExam(g,t,n,bank);
  for(const q of Object.values(bank))if(q.image?.startsWith('data:image/svg+xml')){unique.set(q.image,q.id);uses++;}
 }
 const stage=document.createElement('div');stage.style.cssText='position:fixed;top:0;left:0;visibility:hidden;width:320px;height:200px';document.body.append(stage);
 const overflow=[];
 try{
  for(const [url,id] of unique){
   const img=new Image();img.src=url;await img.decode();if(!img.naturalWidth||!img.naturalHeight)throw Error('invalid '+id);
   const xml=new DOMParser().parseFromString(decodeURIComponent(url.slice(url.indexOf(',')+1)),'image/svg+xml');
   const svg=xml.documentElement;if(svg.localName!=='svg')throw Error('bad XML '+id);
   stage.replaceChildren(svg);const b=svg.getBoundingClientRect();
   for(const t of svg.querySelectorAll('text')){
    const r=t.getBoundingClientRect();
    if(r.left<b.left-1||r.right>b.right+1||r.top<b.top-1||r.bottom>b.bottom+1)overflow.push([id,t.textContent,[r.left-b.left,r.right-b.left,r.top-b.top,r.bottom-b.top].map(Math.round)]);
   }
  }
 }finally{stage.remove();}
 if(uses<1000)throw Error('missing SVG cases');
 return {uses,unique:unique.size,overflow};
}"""


def inspect_review(page, base, output, width):
    page.goto(base, wait_until='networkidle')
    data = page.evaluate(READ)
    if width == 1280:
        generated = page.evaluate(GENERATED)
        data['generated'] = {k: generated[k] for k in ('uses', 'unique')}
        data['overflow'].extend(generated['overflow'])
    page.evaluate("location.hash='solve/LOG-6-0-4'")
    page.locator('[data-start]').first.click()
    page.locator('.year-question').screenshot(path=output/f'stamps-{width}.png')
    page.locator('#course-form input:not([type=hidden])').first.fill('16')
    page.evaluate("document.querySelector('#course-form').requestSubmit();document.querySelector('#course-confirm-submit')?.click()")
    page.locator('.is-correct .explain-box summary').first.click()
    page.locator('.explain-steps').first.screenshot(path=output/f'worked-{width}.png')
    return data


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('out', type=Path)
    output = parser.parse_args().out
    output.mkdir(parents=True, exist_ok=True)
    server = LocalServer(('127.0.0.1', 0), partial(Quiet, directory=str(ROOT/'dist')))
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f'http://127.0.0.1:{server.server_port}/'
    errors, report = [], {}
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for width in (1280, 390):
                context = browser.new_context(viewport={'width':width, 'height':912}, reduced_motion='reduce')
                page = context.new_page()
                page.set_default_timeout(12000)
                page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('response', lambda r: errors.append([r.status, r.url]) if r.status >= 400 else None)
                page.on('requestfailed', lambda r: errors.append(r.url))
                page.on('dialog', lambda d: d.accept())
                report[width] = inspect_review(page, base, output, width)
                print(width, str(report[width])[:1050], flush=True)
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join()
        (output/'sketch-qa.json').write_text(json.dumps(dict(results=report, errors=errors), ensure_ascii=False), 'utf8')
    assert not errors, errors[:5]
    assert not any(r['overflow'] for r in report.values()), report


if __name__ == '__main__':
    main()
