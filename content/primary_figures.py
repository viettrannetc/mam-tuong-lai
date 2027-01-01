"""First grade overview illustrations and accessible descriptions."""
from html import escape
from math import pi, sin, cos

INK = '#174736'
GREEN = '#207452'
GOLD = '#ffcf60'
RUST = '#9e421c'


def text(x, y, value, size=21, ink=INK):
    return f'<text x="{x}" y="{y}" text-anchor="middle" fill="{ink}" font-size="{size}" font-weight="600">{escape(str(value))}</text>'


def svg(alt, height, parts):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 {height}" role="img" aria-label="{escape(alt)}">'
            f'<rect width="420" height="{height}" rx="18" fill="#f8fbf5"/><g font-family="Arial,sans-serif">'
            + ''.join(parts) + '</g></svg>', alt)


def dot(x, y, added=False, removed=False):
    fill, line = (GOLD, '#92610d') if added else (GREEN, INK)
    mark = f'<path d="M{x-15} {y+16}l30 -32" stroke="{RUST}" stroke-width="4" stroke-linecap="round"/>' if removed else ''
    return f'<circle cx="{x}" cy="{y}" r="14" fill="{fill}" stroke="{line}" stroke-width="1.5"/>' + mark


def dots(topic):
    if topic == 1:
        parts = [text(210, 32, 'Chỉ từng chấm và đếm từ 1')]
        for i in range(10):
            x, y = 66 + 72 * (i % 5), 70 + 86 * (i // 5)
            parts.extend([dot(x, y, i >= 7), text(x, y + 40, i+1)])
        return svg('Mười chấm được đánh số từ 1 đến 10. Bảy chấm đầu màu xanh, ba chấm cuối màu vàng.', 218, parts)
    subtract = topic == 4
    parts = [text(210, 31, 'Lúc đầu có 10 quả nho' if subtract else 'Lúc đầu có 7 chiếc bút')]
    for i in range(10):
        x = 28 + 39 * i + (12 if i >= 7 else 0)
        if subtract or i < 7:
            parts.append(dot(x, 64, i >= 7))
        parts.append(dot(x, 154, i >= 7, subtract and i >= 7))
        if i >= 7 and not subtract:
            parts.append(text(x, 193, i + 1, 20, RUST))
    parts.extend([text(210, 119, 'Ăn 3 quả' if subtract else 'Thêm 3 chiếc', 21, RUST),
                  text(210, 217 if subtract else 232, '10 − 3 = 7' if subtract else '7 + 3 = 10', 27)])
    alt = ('Hàng trên có 7 chấm xanh và 3 chấm vàng. Hàng dưới gạch đi 3 chấm vàng. Còn 7 chấm xanh.' if subtract else
           'Có 7 chấm xanh. Thêm 3 chấm vàng và đếm tiếp 8, 9, 10.')
    return svg(alt, 239 if subtract else 254, parts)


def pairs():
    parts = [text(210, 30, 'Ghép 1 thìa với 1 cốc')]
    for i in range(5):
        x = 50 + i * 80
        colour = GREEN if i < 3 else RUST
        parts.append(f'<path d="M{x} 64v32" stroke="{colour}" stroke-width="7" stroke-linecap="round"/><ellipse cx="{x}" cy="58" rx="11" ry="16" fill="{colour}"/>')
        if i < 3:
            parts.append(f'<path d="M{x} 105v13" stroke="{GREEN}" stroke-width="2" stroke-dasharray="3 3"/><path d="M{x-20} 121h40l-5 37h-30Z" fill="#bbdfd1" stroke="{INK}" stroke-width="2"/>')
    parts.extend([text(330, 144, 'Thừa 2 thìa', 19, RUST), text(210, 196, '5 > 3', 25),
                  f'<path d="M19 228H408l-9 -6m9 6l-9 6" fill="none" stroke="{INK}" stroke-width="2"/>'])
    for n in range(11):
        x = 21 + n*37
        parts.append(f'<path d="M{x} 222v12" stroke="{INK}" stroke-width="2"/>')
        if n in (3, 5):
            parts.append(f'<circle cx="{x}" cy="228" r="6" fill="{RUST}"/>')
        parts.append(text(x, 257, n, 19, RUST if n in (3, 5) else INK))
    return svg('Năm thìa xếp trên ba cốc. Hai thìa cuối không có cốc. Trên tia số từ 0 đến 10, số 5 nằm bên phải số 3.', 275, parts)


def tens(compare):
    parts = [text(43, 31, 'Số'), text(189, 31, 'Bó chục'), text(348, 31, 'Que rời')]
    for i, (bundles, loose) in enumerate([(1, 4), (4, 1)] if compare else [(1, 4)]):
        y = 56 + i * 100
        parts.append(text(43, y+42, 10*bundles + loose, 28))
        for j in range(bundles):
            x = 86+54*j
            parts.extend(f'<rect x="{x+k*4}" y="{y}" width="3" height="66" rx="1.5" fill="{GREEN}"/>' for k in range(10))
            parts.append(f'<rect x="{x-3}" y="{y+27}" width="45" height="12" rx="4" fill="{GOLD}" stroke="{RUST}"/>')
        parts.extend(f'<rect x="{308+25*k}" y="{y}" width="7" height="66" rx="3" fill="{GREEN}"/>' for k in range(loose))
    if compare:
        parts.append(text(210, 273, '1 chục < 4 chục', 23))
    else:
        parts.append(text(210, 176, '10 + 4 = 14', 25))
    return svg('14 có một bó 10 que và bốn que rời.' + (' 41 có bốn bó 10 que và một que rời.' if compare else ''), 295 if compare else 200, parts)


def desk():
    parts = [text(210, 34, 'Nhìn từ trái sang phải'),
             f'<g stroke="{INK}" stroke-width="2.5" stroke-linejoin="round">',
             '<g transform="translate(72 117) rotate(24)"><rect x="-10" y="-53" width="20" height="94" rx="3" fill="#ffcd64"/><path d="M-10 41L0 63L10 41Z" fill="#ffe8bc"/><path d="M-4 55L0 63L4 55Z"/><path d="M-10 -39H10"/></g>',
             '<rect x="158" y="53" width="104" height="136" fill="#c9ebdd"/><path d="M169 53V189"/><rect x="184" y="78" width="58" height="36" rx="3" fill="white"/><path d="M192 90h42m-42 12h32"/>',
             '<g transform="translate(352 122) rotate(-16)"><rect x="-35" y="-21" width="70" height="42" rx="6" fill="#ffa48b"/><rect x="-17" y="-22" width="38" height="44" fill="#ffefbf"/></g></g>',
             text(69, 221, 'Bút chì'), text(210, 221, 'Quyển vở'), text(351, 221, 'Cục tẩy'),
             f'<path d="M30 248H390l-10 -6m10 6l-10 6" stroke="{GREEN}" stroke-width="3" fill="none"/>',
             text(54, 281, 'Trái', 19), text(365, 281, 'Phải', 19)]
    return svg('Từ trái sang phải có bút chì, quyển vở, cục tẩy. Bìa vở có bốn góc vuông. Hai cạnh bên dài hơn hai cạnh trên và dưới.', 300, parts)


def eggs():
    parts = []
    for row, (caption, inside, outside) in enumerate([('Có 8 quả trong khay và 5 quả ở ngoài',8,5), ('Đặt thêm 2 quả vào khay',10,3)]):
        y = 47 + 152*row
        parts.extend([text(210, y-17, caption, 20),f'<rect x="14" y="{y}" width="221" height="98" rx="14" fill="#e5f1e8" stroke="{GREEN}" stroke-width="2"/>'])
        for i in range(10+outside):
            x = 37 + (i%5)*44 if i < 10 else 276 + ((i-10)%3)*50
            cy = y + 26 + 46*(i//5 if i < 10 else (i-10)//3)
            fill = '#fff' if i < 8 else (GOLD if i < inside or i >= 10 else 'none')
            style = 'stroke-dasharray="4 3"' if fill == 'none' else ''
            parts.append(f'<ellipse cx="{x}" cy="{cy}" rx="15" ry="18" fill="{fill}" stroke="{INK}" stroke-width="2" {style}/>')
    parts.append(text(210, 335, '10 + 3 = 13', 25))
    return svg('Khay đựng được 10 quả trứng. Tám ô đã có trứng, hai ô còn trống. Chuyển 2 trong 5 quả ở ngoài vào khay. Còn 3 quả ngoài khay.', 353, parts)


def clock():
    parts = [text(210, 32, 'Hôm nay thứ Hai, mai thứ Ba', 21),
             f'<circle cx="126" cy="161" r="106" fill="white" stroke="{GREEN}" stroke-width="4"/>']
    for n in range(1,13):
        angle = pi*n/6
        parts.append(text(round(126+84*sin(angle)), round(168-84*cos(angle)), n, 19, RUST if n == 3 else INK))
    parts.extend([f'<path d="M126 161V99" stroke="{GREEN}" stroke-width="5" stroke-linecap="round"/>',
                  f'<path d="M126 161h45" stroke="{RUST}" stroke-width="8" stroke-linecap="round"/>',
                  f'<circle cx="126" cy="161" r="6" fill="{INK}"/>',
                  text(323, 102, 'Kim dài ở 12', 20, GREEN), text(323, 149, 'Kim ngắn ở 3', 20, RUST), text(323, 212, '3 giờ đúng', 23)])
    return svg('Từ thứ Hai sang thứ Ba là một ngày. Đồng hồ có đủ 12 số. Kim dài chỉ 12, kim ngắn chỉ 3.', 284, parts)


def drawings():
    return {**{f'G01T{n:02}': dots(n) for n in (1,3,4)}, 'G01T02': pairs(), 'G01T05': desk(), 'G01T06': tens(False),
            'G01T07': eggs(), 'G01T09': tens(True), 'G01T12': clock()}
