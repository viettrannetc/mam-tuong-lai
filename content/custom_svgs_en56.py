"""Custom high-clarity, kid-friendly English SVG diagrams for Grades 5 & 6 (12 topics)."""
import html


def _svg_wrap(title, body):
    t = html.escape(title)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 470">'
        '<rect width="800" height="470" rx="20" fill="#fbfcf6"/>'
        f'<text x="30" y="42" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="#1d4436">{t}</text>'
        f'{body}</svg>'
    )


def custom_english_svg(uid, title):
    """Return a valid XML SVG string for all 12 Grade 5 & 6 English topics, or None."""

    if uid == 'EN05T01':
        # Present Perfect timeline (Past --> Now), have/has + V3/ed, since vs for
        body = (
            # Top: Timeline card
            '<rect x="30" y="66" width="740" height="184" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Thì Hiện tại hoàn thành (Present Perfect): Quá khứ ──→ Hiện tại</text>'
            # Formula pill
            '<rect x="240" y="106" width="320" height="34" rx="10" fill="#244d3e"/>'
            '<text x="400" y="129" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#ffffff">S + have / has + V3 / V-ed</text>'
            # Timeline axis
            '<line x1="70" y1="196" x2="720" y2="196" stroke="#87a685" stroke-width="3"/>'
            '<polygon points="720,190 736,196 720,202" fill="#87a685"/>'
            # Past -> Now active span
            '<line x1="185" y1="196" x2="545" y2="196" stroke="#2f664b" stroke-width="7"/>'
            '<polygon points="545,187 564,196 545,205" fill="#2f664b"/>'
            '<circle cx="185" cy="196" r="9" fill="#c85a32"/>'
            '<circle cx="564" cy="196" r="9" fill="#2f664b"/>'
            '<circle cx="675" cy="196" r="6" fill="#87a685"/>'
            # Labels
            '<text x="185" y="226" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">PAST (Quá khứ)</text>'
            '<text x="564" y="226" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">NOW (Hiện tại)</text>'
            '<text x="675" y="226" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#5b6f65">Future</text>'
            '<text x="372" y="176" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Bắt đầu trong quá khứ ──→ kéo dài / còn kết quả đến NOW</text>'
            # Bottom-left: SINCE vs FOR
            '<rect x="30" y="266" width="362" height="180" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="294" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Phân biệt SINCE và FOR</text>'
            '<rect x="48" y="308" width="326" height="46" rx="10" fill="#ffffff" stroke="#477659" stroke-width="1.5"/>'
            '<text x="62" y="328" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">SINCE + mốc thời gian (từ khi nào)</text>'
            '<text x="62" y="346" font-family="Arial,sans-serif" font-size="13" fill="#466357">VD: since 2021, since Monday, since 7 a.m.</text>'
            '<rect x="48" y="362" width="326" height="46" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="62" y="382" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">FOR + khoảng thời gian (bao lâu)</text>'
            '<text x="62" y="400" font-family="Arial,sans-serif" font-size="13" fill="#7a3216">VD: for 3 years, for two weeks, for an hour</text>'
            '<text x="48" y="432" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">I/You/We/They → have   ·   He/She/It → has</text>'
            # Bottom-right: Markers & Trap
            '<rect x="408" y="266" width="362" height="180" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="426" y="294" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Từ dấu hiệu &amp; Bẫy hay gặp</text>'
            '<text x="426" y="324" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">• just, already, yet, ever, never, recently</text>'
            '<text x="426" y="348" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">• "already" (khẳng định) · "yet" (phủ định / hỏi)</text>'
            '<rect x="426" y="364" width="326" height="66" rx="10" fill="#ffffff" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="440" y="386" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">⚠ Bẫy quá khứ chấm dứt:</text>'
            '<text x="440" y="406" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">Có yesterday, last year, ... ago → dùng</text>'
            '<text x="440" y="422" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">Past Simple (KHÔNG dùng Present Perfect!)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN05T02':
        # First Conditional flow + If...not <-> Unless + Although without but
        body = (
            # Top: First Conditional flow
            '<rect x="30" y="66" width="740" height="168" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Câu điều kiện loại 1 (First Conditional): Khả năng có thật ở tương lai</text>'
            '<rect x="48" y="110" width="302" height="104" rx="12" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="199" y="138" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Mệnh đề IF (Điều kiện)</text>'
            '<text x="199" y="168" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1d4436">If + Hiện tại đơn</text>'
            '<text x="199" y="196" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#466357">If it rains tomorrow,</text>'
            # Arrow
            '<line x1="360" y1="162" x2="424" y2="162" stroke="#c85a32" stroke-width="4"/>'
            '<polygon points="424,154 440,162 424,170" fill="#c85a32"/>'
            '<rect x="450" y="110" width="302" height="104" rx="12" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>'
            '<text x="601" y="138" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">Mệnh đề chính (Kết quả)</text>'
            '<text x="601" y="168" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#1e446b">will / can + V nguyên thể</text>'
            '<text x="601" y="196" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#35557a">we will stay at home.</text>'
            # Bottom-left: If...not <-> Unless
            '<rect x="30" y="250" width="362" height="196" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="48" y="280" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Quy đổi IF ... NOT ↔ UNLESS</text>'
            '<rect x="48" y="296" width="326" height="38" rx="8" fill="#ffffff" stroke="#b3823d" stroke-width="1.5"/>'
            '<text x="211" y="321" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#c85a32">Unless  =  If ... not  (Trừ khi)</text>'
            '<text x="48" y="362" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• If you <tspan font-weight="700" fill="#c85a32">don\'t</tspan> study, you will fail.</text>'
            '<text x="48" y="388" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">= Unless you study, you will fail.</text>'
            '<text x="48" y="424" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">⚠ Sau Unless giữ động từ khẳng định (không thêm not)!</text>'
            # Bottom-right: No will in IF + Although without but
            '<rect x="408" y="250" width="362" height="196" rx="14" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="426" y="280" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">Hai lỗi ngữ pháp cực hay bị trừ điểm</text>'
            '<rect x="426" y="296" width="326" height="62" rx="8" fill="#ffffff"/>'
            '<text x="440" y="320" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">1) KHÔNG dùng "will" trong mệnh đề IF:</text>'
            '<text x="440" y="344" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">✗ If it will rain  →  ✓ If it rains</text>'
            '<rect x="426" y="368" width="326" height="62" rx="8" fill="#ffffff"/>'
            '<text x="440" y="392" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">2) ALTHOUGH KHÔNG đi cùng BUT:</text>'
            '<text x="440" y="416" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">✓ Although it rained, we went out. (bỏ "but")</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN05T03':
        # Word Formation 4-column table (Noun, Verb, Adj, Adv) + sentence slots
        cols = [
            (46, '#edf5e3', '#477659', '#1d4436', 'NOUN (Danh từ)', 'care', '-tion, -ment', '-ness, -er / -or', 'Sau a/an/the, Adj'),
            (226, '#e6eef7', '#5b82ad', '#1e446b', 'VERB (Động từ)', 'care', '-ize, -ate', '-fy, -en', 'Ngay sau chủ ngữ'),
            (406, '#f7efdd', '#b3823d', '#6f4b18', 'ADJ (Tính từ)', 'careful / -less', '-ful, -less', '-ous, -ive, -able', 'Trước N, sau be/look'),
            (586, '#fde9dc', '#c85a32', '#a8431b', 'ADV (Trạng từ)', 'carefully', 'Adj + -ly', '(fast/hard giữ)', 'Bổ nghĩa động từ'),
        ]
        col_svg = []
        for cx, bg, bd, fg, hdr, ex, suf1, suf2, pos in cols:
            mid = cx + 84
            col_svg.append(
                f'<rect x="{cx}" y="102" width="168" height="196" rx="12" fill="{bg}" stroke="{bd}" stroke-width="1.8"/>'
                f'<text x="{mid}" y="128" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="{fg}">{hdr}</text>'
                f'<rect x="{cx + 12}" y="140" width="144" height="36" rx="8" fill="#ffffff"/>'
                f'<text x="{mid}" y="164" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="{fg}">{ex}</text>'
                f'<text x="{mid}" y="200" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#466357">Hậu tố hay gặp:</text>'
                f'<text x="{mid}" y="220" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="{fg}">{suf1}</text>'
                f'<text x="{mid}" y="238" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="{fg}">{suf2}</text>'
                f'<line x1="{cx + 14}" y1="252" x2="{cx + 154}" y2="252" stroke="{bd}" stroke-width="1" stroke-opacity="0.4"/>'
                f'<text x="{mid}" y="272" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="{fg}">{pos}</text>'
            )
        body = (
            '<rect x="30" y="66" width="740" height="248" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="92" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Bảng 4 từ loại (Word Formation): Gốc từ "care"</text>'
            + ''.join(col_svg) +
            # Bottom: Sentence position example
            '<rect x="30" y="330" width="740" height="116" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="358" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Nhìn vị trí chỗ trống trong câu để chọn đúng loại từ:</text>'
            '<rect x="48" y="372" width="66" height="54" rx="8" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="81" y="398" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#466357">The</text>'
            '<text x="81" y="418" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" fill="#466357">Mạo từ</text>'
            '<rect x="126" y="372" width="144" height="54" rx="8" fill="#f7efdd" stroke="#b3823d" stroke-width="1.8"/>'
            '<text x="198" y="398" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#6f4b18">careful</text>'
            '<text x="198" y="418" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#8a5a1e">ADJ (bổ nghĩa N)</text>'
            '<rect x="282" y="372" width="136" height="54" rx="8" fill="#ffffff" stroke="#2f664b" stroke-width="1.8"/>'
            '<text x="350" y="398" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">driver</text>'
            '<text x="350" y="418" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#2f664b">NOUN (chủ ngữ)</text>'
            '<rect x="430" y="372" width="136" height="54" rx="8" fill="#e6eef7" stroke="#4c74a0" stroke-width="1.8"/>'
            '<text x="498" y="398" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1e446b">drives</text>'
            '<text x="498" y="418" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#1e446b">VERB (hành động)</text>'
            '<rect x="578" y="372" width="174" height="54" rx="8" fill="#fde9dc" stroke="#c85a32" stroke-width="1.8"/>'
            '<text x="665" y="398" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#a8431b">carefully.</text>'
            '<text x="665" y="418" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#c85a32">ADV (bổ nghĩa Verb)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN05T04':
        # Science & Social Reading 3-step scan + negative trap NOT / EXCEPT
        body = (
            '<rect x="30" y="66" width="740" height="222" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Quy trình 3 bước Đọc hiểu Khoa học &amp; Xã hội (Scan nhanh, chính xác)</text>'
            # Step 1
            '<rect x="48" y="110" width="206" height="160" rx="12" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>'
            '<rect x="64" y="124" width="84" height="26" rx="6" fill="#4c74a0"/>'
            '<text x="106" y="142" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">BƯỚC 1</text>'
            '<text x="64" y="176" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">Đọc câu hỏi trước</text>'
            '<text x="64" y="200" font-family="Arial,sans-serif" font-size="13" fill="#35557a">Gạch chân TỪ KHÓA:</text>'
            '<text x="64" y="220" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">• Tên riêng, năm, số liệu</text>'
            '<text x="64" y="240" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">• Từ hỏi (Why, How, What)</text>'
            # Arrow 1
            '<line x1="260" y1="190" x2="286" y2="190" stroke="#2f664b" stroke-width="3"/>'
            '<polygon points="286,184 298,190 286,196" fill="#2f664b"/>'
            # Step 2
            '<rect x="302" y="110" width="206" height="160" rx="12" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<rect x="318" y="124" width="84" height="26" rx="6" fill="#2f664b"/>'
            '<text x="360" y="142" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">BƯỚC 2</text>'
            '<text x="318" y="176" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Quét đoạn văn</text>'
            '<text x="318" y="200" font-family="Arial,sans-serif" font-size="13" fill="#466357">Đưa mắt tìm đúng dòng</text>'
            '<text x="318" y="220" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">• Chứa từ khóa hoặc</text>'
            '<text x="318" y="240" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">  từ đồng nghĩa (paraphrase)</text>'
            # Arrow 2
            '<line x1="514" y1="190" x2="540" y2="190" stroke="#c85a32" stroke-width="3"/>'
            '<polygon points="540,184 552,190 540,196" fill="#c85a32"/>'
            # Step 3
            '<rect x="556" y="110" width="196" height="160" rx="12" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<rect x="572" y="124" width="84" height="26" rx="6" fill="#c85a32"/>'
            '<text x="614" y="142" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff">BƯỚC 3</text>'
            '<text x="572" y="176" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">Bắt bẫy phủ định</text>'
            '<text x="572" y="200" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">NOT · EXCEPT · FALSE</text>'
            '<text x="572" y="222" font-family="Arial,sans-serif" font-size="13" fill="#7a3216">Đánh dấu ✓ 3 câu đúng,</text>'
            '<text x="572" y="242" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#7a3216">chọn câu sai còn lại!</text>'
            # Bottom golden checklist
            '<rect x="30" y="304" width="740" height="142" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="48" y="334" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Ba nguyên tắc tránh bẫy đọc hiểu:</text>'
            '<text x="48" y="366" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">1) Chỉ căn cứ vào BÀI ĐỌC — không tự suy đoán bằng kiến thức bên ngoài.</text>'
            '<text x="48" y="394" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">2) Cảnh giác từ tuyệt đối (<tspan font-weight="700" fill="#c85a32">all, always, never, only</tspan>) khi bài viết chỉ nói "some / most / often".</text>'
            '<text x="48" y="422" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">3) Đọc cả câu trước và câu sau câu chứa từ khóa để không bỏ sót từ nối ngược (<tspan font-weight="700">however, but</tspan>).</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN05T05':
        # Logic Elimination 3x3 grid + arrow order A > B > C + circular table
        headers = ['Red', 'Blue', 'Green']
        names = ['An', 'Bình', 'Chi']
        marks = [
            ['✗', '✓', '✗'],
            ['✓', '✗', '✗'],
            ['✗', '✗', '✓'],
        ]
        grid_svg = []
        # Header cells
        for j, h in enumerate(headers):
            gx = 132 + j * 80
            grid_svg.append(
                f'<rect x="{gx}" y="114" width="76" height="36" rx="6" fill="#244d3e"/>'
                f'<text x="{gx + 38}" y="138" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">{h}</text>'
            )
        for i, name in enumerate(names):
            gy = 156 + i * 48
            grid_svg.append(
                f'<rect x="52" y="{gy}" width="74" height="42" rx="6" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>'
                f'<text x="89" y="{gy + 26}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">{name}</text>'
            )
            for j in range(3):
                gx = 132 + j * 80
                mk = marks[i][j]
                is_yes = (mk == '✓')
                bg = '#edf5e3' if is_yes else '#fde9dc'
                fg = '#2f664b' if is_yes else '#c85a32'
                grid_svg.append(
                    f'<rect x="{gx}" y="{gy}" width="76" height="42" rx="6" fill="{bg}" stroke="#c8dac0" stroke-width="1.5"/>'
                    f'<text x="{gx + 38}" y="{gy + 28}" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" font-weight="700" fill="{fg}">{mk}</text>'
                )
        body = (
            # Left: 3x3 logic elimination grid
            '<rect x="30" y="66" width="372" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Bảng loại trừ 3×3 (✓ Chọn / ✗ Loại)</text>'
            + ''.join(grid_svg) +
            '<rect x="50" y="314" width="332" height="114" rx="10" fill="#edf5e3"/>'
            '<text x="64" y="340" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Cách giải bảng loại trừ siêu nhanh:</text>'
            '<text x="64" y="366" font-family="Arial,sans-serif" font-size="13" fill="#2f664b">1) Đọc manh mối phủ định ("not Red") → điền ✗.</text>'
            '<text x="64" y="390" font-family="Arial,sans-serif" font-size="13" fill="#2f664b">2) Hàng/cột còn 1 ô trống → điền ✓ ngay.</text>'
            '<text x="64" y="414" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">3) Có 1 dấu ✓ → gạch ✗ cả HÀNG và CỘT đó!</text>'
            # Right-top: Order chain A > B > C
            '<rect x="420" y="66" width="350" height="180" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="438" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Sắp xếp thứ tự (Order &amp; Rank)</text>'
            '<rect x="454" y="114" width="66" height="44" rx="10" fill="#2f664b"/>'
            '<text x="487" y="143" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#ffffff">A</text>'
            '<text x="542" y="143" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#c85a32">&gt;</text>'
            '<rect x="564" y="114" width="66" height="44" rx="10" fill="#477659"/>'
            '<text x="597" y="143" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#ffffff">B</text>'
            '<text x="652" y="143" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="#c85a32">&gt;</text>'
            '<rect x="674" y="114" width="66" height="44" rx="10" fill="#6b9178"/>'
            '<text x="707" y="143" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#ffffff">C</text>'
            '<text x="438" y="188" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• "A is taller than B" → ghi ngay A &gt; B</text>'
            '<text x="438" y="212" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• "C is shorter than B" → B &gt; C ⇒ A &gt; B &gt; C</text>'
            '<text x="438" y="234" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">Luôn giữ 1 chiều duy nhất (Lớn → Bé)!</text>'
            # Right-bottom: Circular table
            '<rect x="420" y="262" width="350" height="184" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="438" y="290" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Bàn tròn (Circular Table)</text>'
            '<circle cx="516" cy="366" r="40" fill="#ffffff" stroke="#b3823d" stroke-width="2.5"/>'
            '<text x="516" y="371" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#8a5a1e">Tâm</text>'
            '<circle cx="516" cy="316" r="14" fill="#2f664b"/><text x="516" y="321" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#ffffff">A</text>'
            '<circle cx="566" cy="366" r="14" fill="#4c74a0"/><text x="566" y="371" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#ffffff">B</text>'
            '<circle cx="516" cy="416" r="14" fill="#c85a32"/><text x="516" y="421" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#ffffff">C</text>'
            '<circle cx="466" cy="366" r="14" fill="#8a5a1e"/><text x="466" y="371" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#ffffff">D</text>'
            '<line x1="516" y1="330" x2="516" y2="402" stroke="#c85a32" stroke-width="1.5" stroke-dasharray="4 3"/>'
            '<text x="596" y="334" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">• Opposite = đối diện</text>'
            '<text x="596" y="356" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">  (A đối diện C)</text>'
            '<text x="596" y="384" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">• Left / Right:</text>'
            '<text x="596" y="404" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">  tính theo người ngồi</text>'
            '<text x="596" y="422" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">  quay mặt vào tâm!</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN05T06':
        # Schedule & Case Checking timetable Mon-Fri + valid cases checklist
        slots = [
            ('Mon', 'Math', 'Cố định ✓', '#edf5e3', '#2f664b'),
            ('Tue', 'English', 'Trước Art', '#e6eef7', '#4c74a0'),
            ('Wed', 'Art', 'Cấm PE ✗', '#f7efdd', '#b3823d'),
            ('Thu', 'Music', 'Sau Art', '#edf5e3', '#477659'),
            ('Fri', 'PE', 'Ô trống cuối', '#fde9dc', '#c85a32'),
        ]
        slot_svg = []
        for idx, (day, subj, note, bg, bd) in enumerate(slots):
            sx = 48 + idx * 142
            mid = sx + 66
            slot_svg.append(
                f'<rect x="{sx}" y="106" width="132" height="34" rx="8" fill="{bd}"/>'
                f'<text x="{mid}" y="129" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">{day}</text>'
                f'<rect x="{sx}" y="146" width="132" height="106" rx="10" fill="{bg}" stroke="{bd}" stroke-width="1.8"/>'
                f'<text x="{mid}" y="192" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#1d4436">{subj}</text>'
                f'<rect x="{sx + 10}" y="212" width="112" height="26" rx="6" fill="#ffffff"/>'
                f'<text x="{mid}" y="229" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="{bd}">{note}</text>'
            )
        body = (
            # Top: Timetable Mon-Fri
            '<rect x="30" y="66" width="740" height="206" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Lập bảng lịch theo khung ngày (Mon – Fri): Khóa chắc từng ô</text>'
            + ''.join(slot_svg) +
            # Bottom-left: Step-by-step scheduling
            '<rect x="30" y="288" width="362" height="158" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="316" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">3 bước điền lịch không bị rối</text>'
            '<text x="48" y="346" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">1) Điền dữ kiện CỐ ĐỊNH trước ("Math on Mon").</text>'
            '<text x="48" y="376" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">2) Đánh dấu ✗ các ô CẤM ("PE is not on Wed").</text>'
            '<text x="48" y="406" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">3) Đặt cặp liền kề ("English right before Art").</text>'
            '<text x="48" y="432" font-family="Arial,sans-serif" font-size="13" fill="#466357">Kiểm tra lại từng điều kiện của đề sau khi điền xong.</text>'
            # Bottom-right: Case checking checklist
            '<rect x="408" y="288" width="362" height="158" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="426" y="316" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Liệt kê &amp; Soát trường hợp (Cases)</text>'
            '<text x="426" y="344" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Liệt kê theo thứ tự (A → B → C) để KHÔNG lặp.</text>'
            '<text x="426" y="370" font-family="Arial,sans-serif" font-size="14" fill="#1d4436">• Gạch bỏ ngay trường hợp vi phạm 1 điều kiện:</text>'
            '<rect x="426" y="384" width="102" height="44" rx="8" fill="#edf5e3" stroke="#2f664b" stroke-width="1.5"/>'
            '<text x="477" y="411" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Case 1 ✓</text>'
            '<rect x="538" y="384" width="102" height="44" rx="8" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="589" y="411" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">Case 2 ✗</text>'
            '<rect x="650" y="384" width="102" height="44" rx="8" fill="#edf5e3" stroke="#2f664b" stroke-width="1.5"/>'
            '<text x="701" y="411" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Case 3 ✓</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN06T01':
        # 4 Tenses Map + While + Past Continuous
        body = (
            # Top-left: Present Simple
            '<rect x="30" y="66" width="362" height="136" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">1. Present Simple (Hiện tại đơn)</text>'
            '<text x="48" y="122" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">S + V(s/es)  ·  Thói quen, sự thật</text>'
            '<rect x="48" y="136" width="326" height="50" rx="8" fill="#ffffff"/>'
            '<text x="60" y="158" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#466357">Dấu hiệu: always, usually, often, every day</text>'
            '<text x="60" y="178" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">VD: She <tspan font-weight="700">walks</tspan> to school every morning.</text>'
            # Top-right: Present Continuous
            '<rect x="408" y="66" width="362" height="136" rx="14" fill="#e6eef7" stroke="#5b82ad" stroke-width="2"/>'
            '<text x="426" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1e446b">2. Present Continuous (HT tiếp diễn)</text>'
            '<text x="426" y="122" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">S + am/is/are + V-ing  ·  Đang xảy ra</text>'
            '<rect x="426" y="136" width="326" height="50" rx="8" fill="#ffffff"/>'
            '<text x="438" y="158" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#35557a">Dấu hiệu: now, right now, at the moment, Look!</text>'
            '<text x="438" y="178" font-family="Arial,sans-serif" font-size="13" fill="#1e446b">VD: Look! The bus <tspan font-weight="700">is coming</tspan>.</text>'
            # Bottom-left: Past Simple
            '<rect x="30" y="218" width="362" height="136" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="48" y="246" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">3. Past Simple (Quá khứ đơn)</text>'
            '<text x="48" y="274" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#8a5a1e">S + V2 / V-ed  ·  Đã xảy ra &amp; chấm dứt</text>'
            '<rect x="48" y="288" width="326" height="50" rx="8" fill="#ffffff"/>'
            '<text x="60" y="310" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#6f4b18">Dấu hiệu: yesterday, last week, ... ago, in 2022</text>'
            '<text x="60" y="330" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">VD: We <tspan font-weight="700">visited</tspan> the museum yesterday.</text>'
            # Bottom-right: Future
            '<rect x="408" y="218" width="362" height="136" rx="14" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="426" y="246" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">4. Future (Tương lai: will / going to)</text>'
            '<text x="426" y="274" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">S + will + V₀  ·  Dự đoán / dự định</text>'
            '<rect x="426" y="288" width="326" height="50" rx="8" fill="#ffffff"/>'
            '<text x="438" y="310" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">Dấu hiệu: tomorrow, next month, soon, in 2030</text>'
            '<text x="438" y="330" font-family="Arial,sans-serif" font-size="13" fill="#7a3216">VD: They <tspan font-weight="700">will travel</tspan> to Da Nang next week.</text>'
            # Bottom dark banner: While + Past Continuous
            '<rect x="30" y="370" width="740" height="76" rx="14" fill="#244d3e"/>'
            '<text x="400" y="401" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#ffffff">Cấu trúc hay thi:  WHILE + Past Continuous (was/were + V-ing)  ←→  WHEN + Past Simple</text>'
            '<text x="400" y="428" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#e2efd4">VD: While I was reading a book, the phone rang.  (việc đang diễn ra bị việc ngắn xen vào)</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN06T02':
        # KET Signs & Notices decoding: NOTICE BOX -> Who? Purpose? Rule/Time? + avoid word-spotting
        body = (
            # Left: Visual Notice Sign
            '<rect x="30" y="66" width="308" height="380" rx="14" fill="#ffffff" stroke="#244d3e" stroke-width="3"/>'
            '<rect x="30" y="66" width="308" height="54" rx="12" fill="#c85a32"/>'
            '<text x="184" y="100" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#ffffff">LIBRARY NOTICE</text>'
            '<rect x="50" y="142" width="268" height="206" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="1.5"/>'
            '<text x="184" y="182" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">Students must return</text>'
            '<text x="184" y="212" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">borrowed books before</text>'
            '<text x="184" y="242" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">5 p.m. on Friday.</text>'
            '<line x1="80" y1="264" x2="288" y2="264" stroke="#b3823d" stroke-width="1.2" stroke-dasharray="4 4"/>'
            '<text x="184" y="294" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#6f4b18">Late fee: $1 per day</text>'
            '<text x="184" y="324" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">Ask desk staff to renew.</text>'
            '<rect x="50" y="366" width="268" height="60" rx="10" fill="#edf5e3"/>'
            '<text x="184" y="392" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">Đọc TOÀN BỘ thông điệp,</text>'
            '<text x="184" y="414" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#2f664b">tìm ý tương đương — đừng nhìn 1 từ!</text>'
            # Arrow from Notice to 3 questions
            '<line x1="342" y1="190" x2="364" y2="190" stroke="#2f664b" stroke-width="3"/>'
            '<polygon points="364,184 376,190 364,196" fill="#2f664b"/>'
            # Right-top: 3 decoding questions
            '<rect x="378" y="66" width="392" height="246" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="396" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Giải mã biển báo KET trong 3 câu hỏi</text>'
            '<rect x="396" y="112" width="356" height="54" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="412" y="134" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#2f664b">1. WHO? (Gửi cho ai?)</text>'
            '<text x="412" y="156" font-family="Arial,sans-serif" font-size="13" fill="#466357">Students — học sinh đang mượn sách thư viện.</text>'
            '<rect x="396" y="176" width="356" height="54" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="412" y="198" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">2. PURPOSE? (Thông báo để làm gì?)</text>'
            '<text x="412" y="220" font-family="Arial,sans-serif" font-size="13" fill="#35557a">Nhắc hạn trả sách &amp; cảnh báo phí trả muộn.</text>'
            '<rect x="396" y="240" width="356" height="54" rx="10" fill="#ffffff" stroke="#c8dac0" stroke-width="1.5"/>'
            '<text x="412" y="262" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">3. RULE / TIME? (Quy định &amp; mốc giờ?)</text>'
            '<text x="412" y="284" font-family="Arial,sans-serif" font-size="13" fill="#7a3216">Phải trả trước 5 p.m. Thứ Sáu (hoặc xin gia hạn).</text>'
            # Right-bottom: Avoid word-spotting trap
            '<rect x="378" y="328" width="392" height="118" rx="14" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="396" y="356" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">⚠ Tránh bẫy "Word-Spotting" (Bắt từ giống nhau)</text>'
            '<text x="396" y="384" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">Đáp án sai hay lặp y nguyên chữ trên biển nhưng đổi nghĩa!</text>'
            '<text x="396" y="408" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">Đáp án ĐÚNG dùng diễn đạt lại (paraphrase):</text>'
            '<text x="396" y="430" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">"before 5 p.m."  ≈  "no later than 5 p.m."</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN06T03':
        # Connectors Bridge: Cause, Effect, Contrast + no although...but
        body = (
            # Card 1: Cause
            '<rect x="30" y="66" width="236" height="260" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<rect x="46" y="84" width="204" height="34" rx="8" fill="#2f664b"/>'
            '<text x="148" y="107" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#ffffff">CAUSE (Nguyên nhân)</text>'
            '<text x="48" y="148" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">• because + S + V</text>'
            '<text x="48" y="176" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">• since / as + S + V</text>'
            '<text x="48" y="204" font-family="Arial,sans-serif" font-size="14" fill="#2f664b">• because of + N / V-ing</text>'
            '<rect x="46" y="226" width="204" height="82" rx="10" fill="#ffffff"/>'
            '<text x="58" y="250" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#2f664b">Ví dụ:</text>'
            '<text x="58" y="272" font-family="Arial,sans-serif" font-size="13" fill="#1d4436">We stayed inside</text>'
            '<text x="58" y="292" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">because it rained.</text>'
            # Card 2: Effect
            '<rect x="282" y="66" width="236" height="260" rx="14" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>'
            '<rect x="298" y="84" width="204" height="34" rx="8" fill="#4c74a0"/>'
            '<text x="400" y="107" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#ffffff">EFFECT (Kết quả)</text>'
            '<text x="300" y="148" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">• , so + S + V</text>'
            '<text x="300" y="176" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">• ; therefore, + S + V</text>'
            '<text x="300" y="204" font-family="Arial,sans-serif" font-size="14" fill="#35557a">• As a result, + S + V</text>'
            '<rect x="298" y="226" width="204" height="82" rx="10" fill="#ffffff"/>'
            '<text x="310" y="250" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">Ví dụ:</text>'
            '<text x="310" y="272" font-family="Arial,sans-serif" font-size="13" fill="#1e446b">It rained heavily,</text>'
            '<text x="310" y="292" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">so we stayed inside.</text>'
            # Card 3: Contrast
            '<rect x="534" y="66" width="236" height="260" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<rect x="550" y="84" width="204" height="34" rx="8" fill="#b3823d"/>'
            '<text x="652" y="107" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#ffffff">CONTRAST (Đối lập)</text>'
            '<text x="552" y="148" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#6f4b18">• although / though + S+V</text>'
            '<text x="552" y="176" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#6f4b18">• however, / yet / but</text>'
            '<text x="552" y="204" font-family="Arial,sans-serif" font-size="14" fill="#8a5a1e">• despite + N / V-ing</text>'
            '<rect x="550" y="226" width="204" height="82" rx="10" fill="#ffffff"/>'
            '<text x="562" y="250" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#8a5a1e">Ví dụ:</text>'
            '<text x="562" y="272" font-family="Arial,sans-serif" font-size="13" fill="#6f4b18">Although it rained,</text>'
            '<text x="562" y="292" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#6f4b18">we still went out.</text>'
            # Bottom warning banner
            '<rect x="30" y="342" width="740" height="104" rx="14" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="50" y="370" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">⚠ QUY TẮC CẤM DÙNG KÉP (2 mệnh đề chỉ dùng ĐÚNG 1 từ nối!):</text>'
            '<text x="50" y="400" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">✗ Although he was tired, BUT he finished.   <tspan fill="#2f664b">→  ✓ Although he was tired, he finished.</tspan></text>'
            '<text x="50" y="428" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">✗ Because it rained, SO we cancelled.       <tspan fill="#2f664b">→  ✓ Because it rained, we cancelled.</tspan></text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN06T04':
        # Quantifiers & Venn (All/Every, None, Only) + trap If P->Q != Q->P -> Not enough info
        body = (
            # Left: Venn diagrams for All / None / Some & Only
            '<rect x="30" y="66" width="366" height="380" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Sơ đồ Ven cho Lượng từ (Quantifiers)</text>'
            # Mini-Venn 1: All / Every (nested)
            '<rect x="48" y="110" width="158" height="132" rx="10" fill="#edf5e3" stroke="#477659" stroke-width="1.5"/>'
            '<circle cx="127" cy="168" r="44" fill="#ffffff" stroke="#2f664b" stroke-width="2"/>'
            '<circle cx="127" cy="176" r="24" fill="#2f664b"/>'
            '<text x="127" y="139" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#2f664b">Q</text>'
            '<text x="127" y="181" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#ffffff">P</text>'
            '<text x="127" y="232" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1d4436">All / Every P is Q</text>'
            # Mini-Venn 2: None (disjoint)
            '<rect x="220" y="110" width="158" height="132" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="1.5"/>'
            '<circle cx="268" cy="168" r="28" fill="#ffffff" stroke="#c85a32" stroke-width="2"/>'
            '<circle cx="332" cy="168" r="28" fill="#ffffff" stroke="#4c74a0" stroke-width="2"/>'
            '<text x="268" y="173" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#c85a32">P</text>'
            '<text x="332" y="173" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">Q</text>'
            '<text x="299" y="232" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">None (No P is Q)</text>'
            # Mini-Venn 3: Some & Only
            '<rect x="48" y="256" width="330" height="172" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="1.5"/>'
            '<circle cx="152" cy="322" r="42" fill="#edf5e3" fill-opacity="0.8" stroke="#2f664b" stroke-width="2"/>'
            '<circle cx="206" cy="322" r="42" fill="#e6eef7" fill-opacity="0.7" stroke="#4c74a0" stroke-width="2"/>'
            '<text x="132" y="327" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">P</text>'
            '<text x="226" y="327" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1e446b">Q</text>'
            '<text x="179" y="326" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#c85a32">Some</text>'
            '<text x="213" y="388" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#6f4b18">"Some P are Q" ≠ "All P are Q"</text>'
            '<text x="213" y="410" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">"Only Q are P"  ⇔  All P are inside Q!</text>'
            # Right-top: Implication trap
            '<rect x="412" y="66" width="358" height="196" rx="14" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="430" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">⚠ Bẫy suy ngược mệnh đề (If P → Q)</text>'
            '<rect x="430" y="110" width="322" height="40" rx="8" fill="#ffffff"/>'
            '<text x="591" y="136" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Cho:  If P → Q  (Mưa → Đường ướt)</text>'
            '<text x="430" y="176" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">✗ SAI khi đảo ngược:  Q → P</text>'
            '<text x="444" y="198" font-family="Arial,sans-serif" font-size="13" fill="#7a3216">(Đường ướt chưa chắc do mưa — có thể xe tưới!)</text>'
            '<text x="430" y="226" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">✓ ĐÚNG (phản đảo):  not Q → not P</text>'
            '<text x="444" y="248" font-family="Arial,sans-serif" font-size="13" fill="#466357">(Đường khô ⇒ chắc chắn không mưa)</text>'
            # Right-bottom: Not enough information
            '<rect x="412" y="278" width="358" height="168" rx="14" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>'
            '<text x="430" y="308" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1e446b">Khi nào chọn "Not enough info"?</text>'
            '<text x="430" y="340" font-family="Arial,sans-serif" font-size="14" fill="#1e446b">• Nếu tìm được 2 hình vẽ đều ĐÚNG đề</text>'
            '<text x="430" y="362" font-family="Arial,sans-serif" font-size="14" fill="#1e446b">  nhưng cho kết luận trái ngược nhau:</text>'
            '<rect x="430" y="378" width="322" height="50" rx="10" fill="#ffffff" stroke="#4c74a0" stroke-width="1.5"/>'
            '<text x="591" y="400" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1e446b">→ Không đủ dữ kiện để kết luận!</text>'
            '<text x="591" y="418" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#35557a">(Chọn "Not enough information" / "Cannot be determined")</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN06T05':
        # Active -> Passive transformation with crossing arrows
        body = (
            '<rect x="30" y="66" width="740" height="260" rx="14" fill="#ffffff" stroke="#c8dac0" stroke-width="2"/>'
            '<text x="48" y="94" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">Chuyển Câu Chủ động (Active) → Câu Bị động (Passive)</text>'
            # Row 1: Active
            '<text x="48" y="138" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#466357">ACTIVE:</text>'
            '<rect x="116" y="110" width="176" height="50" rx="10" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="204" y="132" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#2f664b">Subject (Chủ ngữ)</text>'
            '<text x="204" y="152" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">The chef</text>'
            '<rect x="316" y="110" width="168" height="50" rx="10" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="400" y="132" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#8a5a1e">Verb (Động từ)</text>'
            '<text x="400" y="152" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#6f4b18">cooks</text>'
            '<rect x="508" y="110" width="224" height="50" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>'
            '<text x="620" y="132" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#1e446b">Object (Tân ngữ)</text>'
            '<text x="620" y="152" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1e446b">the meal.</text>'
            # Crossing arrows
            # Object -> new Subject (blue)
            '<line x1="600" y1="162" x2="220" y2="244" stroke="#4c74a0" stroke-width="3.2"/>'
            '<polygon points="222,237 208,246 225,249" fill="#4c74a0"/>'
            # Subject -> by + Subject (green)
            '<line x1="224" y1="162" x2="604" y2="244" stroke="#2f664b" stroke-width="3.2" stroke-dasharray="7 4"/>'
            '<polygon points="601,237 616,246 599,249" fill="#2f664b"/>'
            # Verb -> be + V3 (orange vertical)
            '<line x1="400" y1="162" x2="400" y2="240" stroke="#c85a32" stroke-width="3.5"/>'
            '<polygon points="393,238 400,250 407,238" fill="#c85a32"/>'
            # Row 2: Passive
            '<text x="48" y="280" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#a8431b">PASSIVE:</text>'
            '<rect x="116" y="252" width="166" height="56" rx="10" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>'
            '<text x="199" y="274" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#1e446b">Object lên đầu</text>'
            '<text x="199" y="296" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1e446b">The meal</text>'
            '<rect x="296" y="252" width="222" height="56" rx="10" fill="#fde9dc" stroke="#c85a32" stroke-width="2.2"/>'
            '<text x="407" y="274" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#a8431b">am/is/are/was/were + V3</text>'
            '<text x="407" y="296" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#c85a32">is cooked</text>'
            '<rect x="532" y="252" width="200" height="56" rx="10" fill="#edf5e3" stroke="#2f664b" stroke-width="2"/>'
            '<text x="632" y="274" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#2f664b">by + Subject</text>'
            '<text x="632" y="296" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1d4436">by the chef.</text>'
            # Bottom tense formula box
            '<rect x="30" y="342" width="740" height="104" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="50" y="370" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">Chia động từ TO BE đúng thì của câu chủ động + luôn dùng V3 / V-ed:</text>'
            '<text x="50" y="398" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">• Present Simple: am / is / are + V3      ·      Past Simple: was / were + V3</text>'
            '<text x="50" y="426" font-family="Arial,sans-serif" font-size="14" fill="#466357">• Modal / Future: will / can + be + V3   ·   Bỏ "by people / by someone" khi không rõ ai.</text>'
        )
        return _svg_wrap(title, body)

    if uid == 'EN06T06':
        # Counting & Cases in English: Multiplication, Pairing, Exclusion, LCM cycle
        body = (
            # Top-left: Multiplication rule
            '<rect x="30" y="66" width="362" height="182" rx="14" fill="#edf5e3" stroke="#477659" stroke-width="2"/>'
            '<text x="48" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1d4436">1. Multiplication Rule (Quy tắc nhân)</text>'
            '<rect x="48" y="112" width="96" height="44" rx="8" fill="#ffffff" stroke="#2f664b" stroke-width="1.5"/>'
            '<text x="96" y="139" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">3 shirts</text>'
            '<text x="160" y="140" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#c85a32">×</text>'
            '<rect x="176" y="112" width="96" height="44" rx="8" fill="#ffffff" stroke="#2f664b" stroke-width="1.5"/>'
            '<text x="224" y="139" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#1d4436">4 pants</text>'
            '<text x="288" y="140" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#1d4436">=</text>'
            '<rect x="304" y="112" width="70" height="44" rx="8" fill="#2f664b"/>'
            '<text x="339" y="139" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#ffffff">12</text>'
            '<text x="48" y="186" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#2f664b">• Chọn nhiều bước liên tiếp → NHÂN.</text>'
            '<text x="48" y="212" font-family="Arial,sans-serif" font-size="14" fill="#466357">• Chọn 1 trong 2 nhóm rời nhau → CỘNG.</text>'
            '<text x="48" y="234" font-family="Arial,sans-serif" font-size="13" fill="#466357">Keywords: "how many combinations / ways"</text>'
            # Top-right: Pairing / Handshakes
            '<rect x="408" y="66" width="362" height="182" rx="14" fill="#e6eef7" stroke="#4c74a0" stroke-width="2"/>'
            '<text x="426" y="96" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#1e446b">2. Pairing / Handshakes (Ghép cặp)</text>'
            # 4-node complete graph (6 edges)
            '<line x1="456" y1="126" x2="532" y2="126" stroke="#4c74a0" stroke-width="2"/>'
            '<line x1="456" y1="184" x2="532" y2="184" stroke="#4c74a0" stroke-width="2"/>'
            '<line x1="456" y1="126" x2="456" y2="184" stroke="#4c74a0" stroke-width="2"/>'
            '<line x1="532" y1="126" x2="532" y2="184" stroke="#4c74a0" stroke-width="2"/>'
            '<line x1="456" y1="126" x2="532" y2="184" stroke="#c85a32" stroke-width="2"/>'
            '<line x1="532" y1="126" x2="456" y2="184" stroke="#c85a32" stroke-width="2"/>'
            '<circle cx="456" cy="126" r="8" fill="#1e446b"/><circle cx="532" cy="126" r="8" fill="#1e446b"/>'
            '<circle cx="456" cy="184" r="8" fill="#1e446b"/><circle cx="532" cy="184" r="8" fill="#1e446b"/>'
            '<rect x="556" y="114" width="196" height="46" rx="8" fill="#ffffff" stroke="#4c74a0" stroke-width="1.5"/>'
            '<text x="654" y="143" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#1e446b">n × (n − 1) : 2</text>'
            '<text x="556" y="182" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#1e446b">4 bạn bắt tay nhau:</text>'
            '<text x="556" y="200" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#c85a32">4 × 3 : 2 = 6 cái</text>'
            '<text x="426" y="234" font-family="Arial,sans-serif" font-size="13" fill="#35557a">Chia 2 vì cặp (A, B) trùng với (B, A)!</text>'
            # Bottom-left: Exclusion / Overlap
            '<rect x="30" y="264" width="362" height="182" rx="14" fill="#f7efdd" stroke="#b3823d" stroke-width="2"/>'
            '<text x="48" y="294" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">3. Exclusion &amp; Overlap (Loại trừ trùng)</text>'
            '<rect x="48" y="310" width="326" height="42" rx="8" fill="#ffffff" stroke="#b3823d" stroke-width="1.5"/>'
            '<text x="211" y="337" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#6f4b18">Total = |A| + |B| − |Both|</text>'
            '<text x="48" y="378" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">• Đếm phần bù (Complement):</text>'
            '<text x="62" y="400" font-family="Arial,sans-serif" font-size="14" fill="#6f4b18">Valid cases = All cases − Forbidden cases</text>'
            '<text x="48" y="428" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">⚠ Đừng quên trừ phần bị đếm trùng (Both)!</text>'
            # Bottom-right: LCM Cycle
            '<rect x="408" y="264" width="362" height="182" rx="14" fill="#fde9dc" stroke="#c85a32" stroke-width="2"/>'
            '<text x="426" y="294" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#a8431b">4. LCM Cycle (Chu kỳ lặp lại cùng lúc)</text>'
            # Mini timeline for A (every 4 days) & B (every 6 days) meeting at 12
            '<line x1="446" y1="340" x2="736" y2="340" stroke="#87a685" stroke-width="2.5"/>'
            '<circle cx="446" cy="340" r="6" fill="#1d4436"/><text x="446" y="362" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#1d4436">0</text>'
            '<circle cx="536" cy="340" r="6" fill="#2f664b"/><text x="536" y="326" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#2f664b">4 (A)</text>'
            '<circle cx="581" cy="340" r="6" fill="#4c74a0"/><text x="581" y="362" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#1e446b">6 (B)</text>'
            '<circle cx="626" cy="340" r="6" fill="#2f664b"/><text x="626" y="326" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#2f664b">8 (A)</text>'
            '<circle cx="716" cy="340" r="9" fill="#c85a32"/><text x="716" y="324" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#c85a32">12 (A&amp;B)</text>'
            '<rect x="426" y="378" width="326" height="50" rx="10" fill="#ffffff" stroke="#c85a32" stroke-width="1.5"/>'
            '<text x="589" y="400" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#a8431b">Every 4 days &amp; every 6 days</text>'
            '<text x="589" y="420" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#1d4436">→ Meet again after LCM(4, 6) = 12 days!</text>'
        )
        return _svg_wrap(title, body)

    return None
