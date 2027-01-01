"""Attach exact, verified lesson references (refs) for Grade 5 & 6 Math questions."""

# Every (uid, lesson_index) note is verified 1-to-1 against deep_math_g5_v2.py and deep_math_g6_v2.py
LESSON_NOTES = {
    # Grade 5
    ('G05T01', 0): 'Phân số tương đương, rút gọn, quy đồng và cộng/trừ phân số',
    ('G05T01', 1): 'Hỗn số và bốn phép tính nhân, chia phân số',
    ('G05T01', 2): 'Thứ tự phép tính, đi ngược tìm số và đếm cặp phân số cùng mẫu',
    ('G05T02', 0): 'Cấu tạo số thập phân và bảng giá trị các hàng',
    ('G05T02', 1): 'Đổi phân số thập phân sang số thập phân và số thập phân bằng nhau',
    ('G05T02', 2): 'Viết số đo độ dài, khối lượng dưới dạng số thập phân',
    ('G05T03', 0): 'Quy tắc so sánh hai số thập phân',
    ('G05T03', 1): 'Quy tắc làm tròn số thập phân theo chữ số ngay sau hàng làm tròn',
    ('G05T03', 2): 'Tìm và đếm số thập phân nằm hẳn giữa hai mốc bằng mẹo thêm 0',
    ('G05T04', 0): 'Đặt tính thẳng cột dấu phẩy khi cộng, trừ số thập phân',
    ('G05T04', 1): 'Tính chất phép cộng và tính nhanh số thập phân',
    ('G05T04', 2): 'Ước lượng và kiểm tra kết quả bài toán thực tế với số thập phân',
    ('G05T05', 0): 'Quy tắc nhân số thập phân và tách tổng số chữ số thập phân',
    ('G05T05', 1): 'Chia cho số thập phân bằng dịch dấu phẩy hoặc đổi đơn vị',
    ('G05T05', 2): 'Tìm x bằng cách đi ngược, tìm số dư và tính thuận tiện số thập phân',
    ('G05T06', 0): 'Bảng đơn vị diện tích (bậc 100) và héc-ta (1 ha = 10 000 m²)',
    ('G05T06', 1): 'Bảng đơn vị thể tích (bậc 1 000) và liên hệ 1 dm³ = 1 lít',
    ('G05T06', 2): 'Đổi hỗn hợp đơn vị, chia có dư làm tròn lên (+1) và Tổng – Hiệu số đo',
    ('G05T07', 0): 'Ý nghĩa tỉ số và bài toán Tổng – Tỉ (vẽ sơ đồ số phần)',
    ('G05T07', 1): 'Bài toán Hiệu – Tỉ và tìm giá trị một phần',
    ('G05T07', 2): 'Biến đổi tỉ số, đếm cặp theo tỉ số tối giản và bài toán ngày công',
    ('G05T08', 0): 'Khái niệm tỉ số phần trăm và 3 dạng cơ bản (tìm p% của A)',
    ('G05T08', 1): 'Bài toán tăng/giảm phần trăm và tìm giá gốc (tìm toàn thể)',
    ('G05T08', 2): 'Tăng giảm phần trăm liên tiếp (hai mốc gốc) và bài toán nồng độ',
    ('G05T09', 0): 'Đáy, đường cao (kể cả tam giác tù) và công thức S = (đáy × cao) : 2',
    ('G05T09', 1): 'Tìm đáy hoặc chiều cao tam giác từ diện tích (nhân đôi S rồi chia)',
    ('G05T09', 2): 'Tỉ số diện tích tam giác, hai tam giác chung đáy và trừ hình bao quanh',
    ('G05T10', 0): 'Công thức diện tích hình thang S = (a + b) × h : 2',
    ('G05T10', 1): 'Tìm chiều cao và tìm hai đáy hình thang từ diện tích đã biết',
    ('G05T10', 2): 'Thay đổi tổng hai đáy (Δ) và trừ phần hình khuyết bên trong hình thang',
    ('G05T11', 0): 'Chu vi hình tròn C = 2 × r × 3,14 và tìm ngược bán kính từ chu vi',
    ('G05T11', 1): 'Công thức diện tích hình tròn S = r × r × 3,14',
    ('G05T11', 2): 'Hình bán nguyệt, hình vành khăn (S ngoài − S trong) và tỉ lệ bán kính',
    ('G05T12', 0): 'Diện tích xung quanh, diện tích toàn phần hình hộp chữ nhật và hộp không nắp',
    ('G05T12', 1): 'Hình lập phương, thể tích V = a × b × c và tìm chiều cao h = V : Sđáy',
    ('G05T12', 2): 'Mực nước trong bể, thả vật chìm và xếp khối lập phương đếm mặt sơn',
    ('G05T13', 0): 'Đổi giờ–phút, tách thời gian nghỉ khỏi thời gian chạy và công thức s = v × t',
    ('G05T13', 1): 'Chuyển động ngược chiều gặp nhau, cùng chiều đuổi kịp và đoàn tàu qua cầu',
    ('G05T13', 2): 'Chuyển động trên dòng nước và vận tốc trung bình',
    ('G05T14', 0): 'Biểu đồ tranh (chú giải), biểu đồ cột/quạt tròn, đọc bảng tổng và phạm vi dữ liệu',
    ('G05T14', 1): 'Tỉ số lần lặp lại của một sự kiện',
    ('G05T14', 2): 'Phân biệt kết quả quan sát và dự đoán tương lai',
    # Grade 6
    ('G06T01', 0): 'Tập hợp, ký hiệu phần tử và điều kiện biên',
    ('G06T01', 1): 'Tập hợp số tự nhiên N, N*, cấu tạo thập phân và đếm dãy cách đều',
    ('G06T01', 2): 'Giao, hợp hai tập hợp, tách 3 vùng biểu đồ Ven và phản ví dụ (phủ định)',
    ('G06T02', 0): 'Lũy thừa với số mũ tự nhiên (a⁰ = 1) và nhân/chia cùng cơ số',
    ('G06T02', 1): 'Thứ tự thực hiện phép tính có lũy thừa và ba loại ngoặc',
    ('G06T02', 2): 'Tìm số mũ và đếm giá trị n trong bất đẳng thức lũy thừa',
    ('G06T03', 0): 'Quan hệ chia hết và dấu hiệu chia hết cho 2, 3, 5, 9',
    ('G06T03', 1): 'Số nguyên tố, hợp số và sàng số nguyên tố trong đoạn ngắn',
    ('G06T03', 2): 'Phân tích thừa số nguyên tố và công thức đếm số ước nguyên dương',
    ('G06T04', 0): 'Tìm ƯCLN bằng phân tích thừa số nguyên tố (mũ nhỏ nhất)',
    ('G06T04', 1): 'Tìm BCNN (mũ lớn nhất) và tính chất a × b = ƯCLN × BCNN',
    ('G06T04', 2): 'Phân biệt bài toán thực tế dùng ƯCLN (chia quà) hay BCNN (chu kỳ)',
    ('G06T05', 0): 'Tập hợp số nguyên Z và so sánh thứ tự trên trục số',
    ('G06T05', 1): 'Số đối, giá trị tuyệt đối |x| và khoảng cách giữa hai điểm trên trục số',
    ('G06T05', 2): 'Đếm số nguyên thỏa |x| < k và tìm điểm gần A/B hơn qua trung điểm',
    ('G06T06', 0): 'Quy tắc cộng và trừ hai số nguyên (cùng dấu, khác dấu, nhiệt độ)',
    ('G06T06', 1): 'Quy tắc dấu ngoặc và tìm số nguyên x bằng chuyển vế đổi dấu',
    ('G06T06', 2): 'Nhân, chia số nguyên và quy tắc dấu',
    ('G06T07', 0): 'Phân số có tử/mẫu nguyên và so sánh bằng mẫu dương',
    ('G06T07', 1): 'Cộng, trừ, nhân, chia phân số có dấu âm/dương',
    ('G06T07', 2): 'Hai bài toán phân số, tìm x đi ngược và đếm cặp phân số cùng mẫu',
    ('G06T08', 0): 'Số thập phân âm và các phép tính có dấu',
    ('G06T08', 1): 'Tỉ số, tìm p% của một số và giảm giá p%',
    ('G06T08', 2): 'Tìm giá gốc ngược, tăng giảm phần trăm liên tiếp, thuế VAT và lãi suất',
    ('G06T09', 0): 'Chu vi và diện tích 5 hình phẳng quen thuộc',
    ('G06T09', 1): 'Tính diện tích và chu vi hình có phần khuyết góc (hình chữ L)',
    ('G06T09', 2): 'Lát gạch, tìm kích thước từ chu vi (Tổng – Hiệu) và diện tích lớn nhất',
    ('G06T10', 0): 'Hình có trục đối xứng (chữ nhật 2 trục, hình vuông 4 trục)',
    ('G06T10', 1): 'Hình có tâm đối xứng, phản ví dụ tam giác đều và ảnh qua tâm O(0; 0)',
    ('G06T10', 2): 'Phân biệt trục đối xứng với tâm đối xứng trong thực tế và chữ cái',
    ('G06T11', 0): 'Điểm, đường thẳng, tia và ba điểm thẳng hàng',
    ('G06T11', 1): 'Độ dài đoạn thẳng và tính chất cộng đoạn khi có điểm nằm giữa',
    ('G06T11', 2): 'Hai điều kiện trung điểm và công thức tọa độ trung điểm M = (A + B) : 2',
    ('G06T12', 0): 'Khái niệm góc và phân loại 4 loại góc (nhọn, vuông, tù, bẹt)',
    ('G06T12', 1): 'Cách dùng thước đo góc không đọc nhầm thang',
    ('G06T12', 2): 'Hai góc kề bù (180°), chia góc theo tỉ lệ và góc đồng vị – đường song song',
    ('G06T13', 0): 'Thu thập dữ liệu và kiểm tra tính hợp lý của dữ liệu',
    ('G06T13', 1): 'Đọc biểu đồ tranh (chú giải), biểu đồ cột và biểu đồ cột kép',
    ('G06T13', 2): 'Tính tổng, tìm nhóm còn thiếu và đánh giá phạm vi bảng thống kê',
    ('G06T14', 0): 'Phép thử nghiệm, kết quả có thể và phân loại sự kiện',
    ('G06T14', 1): 'Công thức xác suất thực nghiệm (tần số tương đối) và gộp hai đợt thử',
    ('G06T14', 2): 'Tính độc lập lượt thử tiếp theo, ước lượng và bổ sung lượt thử đạt mục tiêu',
}

def _ref(uid, idx, note=None):
    return {
        'route': f'learn/{uid}/{idx}',
        'note': note or LESSON_NOTES.get((uid, idx), 'Ôn quy tắc và ví dụ mẫu của bài học này')
    }

def _pick_refs(q):
    uid = q.get('unit', '')
    grade = q.get('grade')
    if grade not in (5, 6) or not uid.startswith(('G05T', 'G06T')):
        return None
    p = q.get('prompt', '').lower()
    tier = q.get('tier', 'C')
    # Prefer the exercise family when the same skill has several wordings.
    family = q.get('family', '').rsplit('-', 1)[0]
    refs = []

    # ===== GRADE 5 =====
    if uid == 'G05T01':
        if 'chữ số 3' in p or 'đánh số' in p:
            refs = [_ref('G05T01', 2), {'route': 'reasoning/5/0', 'note': 'Kỹ năng tách đoạn theo số chữ số'}]
        elif 'cặp tử' in p or 'một số cộng' in p:
            refs = [_ref('G05T01', 2), _ref('G05T01', 0)]
        elif 'dùng' in p or 'lít' in p:
            refs = [_ref('G05T01', 0), _ref('G05T01', 2)]
        else:
            refs = [_ref('G05T01', 0)]
    elif uid == 'G05T02':
        if '/100' in p:
            refs = [_ref('G05T02', 1), _ref('G05T02', 0)]
        elif 'nằm hẳn giữa' in p:
            refs = [_ref('G05T03', 2), _ref('G05T02', 1)]
        elif 'một số nhân' in p:
            refs = [_ref('G05T05', 2), _ref('G05T02', 0)]
        else:
            refs = [_ref('G05T05', 0), _ref('G05T02', 0)]
    elif uid == 'G05T03':
        if 'làm tròn' in p:
            refs = [_ref('G05T03', 1)]
        elif 'nằm hẳn giữa' in p:
            refs = [_ref('G05T03', 2), _ref('G05T03', 0)]
        elif 'một số nhân' in p:
            refs = [_ref('G05T05', 2), _ref('G05T03', 0)]
        else:
            refs = [_ref('G05T05', 0), _ref('G05T03', 0)]
    elif uid == 'G05T04':
        if '+' in p or '−' in p or '-' in p:
            refs = [_ref('G05T04', 0), _ref('G05T04', 2)]
        elif 'nằm hẳn giữa' in p:
            refs = [_ref('G05T03', 2), _ref('G05T04', 0)]
        elif 'một số nhân' in p:
            refs = [_ref('G05T05', 2), _ref('G05T04', 0)]
        else:
            refs = [_ref('G05T05', 0), _ref('G05T04', 2)]
    elif uid == 'G05T05':
        if 'rót' in p or 'cốc' in p:
            refs = [_ref('G05T05', 1)]
        elif 'một số nhân' in p:
            refs = [_ref('G05T05', 2), _ref('G05T05', 1)]
        elif 'nằm hẳn giữa' in p:
            refs = [_ref('G05T03', 2), _ref('G05T02', 1)]
        else:
            refs = [_ref('G05T05', 0)]
    elif uid == 'G05T06':
        if 'tối đa' in p or 'tổng hai đoạn' in p:
            refs = [_ref('G05T06', 2), _ref('G05T06', 0)]
        elif ' ha' in p or 'đơn vị lớn' in p or 'dùng' in p:
            refs = [_ref('G05T06', 0), _ref('G05T06', 2)]
        else:
            refs = [_ref('G05T06', 0)]
    elif uid == 'G05T07':
        if 'hiệu' in p:
            refs = [_ref('G05T07', 1)]
        elif 'thêm' in p or 'nhỏ hơn' in p or 'sao' in p or 'lượt' in p or 'trận' in p:
            refs = [_ref('G05T07', 2), _ref('G05T07', 0)]
        else:
            refs = [_ref('G05T07', 0)]
    elif uid == 'G05T08':
        if 'tăng 20% rồi giảm 20%' in p:
            refs = [_ref('G05T08', 2), _ref('G05T08', 1)]
        elif 'giá cũ' in p or 'giá ban đầu' in p or 'giảm' in p:
            refs = [_ref('G05T08', 1), _ref('G05T08', 0)]
        else:
            refs = [_ref('G05T08', 0)]
    elif uid == 'G05T09':
        if 'chân đường vuông góc' in p or 'kéo dài' in p:
            refs = [_ref('G05T09', 0)]
        elif 'gấp đôi' in p or 'hai tam giác' in p:
            refs = [_ref('G05T09', 2), _ref('G05T09', 0)]
        elif family == 'triangle-N' or 'chiều cao?' in p:
            refs = [_ref('G05T09', 1), _ref('G05T09', 0)]
        else:
            refs = [_ref('G05T09', 0)]
    elif uid == 'G05T10':
        if 'bớt' in p or 'tăng đáy' in p:
            refs = [_ref('G05T10', 2), _ref('G05T10', 0)]
        elif 'đáy lớn' in p:
            refs = [_ref('G05T10', 1), _ref('G05T10', 0)]
        else:
            refs = [_ref('G05T10', 0)]
    elif uid == 'G05T11':
        if 'vành khăn' in p:
            refs = [_ref('G05T11', 2), _ref('G05T11', 1)]
        elif 'chu vi' in p:
            refs = [_ref('G05T11', 0)]
        elif 'diện tích' in p:
            refs = [_ref('G05T11', 1)]
        else:
            refs = [_ref('G05T11', 0)]
    elif uid == 'G05T12':
        if family == 'box-T' or 'không nắp' in p or 'toàn phần' in p:
            refs = [_ref('G05T12', 0)]
        elif 'xếp' in p or 'sơn' in p or 'mực nước' in p:
            refs = [_ref('G05T12', 2), _ref('G05T12', 0)]
        else:
            refs = [_ref('G05T12', 1)]
    elif uid == 'G05T13':
        if 'ngược chiều' in p or 'về phía nhau' in p or 'cùng chiều' in p:
            refs = [_ref('G05T13', 1), _ref('G05T13', 0)]
        else:
            refs = [_ref('G05T13', 0)]
    elif uid == 'G05T14':
        # All 4 G05T14 practice prompts (pictograph, table sum, missing group, table scope) are taught directly in /0
        refs = [_ref('G05T14', 0)]

    # ===== GRADE 6 =====
    elif uid == 'G06T01':
        if 'giao' in p or 'hợp' in p or 'đúng một' in p or 'phủ định' in p:
            refs = [_ref('G06T01', 2), _ref('G06T01', 0)]
        else:
            refs = [_ref('G06T01', 0), _ref('G06T01', 1)]
    elif uid == 'G06T02':
        if family == 'powers-N' or 'tìm n' in p or 'có bao nhiêu n' in p:
            refs = [_ref('G06T02', 2), _ref('G06T02', 0)]
        elif '+' in p or '×' in p:
            refs = [_ref('G06T02', 1), _ref('G06T02', 0)]
        else:
            refs = [_ref('G06T02', 0)]
    elif uid == 'G06T03':
        if 'nguyên tố' in p:
            refs = [_ref('G06T03', 1), _ref('G06T03', 0)]
        elif 'chớp' in p:
            refs = [_ref('G06T04', 2), _ref('G06T04', 1)]
        elif 'phần quà' in p:
            refs = [_ref('G06T04', 2), _ref('G06T04', 0)]
        elif 'số còn lại' in p:
            refs = [_ref('G06T04', 1), _ref('G06T04', 0)]
        else:
            refs = [_ref('G06T04', 0), _ref('G06T03', 2)]
    elif uid == 'G06T04':
        if 'chớp' in p:
            refs = [_ref('G06T04', 2), _ref('G06T04', 1)]
        elif 'phần quà' in p:
            refs = [_ref('G06T04', 2), _ref('G06T04', 0)]
        elif 'số còn lại' in p:
            refs = [_ref('G06T04', 1), _ref('G06T04', 0)]
        elif 'ưcln' in p:
            refs = [_ref('G06T04', 0), _ref('G06T03', 2)]
        else:
            refs = [_ref('G06T04', 1), _ref('G06T03', 2)]
    elif uid == 'G06T05':
        if 'gần' in p or 'lớn hơn đến b' in p:
            refs = [_ref('G06T05', 2), _ref('G06T11', 2)]
        elif 'khoảng cách' in p or '|' in p:
            refs = [_ref('G06T05', 1), _ref('G06T05', 0)]
        else:
            refs = [_ref('G06T05', 0)]
    elif uid == 'G06T06':
        if 'tìm số nguyên x' in p:
            refs = [_ref('G06T06', 1), _ref('G06T06', 0)]
        elif '|x|' in p:
            refs = [_ref('G06T05', 2), _ref('G06T05', 1)]
        else:
            refs = [_ref('G06T06', 0)]
    elif uid == 'G06T07':
        if 'cặp tử' in p or 'một số cộng' in p:
            refs = [_ref('G06T07', 2), _ref('G06T07', 1)]
        else:
            refs = [_ref('G06T07', 1), _ref('G06T07', 0)]
    elif uid == 'G06T08':
        if 'tăng 20% rồi giảm' in p or 'giá cũ' in p:
            refs = [_ref('G06T08', 2), _ref('G06T08', 1)]
        else:
            refs = [_ref('G06T08', 1)]
    elif uid == 'G06T09':
        if family == 'rectangle-V' or 'khuyết' in p:
            refs = [_ref('G06T09', 1), _ref('G06T09', 0)]
        elif 'chu vi' in p or 'lớn nhất' in p:
            refs = [_ref('G06T09', 2), _ref('G06T09', 0)]
        else:
            refs = [_ref('G06T09', 0)]
    elif uid == 'G06T10':
        if 'tọa độ' in p or 'ảnh đối xứng' in p or 'tâm đối xứng' in p:
            refs = [_ref('G06T10', 1), _ref('G06T10', 2)]
        else:
            refs = [_ref('G06T10', 0)]
    elif uid == 'G06T11':
        # All G06T11 practice items test midpoint coordinates and conditions -> /2!
        refs = [_ref('G06T11', 2), _ref('G06T11', 1)]
    elif uid == 'G06T12':
        # Kề bù, tỉ lệ góc bẹt, đồng vị & dấu hiệu song song are all explicitly taught in /2
        refs = [_ref('G06T12', 2), _ref('G06T12', 0)]
    elif uid == 'G06T13':
        if 'ký hiệu' in p:
            refs = [_ref('G06T13', 1)]
        else:
            refs = [_ref('G06T13', 2), _ref('G06T13', 1)]
    elif uid == 'G06T14':
        if 'bảo đảm' in p or 'vòng quay' in p:
            refs = [_ref('G06T14', 2), _ref('G06T14', 1)]
        else:
            refs = [_ref('G06T14', 1), _ref('G06T14', 0)]

    if not refs:
        idx = 0 if tier == 'C' else 1 if tier == 'V' else 2
        refs = [_ref(uid, idx)]
    return refs


def attach_grade56_math_refs(bank, units):
    """Attach explicit refs list to every Grade 5 & Grade 6 Math question in bank."""
    count = 0
    for q in bank.values():
        refs = _pick_refs(q)
        if refs:
            valid = []
            for r in refs:
                route = r['route']
                if route.startswith('learn/'):
                    _, uid, idx_s = route.split('/')
                    if uid in units and 0 <= int(idx_s) < len(units[uid]['lessons']):
                        valid.append(r)
                else:
                    valid.append(r)
            if valid:
                q['refs'] = valid
                count += 1
    return count
