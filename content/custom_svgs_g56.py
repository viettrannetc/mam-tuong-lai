"""Custom high-clarity, kid-friendly Math SVG diagrams for Grades 5 & 6 (17 topics)."""
import html


def _svg_wrap(title, body):
    t = html.escape(title)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 470">'
        '<rect width="800" height="470" rx="20" fill="#fbfcf6"/>'
        f'<text x="30" y="42" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">{t}</text>'
        f'{body}</svg>'
    )


def custom_math_svg_extra(uid, title):
    """Return a valid XML SVG string for 17 Grade 5 & 6 Math topics, or None."""

    if uid == 'G05T01':
        # Fraction bar model 3/4 = 6/8, mixed number 1 2/3 = 5/3, operations rules
        bar4 = ''.join(
            f'<rect x="{48 + i * 58}" y="108" width="58" height="36" fill="{"#2f664b" if i < 3 else "#ffffff"}" stroke="#1d4436" stroke-width="2"/>'
            for i in range(4)
        )
        bar8 = ''.join(
            f'<rect x="{48 + i * 29}" y="160" width="29" height="36" fill="{"#477659" if i < 6 else "#ffffff"}" stroke="#1d4436" stroke-width="1.8"/>'
            for i in range(8)
        )
        mix1 = ''.join(
            f'<rect x="{434 + i * 44}" y="112" width="44" height="36" fill="#c85a32" stroke="#7a3216" stroke-width="2"/>'
            for i in range(3)
        )
        mix2 = ''.join(
            f'<rect x="{592 + i * 44}" y="112" width="44" height="36" fill="{"#c85a32" if i < 2 else "#ffffff"}" stroke="#7a3216" stroke-width="2"/>'
            for i in range(3)
        )
        body = (
            # Top-left: Equivalent fraction bar model
            '<rect x="30" y="66" width="364" height="190" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Phân số tương đương: 3/4 = 6/8</text>'
            f'{bar4}'
            '<text x="292" y="132" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">= 3/4</text>'
            f'{bar8}'
            '<text x="292" y="184" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2f664b">= 6/8</text>'
            '<text x="48" y="224" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">3/4 = (3 × 2)/(4 × 2) = 6/8</text>'
            '<text x="48" y="244" font-family="Arial,sans-serif" font-size="13" fill="#466357">Nhân hoặc chia tử &amp; mẫu với cùng số khác 0</text>'
            # Top-right: Mixed number 1 2/3 = 5/3
            '<rect x="410" y="66" width="360" height="190" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="430" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Đổi hỗn số sang phân số: 1 và 2/3</text>'
            f'{mix1}'
            '<text x="572" y="137" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#6f4b18">+</text>'
            f'{mix2}'
            '<text x="462" y="170" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#7a3216">1 nguyên (3/3)</text>'
            '<text x="642" y="170" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#7a3216">2/3</text>'
            '<rect x="430" y="186" width="320" height="54" rx="10" fill="#ffffff" stroke="#e4bc7c" stroke-width="1.5"/>'
            '<text x="448" y="210" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#c85a32">1 và 2/3 = (1 × 3 + 2) / 3 = 5/3</text>'
            '<text x="448" y="230" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">Quy tắc: (Phần nguyên × Mẫu + Tử) / Mẫu</text>'
            # Bottom: Operations rules
            '<rect x="30" y="272" width="740" height="174" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="300" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Quy tắc phép tính phân số — Nhớ chắc, không nhầm</text>'
            '<rect x="48" y="314" width="224" height="116" rx="10" fill="#e6eef7" stroke="#5b82ad" stroke-width="1.5"/>'
            '<text x="62" y="340" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">Cộng · Trừ</text>'
            '<text x="62" y="366" font-family="Arial,sans-serif" font-size="14" fill="#1e446b">Quy đồng cùng mẫu trước</text>'
            '<text x="62" y="390" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">a/m ± b/m = (a ± b)/m</text>'
            '<text x="62" y="416" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">⚠ Không cộng mẫu số!</text>'
            '<rect x="288" y="314" width="224" height="116" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>'
            '<text x="302" y="340" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Phép Nhân</text>'
            '<text x="302" y="366" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">Tử × Tử, Mẫu × Mẫu</text>'
            '<text x="302" y="390" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">a/b × c/d = (a×c)/(b×d)</text>'
            '<text x="302" y="416" font-family="Arial,sans-serif" font-size="13" fill="#466357">Mẹo: rút gọn chéo trước</text>'
            '<rect x="528" y="314" width="224" height="116" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="542" y="340" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">Phép Chia</text>'
            '<text x="542" y="366" font-family="Arial,sans-serif" font-size="14" fill="#a8431b">Nhân phân số đảo ngược</text>'
            '<text x="542" y="390" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">a/b : c/d = a/b × d/c</text>'
            '<text x="542" y="416" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#9a4a12">⚠ Chỉ đảo phân số thứ 2!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T02':
        # Place value chart for 24,307 + 0,75 = 75/100
        cols = [
            (48, 118, '#edf5e3', '#477659', 'Hàng chục', '2', '20', '#1d4436'),
            (172, 118, '#edf5e3', '#477659', 'Hàng đơn vị', '4', '4', '#1d4436'),
            (296, 52, '#fde9dc', '#c85a32', 'Dấu', ',', 'phẩy', '#c85a32'),
            (354, 128, '#e6eef7', '#5b82ad', 'Phần mười', '3', '3/10 = 0,3', '#1e446b'),
            (488, 128, '#e6eef7', '#5b82ad', 'Phần trăm', '0', '0/100 (giữ chỗ)', '#1e446b'),
            (622, 130, '#e6eef7', '#5b82ad', 'Phần nghìn', '7', '7/1000 = 0,007', '#1e446b'),
        ]
        col_svg = []
        for cx, cw, bg, bd, label, digit, val, fg in cols:
            mid = cx + cw // 2
            col_svg.append(
                f'<rect x="{cx}" y="122" width="{cw}" height="126" rx="10" fill="{bg}" stroke="{bd}" stroke-width="1.8"/>'
                f'<text x="{mid}" y="146" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="{fg}">{label}</text>'
                f'<line x1="{cx + 8}" y1="156" x2="{cx + cw - 8}" y2="156" stroke="{bd}" stroke-width="1" stroke-opacity="0.45"/>'
                f'<text x="{mid}" y="204" text-anchor="middle" font-family="Arial,sans-serif" font-size="40" font-weight="700" fill="{fg}">{digit}</text>'
                f'<text x="{mid}" y="236" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="{fg}">{val}</text>'
            )
        body = (
            '<rect x="30" y="66" width="740" height="224" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Bảng giá trị hàng của số  24,307  (mỗi hàng kề hơn kém nhau 10 lần)</text>'
            '<text x="168" y="115" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">← Phần nguyên (24) →</text>'
            '<text x="553" y="115" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">← Phần thập phân (307 phần nghìn) →</text>'
            + ''.join(col_svg) +
            '<text x="48" y="274" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">24,307 = 20 + 4 + 3/10 + 0/100 + 7/1000  <tspan font-weight="400" fill="#9a4a12">(⚠ Chữ số 0 ở hàng phần trăm vẫn giữ chỗ!)</tspan></text>'
            # Bottom-left: fraction to decimal
            '<rect x="30" y="306" width="362" height="140" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="334" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Đổi phân số ↔ số thập phân</text>'
            '<rect x="48" y="346" width="326" height="36" rx="8" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="64" y="370" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#2f664b">3/4 = 75/100 = 0,75 = 0,750</text>'
            '<text x="48" y="406" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• 7/100 = 0,07  (mẫu 100 → 2 chữ số sau phẩy)</text>'
            '<text x="48" y="428" font-family="Arial,sans-serif" font-size="14" fill="#9a4a12">• 0,07 khác 0,7 (không bỏ số 0 đứng giữa!)</text>'
            # Bottom-right: measurement conversion
            '<rect x="408" y="306" width="362" height="140" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="426" y="334" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Đổi đơn vị đo sang số thập phân</text>'
            '<rect x="426" y="346" width="326" height="36" rx="8" fill="#ffffff" stroke="#e4bc7c" stroke-width="1.5"/>'
            '<text x="442" y="370" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#8a5a1e">5 m 6 cm = 5 + 6/100 m = 5,06 m</text>'
            '<text x="426" y="406" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">• 1 m = 100 cm  ·  1 km = 1 000 m</text>'
            '<text x="426" y="428" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">⚠ 5 m 6 cm ≠ 5,6 m (5,6 m = 5 m 60 cm)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T03':
        # Number line 4,3 to 4,5 plotting 4,38 < 4,40 + rounding rule 0-4 / 5-9
        ticks = []
        for i in range(21):
            tx = 70 + i * 33
            major = (i % 5 == 0)
            y1 = 152 if major else 160
            y2 = 178 if major else 170
            ticks.append(f'<line x1="{tx}" y1="{y1}" x2="{tx}" y2="{y2}" stroke="#2f664b" stroke-width="{"2.5" if major else "1.4"}"/>')
            if major:
                lbl = f'4,{30 + i}'
                ticks.append(f'<text x="{tx}" y="198" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">{lbl}</text>')
        x_438 = 70 + 8 * 33  # 334
        x_440 = 70 + 10 * 33  # 400
        body = (
            '<rect x="30" y="66" width="740" height="190" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">So sánh trên tia số (4,30 đến 4,50):  4,38  &lt;  4,40 (= 4,4)</text>'
            '<line x1="56" y1="165" x2="746" y2="165" stroke="#2f664b" stroke-width="3.5"/>'
            '<polygon points="746,159 758,165 746,171" fill="#2f664b"/>'
            + ''.join(ticks) +
            # Point 4,38
            f'<circle cx="{x_438}" cy="165" r="7" fill="#c85a32"/>'
            '<rect x="260" y="110" width="76" height="28" rx="8" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="298" y="129" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">4,38</text>'
            f'<line x1="312" y1="138" x2="{x_438}" y2="157" stroke="#c85a32" stroke-width="2"/>'
            # Point 4,40
            f'<circle cx="{x_440}" cy="165" r="7" fill="#2f664b"/>'
            '<rect x="394" y="110" width="108" height="28" rx="8" fill="#edf5e3" stroke="#2f664b" stroke-width="1.5"/>'
            '<text x="448" y="129" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">4,4 = 4,40</text>'
            f'<line x1="426" y1="138" x2="{x_440}" y2="157" stroke="#2f664b" stroke-width="2"/>'
            # Explanation strip
            '<rect x="52" y="212" width="696" height="32" rx="8" fill="#edf5e3"/>'
            '<text x="400" y="233" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">So từ trái sang phải: phần nguyên 4 = 4 → phần mười 3 &lt; 4 ⇒ 4,38 &lt; 4,4  (thêm 0: 4,38 &lt; 4,40)</text>'
            # Bottom-left: rounding rule
            '<rect x="30" y="272" width="362" height="174" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="300" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Quy tắc làm tròn (nhìn chữ số ngay sau)</text>'
            '<rect x="48" y="314" width="326" height="44" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>'
            '<text x="64" y="341" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">0, 1, 2, 3, 4   →   GIỮ NGUYÊN</text>'
            '<rect x="48" y="368" width="326" height="44" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="64" y="395" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">5, 6, 7, 8, 9   →   TĂNG THÊM 1</text>'
            '<text x="48" y="434" font-family="Arial,sans-serif" font-size="13" fill="#466357">Sau đó bỏ toàn bộ các chữ số phía sau hàng làm tròn.</text>'
            # Bottom-right: worked examples
            '<rect x="408" y="272" width="362" height="174" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="426" y="300" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Ví dụ làm tròn số  6,475</text>'
            '<text x="426" y="334" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">• Đến phần mười: 6,4<tspan fill="#c85a32">7</tspan>5 → 6,5 <tspan font-size="13" font-weight="400" fill="#6f4b18">(vì 7 ≥ 5)</tspan></text>'
            '<text x="426" y="366" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">• Đến phần trăm: 6,47<tspan fill="#c85a32">5</tspan> → 6,48 <tspan font-size="13" font-weight="400" fill="#6f4b18">(vì 5 ≥ 5)</tspan></text>'
            '<rect x="426" y="384" width="326" height="46" rx="8" fill="#fff0d8" stroke="#e4bc7c" stroke-width="1.5"/>'
            '<text x="440" y="404" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#9a4a12">⚠ Không làm tròn dây chuyền hai lần!</text>'
            '<text x="440" y="422" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">6,447 tròn đến phần mười là 6,4 (không phải 6,5).</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T04':
        # Vertical alignment of comma 12,00 - 4,75 = 7,25 + pairing tip
        body = (
            # Left card: vertical alignment
            '<rect x="30" y="66" width="380" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Đặt tính thẳng cột dấu phẩy</text>'
            # Dashed comma alignment line
            '<line x1="172" y1="114" x2="172" y2="332" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="6 5"/>'
            '<rect x="256" y="132" width="138" height="36" rx="8" fill="#fde9dc" stroke="#c85a32" stroke-width="1.2"/>'
            '<text x="325" y="155" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">12 = 12,00</text>'
            # Row 1: 12,00
            '<text x="110" y="162" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#1d4436">1</text>'
            '<text x="144" y="162" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#1d4436">2</text>'
            '<text x="172" y="162" text-anchor="middle" font-family="Arial,sans-serif" font-size="36" font-weight="700" fill="#c85a32">,</text>'
            '<text x="198" y="162" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#c85a32">0</text>'
            '<text x="232" y="162" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#c85a32">0</text>'
            # Minus sign & Row 2: 4,75
            '<text x="76" y="218" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#1d4436">−</text>'
            '<text x="144" y="218" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#1d4436">4</text>'
            '<text x="172" y="218" text-anchor="middle" font-family="Arial,sans-serif" font-size="36" font-weight="700" fill="#c85a32">,</text>'
            '<text x="198" y="218" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#1d4436">7</text>'
            '<text x="232" y="218" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#1d4436">5</text>'
            # Line
            '<line x1="64" y1="238" x2="256" y2="238" stroke="#1d4436" stroke-width="3"/>'
            # Result: 7,25
            '<text x="144" y="286" text-anchor="middle" font-family="Arial,sans-serif" font-size="36" font-weight="700" fill="#2f664b">7</text>'
            '<text x="172" y="286" text-anchor="middle" font-family="Arial,sans-serif" font-size="38" font-weight="700" fill="#c85a32">,</text>'
            '<text x="198" y="286" text-anchor="middle" font-family="Arial,sans-serif" font-size="36" font-weight="700" fill="#2f664b">2</text>'
            '<text x="232" y="286" text-anchor="middle" font-family="Arial,sans-serif" font-size="36" font-weight="700" fill="#2f664b">5</text>'
            # Annotation for comma line
            '<text x="220" y="352" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">↑ Ba dấu phẩy thẳng một cột dọc ↑</text>'
            '<rect x="52" y="372" width="336" height="54" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>'
            '<text x="220" y="396" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Thử lại bằng phép cộng:</text>'
            '<text x="220" y="416" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">7,25 + 4,75 = 12,00  ✓</text>'
            # Right-top: pairing tip
            '<rect x="428" y="66" width="342" height="190" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="446" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Mẹo ghép cặp tính nhanh (tròn 1)</text>'
            '<rect x="446" y="110" width="306" height="34" rx="8" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="464" y="132" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">0,25 + 0,75 = 1   ·   0,4 + 0,6 = 1</text>'
            '<rect x="446" y="152" width="306" height="34" rx="8" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="464" y="174" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">0,125 + 0,875 = 1   ·   0,35 + 0,65 = 1</text>'
            '<text x="446" y="212" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">VD: 18,75 + 1,25 = 20</text>'
            '<text x="446" y="236" font-family="Arial,sans-serif" font-size="13" fill="#466357">Giao hoán &amp; kết hợp giúp tính nhẩm cực nhanh!</text>'
            # Right-bottom: subtract a sum
            '<rect x="428" y="272" width="342" height="174" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="446" y="302" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Quy tắc trừ một tổng</text>'
            '<rect x="446" y="316" width="306" height="36" rx="8" fill="#ffffff" stroke="#e4bc7c" stroke-width="1.5"/>'
            '<text x="468" y="340" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#8a5a1e">a − b − c = a − (b + c)</text>'
            '<text x="446" y="378" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">VD: 20 − 3,42 − 6,58</text>'
            '<text x="446" y="400" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">   = 20 − (3,42 + 6,58) = 20 − 10 = 10</text>'
            '<text x="446" y="428" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">⚠ Đưa vào ngoặc sau dấu (−) phải đổi dấu!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T05':
        # 2,35 x 1,4 = 3,290 = 3,29 + shift right/left + decimal division
        body = (
            # Left card: vertical multiplication with decimal count
            '<rect x="30" y="66" width="366" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Nhân: đếm TỔNG chữ số thập phân</text>'
            '<text x="150" y="144" text-anchor="end" font-family="Arial,sans-serif" font-size="30" font-weight="700" fill="#1d4436">2,<tspan fill="#c85a32">35</tspan></text>'
            '<rect x="172" y="118" width="198" height="32" rx="8" fill="#fde9dc"/>'
            '<text x="184" y="139" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#a8431b">2 chữ số thập phân</text>'
            '<text x="74" y="186" font-family="Arial,sans-serif" font-size="26" font-weight="700" fill="#1d4436">×</text>'
            '<text x="150" y="188" text-anchor="end" font-family="Arial,sans-serif" font-size="30" font-weight="700" fill="#1d4436">1,<tspan fill="#c85a32">4</tspan></text>'
            '<rect x="172" y="162" width="198" height="32" rx="8" fill="#fde9dc"/>'
            '<text x="184" y="183" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#a8431b">+ 1 chữ số thập phân</text>'
            '<line x1="68" y1="204" x2="162" y2="204" stroke="#1d4436" stroke-width="2.5"/>'
            '<text x="150" y="236" text-anchor="end" font-family="Arial,sans-serif" font-size="24" fill="#466357">940</text>'
            '<text x="134" y="268" text-anchor="end" font-family="Arial,sans-serif" font-size="24" fill="#466357">235</text>'
            '<line x1="68" y1="282" x2="162" y2="282" stroke="#1d4436" stroke-width="2.5"/>'
            '<text x="154" y="320" text-anchor="end" font-family="Arial,sans-serif" font-size="32" font-weight="700" fill="#2f664b">3,<tspan fill="#c85a32">290</tspan></text>'
            '<rect x="172" y="294" width="198" height="34" rx="8" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>'
            '<text x="184" y="316" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Tổng: 3 chữ số TP</text>'
            '<rect x="48" y="350" width="330" height="76" rx="10" fill="#edf5e3"/>'
            '<text x="64" y="378" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Kết quả: 3,290 = 3,29</text>'
            '<text x="64" y="404" font-family="Arial,sans-serif" font-size="13" fill="#466357">Tách từ PHẢI sang TRÁI đủ 3 chữ số, bỏ 0 cuối.</text>'
            # Right-top: mental shift x10 / x0,1
            '<rect x="412" y="66" width="358" height="182" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="430" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Nhân nhẩm dịch dấu phẩy</text>'
            '<rect x="430" y="110" width="322" height="54" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="444" y="133" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">× 10, 100, 1000  →  dịch PHẢI</text>'
            '<text x="444" y="153" font-family="Arial,sans-serif" font-size="14" fill="#466357">VD: 3,45 × 10 = 34,5  ·  × 100 = 345</text>'
            '<rect x="430" y="176" width="322" height="54" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="444" y="199" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">× 0,1; 0,01  ←  dịch TRÁI</text>'
            '<text x="444" y="219" font-family="Arial,sans-serif" font-size="14" fill="#7a3216">VD: 3,45 × 0,1 = 0,345  (= chia 10)</text>'
            # Right-bottom: decimal division
            '<rect x="412" y="264" width="358" height="182" rx="14" fill="#e6eef7" stroke="#5b82ad" stroke-width="2"/>'
            '<text x="430" y="294" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1e446b">Chia cho số thập phân (dịch đều)</text>'
            '<text x="430" y="324" font-family="Arial,sans-serif" font-size="14" fill="#1e446b">Đếm chữ số TP của số chia → dịch dấu phẩy</text>'
            '<text x="430" y="346" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">CẢ HAI SỐ sang phải bấy nhiêu hàng:</text>'
            '<rect x="430" y="362" width="322" height="42" rx="10" fill="#ffffff" stroke="#5b82ad" stroke-width="1.5"/>'
            '<text x="591" y="389" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1e446b">7,5 : 0,25  →  750 : 25 = 30</text>'
            '<text x="430" y="428" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">⚠ Thiếu chữ số ở số bị chia thì thêm số 0!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T07':
        # Tong-Ti and Hieu-Ti segment bar diagrams (2 parts vs 5 parts)
        seg_small_top = ''.join(
            f'<rect x="{138 + i * 62}" y="106" width="62" height="32" fill="#2f664b" stroke="#1d4436" stroke-width="2"/>'
            f'<text x="{169 + i * 62}" y="127" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">1 p</text>'
            for i in range(2)
        )
        seg_big_top = ''.join(
            f'<rect x="{138 + i * 62}" y="148" width="62" height="32" fill="#477659" stroke="#1d4436" stroke-width="2"/>'
            f'<text x="{169 + i * 62}" y="169" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">1 p</text>'
            for i in range(5)
        )
        seg_small_bot = ''.join(
            f'<rect x="{138 + i * 62}" y="298" width="62" height="32" fill="#2f664b" stroke="#1d4436" stroke-width="2"/>'
            f'<text x="{169 + i * 62}" y="319" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">1 p</text>'
            for i in range(2)
        )
        seg_big_bot = ''.join(
            f'<rect x="{138 + i * 62}" y="340" width="62" height="32" fill="{"#2f664b" if i < 2 else "#c85a32"}" stroke="#1d4436" stroke-width="2"/>'
            f'<text x="{169 + i * 62}" y="361" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">1 p</text>'
            for i in range(5)
        )
        body = (
            # Top: Tong - Ti
            '<rect x="30" y="66" width="740" height="176" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Dạng 1: TỔNG – TỈ  (Tổng = 35, tỉ số 2 : 5)</text>'
            '<text x="44" y="128" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Số bé (2p):</text>'
            f'{seg_small_top}'
            '<text x="44" y="170" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Số lớn (5p):</text>'
            f'{seg_big_top}'
            '<rect x="468" y="102" width="282" height="118" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="484" y="128" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">Tổng số phần: 2 + 5 = 7 phần</text>'
            '<text x="484" y="156" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Giá trị 1 phần: 35 : 7 = 5</text>'
            '<text x="484" y="184" font-family="Arial,sans-serif" font-size="14" fill="#466357">Số bé = 5 × 2 = 10</text>'
            '<text x="484" y="206" font-family="Arial,sans-serif" font-size="14" fill="#466357">Số lớn = 5 × 5 = 25 (10 + 25 = 35)</text>'
            '<text x="54" y="216" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Cả hai thanh gộp lại ứng với TỔNG (7 phần)</text>'
            # Bottom: Hieu - Ti
            '<rect x="30" y="258" width="740" height="188" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="48" y="286" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Dạng 2: HIỆU – TỈ  (Hiệu = 18, tỉ số 2 : 5)</text>'
            '<text x="44" y="320" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#6f4b18">Số bé (2p):</text>'
            f'{seg_small_bot}'
            '<text x="44" y="362" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#6f4b18">Số lớn (5p):</text>'
            f'{seg_big_bot}'
            # Dashed divider & bracket for 3-part difference
            '<line x1="262" y1="296" x2="262" y2="394" stroke="#c85a32" stroke-width="2" stroke-dasharray="5 4"/>'
            '<line x1="262" y1="388" x2="448" y2="388" stroke="#c85a32" stroke-width="2.5"/>'
            '<text x="355" y="408" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">Hiệu = 5 − 2 = 3 phần (ứng với 18)</text>'
            '<rect x="468" y="294" width="282" height="128" rx="10" fill="#ffffff" stroke="#e4bc7c" stroke-width="1.5"/>'
            '<text x="484" y="320" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">Hiệu số phần: 5 − 2 = 3 phần</text>'
            '<text x="484" y="348" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Giá trị 1 phần: 18 : 3 = 6</text>'
            '<text x="484" y="376" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">Số bé = 6 × 2 = 12</text>'
            '<text x="484" y="398" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">Số lớn = 6 × 5 = 30 (30 − 12 = 18)</text>'
            '<text x="48" y="434" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#6f4b18">Mẹo chung: Vẽ sơ đồ đoạn thẳng → Tìm tổng/hiệu số phần → Tìm giá trị 1 phần.</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T08':
        # 10x10 100-square grid with 25% shaded (5x5 block) + 3 formulas + discount
        cells = []
        for r in range(10):
            for c in range(10):
                shaded = (r < 5 and c < 5)
                fill = '#2f664b' if shaded else '#edf5e3'
                cells.append(
                    f'<rect x="{58 + c * 23}" y="{104 + r * 23}" width="23" height="23" fill="{fill}" stroke="#87a685" stroke-width="1"/>'
                )
        body = (
            # Left: 10x10 grid
            '<rect x="30" y="66" width="292" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Lưới 100 ô vuông (25%)</text>'
            + ''.join(cells) +
            '<rect x="58" y="104" width="115" height="115" fill="none" stroke="#c85a32" stroke-width="2.5"/>'
            '<text x="115" y="168" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#ffffff">25%</text>'
            '<rect x="48" y="348" width="256" height="82" rx="10" fill="#edf5e3"/>'
            '<text x="176" y="374" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">25 ô / 100 ô = 25%</text>'
            '<text x="176" y="398" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">25% = 25/100 = 1/4 = 0,25</text>'
            '<text x="176" y="420" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#466357">Toàn bộ hình = 100% = 1</text>'
            # Right: 3 core percentage formulas + discount
            '<rect x="340" y="66" width="430" height="380" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="358" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">3 dạng toán tỉ số phần trăm cốt lõi</text>'
            '<rect x="358" y="110" width="394" height="68" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="374" y="136" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">1) Tìm tỉ số % của a và b:   (a : b) × 100%</text>'
            '<text x="374" y="162" font-family="Arial,sans-serif" font-size="14" fill="#466357">VD: 12 và 40 → 12 : 40 = 0,3 = 30%</text>'
            '<rect x="358" y="188" width="394" height="68" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="374" y="214" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">2) Tìm p% của số A:   A × p : 100</text>'
            '<text x="374" y="240" font-family="Arial,sans-serif" font-size="14" fill="#466357">VD: 25% của 80 = 80 × 25 : 100 = 20</text>'
            '<rect x="358" y="266" width="394" height="68" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="374" y="292" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">3) Biết p% là B, tìm số A:   B : p × 100</text>'
            '<text x="374" y="318" font-family="Arial,sans-serif" font-size="14" fill="#466357">VD: 20% của A là 15 ⇒ A = 15 : 20 × 100 = 75</text>'
            '<rect x="358" y="346" width="394" height="84" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="1.8"/>'
            '<text x="374" y="374" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">Giảm giá &amp; Tăng giá (lấy giá gốc = 100%)</text>'
            '<text x="374" y="398" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#a8431b">• Giảm 20% ⇒ Giá bán = 100% − 20% = 80%</text>'
            '<text x="374" y="420" font-family="Arial,sans-serif" font-size="14" fill="#7a3216">• Tăng 15% ⇒ Giá mới = 100% + 15% = 115%</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G05T14':
        # Clean bar chart + 4-sector probability wheel showing k/n observed vs future
        bars_data = [('Tổ 1', 12, '#2f664b'), ('Tổ 2', 18, '#c85a32'), ('Tổ 3', 15, '#477659'), ('Tổ 4', 10, '#5b82ad')]
        grid_lines = []
        for val in (0, 5, 10, 15, 20):
            gy = 328 - val * 10
            grid_lines.append(
                f'<line x1="84" y1="{gy}" x2="404" y2="{gy}" stroke="#d5e2d0" stroke-width="1"/>'
                f'<text x="74" y="{gy + 5}" text-anchor="end" font-family="Arial,sans-serif" font-size="13" fill="#466357">{val}</text>'
            )
        bars_svg = []
        for idx, (lbl, val, col) in enumerate(bars_data):
            bx = 104 + idx * 74
            bh = val * 10
            by = 328 - bh
            bars_svg.append(
                f'<rect x="{bx}" y="{by}" width="46" height="{bh}" rx="5" fill="{col}"/>'
                f'<text x="{bx + 23}" y="{by - 6}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">{val}</text>'
                f'<text x="{bx + 23}" y="348" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">{lbl}</text>'
            )
        # 4-sector wheel centered at (606, 204), r=80
        cx, cy, r = 606, 204, 80
        body = (
            # Left: Bar chart
            '<rect x="30" y="66" width="394" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Biểu đồ cột: Số quyển sách đọc trong tháng</text>'
            + ''.join(grid_lines) +
            '<line x1="84" y1="118" x2="84" y2="328" stroke="#1d4436" stroke-width="2"/>'
            '<line x1="84" y1="328" x2="406" y2="328" stroke="#1d4436" stroke-width="2"/>'
            + ''.join(bars_svg) +
            '<rect x="48" y="366" width="358" height="64" rx="10" fill="#edf5e3"/>'
            '<text x="64" y="392" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">• Tổng số sách: 12 + 18 + 15 + 10 = 55 quyển</text>'
            '<text x="64" y="416" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">• Nhiều nhất: Tổ 2 (18) — hơn Tổ 4 là 8 quyển</text>'
            # Right: 4-sector wheel
            '<rect x="442" y="66" width="328" height="380" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="460" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Vòng quay 4 phần đều &amp; Tỉ số k/n</text>'
            # Quadrants
            f'<path d="M {cx} {cy} L {cx} {cy - r} A {r} {r} 0 0 1 {cx + r} {cy} Z" fill="#c85a32" stroke="#ffffff" stroke-width="2"/>'
            f'<path d="M {cx} {cy} L {cx + r} {cy} A {r} {r} 0 0 1 {cx} {cy + r} Z" fill="#2f664b" stroke="#ffffff" stroke-width="2"/>'
            f'<path d="M {cx} {cy} L {cx} {cy + r} A {r} {r} 0 0 1 {cx - r} {cy} Z" fill="#4c74a0" stroke="#ffffff" stroke-width="2"/>'
            f'<path d="M {cx} {cy} L {cx - r} {cy} A {r} {r} 0 0 1 {cx} {cy - r} Z" fill="#d9a441" stroke="#ffffff" stroke-width="2"/>'
            f'<circle cx="{cx}" cy="{cy}" r="10" fill="#ffffff" stroke="#1d4436" stroke-width="2"/>'
            f'<polygon points="{cx - 10},{cy - r - 12} {cx + 10},{cy - r - 12} {cx},{cy - r + 4}" fill="#1d4436"/>'
            f'<text x="{cx + 34}" y="{cy - 24}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">Đỏ</text>'
            f'<text x="{cx + 34}" y="{cy + 36}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">Xanh</text>'
            f'<text x="{cx - 34}" y="{cy + 36}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">Lam</text>'
            f'<text x="{cx - 34}" y="{cy - 24}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">Vàng</text>'
            # Formula & note
            '<rect x="460" y="302" width="292" height="128" rx="10" fill="#ffffff" stroke="#e4bc7c" stroke-width="1.5"/>'
            '<text x="476" y="328" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Tỉ số đã xảy ra = k / n</text>'
            '<text x="476" y="352" font-family="Arial,sans-serif" font-size="13" fill="#466357">Quay 20 lần có 6 lần Đỏ → tỉ số 6/20</text>'
            '<text x="476" y="380" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">⚠ Quá khứ KHÔNG ép kết quả mới:</text>'
            '<text x="476" y="400" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">Mỗi lần quay mới đều ngẫu nhiên,</text>'
            '<text x="476" y="418" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">mọi ô bằng nhau đều có cơ hội như nhau.</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T01':
        # Venn diagram A={1;2;3}, B={3;4;5}, intersection {3}, union formula, N vs N*
        body = (
            # Top-left: Venn diagram
            '<rect x="30" y="66" width="430" height="250" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Biểu đồ Ven: Tập hợp A và B</text>'
            '<circle cx="190" cy="196" r="80" fill="#edf5e3" fill-opacity="0.82" stroke="#2f664b" stroke-width="3"/>'
            '<circle cx="294" cy="196" r="80" fill="#e6eef7" fill-opacity="0.72" stroke="#4c74a0" stroke-width="3"/>'
            '<text x="116" y="132" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#2f664b">A</text>'
            '<text x="356" y="132" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1e446b">B</text>'
            '<text x="150" y="182" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">1</text>'
            '<text x="150" y="220" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">2</text>'
            '<circle cx="242" cy="196" r="22" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="242" y="204" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#c85a32">3</text>'
            '<text x="334" y="182" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1e446b">4</text>'
            '<text x="334" y="220" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1e446b">5</text>'
            '<text x="245" y="302" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">A = {1; 2; 3}  ·  B = {3; 4; 5}  ·  <tspan fill="#c85a32">A ∩ B = {3}</tspan></text>'
            # Top-right: N vs N*
            '<rect x="478" y="66" width="292" height="250" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="496" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Tập số tự nhiên ℕ và ℕ*</text>'
            '<rect x="496" y="110" width="256" height="50" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="510" y="132" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#2f664b">ℕ = {0; 1; 2; 3; ...}</text>'
            '<text x="510" y="152" font-family="Arial,sans-serif" font-size="13" fill="#466357">Có chứa số 0 (nhỏ nhất là 0)</text>'
            '<rect x="496" y="172" width="256" height="50" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="510" y="194" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">ℕ* = {1; 2; 3; ...}</text>'
            '<text x="510" y="214" font-family="Arial,sans-serif" font-size="13" fill="#7a3216">KHÔNG có số 0 (nhỏ nhất là 1)</text>'
            '<text x="496" y="252" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Ký hiệu:  ∈ (thuộc)  ·  ∉ (không thuộc)</text>'
            '<text x="496" y="278" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">VD: 0 ∈ ℕ  nhưng  0 ∉ ℕ*</text>'
            '<text x="496" y="300" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">Mỗi phần tử chỉ liệt kê MỘT lần!</text>'
            # Bottom: Inclusion-exclusion union formula
            '<rect x="30" y="332" width="740" height="114" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="52" y="362" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Công thức đếm phần tử hợp (trừ đi phần giao để không đếm trùng):</text>'
            '<rect x="52" y="376" width="696" height="52" rx="10" fill="#244d3e"/>'
            '<text x="400" y="409" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#ffffff">|A ∪ B| = |A| + |B| − |A ∩ B|    =    3 + 3 − 1 = 5 phần tử</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T03':
        # Factor tree 72 = 2^3 x 3^2 + divisibility rules 2/3/5/9 + note 1 not prime
        body = (
            # Left: Factor tree of 72
            '<rect x="30" y="66" width="340" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Sơ đồ cây phân tích 72</text>'
            # Edges
            '<line x1="200" y1="132" x2="128" y2="196" stroke="#2f664b" stroke-width="2.5"/>'
            '<line x1="200" y1="132" x2="272" y2="196" stroke="#2f664b" stroke-width="2.5"/>'
            '<line x1="128" y1="196" x2="84" y2="268" stroke="#2f664b" stroke-width="2.5"/>'
            '<line x1="128" y1="196" x2="172" y2="268" stroke="#2f664b" stroke-width="2.5"/>'
            '<line x1="172" y1="268" x2="136" y2="334" stroke="#2f664b" stroke-width="2.5"/>'
            '<line x1="172" y1="268" x2="208" y2="334" stroke="#2f664b" stroke-width="2.5"/>'
            '<line x1="272" y1="196" x2="244" y2="268" stroke="#2f664b" stroke-width="2.5"/>'
            '<line x1="272" y1="196" x2="314" y2="268" stroke="#2f664b" stroke-width="2.5"/>'
            # Composite nodes
            '<circle cx="200" cy="132" r="24" fill="#edf5e3" stroke="#2f664b" stroke-width="2.5"/>'
            '<text x="200" y="139" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">72</text>'
            '<circle cx="128" cy="196" r="20" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="128" y="203" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">8</text>'
            '<circle cx="272" cy="196" r="20" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="272" y="203" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">9</text>'
            '<circle cx="172" cy="268" r="19" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="172" y="275" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">4</text>'
            # Prime leaves (orange)
            '<circle cx="84" cy="268" r="19" fill="#c85a32"/><text x="84" y="275" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">2</text>'
            '<circle cx="136" cy="334" r="19" fill="#c85a32"/><text x="136" y="341" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">2</text>'
            '<circle cx="208" cy="334" r="19" fill="#c85a32"/><text x="208" y="341" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">2</text>'
            '<circle cx="244" cy="268" r="19" fill="#c85a32"/><text x="244" y="275" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">3</text>'
            '<circle cx="314" cy="268" r="19" fill="#c85a32"/><text x="314" y="275" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#ffffff">3</text>'
            # Formula pill
            '<rect x="52" y="376" width="296" height="52" rx="10" fill="#244d3e"/>'
            '<text x="200" y="401" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#ffffff">72 = 2 × 2 × 2 × 3 × 3 = 2³ × 3²</text>'
            '<text x="200" y="420" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#d9eed0">(Vòng cam = thừa số nguyên tố)</text>'
            # Right-top: Divisibility rules 2/3/5/9
            '<rect x="388" y="66" width="382" height="222" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="406" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Dấu hiệu chia hết cho 2, 3, 5 và 9</text>'
            '<rect x="406" y="110" width="346" height="36" rx="8" fill="#ffffff"/>'
            '<text x="420" y="134" font-family="Arial,sans-serif" font-size="15" fill="#1d4436"><tspan font-weight="700" fill="#2f664b">Chia hết 2:</tspan> chữ số tận cùng là 0, 2, 4, 6, 8</text>'
            '<rect x="406" y="152" width="346" height="36" rx="8" fill="#ffffff"/>'
            '<text x="420" y="176" font-family="Arial,sans-serif" font-size="15" fill="#1d4436"><tspan font-weight="700" fill="#2f664b">Chia hết 5:</tspan> chữ số tận cùng là 0 hoặc 5</text>'
            '<rect x="406" y="194" width="346" height="36" rx="8" fill="#ffffff"/>'
            '<text x="420" y="218" font-family="Arial,sans-serif" font-size="15" fill="#1d4436"><tspan font-weight="700" fill="#1e446b">Chia hết 3:</tspan> tổng các chữ số chia hết cho 3</text>'
            '<rect x="406" y="236" width="346" height="36" rx="8" fill="#ffffff"/>'
            '<text x="420" y="260" font-family="Arial,sans-serif" font-size="15" fill="#1d4436"><tspan font-weight="700" fill="#1e446b">Chia hết 9:</tspan> tổng các chữ số chia hết cho 9</text>'
            # Right-bottom: Prime vs Composite + note about 1
            '<rect x="388" y="304" width="382" height="142" rx="14" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="406" y="332" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">Số nguyên tố &amp; Hợp số</text>'
            '<text x="406" y="358" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• <tspan font-weight="700">Nguyên tố:</tspan> &gt; 1, chỉ có 2 ước (1 và chính nó)</text>'
            '<text x="406" y="380" font-family="Arial,sans-serif" font-size="14" fill="#466357">  VD: 2, 3, 5, 7, 11, 13... (2 là số chẵn duy nhất)</text>'
            '<rect x="404" y="394" width="350" height="38" rx="8" fill="#ffffff" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="579" y="418" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">⚠ Số 0 và số 1 KHÔNG phải số nguyên tố!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T04':
        # Side-by-side UCLN vs BCNN for 24 = 2^3 x 3 and 36 = 2^2 x 3^2
        body = (
            # Top step: prime factorization
            '<rect x="30" y="66" width="740" height="96" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Bước 1: Phân tích hai số ra thừa số nguyên tố</text>'
            '<rect x="48" y="108" width="276" height="40" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>'
            '<text x="186" y="135" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">24 = 2³ × 3¹</text>'
            '<rect x="342" y="108" width="276" height="40" rx="10" fill="#e6eef7" stroke="#5b82ad" stroke-width="1.5"/>'
            '<text x="480" y="135" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1e446b">36 = 2² × 3²</text>'
            '<text x="634" y="126" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">Thừa số chung:</text>'
            '<text x="634" y="144" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">2 và 3</text>'
            # Bottom-left: UCLN
            '<rect x="30" y="178" width="360" height="268" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<rect x="48" y="196" width="160" height="34" rx="10" fill="#2f664b"/>'
            '<text x="128" y="219" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">ƯCLN(24, 36)</text>'
            '<text x="220" y="218" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Ước chung lớn nhất</text>'
            '<text x="48" y="260" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">1) Chỉ lấy thừa số CHUNG (2 và 3)</text>'
            '<text x="48" y="286" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">2) Chọn SỐ MŨ NHỎ NHẤT</text>'
            '<rect x="48" y="302" width="324" height="54" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.8"/>'
            '<text x="210" y="336" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">ƯCLN = 2² × 3¹ = 12</text>'
            '<text x="48" y="384" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Dùng khi:</text>'
            '<text x="48" y="406" font-family="Arial,sans-serif" font-size="14" fill="#466357">• Rút gọn phân số tối giản (24/36 = 2/3)</text>'
            '<text x="48" y="428" font-family="Arial,sans-serif" font-size="14" fill="#466357">• Chia đều thành nhiều nhóm nhất</text>'
            # Bottom-right: BCNN
            '<rect x="410" y="178" width="360" height="268" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<rect x="428" y="196" width="160" height="34" rx="10" fill="#c85a32"/>'
            '<text x="508" y="219" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">BCNN(24, 36)</text>'
            '<text x="600" y="218" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a5a1e">Bội chung nhỏ nhất</text>'
            '<text x="428" y="260" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#6f4b18">1) Lấy thừa số CHUNG VÀ RIÊNG</text>'
            '<text x="428" y="286" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">2) Chọn SỐ MŨ LỚN NHẤT</text>'
            '<rect x="428" y="302" width="324" height="54" rx="10" fill="#ffffff" stroke="#b3823d" stroke-width="1.8"/>'
            '<text x="590" y="336" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#6f4b18">BCNN = 2³ × 3² = 72</text>'
            '<text x="428" y="384" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a5a1e">Dùng khi:</text>'
            '<text x="428" y="406" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">• Quy đồng mẫu số nhỏ nhất</text>'
            '<text x="428" y="428" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">• Tìm chu kỳ lặp lại cùng lúc (sau 72 ngày)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T05':
        # Integer number line -5..+5, opposite numbers -3 & +3, distance from 0, left < right
        ticks = []
        for n in range(-5, 6):
            tx = 400 + n * 60
            col = '#c85a32' if n < 0 else ('#1d4436' if n == 0 else '#2f664b')
            lbl = f'+{n}' if n > 0 else (f'−{abs(n)}' if n < 0 else '0')
            ticks.append(
                f'<line x1="{tx}" y1="186" x2="{tx}" y2="206" stroke="{col}" stroke-width="2.5"/>'
                f'<text x="{tx}" y="228" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="{col}">{lbl}</text>'
            )
        body = (
            '<rect x="30" y="66" width="740" height="222" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Trục số nguyên ℤ: Số bên TRÁI luôn nhỏ hơn số bên PHẢI</text>'
            # Main axis
            '<line x1="60" y1="196" x2="736" y2="196" stroke="#1d4436" stroke-width="3.5"/>'
            '<polygon points="736,189 752,196 736,203" fill="#1d4436"/>'
            + ''.join(ticks) +
            # Highlight dots at -3, 0, +3
            '<circle cx="220" cy="196" r="8" fill="#c85a32"/>'
            '<circle cx="400" cy="196" r="8" fill="#1d4436"/>'
            '<circle cx="580" cy="196" r="8" fill="#2f664b"/>'
            # Distance arcs from 0 to -3 and 0 to +3
            '<path d="M 220 184 Q 310 128 400 184" fill="none" stroke="#c85a32" stroke-width="2.5" stroke-dasharray="6 4"/>'
            '<path d="M 400 184 Q 490 128 580 184" fill="none" stroke="#2f664b" stroke-width="2.5" stroke-dasharray="6 4"/>'
            '<text x="310" y="148" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">3 đơn vị</text>'
            '<text x="490" y="148" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">3 đơn vị</text>'
            '<rect x="275" y="104" width="250" height="28" rx="8" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="400" y="123" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#a8431b">−3 và +3 là hai số ĐỐI NHAU</text>'
            # Region captions
            '<text x="200" y="264" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">← Số nguyên âm (nhỏ hơn 0)</text>'
            '<text x="400" y="264" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Gốc 0</text>'
            '<text x="600" y="264" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Số nguyên dương (lớn hơn 0) →</text>'
            # Bottom-left: Comparison
            '<rect x="30" y="304" width="362" height="142" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="332" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Quy tắc so sánh số nguyên</text>'
            '<text x="48" y="360" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">• Mọi số âm &lt; 0 &lt; mọi số dương</text>'
            '<text x="48" y="386" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Trên trục số: nằm bên trái thì NHỎ hơn</text>'
            '<text x="48" y="412" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">• Hai số âm: −5 &lt; −2 (vì −5 nằm trái −2)</text>'
            # Bottom-right: Opposites & trap
            '<rect x="408" y="304" width="362" height="142" rx="14" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="426" y="332" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">Số đối &amp; Bẫy hay sai</text>'
            '<text x="426" y="360" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Hai số đối cách đều 0 về hai phía</text>'
            '<text x="426" y="386" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">• Tổng hai số đối luôn bằng 0: (−3) + 3 = 0</text>'
            '<text x="426" y="416" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">⚠ Đừng nhầm −5 &gt; −2! (Nợ 5 ít hơn nợ 2)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T06':
        # Integer operations sign rules grid + bracket removal
        body = (
            # Top-left: Add & Subtract
            '<rect x="30" y="66" width="362" height="188" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Cộng &amp; Trừ số nguyên</text>'
            '<text x="48" y="124" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">• Cộng cùng dấu: cộng độ lớn, giữ dấu</text>'
            '<text x="62" y="146" font-family="Arial,sans-serif" font-size="14" fill="#466357">VD: (−4) + (−3) = −7</text>'
            '<text x="48" y="174" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">• Trái dấu, giữ dấu của số xa 0 hơn.</text>'
            '<text x="62" y="196" font-family="Arial,sans-serif" font-size="14" fill="#466357">(−7) + 4 = −(7 − 4) = −3. Hai số đối nhau có tổng 0.</text>'
            '<rect x="48" y="208" width="326" height="34" rx="8" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>'
            '<text x="211" y="230" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Trừ = Cộng số đối:  a − b = a + (−b)</text>'
            # Top-right: Multiply/Divide sign table
            '<rect x="408" y="66" width="362" height="188" rx="14" fill="#e6eef7" stroke="#5b82ad" stroke-width="2"/>'
            '<text x="426" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1e446b">Bảng dấu Nhân &amp; Chia số nguyên</text>'
            '<rect x="426" y="110" width="156" height="44" rx="8" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>'
            '<text x="504" y="138" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">(+) × (+) = (+)</text>'
            '<rect x="596" y="110" width="156" height="44" rx="8" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>'
            '<text x="674" y="138" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">(−) × (−) = (+)</text>'
            '<rect x="426" y="164" width="156" height="44" rx="8" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="504" y="192" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#a8431b">(+) × (−) = (−)</text>'
            '<rect x="596" y="164" width="156" height="44" rx="8" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="674" y="192" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#a8431b">(−) × (+) = (−)</text>'
            '<text x="589" y="236" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Cùng dấu → Dương (+)   ·   Khác dấu → Âm (−)</text>'
            # Bottom: Bracket removal rule
            '<rect x="30" y="270" width="740" height="176" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="48" y="298" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Quy tắc PHÁ NGOẶC (trọng tâm Toán 6)</text>'
            '<rect x="48" y="314" width="336" height="114" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>'
            '<text x="66" y="342" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">Trước ngoặc là dấu (+): GIỮ NGUYÊN</text>'
            '<text x="66" y="372" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">a + (b − c) = a + b − c</text>'
            '<text x="66" y="404" font-family="Arial,sans-serif" font-size="14" fill="#466357">VD: 10 + (−3 − 5) = 10 − 3 − 5 = 2</text>'
            '<rect x="404" y="314" width="348" height="114" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="422" y="342" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">Trước ngoặc là dấu (−): ĐỔI DẤU HẾT!</text>'
            '<text x="422" y="372" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">a − (b − c) = a − b + c</text>'
            '<text x="422" y="404" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#7a3216">VD: 10 − (4 − 7) = 10 − 4 + 7 = 13</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T07':
        # Grade 6 fractions with negative ints, positive denominator, reciprocal a/b * b/a = 1, 4 ops
        body = (
            # Top-left: Negative numerator/denominator & positive denom
            '<rect x="30" y="66" width="362" height="182" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Đưa về mẫu dương trước khi tính</text>'
            '<rect x="48" y="110" width="326" height="44" rx="8" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="211" y="138" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#2f664b">3 / (−4) = −3 / 4    ·    (−2)/(−5) = 2/5</text>'
            '<text x="48" y="180" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Nhân cả tử và mẫu với (−1) để mẫu dương.</text>'
            '<text x="48" y="204" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Chọn MSC = BCNN các mẫu dương.</text>'
            '<text x="48" y="228" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">• Hai phân số bằng nhau: a/b = c/d ⇔ a×d = b×c</text>'
            # Top-right: Reciprocal & opposite
            '<rect x="408" y="66" width="362" height="182" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="426" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Số đối &amp; Phân số nghịch đảo</text>'
            '<text x="426" y="128" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Số đối của a/b là −a/b   (tổng = 0)</text>'
            '<text x="426" y="154" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#8a5a1e">• Nghịch đảo của a/b là b/a   (a, b ≠ 0)</text>'
            '<rect x="426" y="168" width="326" height="44" rx="8" fill="#ffffff" stroke="#b3823d" stroke-width="1.8"/>'
            '<text x="589" y="196" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">a/b × b/a = 1   (VD: −3/5 × −5/3 = 1)</text>'
            '<text x="426" y="232" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">⚠ Nghịch đảo giữ nguyên dấu âm, không đổi dấu!</text>'
            # Bottom: 4 operations
            '<rect x="30" y="264" width="740" height="182" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="294" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Bốn phép tính phân số (kết hợp quy tắc dấu số nguyên)</text>'
            '<rect x="48" y="310" width="166" height="118" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>'
            '<text x="131" y="336" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Cộng</text>'
            '<text x="131" y="366" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">a/m + b/m</text>'
            '<text x="131" y="390" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">= (a + b) / m</text>'
            '<text x="131" y="416" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#466357">−1/4 + 3/4 = 1/2</text>'
            '<rect x="226" y="310" width="166" height="118" rx="10" fill="#e6eef7" stroke="#5b82ad" stroke-width="1.5"/>'
            '<text x="309" y="336" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">Trừ</text>'
            '<text x="309" y="366" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">a/b − c/d</text>'
            '<text x="309" y="390" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">= a/b + (−c/d)</text>'
            '<text x="309" y="416" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#35557a">1/2 − (−1/3) = 5/6</text>'
            '<rect x="404" y="310" width="166" height="118" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="1.5"/>'
            '<text x="487" y="336" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#6f4b18">Nhân</text>'
            '<text x="487" y="366" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a5a1e">a/b × c/d</text>'
            '<text x="487" y="390" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a5a1e">= (a × c)/(b × d)</text>'
            '<text x="487" y="416" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#6f4b18">Rút gọn chéo &amp; xét dấu</text>'
            '<rect x="582" y="310" width="170" height="118" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="667" y="336" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">Chia</text>'
            '<text x="667" y="366" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">a/b : c/d</text>'
            '<text x="667" y="390" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">= a/b × d/c</text>'
            '<text x="667" y="416" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#9a4a12">Nhân nghịch đảo!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T08':
        # Conversion triangle 3/4 <-> 0,75 <-> 75% + 2 core problems (find part vs find whole)
        body = (
            # Left: Conversion triangle
            '<rect x="30" y="66" width="362" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Tam giác chuyển đổi 3 dạng số</text>'
            # Connecting lines
            '<line x1="178" y1="184" x2="122" y2="274" stroke="#2f664b" stroke-width="3"/>'
            '<line x1="244" y1="184" x2="300" y2="274" stroke="#c85a32" stroke-width="3"/>'
            '<line x1="176" y1="308" x2="246" y2="308" stroke="#4c74a0" stroke-width="3"/>'
            # Top node: Fraction
            '<rect x="140" y="114" width="142" height="70" rx="12" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="211" y="142" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Phân số</text>'
            '<text x="211" y="170" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#1d4436">3/4</text>'
            # Bottom-left node: Decimal
            '<rect x="48" y="274" width="132" height="70" rx="12" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>'
            '<text x="114" y="302" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Thập phân</text>'
            '<text x="114" y="330" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#1e446b">0,75</text>'
            # Bottom-right node: Percent
            '<rect x="242" y="274" width="132" height="70" rx="12" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="308" y="302" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#a8431b">Phần trăm</text>'
            '<text x="308" y="330" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#a8431b">75%</text>'
            # Edge labels
            '<text x="108" y="230" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">3 : 4</text>'
            '<text x="316" y="230" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">× 100%</text>'
            '<text x="211" y="366" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">× 100%  ↔  : 100</text>'
            '<rect x="48" y="384" width="326" height="44" rx="10" fill="#edf5e3"/>'
            '<text x="211" y="411" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">3/4 = 0,75 = 75% (cùng một giá trị!)</text>'
            # Right: Two core problems
            '<rect x="410" y="66" width="360" height="380" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="428" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Hai bài toán cốt lõi (Phân số &amp; %)</text>'
            # Box 1
            '<rect x="428" y="114" width="324" height="148" rx="12" fill="#ffffff" stroke="#477659" stroke-width="1.8"/>'
            '<text x="444" y="142" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">Dạng 1: Tìm giá trị m/n (p%) của số a</text>'
            '<rect x="444" y="156" width="292" height="38" rx="8" fill="#edf5e3"/>'
            '<text x="590" y="181" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">Giá trị = a × m/n   (hoặc a × p%)</text>'
            '<text x="444" y="218" font-family="Arial,sans-serif" font-size="14" fill="#466357">VD: 3/4 của 80 = 80 × 3/4 = 60</text>'
            '<text x="444" y="242" font-family="Arial,sans-serif" font-size="14" fill="#466357">    75% của 80 = 80 × 0,75 = 60</text>'
            # Box 2
            '<rect x="428" y="278" width="324" height="150" rx="12" fill="#f7efdd" stroke="#b3823d" stroke-width="1.8"/>'
            '<text x="444" y="306" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#6f4b18">Dạng 2: Biết m/n (p%) là b, tìm số gốc</text>'
            '<rect x="444" y="320" width="292" height="38" rx="8" fill="#ffffff"/>'
            '<text x="590" y="345" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">Số gốc = b : (m/n)   (hoặc b : p%)</text>'
            '<text x="444" y="382" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">VD: 3/4 của x là 60 ⇒ x = 60 : 3/4 = 80</text>'
            '<text x="444" y="408" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">⚠ Tìm phần → NHÂN  ·  Tìm số gốc → CHIA!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T13':
        # Grouped double bar chart (Nam/Nu) + frequency table & total/missing group
        groups = [('6A', 18, 16), ('6B', 15, 19), ('6C', 17, 15)]
        grid_lines = []
        for val in (0, 5, 10, 15, 20):
            gy = 338 - val * 9
            grid_lines.append(
                f'<line x1="78" y1="{gy}" x2="438" y2="{gy}" stroke="#d5e2d0" stroke-width="1"/>'
                f'<text x="68" y="{gy + 5}" text-anchor="end" font-family="Arial,sans-serif" font-size="13" fill="#466357">{val}</text>'
            )
        bars = []
        for idx, (cls, boys, girls) in enumerate(groups):
            gx = 104 + idx * 112
            bh = boys * 9
            gh = girls * 9
            bars.append(
                f'<rect x="{gx}" y="{338 - bh}" width="34" height="{bh}" rx="4" fill="#2f664b"/>'
                f'<text x="{gx + 17}" y="{338 - bh - 5}" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">{boys}</text>'
                f'<rect x="{gx + 40}" y="{338 - gh}" width="34" height="{gh}" rx="4" fill="#c85a32"/>'
                f'<text x="{gx + 57}" y="{338 - gh - 5}" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">{girls}</text>'
                f'<text x="{gx + 37}" y="360" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Lớp {cls}</text>'
            )
        rows = [
            ('Lớp', 'Nam', 'Nữ', 'Tổng', True),
            ('6A', '18', '16', '34', False),
            ('6B', '15', '19', '34', False),
            ('6C', '17', '15', '32', False),
            ('Tổng', '50', '50', '100', True),
        ]
        tbl_svg = []
        for r_i, (c0, c1, c2, c3, is_hl) in enumerate(rows):
            ry = 114 + r_i * 34
            bg = '#244d3e' if r_i == 0 else ('#fde9dc' if r_i == 4 else ('#ffffff' if r_i % 2 else '#f5f9f0'))
            fg = '#ffffff' if r_i == 0 else ('#a8431b' if r_i == 4 else '#1d4436')
            tbl_svg.append(
                f'<rect x="494" y="{ry}" width="258" height="32" rx="4" fill="{bg}" stroke="#c8dac0" stroke-width="1"/>'
                f'<text x="526" y="{ry + 21}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="{"700" if is_hl else "400"}" fill="{fg}">{c0}</text>'
                f'<text x="590" y="{ry + 21}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="{"700" if is_hl else "400"}" fill="{fg}">{c1}</text>'
                f'<text x="654" y="{ry + 21}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="{"700" if is_hl else "400"}" fill="{fg}">{c2}</text>'
                f'<text x="720" y="{ry + 21}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="{fg}">{c3}</text>'
            )
        body = (
            # Left: Grouped double bar chart
            '<rect x="30" y="66" width="428" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Biểu đồ cột kép: Học sinh Nam &amp; Nữ</text>'
            # Legend
            '<rect x="278" y="110" width="16" height="14" rx="3" fill="#2f664b"/>'
            '<text x="300" y="122" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">Nam</text>'
            '<rect x="352" y="110" width="16" height="14" rx="3" fill="#c85a32"/>'
            '<text x="374" y="122" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">Nữ</text>'
            + ''.join(grid_lines) +
            '<line x1="78" y1="146" x2="78" y2="338" stroke="#1d4436" stroke-width="2"/>'
            '<line x1="78" y1="338" x2="438" y2="338" stroke="#1d4436" stroke-width="2"/>'
            + ''.join(bars) +
            '<rect x="48" y="380" width="392" height="48" rx="10" fill="#edf5e3"/>'
            '<text x="244" y="409" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Cột kép giúp so sánh trực quan 2 đối tượng cùng lúc!</text>'
            # Right: Frequency table + reading tips
            '<rect x="476" y="66" width="294" height="380" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="494" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Bảng thống kê tần số</text>'
            + ''.join(tbl_svg) +
            '<rect x="494" y="302" width="258" height="126" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="508" y="328" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Mẹo đọc &amp; kiểm tra bảng:</text>'
            '<text x="508" y="354" font-family="Arial,sans-serif" font-size="13" fill="#2f664b">• Tìm ô bị khuyết:</text>'
            '<text x="508" y="374" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">  Lấy Tổng − các nhóm đã biết</text>'
            '<text x="508" y="398" font-family="Arial,sans-serif" font-size="13" fill="#2f664b">• Tính tỉ lệ %:</text>'
            '<text x="508" y="418" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">  (Nhóm / Tổng) × 100%</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'G06T14':
        # Experimental probability spinner P(A)=k/n, merging trials, estimating N*P(A)
        # Spinner centered at (190, 202), r=76: 3/5 green (216 deg) + 2/5 orange (144 deg)
        # Start at top (190, 126), angle 216 deg clockwise -> end at x=190+76*sin(216°)=145.3, y=202-76*cos(216°)=263.5
        body = (
            # Left: Experiment spinner & P(A)=k/n
            '<rect x="30" y="66" width="320" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Phép thử lặp lại n lần</text>'
            '<circle cx="190" cy="202" r="76" fill="#c85a32" stroke="#ffffff" stroke-width="2"/>'
            '<path d="M 190 202 L 190 126 A 76 76 0 1 1 145 263 Z" fill="#2f664b" stroke="#ffffff" stroke-width="2"/>'
            '<circle cx="190" cy="202" r="9" fill="#ffffff" stroke="#1d4436" stroke-width="2"/>'
            '<polygon points="180,114 200,114 190,130" fill="#1d4436"/>'
            '<text x="224" y="206" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#ffffff">A xảy ra</text>'
            '<text x="224" y="226" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#e2efd4">(k lần)</text>'
            '<text x="148" y="182" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">Không</text>'
            '<rect x="52" y="302" width="276" height="50" rx="10" fill="#244d3e"/>'
            '<text x="190" y="334" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#ffffff">P(A) = k / n</text>'
            '<text x="190" y="378" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">k: số lần A xảy ra  ·  n: tổng lần thử</text>'
            '<text x="190" y="404" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Luôn có:  0 ≤ P(A) ≤ 1  (0% – 100%)</text>'
            '<text x="190" y="428" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#c85a32">⚠ Không viết ngược n / k!</text>'
            # Right-top: Merging two trials
            '<rect x="368" y="66" width="402" height="182" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="386" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Gộp hai đợt thử nghiệm (cộng tử &amp; mẫu)</text>'
            '<text x="386" y="124" font-family="Arial,sans-serif" font-size="14" fill="#466357">Đợt 1: k₁ lần / n₁ phép thử  ·  Đợt 2: k₂ lần / n₂ phép thử</text>'
            '<rect x="386" y="138" width="366" height="44" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.8"/>'
            '<text x="569" y="166" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">P_gộp = (k₁ + k₂) / (n₁ + n₂)</text>'
            '<text x="386" y="206" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">VD: 6/10 và 14/30 → (6+14)/(10+30) = 20/40 = 0,5</text>'
            '<text x="386" y="232" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">⚠ Không lấy trung bình cộng 2 tỉ số nếu n₁ ≠ n₂!</text>'
            # Right-bottom: Estimating for large N
            '<rect x="368" y="264" width="402" height="182" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="386" y="294" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Ước lượng số lần xảy ra cho N lớn</text>'
            '<rect x="386" y="310" width="366" height="44" rx="10" fill="#ffffff" stroke="#b3823d" stroke-width="1.8"/>'
            '<text x="569" y="338" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">Số ước lượng  ≈  N × P(A)</text>'
            '<text x="386" y="378" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">VD: 50 bóng có 2 hỏng ⇒ P = 2/50 = 0,04 (4%)</text>'
            '<text x="386" y="402" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Lô 1 000 bóng ≈ 1 000 × 0,04 = 40 bóng hỏng</text>'
            '<text x="386" y="428" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">Kết quả thực tế có thể khác dự báo.</text>'
        )
        return _svg_wrap(title, body)

    return None
