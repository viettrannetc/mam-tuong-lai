"""Check actual overview text, SVG labels, zoom and explanations in two clean profiles."""
import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class LocalServer(ThreadingHTTPServer):
    request_queue_size = 128


READ = r'''async ({grade,reader})=>{
 const [c,a,e,r]=await Promise.all(['course-data','all-grades-data','english-data','reasoning'].map(k=>import('./'+k+'.js')));
 const entries=Object.entries({...c.course.units,...a.allGrades.units,...e.englishCourse.units,...r.REASONING_RICH_ALL});
 const rows=[];
 for(const [id,u] of entries){
  const logic=id.startsWith('LOG');if((logic?Number(id.split('-')[1]):u.grade||4)!==grade)continue;
  const route=logic?`reasoning/${grade}/${id.split('-')[2]}`:id.startsWith('EN')?`english-unit/${id}/theory`:`topic/${id}/theory`;
  if(location.hash!=='#'+route){const changed=new Promise(ok=>window.addEventListener('hashchange',ok,{once:true}));location.hash=route;await changed;}
  const fail=msg=>{throw Error(id+' '+msg)}, guide=document.querySelector('[data-guide]');
  if(guide?.dataset.guide!==id)fail('wrong overview');
  const more=guide.closest('[data-more-examples]');if(!more||more.open)fail('examples must start closed');more.open=true;
  const get=s=>guide.querySelector(s), text=s=>get(s).innerText.trim();
  const snapshot=JSON.stringify(localStorage), zoom=get('.figure-zoom');
  const img=get('img');if(img) await img.decode();
  const svg=logic?get('svg').outerHTML:await (await fetch(img.src)).text();
  const core=document.querySelector('.pilot-core-idea p').innerText.trim(),why=text('.pilot-image-why p');
  const ask=[...guide.querySelectorAll('.figure-check > p')].map(p=>p.innerText.trim()).join(' '), details=get('.figure-check details');
  const checkArt=get('.figure-check > svg');
  if(['G01T03','G01T04','G01T07','LOG-6-3'].includes(id)){
   if(!checkArt||checkArt.getBoundingClientRect().width>checkArt.parentNode.clientWidth)fail('missing or clipped question picture');
   const count=checkArt.querySelectorAll('circle,ellipse').length;
   if(count!==({G01T03:9,G01T04:10,G01T07:15,'LOG-6-3':8})[id])fail('wrong number of objects');
   if(id==='G01T07'&&checkArt.querySelectorAll('[stroke-dasharray]').length!==1)fail('tray missing');
  }
  const artCounts={G02T05:['circle',20],G03T07:['circle',12],M19:['rect',12],G05T08:['rect',50],'LOG-6-1':['rect',4],G07T13:['rect',5],G10T13:['rect',6]};
  if(artCounts[id]){
   const [shape,count]=artCounts[id];
   if(!checkArt||checkArt.querySelectorAll(shape).length!==count||checkArt.getBoundingClientRect().width>checkArt.parentNode.clientWidth)fail('bad check drawing');
  }
  if(id==='G01T07'){
   const move=get('[data-egg-move]'),reset=get('[data-egg-reset]'),initial=checkArt.outerHTML;
   const follow=get('[data-egg-question]');
   if(!move||move.disabled||!reset.disabled||details.open||!follow||follow.checkVisibility())fail('bad tray at start');
   for(let i=0;i<2;i++){
    move.focus();move.click();move.click();
    const full=get('.figure-check > svg');
    if(full.querySelectorAll('ellipse').length!==14||full.querySelector('[stroke-dasharray]')||full.querySelectorAll('ellipse[fill="#ffcf60"]').length!==5)fail('egg count');
    if(!follow.checkVisibility()||!follow.innerText.includes('còn mấy quả')||!move.disabled||reset.disabled||!full.getAttribute('aria-label').includes('bàn có 4 quả')||details.open||document.activeElement!==reset)fail('tray full');
    reset.click();
    if(follow.checkVisibility()||get('.figure-check > svg').outerHTML!==initial||move.disabled||!reset.disabled||details.open||document.activeElement!==move)fail('tray reset');
   }
   const next=get('[data-egg-next]');
   for(const [inside,stock] of [[7,6],[8,4],[9,5]]){
    details.open=true;next.click();
    if(details.open||follow.checkVisibility()||!text('.figure-check > p').includes(`trong ${inside} ô`))fail('new tray');
    for(let m=0;m<=10-inside;m++){
     const current=get('.figure-check > svg'),full=inside+m===10;
     if(current.querySelectorAll('ellipse').length!==10+stock-m||current.querySelectorAll('[stroke-dasharray]').length!==10-inside-m||move.disabled!==full||follow.checkVisibility()!==full)fail('tray transition');
     if(!full)move.click();
    }
    if(!follow.innerText.includes(`chuyển ${10-inside} quả`)||!details.querySelector('p').textContent.includes(`${stock} − ${10-inside} = ${stock-10+inside}`))fail('wrong tray question or answer');
    reset.click();
   }
   if(get('.figure-check > svg').outerHTML!==initial)fail('tray cycle');
  }
  if(id==='LOG-6-3'){
   const colours=[...guide.querySelectorAll('[data-marble]')];
   if(reader==='Nam')colours.reverse();
   const total=get('[data-draw-total]'),resetDraw=get('[data-draw-reset]');
   if(!total.hidden||!resetDraw.disabled||colours.length!==2)fail('draw initial');
   for(const [i,b] of [colours[0],colours[0],colours[1]].entries()){
    b.click();const current=get('.figure-check > svg');
    if(current.querySelectorAll('circle:not([fill=none])').length!==7||current.querySelectorAll('circle[stroke-dasharray]').length!==1)fail('double draw');
    if(!text('[data-draw-question]').includes(`1 viên ${b.dataset.marble}`)||total.hidden!==(i<2)||get('[data-draw-why]').hidden!==total.hidden||details.open)fail('draw question');
   }
   resetDraw.click();
   if(!total.hidden||!get('[data-draw-why]').hidden||text('[data-draw-question]')||get('.figure-check > svg').outerHTML!==checkArt.outerHTML)fail('draw reset');
   const box=get('.card-practice'), hand=get('.number-hand'), single=get('[data-single]');
   const end=get('[data-card-end]'), explain=end.querySelector('details');
   const buttons=()=>[...hand.querySelectorAll('button:enabled')];
   box.querySelector('summary').click();
   for(const [size,target,lines] of [[6,6,4],[9,8,6],[8,8,5],[8,9,4],[5,15,5],[7,5,5]]){
    if(buttons().length!==size||!end.hidden||explain.open||!single.disabled)fail('fresh card set');
    const one=buttons().at(-1);one.click();one.click();if(!single.disabled)fail('deselect');
    one.click();buttons().at(-2).click();if(buttons().length!==size)fail('incorrect pair accepted');
    if(target!==15){single.click();if(buttons().length!==size)fail('incorrect single accepted');}
    get('[data-clear]').click();
    for(const n of [target,target/2].filter(n=>Number.isInteger(n)&&n<=size)){
     const chosen=buttons().find(b=>+b.textContent===n);chosen.click();
     if(!text('.card-message').includes(n===target?'Không có thẻ 0':`chỉ có một thẻ ${n}`))fail('missing explanation for singleton');
     chosen.click();
    }
    let left=size;
    while(left){
     const a=buttons()[reader==='Mai'?0:left-1],b=buttons().find(v=>v!==a&&+v.textContent + +a.textContent===target);
     a.click();if(b)b.click();else single.click();left-=b?2:1;
     if(buttons().length!==left||end.hidden!==!!left||explain.open)fail('lost card or leaked answer');
    }
    if(get('.card-rows').children.length!==lines)fail('wrong number of groups');
    const chips=selector=>[...get(selector).children].map(n=>+n.textContent);
    const choices=()=>[...end.querySelectorAll('[data-take-card]')];
    const state=step=>{
     const held=chips('[data-in-hand]'),rest=chips('[data-on-table]');
     if(held.length!==step||rest.length!==size-step||new Set(held.concat(rest)).size!==size||held.concat(rest).some(n=>n<1||n>size))fail('card conservation');
     if(held.some((x,i)=>held.slice(i+1).includes(target-x))!==(step>lines))fail('wrong step for pair');
     if(explain.hidden!==(step<lines)||explain.open||get('[data-take-again]').disabled!==(step===0))fail('card disclosure');
     if(document.documentElement.scrollWidth>innerWidth+2)fail('card overflow');
     const buttons=choices();
     if(!buttons.length&&step<lines||buttons.some(b=>b.getBoundingClientRect().height<44||!rest.includes(+b.dataset.takeCard)))fail('invalid take action');
     if(buttons.length&&document.activeElement!==buttons[0])fail('take card focus');
     if(step===lines&&buttons.length!==size-lines||step>lines&&buttons.length)fail('extra take action');
    };
    const take=()=>{
     state(0);
     for(let k=1;k<=lines;k++){
      const btns=choices(),btn=reader==='Mai'?btns[0]:btns.at(-1);
      if(![1,2].includes(btns.length)||btns.length===2&&+btns[0].dataset.takeCard + +btns[1].dataset.takeCard!==target)fail('choices outside row');
      btn.click();btn.click();state(k);
      if(!chips('[data-in-hand]').includes(+btn.dataset.takeCard))fail('wrong card transferred');
     }
     if(get('[data-no-pair]').hidden!==(size>lines))fail('impossible set');
     explain.querySelector('summary').click();
     if(!explain.innerText.includes(`Có ${lines} hàng`)||!explain.innerText.includes(lines===size?'Hết thẻ':`Với ${lines+1} thẻ`))fail('incorrect guarantee');
    };
    take();
    for(let k=0;k<size-lines;k++){
     if(k){get('[data-take-again]').click();take();}
     const b=choices()[k],n=+b.dataset.takeCard;b.click();state(lines+1);
     if(get('[data-in-hand]').querySelectorAll('.paired').length||get('.new-card').textContent!==String(n)||!text('[data-take-prompt]').includes(`ghép thẻ ${n} với thẻ nào`))fail('answer before attempt');
     explain.querySelector('summary').click();await new Promise(done=>setTimeout(done,0));
     if(get('[data-in-hand]').querySelectorAll('.paired').length!==2||!explain.innerText.includes(`${n} + ${target-n} = ${target}`))fail('pair not explained');
    }
    get('[data-take-again]').click();state(0);
    get('[data-card-next]').click();
   }
   box.querySelector('summary').click();
  }
  if(!core||!why||!ask||details.open||details.querySelector('p').checkVisibility())fail('question or disclosure '+JSON.stringify({core,why,ask,html:details.outerHTML}));
  const reveal=()=>{details.querySelector('summary').click();if(!details.open)fail('cannot open');return text('.figure-check details p')};
  let reply=reader==='Nam'?reveal():'';
  zoom.focus();zoom.click();const popup=document.querySelector('dialog.guide-dialog[open]');
  if(!popup?.open||popup.querySelector('p').innerText.trim()!==why)fail('zoom');
  const pane=popup.querySelector('.figure-pan');if(pane.querySelector('img'))await pane.querySelector('img').decode();
  pane.scrollLeft=pane.scrollWidth;pane.scrollTop=pane.scrollHeight;
  if(pane.scrollLeft+pane.clientWidth<pane.scrollWidth-2)fail('pan');
  popup.querySelector('button').click();if(popup.open)fail('close');
  if(!reply)reply=reveal();
  const comparisons=[...guide.querySelectorAll('.claim-example')].map(d=>{d.querySelector('summary').click();return d.innerText});
  if(id==='LOG-6-1'&&(comparisons.length!==4||!comparisons[3].includes('8 cm²')))fail('unexplained comparison');
  const over=Math.max(document.documentElement.scrollWidth-innerWidth,...[...guide.querySelectorAll('p,summary,h3')].map(el=>el.scrollWidth-el.clientWidth));
  if(!reply||snapshot!==JSON.stringify(localStorage))fail('answer or progress');
  const div=document.createElement('div');div.style='position:fixed;left:-9999px;top:0;visibility:hidden';document.body.append(div);div.innerHTML=svg;
  const picture=div.querySelector('svg'),{width,height}=picture.viewBox.baseVal;picture.style=`width:${width}px;height:${height}px`;
  const labels=[],issues=[];const t=Array.from(picture.querySelectorAll('text'));
  for(const el of t){
   const base=picture.getBoundingClientRect(),box=el.getBoundingClientRect(),b={x:box.left-base.left,y:box.top-base.top,width:box.width,height:box.height},label=el.textContent.trim();if(!label)continue;
   if(b.x< -1||b.x+b.width>width+1||b.y< -1||b.y+b.height>height+1)issues.push(['edge',label,Math.round(b.x+b.width)]);
   for(const p of labels){if(Math.min(p.r,b.x+b.width)-Math.max(p.x,b.x)>3&&Math.min(p.bottom,b.y+b.height)-Math.max(p.y,b.y)>5)issues.push(['overlap',p.label,label])}
   labels.push({label,x:b.x,y:b.y,r:b.x+b.width,bottom:b.y+b.height});
  }
  div.remove();if(!labels.length)fail('no labels');
  rows.push({id,route,core,why,ask,reply,comparisons,labels:labels.map(l=>l.label),issues,over});
 }
 return rows;
}'''


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('out',type=Path)
    out=parser.parse_args().out
    out.mkdir(parents=True,exist_ok=True)
    server=LocalServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT/'dist')))
    thread=Thread(target=server.serve_forever,daemon=True)
    thread.start()
    errors=[]
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch()
            results=[]
            for name,width in [('Mai',390),('Nam',1280)]:
                page=browser.new_page(viewport={'width':width,'height':900},reduced_motion='reduce')
                page.on('pageerror',lambda e:errors.append(str(e)))
                page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
                page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
                page.on('requestfailed',lambda r:errors.append(r.url))
                page.goto(f'http://127.0.0.1:{server.server_port}/',wait_until='networkidle')
                rows=[]
                for grade in range(1,13):
                    rows.extend(page.evaluate(READ,dict(reader=name,grade=grade)))
                    print(name,grade,len(rows),flush=True)
                page.goto(f'http://127.0.0.1:{server.server_port}/#reasoning/6/1')
                page.locator('[data-more-examples] > summary').click()
                page.locator('[data-guide="LOG-6-1"]').screenshot(path=out/f'{name}.png')
                page.locator('.figure-zoom').click()
                page.keyboard.press('Escape')
                page.wait_for_selector('.guide-dialog',state='detached')
                page.close()
                (out/f'{name}.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1),'utf8')
                assert len(rows)==len({r['id'] for r in rows})==283
                results.append(rows)
            browser.close()
        assert not errors,errors[:5]
        assert results[0]==results[1]
        bad=[(r['id'],r['over'],r['issues']) for r in results[0] if r['over']>2 or r['issues']]
        print('Geometry findings:',len(bad),bad[:3]);assert not bad
    finally:
        server.shutdown();server.server_close();thread.join()
        (out/'errors.json').write_text(json.dumps(errors,ensure_ascii=False),'utf8')


if __name__=='__main__':
    main()
