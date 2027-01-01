"""Exercise the real application in isolated Chromium contexts on a temporary port."""
import functools
import http.server
import json
import threading
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--only', help='Comma-separated stage IDs for focused verification')
parser.add_argument('--base', help='Published app URL; omit for an isolated temporary local server')
parser.add_argument('--output', type=Path, help='Directory for the test report and screenshots')
args = parser.parse_args()
selected_ids = set(args.only.split(',')) if args.only else None
OUT = args.output or ROOT / 'content/adventure-qa'
OUT.mkdir(exist_ok=True)
cases = {**json.loads((ROOT / 'content/adventure-qa-cases.json').read_text(encoding='utf-8')), **json.loads((ROOT / 'content/adventure-world-cases.json').read_text(encoding='utf-8'))}
story = json.loads((ROOT / 'dist/adventure-story.js').read_text(encoding='utf-8').split(' = ', 1)[1].strip().removesuffix(';'))
missions = {5: ['ADV-G5-RAIN', 'ADV-G5-FAIR', 'ADV-G5-GARDEN'], 6: ['ADV-G6-LIBRARY', 'ADV-G6-STATION', 'ADV-G6-CITY']}
worlds = json.loads((ROOT / 'dist/adventure-worlds.js').read_text(encoding='utf-8').split(' = ',1)[1].strip().removesuffix(';'))
for g, chapters in worlds.items():
    missions[int(g)] = [m['id'] for m in chapters]
    for m in chapters:
        for stage in m['stages']: story[stage['id']] = stage
missions = dict(sorted(missions.items()))


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = None
if args.base:
    base = args.base.rstrip('/')
else:
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=str(ROOT / 'dist')))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f'http://127.0.0.1:{server.server_port}'
report = {'origin': base, 'scope': sorted(selected_ids) if selected_ids else 'all stages', 'viewports': [], 'errors': [], 'network_errors': [], 'screenshots': []}


def assert_ui(condition, message):
    if not condition:
        raise AssertionError(message)


def action(page, name, value=None):
    if name == 'set':
        key, raw = str(value).split(':')
        field = page.locator(f'[data-adv-field="{key}"]')
        if field.count():
            field.fill(raw)
            field.press('Tab')
            assert_ui(page.locator(f'[data-adv-field="{key}"]').input_value() == raw, f'field {key} did not update to {raw}')
            return
    selector = f'[data-adv-action="{name}"]'
    if value is not None:
        selector += f'[data-adv-val="{value}"]'
    button = page.locator('button' + selector)
    target = button.first if button.count() else page.locator(selector).first
    target.click()


try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for device, viewport in [('desktop', {'width': 1440, 'height': 1000}), ('mobile', {'width': 390, 'height': 844})]:
            context = browser.new_context(viewport=viewport, reduced_motion='reduce')
            page = context.new_page()
            page.on('pageerror', lambda error: report['errors'].append(str(error)))
            page.on('console', lambda message: report['errors'].append(message.text) if message.type == 'error' else None)
            page.on('response', lambda response: report['network_errors'].append(f'{response.status} {response.url}') if response.status >= 400 else None)
            page.on('requestfailed', lambda request: report['network_errors'].append(f'{request.failure}: {request.url}'))
            checks = []
            page.goto(base + '/#adventure/5', wait_until='networkidle')
            page.wait_for_selector('.adv-stage-card')
            page.evaluate("localStorage.setItem('mam.grade4.course.v2.qa-sentinel','preserve')")
            action(page, 'toggle-mute')
            for grade, chapter_ids in missions.items():
                for chapter, mid in enumerate(chapter_ids, 1):
                    stages = [s for s in story.values() if s['grade'] == grade and s['chapter'] == chapter]
                    if selected_ids and not any(s['id'] in selected_ids for s in stages):
                        continue
                    page.goto(f'{base}/#adventure/{grade}/{mid}')
                    page.wait_for_selector('.adv-stage-card')
                    assert_ui(page.locator('.adv-chapter-link').count() == len(chapter_ids), 'chapter navigation')
                    for index, stage in enumerate(stages):
                        if selected_ids and stage['id'] not in selected_ids:
                            continue
                        action(page, 'goto-stage', index)
                        action(page, 'check')
                        assert_ui(page.locator('.adv-feedback.is-try').count() == 1, stage['id'] + ': initial wrong feedback')
                        assert_ui(page.locator('.adv-solution').count() == 0, 'solution leaked before opt-in')
                        if index == 0:
                            action(page, 'hint')
                            assert_ui(page.locator('.adv-help').inner_text().find(stage['hints'][0]) >= 0, 'hint not visible')
                        part = 0
                        for command in cases[stage['id']]:
                            if command == 'COUNT_LOG':
                                # Count only visible UI symbols, not application state.
                                symbols = page.locator('.adv-scene-svg text').all_text_contents()
                                log = [x for x in symbols if x in ('X', 'V')]
                                assert_ui(len(log) == 10, 'draw log missing')
                                action(page, 'set', f'green:{log.count("X")}')
                                action(page, 'set', f'total:{len(log)}')
                            elif command == 'CHECK':
                                action(page, 'check')
                                assert_ui(page.locator('.adv-feedback.is-ok').count() == 1, f'{stage["id"]} step {part}: ' + page.locator('.adv-feedback').inner_text())
                                clipped = page.locator('.adv-scene-svg').evaluate('''svg => [...svg.querySelectorAll('text')].filter(t=>{const b=t.getBBox(),m=svg.getScreenCTM().inverse().multiply(t.getScreenCTM()),v=svg.viewBox.baseVal;return [[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(m)).some(p=>p.x < -1 || p.y < -1 || p.x > v.width+1 || p.y > v.height+1)}).map(t=>t.textContent)''')
                                assert_ui(not clipped, f'{stage["id"]}: SVG labels clipped: {clipped}')
                                assert_ui(page.evaluate("document.activeElement?.className !== 'skip'"), 'input rerender moved focus to skip link')
                                shot = f'{"public-" if args.base else ""}{device}-{stage["id"]}-step{part+1}.png'
                                page.locator('.adv-stage-card').screenshot(path=str(OUT / shot))
                                page.locator('.adv-scene-svg').screenshot(path=str(OUT / ('scene-' + shot)))
                                report['screenshots'].append(shot)
                                next_part = page.locator('[data-adv-action="next-part"]')
                                if next_part.count():
                                    action(page, 'next-part')
                                part += 1
                            else:
                                action(page, *command)
                        assert_ui(page.locator('.adv-story-after').count() == 1, 'missing story consequence')
                        # Reload after finishing a stage: persisted step and completion survive.
                        page.reload(wait_until='networkidle')
                        assert_ui(page.locator('[data-adv-action="goto-stage"].is-on').inner_text().startswith('✓'), 'completion lost on reload')
                        assert_ui(page.locator('.adv-interaction[inert]').count() == 1, 'solved state not restored')
                        # Academic lesson round trip must return to the same chapter and stage.
                        if index == 2:
                            page.locator('[data-adv-lesson]').first.click()
                            page.get_by_role('link', name='← Trở lại Phiêu lưu', exact=False).click()
                            assert_ui(mid in page.url, 'lesson returned to wrong chapter')
                            assert_ui(page.locator('[data-adv-action="goto-stage"].is-on').inner_text().endswith(str(index+1)), 'lesson returned to wrong stage')
                        overflow = page.evaluate('document.documentElement.scrollWidth > innerWidth + 1')
                        assert_ui(not overflow, f'{device}: page overflows at {stage["id"]}')
                        checks.append({'stage': stage['id'], 'steps': part, 'wrong_then_correct': True, 'reload': True})
                    if not selected_ids or all(s['id'] in selected_ids for s in stages):
                        action(page, 'show-victory')
                        assert_ui(page.locator('.adv-victory-card').count() == 1, 'missing chapter victory')
                        page.reload(wait_until='networkidle')
                        assert_ui(page.locator('.adv-victory-card').count() == 1, 'victory lost on reload')
            assert_ui(page.evaluate("localStorage.getItem('mam.grade4.course.v2.qa-sentinel')") == 'preserve', 'academic storage was modified')
            # Route must reject a mission belonging to another grade.
            page.goto(base + '/#adventure/5/ADV-G6-CITY')
            assert_ui('Không tìm thấy' in page.locator('body').inner_text(), 'cross-grade route accepted')
            report['viewports'].append({'device': device, 'stages_passed': len(checks), 'steps_passed': sum(c['steps'] for c in checks), 'checks': checks})
            context.close()
        context = browser.new_context(viewport={'width': 390, 'height': 844})
        page = context.new_page()
        page.goto(base + '/#adventure/5', wait_until='networkidle')
        svg_slice = page.locator('.adv-scene-svg [data-adv-action="select"][data-adv-val="0"]')
        svg_slice.focus()
        svg_slice.press('Enter')
        assert_ui(page.locator('.adv-scene-caption').inner_text().find('1/8') >= 0, 'SVG Enter did not select pizza slice')
        page.reload(wait_until='networkidle')
        assert_ui(page.locator('.adv-scene-caption').inner_text().find('1/8') >= 0, 'unfinished draft lost on reload')
        action(page, 'goto-stage', 3)
        action(page, 'set', 'speed:12')
        page.locator('[data-adv-field="minutes"]').fill('12')
        # Clicking once after typing must submit; no blur-triggered rerender may swallow it.
        action(page, 'check')
        assert_ui(page.locator('.adv-feedback.is-ok').count() == 1, 'first click after typing was swallowed')
        page.evaluate('''localStorage.setItem('mam_adventure_pilot_v1', JSON.stringify({completed:{'ADV-G5-RAIN':{at:123,stars:5}},muted:true}))''')
        page.reload(wait_until='networkidle')
        assert_ui(page.locator('.adv-legacy-note').count() == 1, 'legacy award not acknowledged')
        assert_ui(page.locator('[data-adv-action="goto-stage"]').all_text_contents() == ['Chặng 1','Chặng 2','Chặng 3','Chặng 4','Chặng 5'], 'legacy award skipped new steps')
        page.evaluate("localStorage.setItem('mam_adventure_pilot_v1','{broken')")
        page.reload(wait_until='networkidle')
        action(page, 'toggle-mute')
        assert_ui(page.evaluate("localStorage.getItem('mam_adventure_pilot_v1')") == '{broken', 'corrupt data overwritten')
        assert_ui('giữ nguyên bản cũ' in page.locator('body').inner_text(), 'missing corrupted storage warning')
        report['extra_checks'] = ['SVG keyboard Enter', 'unfinished draft reload', 'one-click submit after typing', 'legacy awards preserved without skipping new content', 'malformed storage preserved', 'SVG text bounding boxes', 'focus stays in activity']
        context.close()
        browser.close()
    assert_ui(not report['errors'], 'console/page errors: ' + str(report['errors']))
    assert_ui(not report['network_errors'], 'network errors: ' + str(report['network_errors']))
    report['passed'] = True
finally:
    if server:
        server.shutdown()
        server.server_close()
    report['temporary_server_stopped'] = bool(server)
    report_name = 'report-public.json' if args.base else 'report-focused.json' if selected_ids else 'report.json'
    (OUT / report_name).write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps({k: v for k, v in report.items() if k not in ('screenshots', 'viewports')}, ensure_ascii=False))
for viewport in report['viewports']:
    print(f'{viewport["device"]}: {viewport["stages_passed"]} stages / {viewport["steps_passed"]} steps passed')
