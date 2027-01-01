"""Short illustrated readings for topics where a reused graphic taught another idea."""
from html import escape
from primary_figures import drawings

# Each row is read from top to bottom. Coordinates never depend on the title length.
READINGS = {
    'EN01T01': ['blue', 'bag', 'a blue bag'],
    'EN01T02': ['one ball', 'two balls', 'three balls'],
    'EN01T03': ['This is', 'my sister', 'This is my sister.'],
    'EN01T04': ['a frog', 'can jump', 'A frog can jump.'],
    'EN01T05': ['I like milk.', 'I like bananas.', 'I like milk and bananas.'],
    'EN01T06': ['in the box', 'on the box', 'under the box'],
    'EN02T01': ['I read.', 'on Sunday', 'I read on Sunday.'],
    'EN02T02': ['It is cold.', 'a coat', 'Put on your coat.'],
    'EN02T03': ['There is one chair.', 'There are two chairs.', 'in the kitchen'],
    'EN02T04': ['an elephant', 'is bigger than', 'a monkey'],
    'EN02T05': ['8:00', 'eight o’clock', '8:30 = half past eight'],
    'EN02T06': ['First, stand up.', 'Next, turn left.', 'Finally, stop.'],
    'EN03T01': ['I am reading.', 'He is reading.', 'They are reading.'],
    'EN03T02': ['I walk to school.', 'Tom walks to school.', 'He walks every day.'],
    'EN03T03': ['1. Bank', '2. Bakery', '3. Post office'],
    'EN03T04': ['How many eggs?', 'How much milk?', 'How many bottles?'],
    'EN03T05': ['I was at home.', 'She was at home.', 'They were at home.'],
    'EN03T06': ['Cake A + 3 drinks', 'Cake B + 3 drinks', '6 different pairs'],
    'EN04T01': ['play → played', 'go → went', 'buy → bought'],
    'EN04T02': ['Red bag · 2 kg', 'Blue bag · 3 kg', 'Green bag · 5 kg'],
    'EN04T03': ['I am going to read.', 'Nam is going to read.', 'I will help.'],
    'EN04T04': ['You must stop.', 'You must not run.', 'You should rest.'],
    'EN04T05': ['Mia puts two books', 'in a red bag.', 'What colour is the bag?'],
    'EN04T06': ['A1 → B1 → B2', 'A1 → A2 → B2', 'Two paths'],
    'EN07T01': ['the boy who called', 'the bike which broke', 'the park where we met'],
    'EN07T02': ['I was reading', 'when the phone rang.', 'We were reading.'],
    'EN07T03': ['up to six people', '6 is allowed', '7 is too many'],
    'EN07T04': ['Mai said, “I am tired.”', 'Mai said she was tired.', 'I → she, am → was'],
    'EN07T05': ['at seven', 'on Monday', 'in July'],
    'EN07T06': ['A1, A2, B1, B2', 'Cannot start with B', 'A1, A2'],
    'EN08T01': ['If I had time,', 'I would help.', 'I am busy now.'],
    'EN08T02': ['Although it rained,', 'Despite the rain,', 'we played.'],
    'EN08T03': ['enjoy reading', 'want to read', 'stop reading'],
    'EN08T04': ['Turn on the light.', 'Turn off the light.', 'Turn it off.'],
    'EN08T05': ['The room has six desks.', 'The room is lovely.', 'All desks are new.'],
    'EN08T06': ['8 play chess', '5 swim', '2 do both'],
    'EN09T01': ['I have never seen it.', 'Never have I seen it.', 'have → before I'],
    'EN09T02': ['rely on a friend', 'a reliable friend', 'the reliability of a test'],
    'EN09T03': ['I missed the bus.', 'I wish I had left earlier.', 'I would have caught it.'],
    'EN09T04': ['Only members may enter.', 'Mai is not a member.', 'Mai may not enter.'],
    'EN09T05': ['People say he lives here.', 'He is said to live here.', 'Who says it? People.'],
    'EN09T06': ['Seats 1, 2, 3, 4, 5', 'Use seats 1, 3, 5', '3 × 2 × 1 = 6'],
    'EN10T01': ['students who are waiting', 'students waiting', 'students invited'],
    'EN10T02': ['Question about the town', 'Only gym users surveyed', 'Who was left out?'],
    'EN10T03': ['Submit the form', 'by Friday', 'before Friday'],
    'EN10T04': ['He might have left.', 'He must have left.', 'He can’t have left.'],
    'EN10T05': ['20 chairs available', '12 people per session', 'Maximum group size?'],
    'EN10T06': ['3 teachers, 3 students', 'Choose 3 people', 'At least one teacher'],
    'EN11T01': ['The shop opens at nine.', 'Opening time: 9 a.m.', 'Closing time: unknown'],
    'EN11T02': ['Entry only with a pass', 'No pass → no entry', 'Pass → check other rules'],
    'EN11T03': ['Having checked the data,', 'Lan wrote the report.', 'First check, then write.'],
    'EN11T04': ['pose a threat', 'a threat to crops', 'Floods threaten crops.'],
    'EN11T05': ['Costs fell sharply.', 'Costs dropped a lot.', 'Costs rose slightly.'],
    'EN11T06': ['Two independent checks', 'Success each time: 0.9', 'Both succeed: 0.81'],
    'EN12T01': ['While the plan saves time,', 'it costs more.', 'Benefit and drawback'],
    'EN12T02': ['The sample was small.', 'Nevertheless,', 'the results were useful.'],
    'EN12T03': ['If you should need help,', 'Should you need help,', 'please call us.'],
    'EN12T04': ['A survey?', 'Interviews instead?', 'Yes, let’s do that.'],
    'EN12T05': ['Warranty: 12 months', 'Hardware defects only', 'Email: bought 8 months ago'],
    'EN12T06': ['30 study Economics', '12 study both subjects', 'Law given Economics?'],
    'G01T08': ['13 − 5', '13 − 3 − 2', '10 − 2 = 8'],
    'G01T10': ['23 + 14', '3 + 4 = 7 đơn vị', '2 + 1 = 3 chục'],
    'G02T01': ['3 trăm', '0 chục', '5 đơn vị'],
    'G02T02': ['27 + 15', '12 đơn vị', '4 chục và 2 đơn vị'],
    'G02T03': ['32 − 15', '2 chục và 12 đơn vị', '1 chục và 7 đơn vị'],
    'G02T04': ['1 đôi có 2 chiếc', '2 đôi có 4 chiếc', '3 đôi có 6 chiếc'],
    'G02T05': ['1 túi có 5 viên', '2 túi có 10 viên', '3 túi có 15 viên'],
    'G02T06': ['8 chiếc bánh', 'Chia đều vào 2 đĩa', 'Mỗi đĩa 4 chiếc'],
    'G02T07': ['15 chiếc bút', '5 bút mỗi hộp', '15 : 5 = 3 hộp'],
    'G02T08': ['□ + 12 = 30', '30 − 12 = 18', '18 + 12 = 30'],
    'G02T10': ['Bình A có 2 lít', 'Bình B có 3 lít', 'Cả hai có 5 lít'],
    'G02T14': ['Túi có 3 viên', '2 viên đỏ', '1 viên xanh'],
    'G03T01': ['12 000', '12 300', '13 000'],
    'G03T03': ['24 × 3', '60 + 12', '72'],
    'G03T04': ['14 quả', '3 túi × 4 quả', 'Dư 2 quả'],
    'G03T05': ['(8 + 4) × 2', '12 × 2', '24'],
    'G03T07': ['12 viên bi', '4 cốc bằng nhau', '3 viên mỗi cốc'],
    'G03T10': ['1 kg gạo', '1 000 g', '2 túi, mỗi túi 500 g'],
    'G07T05': ['1 người × 12 giờ', '2 người × 6 giờ', '3 người × 4 giờ'],
    'G07T06': ['2x + 3x + 4', '(2 + 3)x + 4', '5x + 4'],
    'G07T09': ['AB = AC', 'BM = MC', 'AM là cạnh chung'],
    'G07T13': ['2 thẻ đỏ', '3 thẻ xanh', '5 thẻ tất cả'],
    'G08T05': ['3x + 2 = 17', '3x = 15', 'x = 5'],
    'G08T06': ['3x + 6 = 30', '3x = 24', 'x = 8'],
    'G08T07': ['x = 0, y = 1', 'x = 1, y = 3', 'x = 2, y = 5'],
    'G08T12': ['6 : 3 = 2', '8 : 4 = 2', '10 : 5 = 2'],
    'G09T02': ['−2x < 6', 'Chia hai vế cho −2', 'x > −3'],
    'G09T04': ['(−3) × (−3) = 9', '9 × (−3) = −27', '∛(−27) = −3'],
    'G09T06': ['x² − 5x + 6 = 0', '(x − 2)(x − 3) = 0', 'x = 2 hoặc x = 3'],
    'G09T07': ['x + y = 10', '2x + 4y = 28', 'x = 6, y = 4'],
    'G09T11': ['Một vòng 360°', 'Chia đều cho 4 đỉnh', 'Mỗi bước 90°'],
    'G10T05': ['cos 60° = 1/2', '25 − 12 = 13', 'Cạnh cần tìm là √13'],
    'G10T13': ['1, 2, 3, 4, 5, 6', 'Số chẵn là 2, 4, 6', '3/6 = 1/2'],
    'G11T05': ['1/10 = 0,1', '1/100 = 0,01', '1/1000 = 0,001'],
    'G11T10': ['s(t) = t²', 'v(t) = 2t', 'v(3) = 6 m/s'],
    'G11T13': ['Mỗi lần ngửa 1/2', 'Hai lần độc lập', '1/2 × 1/2 = 1/4'],
    'G11T14': ['[0, 10) có 2 số', '[10, 20) có 3 số', 'Tổng có 5 số'],
    'G11T15': ['u = 2x + 1', 'u′ = 2', '2u × 2 = 4(2x + 1)'],
    'G12T04': ['0 < x < 10', 'S = x(10 − x)', 'S′ = 10 − 2x'],
    'G12T07': ['M(t, 0, 0)', 't² + 0² + 0² = 4', 't = −2 hoặc t = 2'],
    'G12T08': ['f(x) = 2x', '(x²)′ = 2x', 'F(x) = x² + C'],
    'G12T11': ['Hai trung điểm 5 và 15', 'Trung bình 10', 'Phương sai 25'],
}


def subtraction_sticks():
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 285" role="img" aria-label="Có 13 que, gạch 3 que còn 10, gạch thêm 2 que còn 8.">',
             '<rect width="400" height="285" rx="14" fill="#f8fbf5"/>']
    for i, (caption, left) in enumerate([('Có 13 que',13), ('Cất 3 que, còn 10',10), ('Cất thêm 2 que, còn 8',8)]):
        y = i*93+25
        parts.append(f'<text x="17" y="{y}" fill="#163f31" font-family="Arial,sans-serif" font-size="20" font-weight="600">{caption}</text>')
        for j in range(13):
            x = 22 + j*27 + 10*(j//5)
            ink = '#216748' if j < left else '#a0aba7'
            parts.append(f'<rect x="{x}" y="{y+11}" width="10" height="42" rx="4" fill="{ink}"/>')
            if j >= left:
                parts.append(f'<path d="M{x-4} {y+49}l18 -34" stroke="#b13b25" stroke-width="4" stroke-linecap="round"/>')
    return ''.join(parts) + '</svg>'


def reading_svg(uid):
    if uid == 'G01T08':
        return subtraction_sticks()
    lines = READINGS[uid]
    pieces = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 304" role="img" aria-label="{escape(". ".join(lines))}">',
              '<rect width="620" height="304" rx="18" fill="#fbfcf6"/>',
              '<path d="M52 54V250" stroke="#a3bba6" stroke-width="3"/>',
              '<g font-family="Arial,sans-serif" text-anchor="middle">']
    for i, line in enumerate(lines):
        y = 58 + i * 94
        ink, paper = ("#204c3f", "#eef4ea") if i < 2 else ("#723813", "#fff0dc")
        size = min(35, int(750 / len(line)))
        pieces.append(f'<circle cx="52" cy="{y}" r="22" fill="{ink}"/>'
                      f'<text x="52" y="{y+8}" font-size="23" fill="white">{i+1}</text>'
                      f'<rect x="92" y="{y-39}" width="510" height="78" rx="12" fill="{paper}"/>'
                      f'<text x="347" y="{y+size//3}" font-size="{size}" font-weight="600" fill="{ink}">{escape(line)}</text>')
    return ''.join(pieces) + '</g></svg>'


def write_readings(units, assets):
    pictures = drawings() if 'G01T01' in units else {}
    for uid, unit in units.items():
        if uid in pictures:
            drawing, unit['imageAlt'] = pictures[uid]
            (assets / (uid + '.svg')).write_text(drawing, encoding='utf-8')
        elif uid in READINGS:
            (assets / (uid + '.svg')).write_text(reading_svg(uid), encoding='utf-8')
            unit['imageAlt'] = '. '.join(READINGS[uid])
