export const deepQuestions = [
  {
    "n": 1,
    "title": "Hai hộp bi đổi qua đổi lại",
    "level": "Nâng cao",
    "points": 4,
    "q": "Hai hộp A và B chứa tất cả 72 viên bi. Thực hiện đúng thứ tự:\n1. Chuyển 1/4 số bi đang có trong hộp A sang hộp B.\n2. Sau đó, chuyển 1/3 số bi đang có trong hộp B lúc này sang hộp A.\nSau hai lần chuyển, mỗi hộp có 36 viên.\n\nBan đầu mỗi hộp có bao nhiêu viên bi? Kiểm tra bằng cách thực hiện lại hai lần chuyển.",
    "answer": "Trước lần chuyển thứ hai, B giữ lại 2/3 số bi của nó và còn 36 viên. Vì thế B có 36 : 2 × 3 = 54 viên trước lần đó, và chuyển 18 viên sang A. Khi đó A có 36 − 18 = 18 viên trước khi nhận.\n\nSau lần chuyển thứ nhất, A còn 3/4 số bi ban đầu. Ban đầu A có 18 : 3 × 4 = 24 viên; B có 72 − 24 = 48 viên.\n\nKiểm tra: (A; B) từ (24; 48) thành (18; 54), rồi thành (36; 36).",
    "why": "Phải đi ngược hai lần thay đổi; 1/4 và 1/3 tính trên hai lượng ở hai thời điểm khác nhau. Áp dụng ngay hai phân số lên 72 sẽ sai.",
    "clarity": "Đánh số thứ tự và ghi rõ lượng ở thời điểm sau lần chuyển đầu. A, B là ký tự trên hộp; mỗi lần chuyển chỉ đổi chỗ bi, không thêm hoặc mất bi.",
    "rubric": "Tìm lượng trước lần hai 54 và 18: 2 điểm; tìm ban đầu A = 24, B = 48: 1 điểm; kiểm tra hai lần chuyển: 1 điểm.",
    "source": "https://cemc.uwaterloo.ca/sites/default/files/documents/2025/POTWA-24-Combined-Linked.pdf#page=8",
    "source_note": "Tham khảo kiểu phân chia và điều chỉnh lượng trong Delivery Dilemma; bài hai lần chuyển này do Mầm soạn riêng, không phải bản dịch hay đổi số.",
    "data": [
      24,
      48
    ],
    "fields": [
      {
        "key": "a",
        "label": "Ban đầu hộp A có (viên)",
        "expected": 24,
        "kind": "number"
      },
      {
        "key": "b",
        "label": "Ban đầu hộp B có (viên)",
        "expected": 48,
        "kind": "number"
      }
    ],
    "hints": [
      "Nhìn ngược từ lần chuyển thứ hai. Hộp B đã chuyển đi 1/3, vậy giữ lại bao nhiêu phần?",
      "36 viên là 2/3 số bi hộp B có trước lần hai. Tìm số bi B trước lần đó, rồi tìm số đã chuyển sang A.",
      "Tìm số bi A có trước khi nhận ở lần hai. Đó cũng là 3/4 số bi A có ban đầu. Cuối cùng kiểm tra cả hai lần chuyển."
    ],
    "topicId": "fractionTransfer",
    "topicLabel": "Phân số qua hai lần chuyển"
  },
  {
    "n": 2,
    "title": "Diện tích ô còn thiếu",
    "level": "Nâng cao",
    "points": 4,
    "image": "assets/deep0002/cau-02-dien-tich.png",
    "q": "Kẻ một đường ngang và một đường dọc qua hết hình chữ nhật. Hàng trên có hai hình A, B từ trái sang phải. Hàng dưới có C ngay dưới A và D ngay dưới B.\n\nBiết diện tích A là 24 cm², B là 36 cm², C là 40 cm².\na) Tính diện tích D.\nb) Diện tích D bằng bao nhiêu phần diện tích cả hình lớn?\n\nEm dùng các diện tích đã cho để tính. Hình vẽ chỉ giúp em thấy vị trí từng phần.",
    "answer": "A và B có cùng chiều cao. Diện tích B = diện tích A + một nửa diện tích A, vì 36 = 24 + 12. Vì vậy chiều rộng B cũng bằng chiều rộng A cộng thêm một nửa chiều rộng A.\n\nC và D có cùng chiều cao; hai cột có các chiều rộng như ở hàng trên. Vậy D có diện tích 40 + 40 : 2 = 60 cm².\n\nDiện tích cả hình là 24 + 36 + 40 + 60 = 160 cm². D chiếm 60/160 = 3/8 cả hình.",
    "why": "Không có độ dài cạnh để thế vào công thức. Con phải suy quan hệ giữa hai cột từ hàng trên rồi dùng quan hệ đó ở hàng dưới.",
    "clarity": "Gắn A, B, C, D và đơn vị vào từng ô; nói rõ cả bốn ô đều là hình chữ nhật và đường chia đi xuyên qua hình.",
    "rubric": "Suy quan hệ chiều rộng hai cột: 1 điểm; tìm D = 60: 1 điểm; tổng 160: 1 điểm; phân số 3/8: 1 điểm.",
    "source": "https://nrich.maths.org/problems/rectangle-tangle",
    "source_note": "Tham khảo cách kết hợp phân số và các phần diện tích của NRICH; hình và dữ kiện được Mầm thiết kế riêng.",
    "data": [
      60,
      160,
      "3/8"
    ],
    "fields": [
      {
        "key": "d",
        "label": "Diện tích D (cm²)",
        "expected": 60,
        "kind": "number"
      },
      {
        "key": "fraction",
        "label": "D chiếm bao nhiêu phần cả hình? Ví dụ 1/2",
        "expected": 0.375,
        "kind": "fraction"
      }
    ],
    "hints": [
      "So sánh A và B: hai ô có cùng chiều cao. Điều gì khiến diện tích chúng khác nhau?",
      "36 hơn 24 một lượng bằng một nửa 24. So sánh chiều rộng của hai cột từ điều này.",
      "C và D cũng có cùng chiều cao. Áp dụng quan hệ chiều rộng hai cột xuống hàng dưới, rồi cộng diện tích để tìm phân số."
    ],
    "topicId": "linkedArea",
    "topicLabel": "Quan hệ các phần diện tích",
    "imageAlt": "Hình chữ nhật có hai hàng và hai cột. Hàng trên có A bên trái (24 cm²) và B bên phải (36 cm²). Hàng dưới có C bên trái (40 cm²) và D bên phải (chưa biết diện tích)."
  },
  {
    "n": 3,
    "title": "Chu vi quanh chỗ khoét",
    "level": "Nâng cao",
    "points": 4,
    "image": "assets/deep0002/cau-03-chu-vi.png",
    "q": "Khu vườn ban đầu là hình chữ nhật dài 18 m, rộng 12 m. Người ta bỏ đi một phần hình chữ nhật ở giữa cạnh trên, như hình. Miệng chỗ khoét rộng 6 m. Em chưa biết chỗ khoét sâu bao nhiêu.\n\nChu vi phần vườn còn lại, đi theo toàn bộ đường đậm trong hình, là 68 m. Chu vi này có tính cả hai cạnh đi xuống và đi lên quanh chỗ khoét.\na) Chỗ khoét sâu bao nhiêu mét?\nb) Phần vườn còn lại có diện tích bao nhiêu mét vuông?",
    "answer": "Chu vi ban đầu: (18 + 12) × 2 = 60 m.\n\nĐoạn ngang dài 6 m ở miệng chỗ khoét được thay bằng một đoạn ngang dài 6 m ở đáy chỗ khoét. Tổng chiều dài các đoạn ngang không đổi. Chu vi chỉ tăng thêm hai lần độ sâu.\n\nĐộ sâu: (68 − 60) : 2 = 4 m.\n\nDiện tích ban đầu: 18 × 12 = 216 m². Phần bỏ đi: 6 × 4 = 24 m². Còn lại: 216 − 24 = 192 m².",
    "why": "Phải nhận ra đoạn biên nào mất, đoạn nào được thêm và vì sao chiều ngang triệt tiêu; sau đó suy ngược độ sâu rồi tính diện tích.",
    "clarity": "Đánh đậm đúng biên cần tính, phân biệt chỗ đã bỏ với phần còn lại, ghi rõ 68 m đã tính cả biên của chỗ khoét.",
    "rubric": "Lý giải chu vi tăng hai lần độ sâu: 1 điểm; độ sâu 4 m: 1 điểm; phần bỏ đi 24 m²: 1 điểm; còn 192 m²: 1 điểm.",
    "source": "https://nrich.maths.org/problems/rectangle-tangle",
    "source_note": "Bài Mầm tự soạn về cấu trúc biên và diện tích; nguồn NRICH tham khảo tư duy hình học, không có câu này nguyên dạng.",
    "data": [
      4,
      192
    ],
    "fields": [
      {
        "key": "depth",
        "label": "Độ sâu chỗ khoét (m)",
        "expected": 4,
        "kind": "number"
      },
      {
        "key": "area",
        "label": "Diện tích còn lại (m²)",
        "expected": 192,
        "kind": "number"
      }
    ],
    "hints": [
      "Tính chu vi hình chữ nhật trước khi bị khoét. So sánh với chu vi đã cho.",
      "Đoạn ngang mất ở miệng chỗ khoét và đoạn ngang thêm ở đáy có cùng độ dài. Hai cạnh nào làm chu vi tăng?",
      "Phần chu vi tăng bằng hai lần độ sâu. Sau khi tìm độ sâu, lấy diện tích ban đầu trừ diện tích hình chữ nhật đã bỏ."
    ],
    "topicId": "notchPerimeter",
    "topicLabel": "Chu vi và diện tích phần khoét",
    "imageAlt": "Vườn ban đầu dài 18 m, rộng 12 m. Phần khoét hình chữ nhật ở giữa cạnh trên có miệng rộng 6 m, chưa biết độ sâu. Đường đậm bao quanh phần vườn còn lại."
  },
  {
    "n": 4,
    "title": "Tháng bí mật",
    "level": "Nâng cao",
    "points": 4,
    "q": "Một tháng có đúng 4 ngày Chủ nhật. Cộng bốn số ghi ngày của các ngày Chủ nhật đó được 70.\n\na) Ngày mùng 1 của tháng đó là thứ mấy?\nb) Chỉ từ những thông tin trên, có biết chắc tháng đó có bao nhiêu ngày không? Giải thích bằng các trường hợp phù hợp.",
    "answer": "Các ngày Chủ nhật cách nhau 7 ngày. So với ngày Chủ nhật đầu, ba ngày sau hơn lần lượt 7, 14 và 21. Tổng phần hơn là 7 + 14 + 21 = 42.\n\nBốn lần số ngày của Chủ nhật đầu là 70 − 42 = 28. Ngày Chủ nhật đầu là 28 : 4 = 7. Bốn ngày Chủ nhật là 7, 14, 21, 28, nên ngày mùng 1 là thứ Hai.\n\nKhông biết chắc số ngày của tháng. Tháng có 28, 29, 30 hoặc 31 ngày đều có thể bắt đầu thứ Hai và có đúng các Chủ nhật 7, 14, 21, 28. Chỉ cần nêu hai trường hợp hợp lệ, chẳng hạn tháng 28 ngày và tháng 30 ngày, để chứng tỏ chưa xác định được.",
    "why": "Phải dùng chu kỳ tuần để suy ngày đầu, rồi phân biệt điều suy ra được với điều dữ kiện chưa xác định. Đây là câu xét tính đủ dữ kiện, được hỏi rõ trong đề.",
    "clarity": "Nói rõ số ngày là con số trên lịch và hỏi thẳng có biết chắc độ dài tháng không; không yêu cầu đoán một tháng hoặc một năm cụ thể.",
    "rubric": "Tìm ngày Chủ nhật đầu là ngày 7: 1 điểm; bốn ngày đúng: 1 điểm; thứ Hai: 1 điểm; nêu hai độ dài tháng phù hợp và kết luận không xác định: 1 điểm.",
    "source": "https://ncm.gu.se/media/namnaren/kanguru/2025/arbetavidare_2314/2025_ecolier_arb-vid.pdf#page=4",
    "source_note": "Tham khảo hoạt động lịch Almanackan của NCM, đề xuất thay tổng các ngày; dữ kiện và câu hỏi về tính đủ do Mầm tự soạn.",
    "data": {
      "first_sunday": 7,
      "first_weekday": "Thứ Hai",
      "possible_month_lengths": [
        28,
        29,
        30,
        31
      ]
    },
    "fields": [
      {
        "key": "weekday",
        "label": "Ngày mùng 1 là",
        "expected": "2",
        "kind": "select",
        "options": [
          [
            "2",
            "Thứ Hai"
          ],
          [
            "3",
            "Thứ Ba"
          ],
          [
            "4",
            "Thứ Tư"
          ],
          [
            "5",
            "Thứ Năm"
          ],
          [
            "6",
            "Thứ Sáu"
          ],
          [
            "7",
            "Thứ Bảy"
          ],
          [
            "cn",
            "Chủ nhật"
          ]
        ]
      },
      {
        "key": "enough",
        "label": "Có biết chắc số ngày của tháng không?",
        "expected": "no",
        "kind": "select",
        "options": [
          [
            "yes",
            "Có"
          ],
          [
            "no",
            "Không"
          ]
        ]
      }
    ],
    "hints": [
      "Hai ngày Chủ nhật liền nhau cách 7 ngày. So với ngày đầu, ba ngày sau hơn bao nhiêu?",
      "Cộng các phần hơn 7, 14, 21; lấy 70 trừ tổng đó. Phần còn lại bằng bốn lần số ngày của Chủ nhật đầu.",
      "Khi biết Chủ nhật đầu, tìm thứ của ngày mùng 1. Sau đó thử các tháng dài 28, 29, 30, 31 ngày để xem có duy nhất một khả năng không."
    ],
    "topicId": "calendarLogic",
    "topicLabel": "Lịch và dữ kiện đủ"
  },
  {
    "n": 5,
    "title": "Hai số gần nhau nhất",
    "level": "Thử thách",
    "points": 6,
    "q": "Có sáu thẻ mang các chữ số: 0, 1, 2, 4, 6, 9.\n\nDùng mỗi thẻ đúng một lần để ghép thành hai số có ba chữ số. Chữ số đầu mỗi số không được là 0.\n\nLấy số lớn trừ số bé.\na) Hiệu nhỏ nhất có thể là bao nhiêu? Viết hai số tạo được hiệu đó.\nb) Giải thích vì sao không thể có hiệu nhỏ hơn.",
    "answer": "Hai số là 204 và 196, có hiệu 204 − 196 = 8.\n\nHai chữ số hàng trăm phải khác nhau vì mỗi thẻ chỉ dùng một lần. Nếu chúng cách nhau ít nhất 2 thì hai số chênh nhau ít nhất 101, dù chưa xét các thẻ còn lại.\n\nTrong các chữ số có thể đứng đầu là 1, 2, 4, 6, 9, cặp duy nhất liền nhau là 1 và 2. Dùng hai chữ số này cho hàng trăm: số bé lớn nhất có thể là 196, còn số lớn bé nhất có thể là 204. Hai số này dùng vừa đủ tất cả sáu thẻ. Vì vậy hiệu nhỏ nhất là 8.",
    "why": "Cần tối ưu đồng thời hai số đang dùng chung một bộ chữ số và chứng minh không có phương án tốt hơn; tìm được một cặp gần nhau chưa đủ.",
    "clarity": "Liệt kê rõ bộ thẻ, mỗi thẻ chỉ một lần, hai số ba chữ số và cấm số0ở đầu. Đề yêu cầu lấy số lớn trừ số bé nên hiệu luôn dương.",
    "rubric": "Lập đúng cặp 204 và 196, hiệu 8: 2 điểm; xử lý trường hợp hàng trăm cách nhau ít nhất 2: 2 điểm; chứng minh tối ưu với cặp hàng trăm 1 và 2: 2 điểm.",
    "source": "https://nrich.maths.org/problems/two-digit-targets",
    "source_note": "Tham khảo tư duy chọn chữ số và chứng minh tối ưu trong Two-Digit Targets; bài sáu chữ số này được soạn riêng.",
    "data": {
      "numbers": [
        204,
        196
      ],
      "difference": 8
    },
    "fields": [
      {
        "key": "large",
        "label": "Số lớn",
        "expected": 204,
        "kind": "number"
      },
      {
        "key": "small",
        "label": "Số bé",
        "expected": 196,
        "kind": "number"
      },
      {
        "key": "difference",
        "label": "Hiệu nhỏ nhất",
        "expected": 8,
        "kind": "number"
      }
    ],
    "hints": [
      "Xét hai chữ số hàng trăm trước. Chúng có thể giống nhau không, khi mỗi thẻ chỉ dùng một lần?",
      "Nếu hai chữ số hàng trăm cách nhau từ 2 trở lên thì hiệu lớn hơn 100. Cặp hàng trăm liền nhau nào có trong bộ thẻ?",
      "Với cặp hàng trăm 1 và 2, tìm cách làm số bé lớn nhất và số lớn bé nhất; kiểm tra hai số có dùng trùng thẻ không."
    ],
    "topicId": "digitOptimisation",
    "topicLabel": "Tối ưu số từ chữ số"
  },
  {
    "n": 6,
    "title": "Ba loại vật trên cân",
    "level": "Thử thách",
    "points": 6,
    "image": "assets/deep0002/cau-06-can.png",
    "q": "Có ba loại vật, được ký hiệu bằng hình tròn, tam giác và hình vuông. Các vật cùng ký hiệu có cùng khối lượng.\n\nMỗi dòng là một chiếc cân thăng bằng. Nghĩa là hai bên cân nặng bằng nhau. Các quả cân có ghi sẵn khối lượng 14 g, 22 g hoặc 34 g.\n\nTìm khối lượng của mỗi loại vật. Kiểm tra kết quả bằng cả ba dòng. Em có thể giải bằng hình vẽ và phép tính.",
    "answer": "Gộp hai dòng đầu: ba tam giác, một hình tròn và một hình vuông cân bằng với một hình vuông, một hình tròn và 36 g. Bỏ cùng một hình tròn và một hình vuông ở hai bên, còn ba tam giác bằng 36 g. Mỗi tam giác nặng 36 : 3 = 12 g.\n\nDòng hai cho thấy hình vuông nặng hơn hình tròn 22 − 12 = 10 g.\n\nDòng ba cho tổng khối lượng hình tròn và hình vuông là 12 + 12 + 34 = 58 g. Dùng tổng–hiệu: hình tròn nặng (58 − 10) : 2 = 24 g; hình vuông nặng 24 + 10 = 34 g.\n\nKiểm tra: 12 + 12 + 24 = 34 + 14 = 48 g; 34 + 12 = 24 + 22 = 46 g; 24 + 34 = 12 + 12 + 34 = 58 g.",
    "why": "Phải phối hợp ba quan hệ cân bằng, nghĩ ra cách gộp rồi bỏ các vật giống nhau hai bên; chưa có dòng nào cho trực tiếp một loại vật.",
    "clarity": "Ba hình phân biệt ba loại vật; quả cân đã biết có số và đơn vị. Hình không biểu diễn diện tích hay kích thước vật thật. Dấu cộng là gộp khối lượng.",
    "rubric": "Gộp hai dòng và tìm tam giác 12 g: 2 điểm; suy hiệu 10 g và tổng 58 g: 2 điểm; tìm tròn 24 g, vuông 34 g: 1 điểm; kiểm tra cả ba dòng: 1 điểm.",
    "source": "https://cemc.uwaterloo.ca/sites/default/files/documents/2025/POTWA-24-Combined-Linked.pdf#page=6",
    "source_note": "Tham khảo Balancing Act của Waterloo và hoạt động biến đổi cân ở NCM; ba quan hệ mới được Mầm soạn và kiểm tra riêng.",
    "data": {
      "triangle": 12,
      "circle": 24,
      "square": 34
    },
    "fields": [
      {
        "key": "triangle",
        "label": "Vật tam giác nặng (g)",
        "expected": 12,
        "kind": "number"
      },
      {
        "key": "circle",
        "label": "Vật tròn nặng (g)",
        "expected": 24,
        "kind": "number"
      },
      {
        "key": "square",
        "label": "Vật vuông nặng (g)",
        "expected": 34,
        "kind": "number"
      }
    ],
    "hints": [
      "Thử gộp hai dòng cân đầu tiên: cùng đặt vật của hai vế trái lên một bên và hai vế phải lên bên kia.",
      "Sau khi gộp, có những vật giống nhau ở cả hai bên. Bỏ cùng những vật đó để tìm khối lượng tam giác.",
      "Dùng dòng hai để tìm chênh lệch vuông và tròn. Dùng dòng ba để tìm tổng của chúng, rồi dùng tổng–hiệu."
    ],
    "topicId": "symbolBalance",
    "topicLabel": "Cân bằng bằng ký hiệu",
    "imageAlt": "Ba cân đều thăng bằng. Cân 1 có hai tam giác và một hình tròn bên trái, một hình vuông và quả cân 14 g bên phải. Cân 2 có một hình vuông và một tam giác bên trái, một hình tròn và quả cân 22 g bên phải. Cân 3 có một hình tròn và một hình vuông bên trái, hai tam giác và quả cân 34 g bên phải."
  },
  {
    "n": 7,
    "title": "Vé đỏ có ngôi sao",
    "level": "Thử thách",
    "points": 6,
    "image": "assets/deep0002/cau-07-ve.png",
    "q": "Có 72 vé, đánh số từ 1 đến 72.\n1. Vé 1 và 2 màu đỏ, vé 3 màu xanh. Vé 4 và 5 màu đỏ, vé 6 màu xanh. Cứ hai vé đỏ lại đến một vé xanh cho tới vé 72.\n2. Vé số 2 có ngôi sao. Sau đó cứ tăng số vé thêm 4 thì có một vé gắn sao: 2, 6, 10, 14, …\n3. Bỏ tất cả vé có số chia hết cho 5.\n\nTrong các vé còn lại, có bao nhiêu vé vừa màu đỏ vừa có ngôi sao? Liệt kê các số vé đó. Hình chỉ minh họa 12 vé đầu, không phải toàn bộ 72 vé.",
    "answer": "Trong mỗi nhóm 12 vé, chu kỳ đỏ–đỏ–xanh lặp bốn lần và vị trí ngôi sao cũng lặp lại. Các vé vừa đỏ vừa có sao ở vị trí tương ứng 2 và 10.\n\nSáu nhóm cho các cặp: (2, 10), (14, 22), (26, 34), (38, 46), (50, 58), (62, 70).\n\nBỏ 10, 50, 70 vì chia hết cho 5. Còn 9 vé: 2, 14, 22, 26, 34, 38, 46, 58, 62.\n\nMột cách khác: liệt kê tất cả 18 vé có sao từ 2 đến 70, rồi lần lượt loại vé xanh và vé chia hết cho 5.",
    "why": "Phải kết hợp đồng thời chu kỳ màu, chu kỳ ngôi sao và một điều kiện loại bỏ. Đếm riêng vé đỏ hoặc vé có sao không giải được câu hỏi.",
    "clarity": "Ghi điểm bắt đầu của từng chu kỳ, hiển thị chữ Đ và X ngoài màu, xác định rõ chỉ bỏ vé chia hết cho 5 rồi xét hai điều kiện còn lại.",
    "rubric": "Lập đúng sáu cặp hoặc cách liệt kê tương đương: 2 điểm; loại đúng 10, 50, 70: 1 điểm; liệt kê đủ 9 số: 2 điểm; kết luận và giải thích tránh sót: 1 điểm.",
    "source": "https://www.mathkang.org/pdf/kangourou2026e.pdf#page=3",
    "source_note": "Tham khảo kiểu kết hợp chu kỳ ở câu 16 Kangourou 2026; Mầm thiết kế chu kỳ mới và thêm điều kiện loại bỏ.",
    "data": [
      2,
      14,
      22,
      26,
      34,
      38,
      46,
      58,
      62
    ],
    "fields": [
      {
        "key": "count",
        "label": "Số vé còn lại thỏa điều kiện",
        "expected": 9,
        "kind": "number"
      },
      {
        "key": "tickets",
        "label": "Liệt kê số vé, ngăn bằng dấu phẩy",
        "expected": [
          2,
          14,
          22,
          26,
          34,
          38,
          46,
          58,
          62
        ],
        "kind": "list"
      }
    ],
    "hints": [
      "Liệt kê những vé có ngôi sao trước. Chú ý bắt đầu ở 2 và mỗi lần tăng 4.",
      "Trong danh sách có sao, bỏ các vé xanh. Vé xanh có số chia hết cho 3.",
      "Tiếp tục bỏ vé chia hết cho 5. Có thể chia thành từng nhóm 12 vé để tránh sót, rồi kiểm tra lại danh sách."
    ],
    "topicId": "combinedPatterns",
    "topicLabel": "Kết hợp nhiều quy luật",
    "imageAlt": "Hình vẽ 12 vé đầu. Cứ hai vé đỏ lại đến một vé xanh. Các vé 2, 6 và 10 có sao. Chữ Đ chỉ màu đỏ, chữ X chỉ màu xanh."
  },
  {
    "n": 8,
    "title": "Năm thẻ và bốn điều kiện",
    "level": "Thử thách",
    "points": 6,
    "image": "assets/deep0002/cau-08-the.png",
    "q": "Có năm thẻ mang ký tự A, B, C, D, E. Xếp tất cả thành một hàng từ trái sang phải, mỗi thẻ dùng đúng một lần, sao cho:\n1. A đứng trước B, nhưng A và B không đứng ngay sát nhau.\n2. C đứng trước D. Hai thẻ này được phép đứng sát nhau.\n3. E không đứng đầu hàng và cũng không đứng cuối hàng.\n\nCó tất cả bao nhiêu cách xếp? Liệt kê và giải thích cách em biết đã tìm đủ. Tính cả ví dụ hợp lệ trong hình.\n\nVí dụ: A C E B D hợp lệ. A B E C D không hợp lệ vì A và B đứng sát nhau.",
    "answer": "Có 12 cách. Tạm bỏ E, bốn thẻ còn lại chỉ có 6 thứ tự thỏa A trước B và C trước D:\n\n| Thứ tự khi chưa có E | Các cách chèn E hợp lệ | Số cách |\n|---|---|---:|\n| ABCD | AEBCD | 1 |\n| ACBD | AECBD, ACEBD, ACBED | 3 |\n| ACDB | AECDB, ACEDB, ACDEB | 3 |\n| CABD | CAEBD | 1 |\n| CADB | CEADB, CAEDB, CADEB | 3 |\n| CDAB | CDAEB | 1 |\n\nNếu A và B đang sát nhau, phải chèn E giữa chúng. Nếu đã cách nhau, E được chèn vào bất kỳ một trong 3 khe giữa. Không chèn E ở hai đầu.\n\nTổng: 1 + 3 + 3 + 1 + 3 + 1 = 12.\n\nMỗi cách xếp năm thẻ khi xóa E chỉ trở về một thứ tự bốn thẻ, nên không đếm trùng giữa các nhóm. Sáu thứ tự bốn thẻ đã được liệt kê đầy đủ bằng cách xét thẻ đầu là A hoặc C.",
    "why": "Phải tổ chức nhiều điều kiện, chọn cách chia trường hợp, rồi kiểm tra cả tính đủ và không trùng. Khó hơn bài bốn thẻ vì có vị trí cấm và điều kiện không sát nhau.",
    "clarity": "Dùng ký tự trên thẻ thay tên người; phân biệt đứng trước và đứng ngay sát; nói rõ C và D có thể sát nhau, E không ở hai đầu; ví dụ đúng/sai giúp kiểm tra cách hiểu.",
    "rubric": "Danh sách 12 cách đúng không trùng: 3 điểm; phân nhóm đầy đủ: 2 điểm; giải thích không trùng hoặc kiểm tra tất cả điều kiện: 1 điểm.",
    "source": "Mầm 0001 câu16; phát triển tiếp từ dạng liệt kê có điều kiện",
    "source_note": "Phát triển câu đã tự biên soạn; không gắn nhãn là đề của một trường. Ví dụ trong đề chỉ làm rõ điều kiện.",
    "data": [
      "ACBED",
      "ACDEB",
      "ACEBD",
      "ACEDB",
      "AEBCD",
      "AECBD",
      "AECDB",
      "CADEB",
      "CAEBD",
      "CAEDB",
      "CDAEB",
      "CEADB"
    ],
    "fields": [
      {
        "key": "count",
        "label": "Số cách xếp",
        "expected": 12,
        "kind": "number"
      },
      {
        "key": "orders",
        "label": "Liệt kê cách xếp; mỗi dòng 5 chữ liền nhau, ví dụ ACEBD",
        "expected": [
          "ACBED",
          "ACDEB",
          "ACEBD",
          "ACEDB",
          "AEBCD",
          "AECBD",
          "AECDB",
          "CADEB",
          "CAEBD",
          "CAEDB",
          "CDAEB",
          "CEADB"
        ],
        "kind": "orders"
      }
    ],
    "hints": [
      "Tạm bỏ E. Tìm các thứ tự của A, B, C, D sao cho A trước B và C trước D.",
      "Với bốn thẻ, thẻ đầu chỉ có thể là A hoặc C. Liệt kê có hệ thống trong hai nhóm này.",
      "Chèn E vào các khe giữa bốn thẻ, không chèn ở hai đầu. Nếu A và B đang sát nhau thì phải chèn E vào giữa chúng."
    ],
    "topicId": "cardOrder",
    "topicLabel": "Đếm cách xếp có điều kiện",
    "imageAlt": "Năm thẻ A, B, C, D, E. Cách xếp A C E B D hợp lệ. Cách xếp A B E C D vi phạm quy tắc vì A và B ở cạnh nhau."
  }
];
