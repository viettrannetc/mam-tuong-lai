"""Verify the exam catalogue, questions, review text and scoring controls in Chromium."""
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


READ = r'''async () => {
    const modules = await Promise.all(['school-exams-5to6','school-exams-9to10','school-exams-g6-term','school-exams-uni','olympia-arena','intl-exams','question-reading'].map(n=>import('./'+n+'.js')));
    const [p5,p9,p6,u,o,intl,reader]=modules;const all=[...p5.OFFICIAL_PAPERS_56,...p9.OFFICIAL_PAPERS_910,...p6.G6_TERM_PAPERS,...u.OFFICIAL_PAPERS_UNI,...o.OLYMPIA_PACKS];
    const $=selector=>document.querySelector(selector);const normalize=s=>s.replace(/\s+/g,' ').trim();const issues=[];let attempts=0,reviews=0,essays=0,split=0;
    async function submit(){
      const changed=new Promise(ok=>window.addEventListener('hashchange',ok,{once:true}));
      $('#course-form').requestSubmit();$('#course-confirm-submit')?.click();await changed;
      const cards=[...document.querySelectorAll('.result-card')];if(!cards.length||$('.explain-box[open]'))throw Error('invalid review '+location.hash);
      for(const card of cards){
       card.querySelector('.explain-box summary').click();
       const toggle=card.querySelector('[data-review-toggle]');
       if(toggle){
         const parts=[...card.querySelector('[data-review-steps]').children];
         if(parts.filter(x=>x.checkVisibility()).length!==1)throw Error('review reveals more than one step');
         toggle.click();if(!parts.every(x=>x.checkVisibility()))throw Error('incomplete solution');
       }
      }
      return cards;
    }
    async function start(route) {
      const changed=new Promise(ok=>window.addEventListener('hashchange',ok,{once:true}));location.hash=route;await changed;
      const bt=$('[data-start]'); if(!bt)throw Error(route+' '+$('#main').innerText.slice(0,200));bt.click();if(!$('#course-form'))throw Error('No form '+route);
    }
    const discovered=new Set();
    for (const route of ['exit/5','exit/9','term-exams/6','exit/12','olympia']) {
     const changed=new Promise(ok=>window.addEventListener('hashchange',ok,{once:true}));location.hash=route;await changed;
     function scan(){ const links=[...document.querySelectorAll('a[href^="#school-exam/"]')];
      if(!links.length)throw Error('Missing archive links: '+route);
      for(const l of links){const paper=all.find(p=>l.hash==='#school-exam/'+p.id);if(!paper||!l.textContent.trim())throw Error('Missing paper '+l.hash);
       if(route!=='olympia'&&!l.textContent.includes(reader.paperBreakdown(paper)))throw Error(route+' '+l.textContent);discovered.add(paper.id);}
      if(document.documentElement.scrollWidth>innerWidth+2)issues.push([route,document.documentElement.scrollWidth]);
     }scan();
     const selector='.school-hub-section [role=tab]'; const count=document.querySelectorAll(selector).length;
     for(let i=0;i<count;i++){document.querySelectorAll(selector)[i].click();scan()}
    }
    if(discovered.size!==all.length)throw Error('Missing archived papers in navigation: '+all.filter(p=>!discovered.has(p.id)).map(p=>p.id).join(','));
    for(const paper of all){await start('school-exam/'+paper.id);
      for(const [i,q] of paper.items.entries()){
       if(i)$('[data-question="'+i+'"]').click();const body=$('.course-prompt'),source=$('.question-source');const {text}=reader.promptParts({...q,schoolExam:true});if(!body||normalize(body.textContent)!==normalize(text)||!source||!q.prompt.includes(source.textContent)||!$('#course-form')||!!$('.essay-box')!==!!q.selfCheck||$('.explain-body'))throw Error(q.id+' '+body?.innerText.slice(0,100));
       if(body.scrollWidth>body.clientWidth+2||document.documentElement.scrollWidth>innerWidth+2)issues.push([q.id,body.scrollWidth,body.clientWidth,document.documentElement.scrollWidth]);attempts++;
      }
      const cards=await submit();if(cards.length!==paper.items.length)throw Error(paper.id+' cards '+cards.length);
      for(const [i,card] of cards.entries()){
       const q=paper.items[i],worked=card.querySelector('.explain-steps .theory-prose');
       const prose=x=>normalize(x).replaceAll(' ','').replace(/[•–-]/g,'');
       if(!worked||!worked.checkVisibility()||!prose(worked.innerText).includes(prose(reader.solutionText(q))))throw Error(q.id+' lost steps '+worked?.innerText.slice(0,110)+' :: '+q.solution.slice(0,110));
       if(q.selfCheck){essays++;if(card.querySelectorAll('[data-rubric-check]').length!==q.rubric.length)throw Error('rubric '+q.id)}
       else if(reader.reviewFields(q,[]).length){split++;if(card.querySelectorAll('.review-fields li').length!==reader.reviewFields(q,[]).length)throw Error('parts '+q.id)}
       if(worked.scrollWidth>worked.clientWidth+2||document.documentElement.scrollWidth>innerWidth+2)issues.push(['result',q.id,worked.scrollWidth,worked.clientWidth,document.documentElement.scrollWidth]);reviews++;
      }
    }
    // Test both reading modes without opening a hint or exposing worked numbers during a paper.
    await start('math-bank-exam/5/advanced/31');
    $('[data-question="2"]').click();
    if(!$('#course-form .exam-scene')||$('#course-form [data-review-steps]')||$('#course-form [data-review-next]'))throw Error('missing intro or early steps');
    const digit=(await submit())[2],steps=digit.querySelector('[data-review-steps]');
    const original=normalize(steps.innerText),toggle=digit.querySelector('[data-review-toggle]'),next=digit.querySelector('[data-review-next]');
    if(!toggle||!next||!next.hidden)throw Error('missing review mode');
    toggle.click();
    const visible=()=>[...steps.children].filter(el=>el.checkVisibility()).length;
    if(visible()!==1)throw Error('review first step');
    for(let i=2;i<=steps.children.length;i++){
      if(next.hidden)throw Error('too few review steps');next.click();
      if(visible()!==i)throw Error('step count');
    }
    if(normalize(steps.innerText)!==original||!next.hidden)throw Error('partial review');
    toggle.click();toggle.click();if(normalize(steps.innerText)!==original)throw Error('all steps');
    let international=0;
    for(const pack of intl.examPacks){
      await start('intl-test/'+pack.id);
      const cards=await submit(); if(cards.length!==pack.items.length)throw Error(pack.id+' number of questions');
      for(const [i,card] of cards.entries()){
       const q=pack.items[i],worked=card.querySelector('.explain-steps .theory-prose');
       if(!worked?.innerText.trim()||q.listeningOnly&&!card.querySelector('[data-speak-text]'))throw Error(q.id+' instructions');
       if(worked.scrollWidth>worked.clientWidth+2||document.documentElement.scrollWidth>innerWidth+2)issues.push(['intl',q.id]);international++;
      }
    }
    let courses=0,generated=0;
    for(let g=1;g<=12;g++){
     for(const sub of ['math','english']){const uid=(sub==='math'?(g===4?'M01':'G'+String(g).padStart(2,'0')+'T01'):'EN'+String(g).padStart(2,'0')+'T01');
      for(const path of [sub+'-bank-exam/'+g+'/basic/1','quick-check/'+uid+'/1']){
       await start(path);const q=$('.course-prompt'); if(!q||!q.textContent.trim()||!$('.question-instruction'))throw Error(path+' blank');courses++;
       const cards=await submit();for (const card of cards){
        const worked=card.querySelector('.explain-steps .theory-prose');
        if(!worked?.innerText.trim())throw Error('no solution '+path);
        if(worked.scrollWidth>worked.clientWidth+2||document.documentElement.scrollWidth>innerWidth+2)issues.push([path,worked.innerText.slice(0,44),document.documentElement.scrollWidth]);generated++;
       }
      }
     }
    }
    await start('solve/G01T02-C1');if(!$('.course-prompt').textContent.includes('<, >')||!$('[data-option-val="<"]'))throw Error('comparison');
    for(const [id,clip] of [['EN03T03-R2','between'],['EN01T01-C1','green'],['EN01T01-N1','a yellow book'],['EN03T01-C1','Listen! Mia is singing a song.']]){
     await start('solve/'+id);
     if($('#course-form [data-speak]')||$('#course-form [data-speak-text]'))throw Error('early answer playback '+id);
     await submit();
     if($('.explain-transcript [data-speak-text]')?.dataset.speakText!==clip)throw Error('missing review pronunciation '+id);
    }
    await start('solve/EN01T02-C1');if(!$('[data-speak]'))throw Error('printed vocabulary audio missing');
    await start('solve/EN01T01-V1');if(!$('[data-speak]'))throw Error('missing listen button');
    await submit();if(!$('.explain-transcript [data-speak-text]')||!$('.explain-transcript p').innerText)throw Error('replay button');
    await start('solve/G01T02-V1');const fields=[...document.querySelectorAll('#course-form input:not([type=hidden])')];
    if(fields.length!==3)throw Error('fields '+fields.length);fields[0].value='0';fields[0].dispatchEvent(new Event('input',{bubbles:true}));fields[1].value='88';fields[1].dispatchEvent(new Event('input',{bubbles:true}));
    await submit();const comparison=$('.review-fields').innerText;if(!['Khớp','Xem lại','Chưa trả lời'].every(txt=>comparison.includes(txt)))throw Error(comparison);

    await start('school-exam/UNI-THPT-2025');$('[data-question="12"]').click(); if(!$('.question-instruction').textContent.includes('Đ là đúng'))throw Error('TF instruction');
    return {attempts,reviews,international,generated,essays,split,courses,papers:all.length,listed:discovered.size,overflow:issues};
   }'''


def inspect_review(page, base, output, width):
    page.goto(base, wait_until='networkidle')
    data = page.evaluate(READ)
    assert data['attempts'] == data['reviews'] >= 858, data
    assert data['listed'] == data['papers'] >= 100, data
    assert data['essays'] >= 134 and data['international'] >= 60, data
    assert data['courses'] == 48 and data['split'] >= 4, data
    page.locator('.year-question').screenshot(path=output / f'question-{width}.png')
    page.goto(base + '#school-exam/UNI-KA-2008')
    page.locator('[data-start]').click()
    page.locator('textarea').first.fill('Nháp kiểm tra')
    page.locator('button[type="submit"]').click()
    page.locator('#course-confirm-submit').click()
    page.wait_for_selector('.result-card.is-essay')
    assert page.locator('.result-card.is-essay details[open]').count() == 0
    page.locator('.result-card.is-essay summary').first.click()
    assert page.locator('.result-card.is-essay .rubric-box').first.is_visible()
    assert page.locator('.result-card.is-essay .explain-body').filter(has_text='I + J và J − I').count() == 1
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
                print(width, report[width], flush=True)
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join()
        (output/'exam-qa.json').write_text(json.dumps(dict(results=report, errors=errors), ensure_ascii=False), 'utf8')
    assert not errors, errors[:5]
    assert not any(r['overflow'] for r in report.values()), report


if __name__ == '__main__':
    main()
