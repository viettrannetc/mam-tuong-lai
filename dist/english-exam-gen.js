/**
 * Deterministic 500-exam assembler for English Grades 4, 5, 6 (Basic / Advanced / Challenge).
 * Combines the structured englishCourse bank with a dedicated Phonetics, Listening (hidden-script),
 * Word Formation, Reading, and Sentence Transformation pool to assemble balanced 15-question / 35-minute exams.
 */
import {englishCourse} from './english-data.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const E = (g, cat, prompt, answers, solution, options = null, listen = '', listeningOnly = false, refs = []) => ({
  g, cat, prompt,
  answers: Array.isArray(answers) ? answers : [answers],
  solution, options, listen, listeningOnly, refs
});

// Dedicated exam pool for Grades 4, 5, 6 (Phonetics, Hidden-script Listening, Grammar/Word Form, Reading, Transformation)
const EXTRA_POOL = [
  // ---- PHONETICS & STRESS (G4-G6) ----
  E(4, 'phonetics', 'Phonetics: In which word do the letters in parentheses sound different?\nA. sch(oo)l   B. f(oo)d   C. b(oo)k   D. m(oo)n', 'book', 'Hai chữ “oo” trong “book” có âm /ʊ/ ngắn. Trong “school”, “food” và “moon”, “oo” có âm /uː/ dài.', ['school', 'food', 'book', 'moon']),
  E(4, 'phonetics', 'Phonetics: In which word do the letters in parentheses sound different?\nA. c(a)t   B. h(a)t   C. b(a)g   D. c(a)ke', 'cake', 'Trong “cake”, chữ “a” có âm /eɪ/. Đọc lại “cat”, “hat” và “bag”, em sẽ nghe cùng một âm /æ/ ở cả ba từ.', ['cat', 'hat', 'bag', 'cake']),
  E(4, 'phonetics', 'Phonetics: In which word do the letters in parentheses sound different?\nA. b(i)ke   B. k(i)te   C. f(i)sh   D. l(i)ke', 'fish', 'Chữ “i” trong “fish” có âm /ɪ/. Ba từ “bike”, “kite” và “like” đều có chữ “i” phát âm là /aɪ/.', ['bike', 'kite', 'fish', 'like']),
  E(4, 'phonetics', 'Phonetics: Which word has a different final sound?\nA. book(s)   B. cat(s)   C. dog(s)   D. map(s)', 'dogs', 'Hãy nghe âm cuối. Đuôi “s” trong “dogs” đọc là /z/ sau âm /ɡ/. Trong “books”, “cats” và “maps”, đuôi này đọc là /s/.', ['books', 'cats', 'dogs', 'maps']),
  E(5, 'phonetics', 'Which word has its main stress on a different syllable?', 'engineer', 'Bước 1: Đọc trọng âm từng từ: TEA-cher (âm 1), DOC-tor (âm 1), STU-dent (âm 1), en-gi-NEER (âm 3).\nBước 2: Em nhấn mạnh âm “neer” ở cuối “engineer”. Ba từ kia đều nhấn ở âm đầu.\nĐáp án: engineer.', ['teacher', 'doctor', 'engineer', 'student'], '', false, [{route: 'english-lesson/EN05T03/0', note: 'Nhận diện cấu tạo từ và đuôi danh từ nghề nghiệp (-er, -eer)'}]),
  E(5, 'phonetics', 'Which word has its main stress on a different syllable?', 'begin', 'Bước 1: Đọc mạnh phần viết hoa trong HAP-py, PEN-cil và MORN-ing. Cả ba đều nhấn âm tiết đầu.\nBước 2: Đọc be-GIN (/bɪˈɡɪn/). Em nhấn vào “gin”, tức âm tiết thứ hai.\nĐáp án: begin.', ['happy', 'begin', 'pencil', 'morning'], '', false, [{route: 'english-lesson/EN05T03/0', note: 'Phân biệt từ loại (danh từ/tính từ vs động từ)'}]),
  E(5, 'phonetics', 'Phonetics: Which word has a DIFFERENT “-ed” ending sound?\nA. watch(ed)   B. wash(ed)   C. play(ed)   D. stopp(ed)', 'played', 'Bước 1: Các âm cuối vô thanh /tʃ/ (watch), /ʃ/ (wash), /p/ (stop) khi thêm -ed đọc là /t/.\nBước 2: “play” tận cùng bằng nguyên âm (hữu thanh) nên thêm -ed đọc là /d/.\nĐáp án: played.', ['watched', 'washed', 'played', 'stopped'], '', false, [{route: 'english-lesson/EN05T01/2', note: 'Động từ có quy tắc thêm -ed trong Hiện tại hoàn thành & Quá khứ'}]),
  E(5, 'phonetics', 'Phonetics: Which word has a DIFFERENT “th” sound?\nA. (th)ink   B. (th)ree   C. (th)is   D. (th)ank', 'this', 'Bước 1: “think”, “three”, “thank” phát âm “th” vô thanh /θ/ (đẩy hơi nhẹ, không rung cổ họng).\nBước 2: “this” (từ chỉ định) phát âm “th” hữu thanh /ð/ (rung cổ họng).\nĐáp án: this.', ['think', 'three', 'this', 'thank'], '', false, [{route: 'english-lesson/EN05T03/0', note: 'Từ vựng và phát âm chuẩn A2 Lớp 5'}]),
  E(6, 'phonetics', 'Word Stress: Which word is stressed on the SECOND syllable?', 'protect', 'Bước 1: “library”, “holiday”, “mountain” là danh từ nhấn âm 1.\nBước 2: “protect” (/prəˈtekt/) có dấu nhấn ˈ ngay trước âm tiết “tect”, nên đọc mạnh âm tiết thứ hai.\nĐáp án: protect.', ['library', 'protect', 'holiday', 'mountain'], '', false, [{route: 'english-lesson/EN06T01/0', note: 'Phân biệt động từ và danh từ cốt lõi Lớp 6'}]),
  E(6, 'phonetics', 'Which word has its main stress on a different syllable?', 'museum', 'Bước 1: “festival”, “capital”, “bicycle” đều nhấn âm 1.\nBước 2: “museum” (/mjuːˈziːəm/) nhấn âm 2.\nĐáp án: museum.', ['museum', 'festival', 'capital', 'bicycle'], '', false, [{route: 'english-lesson/EN06T02/2', note: 'Từ vựng địa điểm công cộng (museum, library)'}]),
  E(6, 'phonetics', 'Phonetics: Which word has a DIFFERENT “-ed” ending sound?\nA. want(ed)   B. need(ed)   C. visit(ed)   D. work(ed)', 'worked', 'Bước 1: Động từ tận cùng bằng /t/ hoặc /d/ (want, need, visit) khi thêm -ed đọc là /ɪd/.\nBước 2: “work” tận cùng bằng âm vô thanh /k/ nên đuôi “-ed” trong “worked” đọc là /t/.\nĐáp án: worked.', ['wanted', 'needed', 'visited', 'worked'], '', false, [{route: 'english-lesson/EN06T01/1', note: 'Động từ thêm -ed ở Quá khứ đơn và Bị động'}]),
  E(6, 'phonetics', 'Phonetics: Which word has a DIFFERENT “ch” sound?\nA. (ch)air   B. (ch)ess   C. s(ch)ool   D. (ch)icken', 'school', 'Bước 1: “chair”, “chess”, “chicken” đọc “ch” là /tʃ/.\nBước 2: “school” là từ gốc Hy Lạp nên “ch” đọc là /k/ (/skuːl/).\nĐáp án: school.', ['chair', 'chess', 'school', 'chicken'], '', false, [{route: 'english-lesson/EN06T02/0', note: 'Từ vựng trường học và phát âm Lớp 6'}]),

  // ---- HIDDEN-SCRIPT LISTENING (G4-G6) ----
  E(4, 'listening', 'Listen.\nWhat time does the music lesson start today?', '3:30 PM', '“Usually” chỉ giờ thường lệ là 3 giờ 15. Câu hỏi có “today”, nên nghe giờ thay đổi sau “but today”. “Three thirty” là 3 giờ 30.', ['3:00 PM', '3:15 PM', '3:30 PM', '4:00 PM'], 'Attention students. Music club usually starts at three fifteen in the afternoon, but today the music room is being cleaned, so we will start at three thirty.', true),
  E(4, 'listening', 'Listen.\nHow much do 3 notebooks cost altogether?', '30,000 VND', '“Each notebook” là mỗi quyển vở, giá 10.000 đồng. “Altogether” hỏi tổng số tiền nên lấy 3 × 10.000 = 30.000 đồng.', ['10,000 VND', '20,000 VND', '30,000 VND', '40,000 VND'], 'Each notebook at the school shop costs ten thousand dong. Mai buys three notebooks for her new term.', true),
  E(4, 'listening', 'Listen.\nWhich pet does Nam want to adopt?', 'a small brown puppy', 'Nam thích mèo trắng. Nghe sau “chose to adopt” để biết bạn quyết định nhận nuôi con gì. Cụm “a small brown puppy” chỉ một chú cún nhỏ màu nâu.', ['a white cat', 'a small brown puppy', 'a green parrot', 'two goldfish'], 'Nam visited the animal shelter with his dad. He liked the white cat, yet he chose to adopt a small brown puppy.', true),
  E(4, 'listening', 'Listen.\nWhere did Hoa leave her red umbrella?', 'on the school bus', 'Bàn học và thư viện là hai nơi Hoa tìm ô. Nghe sau “left her red umbrella” để biết chỗ để quên ô. “On the school bus” nghĩa là trên xe buýt của trường.', ['in the classroom', 'at the library', 'on the school bus', 'at home'], 'Hoa looked under her desk and in the library before realizing she had left her red umbrella on the school bus.', true),
  E(5, 'listening', 'Listen.\nWhat should students bring for tomorrow’s field trip?', 'a water bottle and a cap', 'Bước 1: Lời thoại nêu “lunch is provided” (đã lo bữa trưa) nên không cần mang đồ ăn.\nBước 2: Phần dặn dò nêu rõ “please bring only a water bottle and a cap”.\nĐáp án: a water bottle and a cap.', ['snacks only', 'a water bottle and a cap', 'a heavy blanket', 'a laptop'], 'Reminder for Grade five: lunch is provided on tomorrow’s farm trip, so please bring only a water bottle and a cap.', true, [{route: 'english-lesson/EN05T06/2', note: 'Nghe thông báo và lọc đúng yêu cầu cần mang'}]),
  E(5, 'listening', 'Listen.\nWhich floor is the robotics workshop on?', 'the third floor', 'Bước 1: Nhận diện bẫy đổi địa điểm: “originally ... on the second floor” (tầng 2 là địa điểm cũ).\nBước 2: Nghe vế sau: “moved up to the third floor” (chuyển lên tầng 3).\nĐáp án: the third floor.', ['the first floor', 'the second floor', 'the third floor', 'the basement'], 'The robotics workshop was originally in Room two zero one on the second floor, but it has moved up to the third floor.', true, [{route: 'english-lesson/EN05T06/2', note: 'Bẫy đổi địa điểm “originally ... moved to ...”'}]),
  E(5, 'listening', 'Listen.\nWhy couldn’t Ben play football yesterday?', 'he hurt his ankle', 'Bước 1: Vế đầu nói trời nắng (“sunny”, loại bẫy trời mưa).\nBước 2: Sau từ nối “because” nêu nguyên nhân thật: “he hurt his ankle during warm-up”.\nĐáp án: he hurt his ankle.', ['it rained heavily', 'he hurt his ankle', 'he lost his shoes', 'he had a cold'], 'The weather was sunny yesterday, yet Ben watched from the bench because he hurt his ankle during warm-up.', true, [{route: 'english-lesson/EN05T02/0', note: 'Bắt nguyên nhân đứng sau liên từ “because”'}]),
  E(5, 'listening', 'Listen (type 1 word): What colour is the recycling bin for clean paper?', 'blue', 'Bước 1: Khóa mục tiêu câu hỏi: màu thùng đựng giấy sạch (“clean paper”).\nBước 2: Lời thoại nêu: green = food waste, yellow = plastic, “clean paper goes into the blue bin”.\nĐáp án: blue.', null, 'At our school, food waste goes into the green bin, plastic goes into the yellow bin, and clean paper goes into the blue bin.', true, [{route: 'english-lesson/EN05T04/2', note: 'Nghe phân loại rác theo màu thùng'}]),
  E(6, 'listening', 'Listen.\nWhat is the new deadline for the science poster?', 'Thursday morning', 'Bước 1: Nghe từ khóa đổi hạn nộp: “moved from Wednesday to Thursday morning at nine”.\nBước 2: Wednesday là hạn cũ (bẫy); hạn mới là “Thursday morning”.\nĐáp án: Thursday morning.', ['Tuesday afternoon', 'Wednesday afternoon', 'Thursday morning', 'Friday noon'], 'Due to the school assembly on Wednesday afternoon, the science poster deadline has been moved from Wednesday to Thursday morning at nine.', true, [{route: 'english-lesson/EN06T01/2', note: 'Bẫy đổi mốc thời gian (moved from X to Y)'}, {route: 'english-lesson/EN06T02/1', note: 'Đọc/nghe thông báo thay đổi lịch'}]),
  E(6, 'listening', 'Listen.\nWhy did the school bus arrive 10 minutes late?', 'road repairs on Main Street', 'Bước 1: Câu hỏi hỏi nguyên nhân xe buýt đến muộn.\nBước 2: Lời thoại nêu trực tiếp: “Road repairs on Main Street forced the bus to take a longer route.”\nĐáp án: road repairs on Main Street.', ['a flat tyre', 'heavy snow', 'road repairs on Main Street', 'the driver overslept'], 'Sorry for the ten-minute delay this morning. Road repairs on Main Street forced the bus to take a longer route.', true, [{route: 'english-lesson/EN06T03/2', note: 'Nghe nhận diện quan hệ nguyên nhân – kết quả'}]),
  E(6, 'listening', 'Listen (type a number): How many books can a Grade 6 student borrow at one time?', '4', 'Bước 1: Tách hai mốc thời gian: năm ngoái (“last year”) chỉ được mượn 3 cuốn (bẫy).\nBước 2: Hiện tại (“now”): “Grade six students can now borrow up to four books at a time” → 4 cuốn.\nĐáp án: 4.', null, 'Good news from the library: while students could borrow only three books last year, Grade six students can now borrow up to four books at a time.', true, [{route: 'english-lesson/EN06T01/2', note: 'Phân biệt mốc thời gian last year vs now trong bài nghe'}]),
  E(6, 'listening', 'Listen.\nWhich club meets on BOTH Tuesday and Thursday?', 'chess club', 'Bước 1: Ghi nhanh lịch từng câu lạc bộ: Art = Mon; Music = Wed; Chess = Tuesday and Thursday.\nBước 2: Chọn câu lạc bộ sinh hoạt cả Thứ Ba và Thứ Năm → chess club.\nĐáp án: chess club.', ['art club', 'music club', 'chess club', 'swim club'], 'Art club meets on Monday, music club meets on Wednesday, and chess club meets twice a week on Tuesday and Thursday.', true, [{route: 'english-lesson/EN06T02/2', note: 'Nghe đối chiếu lịch trình nhiều nhóm'}]),

  // ---- GRAMMAR & WORD FORMATION (G4-G6) ----
  E(4, 'grammar', 'Complete the sentence.\n“There _______ some orange juice in the glass.”', 'is', '“Orange juice” chỉ nước cam, một danh từ không đếm được trong câu này. Em dùng “There is some orange juice” để nói trong cốc có một ít nước cam.', ['is', 'are', 'am', 'were']),
  E(4, 'grammar', 'Complete the sentence.\n“My sister _______ her homework right now.”', 'is doing', '“Right now” cho biết việc đang diễn ra. “My sister” chỉ một người nên dùng “is”. Thêm “-ing” vào “do” được “doing”. Cụm cần điền là “is doing”.', ['does', 'is doing', 'did', 'do']),
  E(4, 'grammar', 'Complete (1 word): “How _______ apples do we need for the pie?”', 'many', 'Em đếm được từng quả táo. Trước danh từ đếm được số nhiều “apples”, dùng “How many” để hỏi cần bao nhiêu quả. Đề đã có “How” nên điền “many”.', null),
  E(4, 'grammar', 'Complete (1 word): “Yesterday, Tom _______ a very interesting film.” (watch)', 'watched', '“Yesterday” là hôm qua, nên việc xem phim đã kết thúc. “Watch” là động từ có quy tắc. Thêm “-ed” để được dạng quá khứ “watched”.', null),
  E(5, 'grammar', 'Complete the sentence.\n“Neither Nam nor his friends _______ going to the park today.”', 'are', 'Bước 1: Với cấu trúc “Neither A nor B”, động từ chia theo chủ ngữ ĐỨNG GẦN NÓ NHẤT (B).\nBước 2: Chủ ngữ gần chỗ trống là “his friends” (số nhiều) + “today” → chọn “are”.\nĐáp án: are.', ['is', 'are', 'was', 'has'], '', false, [{route: 'english-lesson/EN05T01/1', note: 'Quy tắc hòa hợp chủ ngữ – động từ (số ít vs số nhiều)'}]),
  E(5, 'grammar', 'Word Formation (1 word): “Lan speaks English very _______.” (FLUENT)', 'fluently', 'Bước 1: Từ cần điền bổ nghĩa cho động từ thường “speaks” (nói như thế nào?) → cần TRẠNG TỪ.\nBước 2: Đổi tính từ “fluent” sang trạng từ bằng cách thêm -ly → “fluently”.\nĐáp án: fluently.', null, '', false, [{route: 'english-lesson/EN05T03/1', note: 'Động từ thường đi với trạng từ (-ly)'}, {route: 'english-lesson/EN05T03/0', note: 'Họ từ fluent → fluently'}]),
  E(5, 'grammar', 'Word Formation (1 word): “Eating vegetables is very _______ for children.” (HEALTH)', 'healthy', 'Bước 1: Chỗ trống đứng sau động từ nối “is” + trạng từ “very” → cần một TÍNH TỪ mô tả chủ ngữ.\nBước 2: Tính từ của danh từ “health” (sức khỏe) là “healthy” (tốt cho sức khỏe).\nĐáp án: healthy.', null, '', false, [{route: 'english-lesson/EN05T03/1', note: 'Sau động từ “be” dùng tính từ'}, {route: 'english-lesson/EN05T03/0', note: 'Nhận diện họ từ (N → Adj)'}]),
  E(5, 'grammar', 'Complete the sentence.\n“If it _______ tomorrow, we will stay at home.”', 'rains', 'Bước 1: Nhận diện Câu điều kiện loại 1 (“If ..., we will stay...”).\nBước 2: Mệnh đề “If” chia Hiện tại đơn (KHÔNG dùng will dù có “tomorrow”). Chủ ngữ “it” số ít → “rains”.\nĐáp án: rains.', ['rain', 'rains', 'will rain', 'rained'], '', false, [{route: 'english-lesson/EN05T02/1', note: 'Công thức Câu điều kiện loại 1 (If + Hiện tại đơn)'}]),
  E(6, 'grammar', 'Complete the sentence.\n“We haven’t seen our cousin _______ last summer.”', 'since', 'Bước 1: Thì Hiện tại hoàn thành (“haven’t seen”).\nBước 2: “last summer” (mùa hè năm ngoái) là MỐC thời gian bắt đầu → dùng “since” (không dùng for).\nĐáp án: since.', ['for', 'since', 'in', 'during'], '', false, [{route: 'english-lesson/EN05T01/1', note: 'Phân biệt since + mốc thời gian với for + khoảng thời gian'}, {route: 'english-lesson/EN06T01/0', note: 'Dấu hiệu thời gian các thì'}]),
  E(6, 'grammar', 'Word Formation (1 word): “Air _______ is a major problem in big cities.” (POLLUTE)', 'pollution', 'Bước 1: Cụm “Air _______” đóng vai trò chủ ngữ trước động từ “is” → cần DANH TỪ.\nBước 2: Danh từ của động từ “pollute” (gây ô nhiễm) là “pollution” (sự ô nhiễm).\nĐáp án: pollution.', null, '', false, [{route: 'english-lesson/EN05T03/1', note: 'Vị trí danh từ làm chủ ngữ và đuôi danh từ -tion'}]),
  E(6, 'grammar', 'Word Formation (1 word): “The students listened to the guide with great _______.” (EXCITE)', 'excitement', 'Bước 1: Đứng sau giới từ “with” và tính từ “great” cần một DANH TỪ.\nBước 2: Danh từ của “excite” là “excitement” (sự hào hứng).\nĐáp án: excitement.', null, '', false, [{route: 'english-lesson/EN05T03/1', note: 'Sau tính từ cần danh từ'}]),
  E(6, 'grammar', 'Complete the sentence.\n“My brother enjoys _______ model airplanes in his free time.”', 'building', 'Bước 1: Nhớ quy tắc động từ theo sau “enjoy” (thích thú): enjoy + V-ing.\nBước 2: Đổi “build” sang dạng V-ing → “building”.\nĐáp án: building.', ['build', 'to build', 'building', 'built'], '', false, [{route: 'english-lesson/EN06T01/0', note: 'Chia dạng động từ cơ bản Lớp 6'}]),

  // ---- READING COMPREHENSION (G4-G6) ----
  E(4, 'reading', 'Read the passage.\n“Every Saturday morning, Minh helps his grandfather water the tomato plants. After that, they pick ripe tomatoes and make fresh salad for lunch.” When does Minh help his grandfather?', 'On Saturday morning', '“When” hỏi thời gian. Câu đầu bắt đầu bằng “Every Saturday morning”, tức sáng thứ Bảy hằng tuần. Đó là lúc Minh giúp ông tưới cây.', ['On Sunday morning', 'On Saturday morning', 'Every afternoon', 'On Friday']),
  E(4, 'reading', 'Read the passage.\n“The Blue Train leaves Station A at 8:00 and reaches Station B at 8:45. The Red Train takes the same route from Station A at 8:10 and reaches Station B at 8:40.” Which train is faster?', 'The Red Train', 'Tàu xanh đi từ 8 giờ đến 8 giờ 45, hết 45 phút. Tàu đỏ đi từ 8 giờ 10 đến 8 giờ 40, hết 30 phút. Trên cùng quãng đường, tàu đỏ mất ít thời gian hơn nên nhanh hơn.', ['The Blue Train', 'The Red Train', 'Both take the same time', 'Not stated']),
  E(5, 'reading', 'Read the passage.\n“Bees are essential pollinators. Without bees, many fruits such as apples, strawberries, and melons would produce far fewer crops.” Why are bees important according to the passage?', 'They help many fruit plants produce crops', 'Bước 1: Đọc câu thứ hai: “Without bees, many fruits ... would produce far fewer crops” (Không có ong, nhiều cây ăn quả sẽ cho ít mùa màng hơn nhiều).\nBước 2: Suy ra vai trò của ong: giúp nhiều cây ăn quả tạo ra mùa màng.\nĐáp án: They help many fruit plants produce crops.', ['They make sweet sugar from water', 'They help many fruit plants produce crops', 'They chase away all birds', 'They only live in cities'], '', false, [{route: 'english-lesson/EN05T04/1', note: 'Đọc hiểu khoa học và tìm câu chứng cứ trực tiếp trong đoạn'}]),
  E(5, 'reading', 'Read the passage.\n“Da Nang’s Dragon Bridge breathes fire and water every Saturday and Sunday night at 9:00 PM, attracting hundreds of visitors.” Does the Dragon Bridge breathe fire on Wednesday nights?', 'No', 'Bước 1: Đoạn văn ghi rõ lịch phun lửa là “every Saturday and Sunday night” (chỉ tối Thứ Bảy và Chủ Nhật).\nBước 2: Thứ Tư (Wednesday) không có trong lịch này → đáp án là “No”.\nĐáp án: No.', ['Yes', 'No', 'Only in winter', 'Not stated'], '', false, [{route: 'english-lesson/EN05T06/0', note: 'Đọc chính xác lịch ngày/giờ trong đoạn văn'}]),
  E(6, 'reading', 'Read the passage.\n“Although cycling to school takes Nam five minutes longer than going by motorbike, he prefers it because he gets daily exercise and produces zero exhaust fumes.” Why does Nam prefer cycling?', 'For exercise and zero exhaust fumes', 'Bước 1: Tìm từ nối chỉ nguyên nhân “because” trong đoạn: “because he gets daily exercise and produces zero exhaust fumes”.\nBước 2: Loại “Because it is faster” (trái ngược đoạn văn vì đi xe đạp chậm hơn 5 phút).\nĐáp án: For exercise and zero exhaust fumes.', ['Because it is faster', 'For exercise and zero exhaust fumes', 'Because his motorbike is broken', 'Not stated'], '', false, [{route: 'english-lesson/EN06T03/0', note: 'Đọc hiểu liên từ Although (tương phản) và because (nguyên nhân)'}]),
  E(6, 'reading', 'Read the passage.\n“A community fridge allows neighbours to share extra fresh food that would otherwise go to waste. Anyone may take what they need for free.” What is the main purpose of a community fridge?', 'To reduce food waste and help neighbours', 'Bước 1: Nối hai ý chính của đoạn: “share extra fresh food” (chia sẻ cho hàng xóm miễn phí) và “otherwise go to waste” (tránh lãng phí thực phẩm).\nBước 2: Đáp án diễn đạt đúng ý chính là “To reduce food waste and help neighbours”.\nĐáp án: To reduce food waste and help neighbours.', ['To sell cheap snacks', 'To reduce food waste and help neighbours', 'To store medicine only', 'To test new fridges'], '', false, [{route: 'english-lesson/EN06T02/2', note: 'Đọc ý chính và tìm cách diễn đạt tương đương'}]),

  // ---- SENTENCE TRANSFORMATION (G4-G6) ----
  E(4, 'transform', 'Sentence Transformation (1 word): “Tom is taller than Ben.” → Ben is _______ than Tom.', 'shorter', 'Câu đầu nói Tom cao hơn Ben. Đổi sang nói về Ben mà vẫn giữ nguyên nghĩa, em cần nói Ben thấp hơn Tom. “Thấp hơn” là “shorter”.', null),
  E(4, 'transform', 'Sentence Transformation (1 word): “There are four rooms in my house.” → My house _______ four rooms.', 'has', 'Cả hai câu đều nói nhà có bốn phòng. Câu mới bắt đầu bằng “My house”, chỉ một ngôi nhà, nên dùng “has”. Câu hoàn chỉnh là “My house has four rooms.”', null),
  E(5, 'transform', 'Sentence Transformation (1 word): “The box is too heavy for me to lift.” → The box is _______ heavy that I cannot lift it.', 'so', 'Bước 1: Nhận diện cặp cấu trúc đồng nghĩa chỉ kết quả “quá ... đến nỗi không thể”: too + adj + for sb + to V ↔ so + adj + that + S + cannot + V.\nBước 2: Trước tính từ “heavy” và có “that” phía sau → điền “so”.\nĐáp án: so.', null, '', false, [{route: 'english-lesson/EN05T02/0', note: 'Cấu trúc nối nguyên nhân – kết quả Lớp 5'}]),
  E(5, 'transform', 'Sentence Transformation (1 word): “If you don’t study, you will fail.” → _______ you study, you will fail.', 'Unless', 'Bước 1: Áp dụng quy tắc biến đổi “Unless = If ... not”.\nBước 2: Bỏ “If” và “don’t”, thay bằng “Unless” ở đầu câu (viết hoa chữ U).\nĐáp án: Unless.', null, '', false, [{route: 'english-lesson/EN05T02/1', note: 'Biến đổi câu điều kiện If ... not ↔ Unless'}]),
  E(6, 'transform', 'Sentence Transformation (1 word): “It isn’t necessary for you to bring a dictionary.” → You don’t _______ to bring a dictionary.', 'have|need', 'Bước 1: Cụm “It isn’t necessary for sb to V” (không cần thiết phải làm gì) tương đương “S + don’t have to V” hoặc “S + don’t need to V”.\nBước 2: Điền “have” (hoặc “need”).\nĐáp án: have (hoặc need).', null, '', false, [{route: 'english-lesson/EN06T02/0', note: 'Diễn đạt tương đương các câu quy định / cần thiết'}]),
  E(6, 'transform', 'Sentence Transformation (2 words): “People grow rice in Vietnam.” → Rice _______ _______ in Vietnam.', 'is grown', 'Bước 1: Câu gốc ở Hiện tại đơn (“grow”), chuyển sang Bị động với chủ ngữ số ít không đếm được “Rice” → dùng “is”.\nBước 2: Cột 3 (V3) của “grow” là “grown” → ghép thành “is grown”.\nĐáp án: is grown.', null, '', false, [{route: 'english-lesson/EN06T05/1', note: 'Công thức câu bị động Hiện tại đơn (is/are + V3)'}]),
  E(6, 'transform', 'Sentence Transformation (1 word): “Although it was raining, they walked to school.” → _______ the rain, they walked to school.', 'Despite', 'Bước 1: Sau chỗ trống là cụm danh từ “the rain” (không còn động từ chia thì “was raining”).\nBước 2: Đổi liên từ tương phản “Although + S + V” sang “Despite + cụm danh từ”.\nĐáp án: Despite.', null, '', false, [{route: 'english-lesson/EN06T03/1', note: 'Chuyển đổi Although + mệnh đề ↔ Despite + cụm danh từ'}]),
  E(6, 'transform', 'Sentence Transformation (1 word): “Let’s visit the museum this weekend.” → How about _______ the museum this weekend?', 'visiting', 'Bước 1: Cấu trúc đề nghị tương đương: Let’s + V nguyên mẫu ↔ How about + V-ing?\nBước 2: Đổi “visit” sang V-ing → “visiting”.\nĐáp án: visiting.', null, '', false, [{route: 'english-lesson/EN06T01/0', note: 'Chia dạng V-ing sau giới từ trong cấu trúc đề nghị'}])
];

function collectGradePool(grade, tier) {
  const g = Number(grade);
  const allowedGrades = tier === 'basic'
    ? [Math.max(1, g - 1), g]
    : [g];

  const courseQs = Object.values(englishCourse.questions).filter(q => allowedGrades.includes(q.grade));
  const extraQs = EXTRA_POOL.filter(q => allowedGrades.includes(q.g)).map((item, idx) => ({
    ...item,
    id: `EXP-${g}-${idx}`,
    grade: g,
    unit: `EX${g}`,
    subject: 'english',
    englishBankExam: true,
    method: 'EN-METHOD',
    tier: tier === 'basic' ? 'C' : tier === 'advanced' ? 'N' : 'T',
    level: tier === 'basic' ? 'Cơ bản' : tier === 'advanced' ? 'Nâng cao' : 'Thử thách',
    labels: [item.options ? 'Chọn đáp án đúng' : 'Nhập đáp án tiếng Anh (hoặc số theo yêu cầu đề)'],
    why: `Đề luyện Tiếng Anh lớp ${g} — tổng hợp theo ma trận chuẩn.`,
    hints: ['Đọc kỹ yêu cầu câu hỏi trước khi chọn hoặc gõ đáp án.']
  }));

  const all = [...courseQs, ...extraQs];
  const listening = all.filter(q => q.listeningOnly);
  const phonetics = extraQs.filter(q => q.cat === 'phonetics');
  const transform = extraQs.filter(q => q.cat === 'transform');
  const grammar = all.filter(q => !q.listeningOnly && (q.kind === 'grammar' || q.cat === 'grammar' || q.kind === 'vocab'));
  const reading = all.filter(q => !q.listeningOnly && (q.kind === 'reading' || q.kind === 'cases' || q.cat === 'reading'));
  return { listening, phonetics, grammar, reading, transform, all };
}

export function generateEnglishBankExam(grade, tier, examNo, bank) {
  const g = Number(grade);
  if (!(g >= 1 && g <= 12)) return null;
  const n = Math.max(1, Math.min(500, Math.floor(Number(examNo) || 1)));
  const tCode = tier === 'basic' ? 1 : tier === 'advanced' ? 2 : 3;
  const rng = mulberry32((g * 200003 + tCode * 20011 + n * 6971) >>> 0);
  const pools = collectGradePool(g, tier);

  const chosen = [];
  const usedPrompts = new Set();
  const count = g <= 3 ? 12 : 15;
  const takeFrom = (list, nTake) => {
    for (const q of shuffle(list, rng)) {
      if (chosen.length >= count || nTake <= 0) break;
      if (usedPrompts.has(q.prompt)) continue;
      usedPrompts.add(q.prompt);
      chosen.push(q);
      nTake--;
    }
  };

  // Balanced matrix: Listening + Phonetics + Grammar + Reading + Transform
  takeFrom(pools.listening, g <= 3 ? 3 : 4);
  takeFrom(pools.phonetics, 2);
  takeFrom(pools.grammar, 4);
  takeFrom(pools.reading, 3);
  takeFrom(pools.transform, 2);
  takeFrom(pools.all, count - chosen.length);

  const tierCode = tier === 'basic' ? 'C' : tier === 'advanced' ? 'N' : 'T';
  const tierLabel = tier === 'basic' ? 'Cơ bản' : tier === 'advanced' ? 'Nâng cao' : 'Thử thách';
  const ids = [];
  chosen.forEach((src, idx) => {
    const qid = `EX-${g}-${tier}-${n}-${idx + 1}`;
    const copy = {
      ...src,
      id: qid,
      grade: g,
      unit: `EX${g}`,
      subject: 'english',
      englishBankExam: true,
      tier: tierCode,
      level: tierLabel
    };
    if (bank) bank[qid] = copy;
    ids.push(qid);
  });

  return {
    ids,
    minutes: 35,
    title: `Tiếng Anh Lớp ${g} · Đề #${n} (${tierLabel})`
  };
}

export function hydrateEnglishBankId(qid, bank) {
  const m = String(qid).match(/^EX-(\d+)-(basic|advanced|challenge)-(\d+)-(\d+)$/);
  if (!m) return false;
  generateEnglishBankExam(Number(m[1]), m[2], Number(m[3]), bank);
  return !!bank[qid];
}
