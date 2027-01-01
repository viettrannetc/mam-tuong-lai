/**
 * Deterministic 500-exam assembler for English grades 1–12 (Basic / Advanced / Challenge).
 * Combines the structured englishCourse bank with a dedicated Phonetics, Listening (hidden-script),
 * Word Formation, Reading, and Sentence Transformation pool for grades 4–6. Exams have 12 questions in grades 1–3 and 15 thereafter.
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

const E = (g, cat, prompt, answers, solution, options = null, listen = '', listeningOnly = false, refs = [], inputLabel = '') => ({
  g, cat, prompt,
  answers: Array.isArray(answers) ? answers : [answers],
  solution, options, listen, listeningOnly, refs, inputLabel
});

// Dedicated exam pool for Grades 4, 5, 6 (Phonetics, Hidden-script Listening, Grammar/Word Form, Reading, Transformation)
const EXTRA_POOL = [
  // ---- PHONETICS & STRESS (G4-G6) ----
  E(4, 'phonetics', 'Read the four words aloud. In which word does “oo” sound different?', 'book', 'Hai chữ “oo” trong “book” có âm /ʊ/ ngắn. Trong “school”, “food” và “moon”, “oo” có âm /uː/ dài.', ['school', 'food', 'book', 'moon']),
  E(4, 'phonetics', 'Read the four words aloud. In which word does “a” sound different?', 'cake', 'Trong “cake”, chữ “a” có âm /eɪ/. Đọc lại “cat”, “hat” và “bag”, em sẽ nghe cùng một âm /æ/ ở cả ba từ.', ['cat', 'hat', 'bag', 'cake']),
  E(4, 'phonetics', 'Read the four words aloud. In which word does “i” sound different?', 'fish', 'Chữ “i” trong “fish” có âm /ɪ/. Ba từ “bike”, “kite” và “like” đều có chữ “i” phát âm là /aɪ/.', ['bike', 'kite', 'fish', 'like']),
  E(4, 'phonetics', 'Read the four words aloud. In which word does the final “s” sound different?', 'dogs', 'Đọc “books”, “cats” và “maps”. Ở cuối mỗi từ, em nghe âm /s/. Khi đọc “dogs”, em nghe âm /z/ ở cuối. Chọn “dogs”.', ['books', 'cats', 'dogs', 'maps']),
  E(5, 'phonetics', 'Say each word. Which word has its main stress on a different syllable from the other three?', 'engineer', 'Đọc mạnh phần viết hoa trong TEA-cher, DOC-tor và STU-dent. Cả ba từ đều nhấn vào âm tiết đầu. Riêng en-gi-NEER nhấn vào âm tiết cuối, nên chọn “engineer”.', ['teacher', 'doctor', 'engineer', 'student'], '', false, [{route: 'english-lesson/EN05T03/0', note: 'Nhận ra âm tiết được nhấn mạnh trong mỗi từ'}]),
  E(5, 'phonetics', 'Say each word. Which word has its main stress on a different syllable from the other three?', 'begin', 'Đọc mạnh phần viết hoa trong HAP-py, PEN-cil và MORN-ing. Ba từ này nhấn vào âm tiết đầu. Đọc be-GIN, em nhấn vào âm tiết thứ hai, nên chọn “begin”.', ['happy', 'begin', 'pencil', 'morning'], '', false, [{route: 'english-lesson/EN05T03/0', note: 'Phân biệt trọng âm ở đầu và cuối từ'}]),
  E(5, 'phonetics', 'Read the four verbs aloud. In which verb does the ending “-ed” sound different?', 'played', 'Đọc “watched”, “washed” và “stopped”. Em nghe âm /t/ ở cuối cả ba từ. Khi đọc “played”, em nghe âm /d/ ở cuối.', ['watched', 'washed', 'played', 'stopped'], '', false, [{route: 'english-lesson/EN05T01/2', note: 'Động từ có quy tắc thêm -ed trong thì hiện tại hoàn thành và quá khứ đơn'}]),
  E(5, 'phonetics', 'In which word does “th” sound different from the other three?', 'this', 'Đặt nhẹ tay lên cổ khi đọc “think”, “three” và “thank”. Lúc đọc âm /θ/ ở đầu các từ này, em không thấy cổ họng rung. Trong “this”, âm đầu là /ð/ nên em cảm thấy cổ họng rung.', ['think', 'three', 'this', 'thank'], '', false, [{route: 'english-lesson/EN05T03/0', note: 'Phân biệt hai cách phát âm của “th”'}]),
  E(6, 'phonetics', 'Which word has its main stress on the second syllable?', 'protect', 'Khi đọc LI-bra-ry, HOL-i-day và MOUN-tain, em nhấn mạnh âm tiết đầu. Trong pro-TECT, phần “tect” được đọc mạnh hơn. Đó là âm tiết thứ hai.', ['library', 'protect', 'holiday', 'mountain'], '', false, [{route: 'english-lesson/EN06T01/0', note: 'Nhận ra âm tiết được nhấn mạnh trong từ'}]),
  E(6, 'phonetics', 'Say each word. Which word has its main stress on a different syllable from the other three?', 'museum', 'Đọc mạnh phần viết hoa trong FES-ti-val, CAP-i-tal và BI-cy-cle. Cả ba từ nhấn vào âm tiết đầu. Riêng mu-SE-um nhấn vào âm tiết thứ hai.', ['museum', 'festival', 'capital', 'bicycle'], '', false, [{route: 'english-lesson/EN06T02/2', note: 'Từ vựng địa điểm công cộng (museum, library)'}]),
  E(6, 'phonetics', 'Say the four words. In which word is “-ed” pronounced differently?', 'worked', 'Khi đọc “wanted”, “needed” và “visited”, em nghe thêm một âm tiết /ɪd/ ở cuối. Khi đọc “worked”, đuôi “-ed” chỉ có âm /t/.', ['wanted', 'needed', 'visited', 'worked'], '', false, [{route: 'english-lesson/EN06T01/1', note: 'Phân biệt cách đọc đuôi “-ed”'}]),
  E(6, 'phonetics', 'In which word does “ch” sound different from the other three?', 'school', 'Trong “chair”, “chess” và “chicken”, hai chữ “ch” được đọc là /tʃ/. Khi đọc “school” /skuːl/, em nghe âm /k/ ngay sau âm /s/. Vậy từ cần chọn là “school”.', ['chair', 'chess', 'school', 'chicken'], '', false, [{route: 'english-lesson/EN06T02/0', note: 'Phân biệt cách đọc “ch” trong từ'}]),

  // ---- HIDDEN-SCRIPT LISTENING (G4-G6) ----
  E(4, 'listening', 'Listen to the announcement.\nWhat time does the music club start today?', '3:30 PM', '“Usually” cho biết giờ sinh hoạt thường lệ là 3 giờ 15 chiều. Hôm nay phòng nhạc đang được dọn nên câu lạc bộ bắt đầu muộn hơn. “Three thirty” nghĩa là 3 giờ 30 chiều, tức 3:30 PM.', ['3:00 PM', '3:15 PM', '3:30 PM', '4:00 PM'], 'Attention students. Music club usually starts at three fifteen in the afternoon, but today the music room is being cleaned, so we will start at three thirty.', true),
  E(4, 'listening', 'Listen to the price of one notebook.\nHow much does Mai pay for all 3 notebooks?', '30,000 VND', '“Ten thousand dong” là 10.000 đồng cho mỗi quyển vở. Mai mua 3 quyển nên trả 3 × 10.000 = 30.000 đồng. Trên nút trả lời, số tiền này được viết là “30,000 VND”.', ['10,000 VND', '20,000 VND', '30,000 VND', '40,000 VND'], 'Each notebook at the school shop costs ten thousand dong. Mai buys three notebooks for her new term.', true),
  E(4, 'listening', 'Listen to the story about Nam.\nWhich pet did he choose to adopt?', 'a small brown puppy', 'Nam thích con mèo trắng nhưng cuối cùng bạn chọn nuôi một con khác. Cụm “chose to adopt” cho biết lựa chọn của Nam. Ngay sau đó, em nghe “a small brown puppy”, nghĩa là một chú chó con nhỏ màu nâu.', ['a white cat', 'a small brown puppy', 'a green parrot', 'two goldfish'], 'Nam visited the animal shelter with his dad. He liked the white cat, yet he chose to adopt a small brown puppy.', true),
  E(4, 'listening', 'Listen to the story about Hoa.\nWhere did she leave her red umbrella?', 'on the school bus', 'Bàn học và thư viện là hai nơi Hoa tìm ô. Nghe sau “left her red umbrella” để biết chỗ để quên ô. “On the school bus” nghĩa là trên xe buýt của trường.', ['in the classroom', 'at the library', 'on the school bus', 'at home'], 'Hoa looked under her desk and in the library before realizing she had left her red umbrella on the school bus.', true),
  E(5, 'listening', 'Listen to the reminder about tomorrow’s farm trip.\nWhat should students bring?', 'a water bottle and a cap', '“Lunch is provided” nghĩa là các bạn đã được chuẩn bị bữa trưa. Sau “please bring only”, em nghe tên hai vật cần mang là một bình nước và một chiếc mũ lưỡi trai. Chọn “a water bottle and a cap”.', ['snacks only', 'a water bottle and a cap', 'a heavy blanket', 'a laptop'], 'Reminder for Grade five: lunch is provided on tomorrow’s farm trip, so please bring only a water bottle and a cap.', true, [{route: 'english-lesson/EN05T06/2', note: 'Nghe thông báo và tìm hai vật cần mang theo'}]),
  E(5, 'listening', 'Listen to the change of rooms.\nWhich floor is the robotics workshop on now?', 'the third floor', '“Originally” chỉ địa điểm ban đầu ở tầng hai. Cụm “moved up to the third floor” cho biết buổi học đã chuyển lên tầng ba. Câu hỏi có “now” nên chọn “the third floor”.', ['the first floor', 'the second floor', 'the third floor', 'the basement'], 'The robotics workshop was originally in Room two zero one on the second floor, but it has moved up to the third floor.', true, [{route: 'english-lesson/EN05T06/2', note: 'Phân biệt địa điểm cũ và địa điểm mới'}]),
  E(5, 'listening', 'Listen to what happened to Ben yesterday.\nWhy did he watch from the bench instead of playing?', 'he hurt his ankle', 'Trời hôm qua có nắng. Sau từ “because”, em nghe lý do Ben ngồi xem. Bạn bị đau mắt cá chân khi khởi động. Chọn “he hurt his ankle”.', ['it rained heavily', 'he hurt his ankle', 'he lost his shoes', 'he had a cold'], 'The weather was sunny yesterday, yet Ben watched from the bench because he hurt his ankle during warm-up.', true, [{route: 'english-lesson/EN05T02/0', note: 'Tìm lý do sau từ “because”'}]),
  E(5, 'listening', 'Listen to the recycling instructions.\nWhat colour is the bin for clean paper? Type one word in English.', 'blue', 'Thùng xanh lá đựng thức ăn thừa. Thùng vàng đựng nhựa. Để tìm thùng đựng giấy sạch, em nghe phần “clean paper goes into the blue bin”. Ô trả lời chỉ cần từ chỉ màu là “blue”.', null, 'At our school, food waste goes into the green bin, plastic goes into the yellow bin, and clean paper goes into the blue bin.', true, [{route: 'english-lesson/EN05T04/2', note: 'Nghe phân loại rác theo màu thùng'}]),
  E(6, 'listening', 'Listen to the announcement about the science poster.\nWhen is the poster due now?', 'Thursday morning', 'Cụm “moved from Wednesday to Thursday morning” nghĩa là hạn nộp chuyển từ thứ Tư sang sáng thứ Năm. “From” giới thiệu hạn cũ, “to” giới thiệu hạn mới. Chọn “Thursday morning”.', ['Tuesday afternoon', 'Wednesday afternoon', 'Thursday morning', 'Friday noon'], 'Due to the school assembly on Wednesday afternoon, the science poster deadline has been moved from Wednesday to Thursday morning at nine.', true, [{route: 'english-lesson/EN06T01/2', note: 'Phân biệt thời hạn cũ và thời hạn mới'}, {route: 'english-lesson/EN06T02/1', note: 'Đọc/nghe thông báo thay đổi lịch'}]),
  E(6, 'listening', 'Listen to the message about the bus.\nWhy was the bus 10 minutes late?', 'road repairs on Main Street', 'Trên đường Main Street có đoạn đang sửa nên xe buýt phải đi đường vòng. Sửa đường là nguyên nhân xe đến muộn. Chọn “road repairs on Main Street”.', ['a flat tyre', 'heavy snow', 'road repairs on Main Street', 'the driver overslept'], 'Sorry for the ten-minute delay this morning. Road repairs on Main Street forced the bus to take a longer route.', true, [{route: 'english-lesson/EN06T03/2', note: 'Nghe nhận diện quan hệ nguyên nhân – kết quả'}]),
  E(6, 'listening', 'Listen to the library announcement.\nUnder the new rule, what is the maximum number of books a Grade 6 student can borrow at one time? Type a number.', '4', '“Last year” là năm ngoái, khi mỗi bạn chỉ được mượn 3 cuốn. “Now” trong bài nghe chỉ quy định hiện tại. Cụm “up to four books at a time” nghĩa là mỗi lần được mượn nhiều nhất 4 cuốn. Em nhập 4.', null, 'Good news from the library: while students could borrow only three books last year, Grade six students can now borrow up to four books at a time.', true, [{route: 'english-lesson/EN06T01/2', note: 'Phân biệt quy định năm trước và quy định hiện tại'}], 'Số cuốn sách'),
  E(6, 'listening', 'Listen to the club schedule.\nWhich club meets on both Tuesday and Thursday?', 'chess club', 'Câu lạc bộ mỹ thuật họp vào thứ Hai. Câu lạc bộ âm nhạc họp vào thứ Tư. Câu lạc bộ cờ vua họp vào cả thứ Ba và thứ Năm, đúng hai ngày cần tìm. Chọn “chess club”.', ['art club', 'music club', 'chess club', 'swim club'], 'Art club meets on Monday, music club meets on Wednesday, and chess club meets twice a week on Tuesday and Thursday.', true, [{route: 'english-lesson/EN06T02/2', note: 'Nghe đối chiếu lịch trình nhiều nhóm'}]),

  // ---- GRAMMAR & WORD FORMATION (G4-G6) ----
  E(4, 'grammar', 'Complete the sentence.\n“There _______ some orange juice in the glass.”', 'is', '“Orange juice” chỉ nước cam, một danh từ không đếm được trong câu này. Em dùng “There is some orange juice” để nói trong cốc có một ít nước cam.', ['is', 'are', 'am', 'were']),
  E(4, 'grammar', 'Complete the sentence.\n“My sister _______ her homework right now.”', 'is doing', '“Right now” cho biết việc đang diễn ra. “My sister” chỉ một người nên dùng “is”. Thêm “-ing” vào “do” được “doing”. Cụm cần điền là “is doing”.', ['does', 'is doing', 'did', 'do']),
  E(4, 'grammar', 'Type one word to ask about the number of apples.\n“How _______ apples do we need for the pie?”', 'many', 'Em đếm được từng quả táo. Trước danh từ đếm được số nhiều “apples”, dùng “How many” để hỏi cần bao nhiêu quả. Đề đã có “How” nên điền “many”.', null),
  E(4, 'grammar', 'Use the correct form of “watch”. Type one word.\n“Yesterday, Tom _______ a very interesting film.”', 'watched', '“Yesterday” là hôm qua, nên việc xem phim đã kết thúc. “Watch” là động từ có quy tắc. Thêm “-ed” để được dạng quá khứ “watched”.', null),
  E(5, 'grammar', 'Complete the sentence.\n“Neither Nam nor his friends _______ going to the park today.”', 'are', 'Cả Nam và các bạn của Nam đều không đi công viên. Trong mẫu “neither … nor …”, em nhìn phần chủ ngữ gần động từ nhất. “His friends” chỉ nhiều người, nên điền “are” để được “Neither Nam nor his friends are going to the park today.”', ['is', 'are', 'was', 'has'], '', false, [{route: 'english-lesson/EN05T01/1', note: 'Chọn động từ theo chủ ngữ số ít hoặc số nhiều'}]),
  E(5, 'grammar', 'Change “fluent” to a word that describes how Lan speaks. Type one word.\n“Lan speaks English very _______.”', 'fluently', 'Em cần nói Lan nói tiếng Anh như thế nào. Thêm “-ly” vào tính từ “fluent” để có trạng từ “fluently”, nghĩa là một cách trôi chảy. Đọc lại câu “Lan speaks English very fluently.”', null, '', false, [{route: 'english-lesson/EN05T03/1', note: 'Dùng trạng từ để miêu tả cách nói'}, {route: 'english-lesson/EN05T03/0', note: 'Họ từ fluent → fluently'}]),
  E(5, 'grammar', 'Use the correct form of “health” to say that eating vegetables is good for children. Type one word.\n“Eating vegetables is very _______ for children.”', 'healthy', '“Health” là danh từ chỉ sức khỏe. Em cần một tính từ sau “very” để nói ăn rau có lợi cho sức khỏe. Thêm “y” vào “health” được “healthy”.', null, '', false, [{route: 'english-lesson/EN05T03/1', note: 'Sau động từ “be” dùng tính từ'}, {route: 'english-lesson/EN05T03/0', note: 'Tìm tính từ cùng họ với danh từ'}]),
  E(5, 'grammar', 'Complete the sentence.\n“If it _______ tomorrow, we will stay at home.”', 'rains', 'Trời mưa là điều kiện để cả nhà ở nhà. Dù nói về ngày mai, trong phần bắt đầu bằng “If”, ta dùng hiện tại đơn. Đi với “it”, động từ “rain” thêm “s”. Đọc lại câu “If it rains tomorrow, we will stay at home.”', ['rain', 'rains', 'will rain', 'rained'], '', false, [{route: 'english-lesson/EN05T02/1', note: 'Công thức Câu điều kiện loại 1 (If + Hiện tại đơn)'}]),
  E(6, 'grammar', 'Complete the sentence.\n“We haven’t seen our cousin _______ last summer.”', 'since', '“Last summer” là mùa hè năm ngoái. Đây là mốc thời gian nên em dùng “since last summer”, nghĩa là kể từ mùa hè năm ngoái. Nếu muốn nói khoảng thời gian kéo dài bao lâu, em dùng “for”, chẳng hạn “for a year”.', ['for', 'since', 'in', 'during'], '', false, [{route: 'english-lesson/EN05T01/1', note: 'Phân biệt since + mốc thời gian với for + khoảng thời gian'}, {route: 'english-lesson/EN06T01/0', note: 'Dấu hiệu thời gian các thì'}]),
  E(6, 'grammar', 'Use the correct form of “pollute”. Type one word.\n“Air _______ is a major problem in big cities.”', 'pollution', '“Pollute” là động từ, nghĩa là gây ô nhiễm. Để gọi tên vấn đề này, em cần danh từ “pollution”. Cụm “air pollution” nghĩa là ô nhiễm không khí.', null, '', false, [{route: 'english-lesson/EN05T03/1', note: 'Vị trí danh từ làm chủ ngữ và đuôi danh từ -tion'}]),
  E(6, 'grammar', 'Use the correct form of “excite”. Type one word.\n“The students listened to the guide with great _______.”', 'excitement', 'Các bạn học sinh lắng nghe hướng dẫn viên với cảm xúc gì? Sau “with great” cần một danh từ chỉ cảm xúc. Thêm “-ment” vào “excite” được “excitement”, nghĩa là sự hào hứng.', null, '', false, [{route: 'english-lesson/EN05T03/1', note: 'Sau tính từ cần danh từ'}]),
  E(6, 'grammar', 'Complete the sentence.\n“My brother enjoys _______ model airplanes in his free time.”', 'building', 'Sau “enjoys”, em dùng động từ thêm “-ing” để nói hoạt động mà một người yêu thích. “Build” thành “building”. Cụm “enjoys building model airplanes” nghĩa là thích lắp máy bay mô hình.', ['build', 'to build', 'building', 'built'], '', false, [{route: 'english-lesson/EN06T01/0', note: 'Chia dạng động từ cơ bản Lớp 6'}]),

  // ---- READING COMPREHENSION (G4-G6) ----
  E(4, 'reading', 'Read about Minh.\n“Every Saturday morning, Minh helps his grandfather water the tomato plants. Then they pick ripe tomatoes and make a salad for lunch.”\nWhen does Minh help his grandfather water the plants?', 'On Saturday morning', '“When” hỏi thời gian. Câu đầu bắt đầu bằng “Every Saturday morning”, tức sáng thứ Bảy hằng tuần. Đó là lúc Minh giúp ông tưới cây.', ['On Sunday morning', 'On Saturday morning', 'Every afternoon', 'On Friday']),
  E(4, 'reading', 'Read the train times.\n“Both trains take the same route from Station A to Station B. The Blue Train leaves at 8:00 and arrives at 8:45. The Red Train leaves at 8:10 and arrives at 8:40.”\nWhich train takes less time to get from A to B?', 'The Red Train', 'Tàu xanh đi từ 8 giờ đến 8 giờ 45, hết 45 phút. Tàu đỏ đi từ 8 giờ 10 đến 8 giờ 40, hết 30 phút. Trên cùng quãng đường, tàu đỏ mất ít thời gian hơn nên nhanh hơn.', ['The Blue Train', 'The Red Train', 'Both take the same time', 'Not stated']),
  E(5, 'reading', 'Read about bees.\n“Bees carry pollen from flower to flower. This helps apple trees, strawberry plants and melon plants grow fruit. Without bees, these plants would produce less fruit.”\nAccording to the passage, why are bees important?', 'They help many fruit plants produce crops', 'Ong mang phấn hoa từ bông này sang bông khác. Câu tiếp theo cho biết việc đó giúp nhiều loài cây tạo quả. “Produce crops” ở đây nghĩa là cho quả để thu hoạch. Chọn “They help many fruit plants produce crops”.', ['They make sweet sugar from water', 'They help many fruit plants produce crops', 'They chase away all birds', 'They only live in cities'], '', false, [{route: 'english-lesson/EN05T04/1', note: 'Tìm chi tiết cho biết ong giúp cây như thế nào'}]),
  E(5, 'reading', 'Read this imaginary schedule for the Dragon Bridge in Da Nang.\n“This week, the fire and water show is on Saturday and Sunday only. Each show starts at 9:00 PM.”\nAccording to this schedule, is there a fire show on Wednesday night?', 'No', 'Từ “only” cho biết theo lịch trong bài, tuần này chỉ có buổi diễn vào thứ Bảy và Chủ nhật. “Wednesday” là thứ Tư, nên tối hôm đó không có buổi diễn. Chọn “No”.', ['Yes', 'No', 'Only in winter', 'Not stated'], '', false, [{route: 'english-lesson/EN05T06/0', note: 'Đọc chính xác lịch ngày/giờ trong đoạn văn'}]),
  E(6, 'reading', 'Read about Nam’s trip to school.\n“Cycling takes Nam five minutes longer than riding a motorbike. He still prefers cycling because he gets exercise every day and his bike produces no exhaust fumes.”\nWhy does Nam prefer cycling?', 'For exercise and zero exhaust fumes', 'Đi xe đạp mất thêm năm phút. Sau “because”, Nam nêu hai lý do vẫn thích đi xe đạp. Bạn được vận động mỗi ngày và xe đạp không thải khói. Chọn “For exercise and zero exhaust fumes”.', ['Because it is faster', 'For exercise and zero exhaust fumes', 'Because his motorbike is broken', 'Not stated'], '', false, [{route: 'english-lesson/EN06T03/0', note: 'Tìm hai lý do sau từ “because”'}]),
  E(6, 'reading', 'Read about a community fridge.\n“Neighbours put extra fresh food in a shared fridge instead of throwing it away. Anyone can take what they need for free.”\nWhat is the main purpose of the fridge?', 'To reduce food waste and help neighbours', 'Người có thức ăn dư mang đến tủ lạnh chung thay vì bỏ đi. Người cần có thể lấy miễn phí. Tủ lạnh vừa giúp giảm lãng phí thức ăn vừa giúp hàng xóm. Chọn “To reduce food waste and help neighbours”.', ['To sell cheap snacks', 'To reduce food waste and help neighbours', 'To store medicine only', 'To test new fridges'], '', false, [{route: 'english-lesson/EN06T02/2', note: 'Đọc ý chính và tìm cách diễn đạt tương đương'}]),

  // ---- SENTENCE TRANSFORMATION (G4-G6) ----
  E(4, 'transform', 'Complete the second sentence so it means the same as the first. Type one word.\n“Tom is taller than Ben.”\n“Ben is _______ than Tom.”', 'shorter', 'Câu đầu nói Tom cao hơn Ben. Đổi sang nói về Ben mà vẫn giữ nguyên nghĩa, em cần nói Ben thấp hơn Tom. “Thấp hơn” là “shorter”.', null),
  E(4, 'transform', 'Complete the second sentence so it means the same as the first. Type one word.\n“There are four rooms in my house.”\n“My house _______ four rooms.”', 'has', 'Cả hai câu đều nói nhà có bốn phòng. Câu mới bắt đầu bằng “My house”, chỉ một ngôi nhà, nên dùng “has”. Câu hoàn chỉnh là “My house has four rooms.”', null),
  E(5, 'transform', 'Complete the second sentence so it means the same as the first. Type one word.\n“The box is too heavy for me to lift.”\n“The box is _______ heavy that I cannot lift it.”', 'so', 'Câu đầu nói chiếc hộp nặng đến mức người nói không nhấc lên được. Trong câu sau, “that I cannot lift it” nêu kết quả. Điền “so” trước “heavy” để được “The box is so heavy that I cannot lift it.”', null, '', false, [{route: 'english-lesson/EN05T02/0', note: 'Cấu trúc nối nguyên nhân – kết quả Lớp 5'}]),
  E(5, 'transform', 'Complete the second sentence so it means the same as the first. Type one word.\n“If you don’t study, you will fail.”\n“_______ you study, you will fail.”', 'Unless', '“If you don’t study” nghĩa là nếu bạn không học. “Unless you study” cũng có nghĩa đó. Điền “Unless” ở đầu câu. Từ này đã mang nghĩa “nếu không” nên sau nó chỉ cần “you study”.', null, '', false, [{route: 'english-lesson/EN05T02/1', note: 'Biến đổi câu điều kiện If ... not ↔ Unless'}]),
  E(6, 'transform', 'Complete the second sentence so it means the same as the first. Type one word.\n“It isn’t necessary for you to bring a dictionary.”\n“You don’t _______ to bring a dictionary.”', 'have|need', 'Câu đầu cho biết người nghe không bắt buộc phải mang từ điển. Cả “You don’t have to bring a dictionary” và “You don’t need to bring a dictionary” đều diễn đạt được ý đó. Em chỉ nhập một từ, “have” hoặc “need”.', null, '', false, [{route: 'english-lesson/EN06T02/0', note: 'Diễn đạt tương đương các câu quy định / cần thiết'}]),
  E(6, 'transform', 'Complete the second sentence so it means the same as the first. Type two words.\n“People grow rice in Vietnam.”\n“Rice _______ _______ in Vietnam.”', 'is grown', 'Câu sau bắt đầu bằng “Rice” nên em nói lúa được trồng ở đâu. “Rice” đi với “is”. Dạng quá khứ phân từ của “grow” là “grown”. Em điền “is grown” để được “Rice is grown in Vietnam.”', null, '', false, [{route: 'english-lesson/EN06T05/1', note: 'Câu bị động ở thì hiện tại đơn'}], 'Hai từ còn thiếu'),
  E(6, 'transform', 'Complete the second sentence so it means the same as the first. Type one word.\n“Although it was raining, they walked to school.”\n“_______ the rain, they walked to school.”', 'Despite', 'Dù trời mưa, các bạn vẫn đi bộ đến trường. Sau chỗ trống là cụm danh từ “the rain”. Dùng “Despite the rain” để giữ ý “mặc dù trời mưa”. Em chỉ điền “Despite”.', null, '', false, [{route: 'english-lesson/EN06T03/1', note: 'Chuyển đổi Although + mệnh đề ↔ Despite + cụm danh từ'}]),
  E(6, 'transform', 'Complete the second sentence so it means the same as the first. Type one word.\n“Let’s visit the museum this weekend.”\n“How about _______ the museum this weekend?”', 'visiting', 'Cả hai câu đều là lời rủ đi thăm bảo tàng. Sau “Let’s” em dùng “visit”. Sau “How about”, em thêm “-ing” vào “visit” để được “How about visiting the museum this weekend?”', null, '', false, [{route: 'english-lesson/EN06T01/0', note: 'Thêm đuôi “-ing” khi đưa ra lời đề nghị với “How about”'}])
];

function collectGradePool(grade, tier) {
  const g = Number(grade);
  const allowedGrades = tier === 'basic'
    ? [Math.max(1, g - 1), g]
    : [g];

  const courseQs = Object.values(englishCourse.questions).filter(q => allowedGrades.includes(q.grade));
  const extraQs = EXTRA_POOL.filter(q => allowedGrades.includes(q.g)).map(({inputLabel, ...item}, idx) => ({
    ...item,
    id: `EXP-${g}-${idx}`,
    grade: g,
    unit: `EX${g}`,
    subject: 'english',
    englishBankExam: true,
    method: 'EN-METHOD',
    tier: tier === 'basic' ? 'C' : tier === 'advanced' ? 'N' : 'T',
    level: tier === 'basic' ? 'Cơ bản' : tier === 'advanced' ? 'Nâng cao' : 'Thử thách',
    labels: [item.options ? 'Chọn đáp án đúng' : inputLabel || 'Một từ tiếng Anh'],
    why: `Luyện tập tiếng Anh lớp ${g}.`,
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
