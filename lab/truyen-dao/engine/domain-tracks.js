// TD-13: Ba Con Đường Chuyên Môn Thực Sự Khác Biệt (Ngoại ngữ · Lập trình & Sản phẩm · Quản trị & Kinh doanh).
// Không đưa mọi con đường về cùng một lời khuyên chung "chia nhỏ mục tiêu".
// Đều có phương án Zero-AI / Zero-Paid ($0) cho người không cấu hình được AI hoặc không mua dịch vụ trả phí.

export const DOMAIN_TRACKS = Object.freeze([
  {
    id: 'english-practical',
    name: 'Học Ngoại Ngữ Thực Dụng (Tiếng Anh giao tiếp & đọc hiểu chuyên môn)',
    badge: 'Con đường 1 · Ngôn ngữ',
    coreNature: 'Kỹ năng thủ tục + phản xạ âm thanh–ngữ nghĩa tích lũy qua 4 nhánh cân bằng (Paul Nation), KHÔNG thể học thuộc lòng ngữ pháp suông.',
    startingDiagnostics: [
      {
        id: 'zero_false_beginner',
        label: 'Mất gốc / Học nhiều năm vẫn sợ nói (A1–A2)',
        diagnosticCheck: 'Đọc câu ngắn phải dịch từng từ sang tiếng Việt; nghe tốc độ tự nhiên gần như không bắt được ranh giới từ.',
        entryNodes: ['tkc.k02.retrieval-active', 'tkc.k02.spaced-interleaving', 'tkc.k05.error-mining'],
        firstAction15Min: 'Nghe 1 đoạn hội thoại ngắn 60 giây có phụ đề chuẩn (VOA / BBC Learning English 6 Minute English), chép lại 5 cụm câu nguyên khối (chunk), rồi đọc nhại (shadowing) 3 lần và tự ghi âm 30 giây.'
      },
      {
        id: 'reading_ok_speaking_stuck',
        label: 'Đọc hiểu tài liệu tạm ổn nhưng nói/viết khựng (B1)',
        diagnosticCheck: 'Biết nghĩa từ khi nhìn thấy nhưng khi tự nói hoặc viết email lại dùng từ rời rạc, ngập ngừng kéo dài.',
        entryNodes: ['tkc.k02.deliberate-practice', 'tkc.k05.error-mining', 'tkc.k09.clear-request-boundary'],
        firstAction15Min: 'Chọn 1 chủ đề công việc quen thuộc, bấm giờ tự nói không nhìn kịch bản 90 giây (ghi âm), nghe lại và khoanh đúng 3 chỗ bị khựng/sai cấu trúc rồi nói lại lần 2 trơn hơn.'
      },
      {
        id: 'professional_plateau',
        label: 'Giao tiếp cơ bản được nhưng tắc ở tranh luận chuyên môn / thuyết phục (B2 → C1)',
        diagnosticCheck: 'Truyền đạt được ý đơn giản nhưng lúng túng khi bảo vệ quan điểm, phản biện tinh tế hoặc viết tài liệu sắc gọn.',
        entryNodes: ['tkc.k02.deliberate-practice', 'tkc.k02.teach-back-feynman', 'tkc.k04.steelman-falsification'],
        firstAction15Min: 'Đọc 1 bài phân tích gốc trong ngành (800–1200 từ), gấp lại và tự nói 3 phút tóm tắt + phản biện 1 luận điểm của tác giả bằng tiếng Anh, sau đó so cấu trúc lập luận.'
      }
    ],
    competencyMap: [
      { stage: '1. Mở tai & Âm vị nền (IPA + nối âm)', prerequisite: 'Phân biệt được nguyên âm dài/ngắn & trọng âm từ lõi', output: 'Đọc rõ 30 cụm câu giao tiếp thực tế không nuốt âm cuối.' },
      { stage: '2. Đầu vào vừa sức + Từ vựng theo cụm (Chunks)', prerequisite: 'Đạt ~95–98% độ hiểu trên tài liệu graded để não hấp thụ tự nhiên (Nation, 2007)', output: 'Đọc/nghe đều 15–20 phút/ngày tài liệu vừa sức + ôn giãn cách 10 cụm/ngày.' },
      { stage: '3. Đầu ra có phản hồi & Sửa lỗi phát âm/diễn đạt', prerequisite: 'Chuyển vốn từ thụ động sang chủ động qua ghi âm tự soi + hội thoại thật', output: 'Tự nói 3 phút không kịch bản + 1 bài viết thực dụng đã qua vòng sửa lỗi.' },
      { stage: '4. Vận dụng chuyên môn & Chuyển giao ngữ cảnh', prerequisite: 'Xử lý tình huống công việc/đọc tài liệu gốc không cần dịch trung gian', output: 'Hoàn thành 1 cuộc trao đổi/bài trình bày/email công việc thật bằng tiếng Anh.' }
    ],
    freeOpenResources: [
      { name: 'BBC Learning English / VOA Learning English', cost: '$0', role: 'Nguồn nghe–đọc vừa sức có kịch bản chuẩn (A2–B2), không cần cài đặt.' },
      { name: 'Anki (mã nguồn mở, hỗ trợ thuật toán giãn cách FSRS)', cost: '$0 (PC/Web/Android)', role: 'Ôn cụm câu thực tế (sentence mining) thay vì học từ đơn rời rạc.' },
      { name: 'Cambridge Dictionary / YouGlish', cost: '$0', role: 'Kiểm tra phát âm IPA và nghe hàng trăm ngữ cảnh người bản xứ dùng thật một cụm từ.' },
      { name: 'Paul Nation — What do you need to know to learn a foreign language? (PDF mở ĐH Victoria Wellington)', cost: '$0', role: 'Khung 4 Nhánh cân bằng (Meaning-focused Input · Output · Language-focused Learning · Fluency).' }
    ],
    zeroAiPath:
      'Hoàn toàn KHÔNG cần AI trả phí hay cấu hình phức tạp: dùng điện thoại ghi âm giọng mình nói 2 phút → đối chiếu trực tiếp với đoạn bản xứ mẫu trên YouGlish/BBC → ghi 3 lỗi vào sổ Khám Mạch Tìm Tì → trao đổi ngôn ngữ miễn phí 15 phút/tuần với bạn học hoặc câu lạc bộ nói thật.',
    practiceSequence: [
      { step: 'Nhánh 1 (25%) · Đầu vào vừa sức', detail: 'Đọc mở rộng tự nhiên đạt ~95–98% độ hiểu (hoặc nghe/đọc có hỗ trợ >=90%), không tra từ điển quá 3 lần/trang.' },
      { step: 'Nhánh 2 (25%) · Đầu ra chủ động', detail: 'Ghi âm 2–3 phút trả lời 1 câu hỏi thật hoặc viết 1 đoạn cập nhật công việc 120 từ.' },
      { step: 'Nhánh 3 (25%) · Tập trung sửa lỗi hẹp', detail: 'Chọn đúng 1 lỗi lặp (âm cuối / thì / cụm giới từ) từ bản ghi âm để luyện lặp 10 phút.' },
      { step: 'Nhánh 4 (25%) · Luyện trôi chảy (4/3/2)', detail: 'Nói cùng 1 chủ đề trong 4 phút, rút xuống 3 phút, rồi 2 phút để ép tăng tốc độ truy xuất từ (kỹ thuật kinh điển của Paul Nation).' }
    ],
    commonErrorsAndFixes: [
      { error: 'Học 50 từ đơn rời rạc mỗi ngày không có ngữ cảnh rồi quên sạch sau 1 tuần.', fix: 'Chuyển sang học cụm câu ngắn gắn tình huống bạn thực sự muốn nói (tối đa 5–8 cụm mới/ngày) + ôn giãn cách.' },
      { error: 'Cắm đầu học ngữ pháp 6 tháng nhưng chưa mở miệng nói trọn 2 phút lần nào.', fix: 'Áp ngay bài tập 4/3/2 và ghi âm 90 giây từ tuần 1; sai đâu ghi sổ lỗi sửa đó.' },
      { error: 'Nghe tài liệu quá khó (chỉ hiểu 30%) với hy vọng "tắm ngôn ngữ sẽ tự thấm".', fix: 'Hạ độ khó xuống tài liệu vừa sức (đọc mở rộng ~95–98%, nghe/đọc có phụ đề hỗ trợ >=90% như graded reader / BBC 6 Minute) để tạo đầu vào thực sự hấp thụ được.' }
    ],
    tangibleMilestones: [
      'Mốc 14 ngày: 1 bản ghi âm tự nói 2 phút không nhìn giấy (T0 vs T1 đặt cạnh nhau) + 20 cụm câu đã ôn đúng lịch.',
      'Mốc 60–90 ngày: Hoàn thành 1 buổi hội thoại thực tế 15 phút với người ngoài hoặc đọc–tóm tắt 1 tài liệu chuyên môn gốc không dịch máy.',
      'Chứng thực ngoại sinh: Phản hồi cụ thể từ người nghe thật / đối tác ngôn ngữ / bài kiểm tra chuẩn hóa (CEFR/IELTS/TOEIC) — KHÔNG tự nhận qua cảm giác "nghe quen tai".'
    ],
    systemBoundary: {
      thienMenhProvides: 'Khung 4 Nhánh cân bằng, nhắc lịch ôn giãn cách, Sổ Khám Mạch lỗi phát âm/diễn đạt, bài tập 4/3/2 và quản trị nhịp học không vỡ nền.',
      externalConnections: 'Nguồn nghe/đọc chuẩn bản xứ (BBC, VOA, YouGlish), Anki FSRS, câu lạc bộ/bạn luyện nói thật.',
      requiresHumanExpert: 'Chấm tinh tế sắc thái tự nhiên, sửa lỗi phát âm khó nhận ra bằng tai thường, và luyện phản xạ giao tiếp hai chiều sống động (cần giáo viên, bạn bản xứ hoặc công cụ âm thanh chuyên biệt).'
    },
    domainMentors: [
      {
        name: 'Thương nhân Lâm',
        role: 'Sạp hàng Giao thương · Góc nhìn Thực dụng giao tiếp',
        stance: 'Nói để người đối diện hiểu và làm việc được, không chờ tròn trịa 100% mới mở miệng.',
        quote: 'Khách vào sạp đâu có chấm bảng ngữ pháp của ngươi. Ngươi nói ngắn, rõ ý, đúng việc trong hai phút mà người ta gật đầu hiểu được — ấy là lời đã có dụng. Sai chỗ nào về sửa chỗ ấy, đừng câm lặng chờ hoàn hảo.'
      },
      {
        name: 'Thợ rèn Đào',
        role: 'Lò rèn Tay nghề · Góc nhìn Chuẩn âm & Cấu trúc',
        stance: 'Nói nhanh mà nuốt âm, gãy cấu trúc lặp lại lâu năm sẽ thành tật khó sửa.',
        quote: 'Lão Lâm nói phải một nửa thôi. Muốn đi xa không bị người ta nghe mãi chẳng rõ, mỗi ngày bớt mười phút nói bừa mà rèn kỹ đúng một vết âm cuối hay gãy. Nền sạch thì nói nhanh mới chắc.'
      }
    ]
  },

  {
    id: 'software-product',
    name: 'Lập Trình & Xây Dựng Sản Phẩm Số (Từ số 0 đến sản phẩm chạy thật có người dùng)',
    badge: 'Con đường 2 · Công nghệ & Sản phẩm',
    coreNature: 'Kỹ năng mô hình hóa trạng thái/dữ liệu + gỡ lỗi khoa học + kiểm chứng với người dùng thật; bẫy lớn nhất là "vòng lặp xem tutorial" và sao chép mã AI không hiểu luồng.',
    startingDiagnostics: [
      {
        id: 'tutorial_hell',
        label: 'Xem nhiều video / khóa học nhưng mở file trắng không tự viết nổi',
        diagnosticCheck: 'Gõ theo video thì chạy, tự thêm 1 nút hoặc sửa 1 lỗi nhỏ không giống mẫu là tắc.',
        entryNodes: ['tkc.k05.vertical-slice', 'tkc.k02.retrieval-active', 'tkc.k05.error-mining'],
        firstAction15Min: 'Đóng toàn bộ video hướng dẫn. Mở 1 tệp trống và tự viết 1 hàm nhỏ giải quyết đúng 1 phép tính/lọc dữ liệu thật bạn cần, tự viết 3 ca kiểm tra (1 bình thường, 1 rỗng, 1 đầu vào sai).'
      },
      {
        id: 'coding_ok_no_shipping',
        label: 'Biết viết mã rời rạc nhưng chưa từng đóng gói sản phẩm cho người thật dùng',
        diagnosticCheck: 'Có nhiều thư mục dự án dang dở 60%, hay đổi framework mới trước khi ra bản chạy được.',
        entryNodes: ['tkc.k05.vertical-slice', 'tkc.k06.inversion-premortem', 'tkc.k09.clear-request-boundary'],
        firstAction15Min: 'Cắt 1 dự án đang làm xuống đúng 1 luồng chạy trọn vẹn (1 đầu vào → 1 xử lý → 1 đầu ra nhìn thấy), viết README 5 dòng cách chạy và nhờ 1 người thật bấm thử.'
      },
      {
        id: 'mid_dev_plateau',
        label: 'Đã đi làm lập trình nhưng chững ở mức làm theo ticket / kiến trúc yếu',
        diagnosticCheck: 'Sửa được task nhỏ quen thuộc nhưng gặp lỗi hệ thống khó tái hiện, tối ưu kiến trúc hoặc thiết kế dữ liệu dài hạn thì lúng túng.',
        entryNodes: ['tkc.k04.first-principles-root-cause', 'tkc.k02.deliberate-practice', 'tkc.k10.audited-ai-leverage'],
        firstAction15Min: 'Chọn 1 lỗi khó gần nhất hoặc 1 module rối nhất trong hệ thống: vẽ sơ đồ luồng trạng thái trên 1 trang giấy, viết tái hiện tối thiểu (minimal repro) và nêu 2 đánh đổi kiến trúc.'
      }
    ],
    competencyMap: [
      { stage: '1. Mô hình tinh thần lõi (Dữ liệu · Trạng thái · Luồng điều khiển)', prerequisite: 'Tự đọc và truy vết từng dòng mã bằng giấy bút mà không đoán mò', output: 'Tự viết chương trình dòng lệnh hoặc trang web nhỏ không chép nguyên văn từ tutorial.' },
      { stage: '2. Gỡ lỗi khoa học & Kiểm thử tự động + Git', prerequisite: 'Biết đọc stack trace, thu gọn ca tái hiện tối thiểu, viết test tự động và lưu lịch sử Git sạch', output: 'Kho Git công khai có commit sạch + bộ test bắt được ít nhất 3 ca biên.' },
      { stage: '3. Lát cắt sản phẩm sống & Va chạm người dùng thật', prerequisite: 'Tách lõi logic khỏi giao diện, xử lý lỗi đầu vào và triển khai cho người khác dùng được', output: '1 sản phẩm nhỏ chạy ổn định + biên bản 3 người dùng thật thử và 2 lỗi đã sửa.' },
      { stage: '4. Kiến trúc bền vững & Đòn bẩy AI có kiểm định', prerequisite: 'Phân tích đánh đổi hiệu năng/bảo trì và kiểm lỗi được mã do AI sinh ra', output: 'Bản thiết kế kỹ thuật 1 trang + PR/bản phát hành được kỹ sư khác phản biện.' }
    ],
    freeOpenResources: [
      { name: 'MDN Web Docs (Mozilla)', cost: '$0', role: 'Tài liệu chuẩn gốc cho HTML/CSS/JavaScript/Web APIs — tra cứu trực tiếp thay vì đọc tóm tắt sai lệch.' },
      { name: 'CS50x (Harvard OpenCourseWare) / The Odin Project', cost: '$0', role: 'Lộ trình mở thiên về tự tay xây dự án thật kèm bài kiểm tra tự động.' },
      { name: 'Pro Git Book (git-scm.com) + GitHub Free', cost: '$0', role: 'Quản lý phiên bản, lưu lịch sử commit làm Nhân chứng Ngoại sinh công khai.' },
      { name: 'Node.js built-in test runner (node --test) / Python unittest', cost: '$0', role: 'Viết bài kiểm thử tự động hoàn toàn ngoại tuyến ngay trên máy cá nhân.' }
    ],
    zeroAiPath:
      'Hoàn toàn KHÔNG cần Copilot hay AI trả phí: đọc tài liệu gốc (MDN/docs chính thức), dùng kỹ thuật in log/debugger truy vết từng bước, viết bài test nhỏ khóa lỗi trước khi sửa, và đưa mã lên GitHub/diễn đàn kỹ thuật nhờ đánh giá thực tế.',
    practiceSequence: [
      { step: 'Bước 1 · Khóa đặc tả 5 dòng', detail: 'Viết rõ đầu vào, đầu ra mong muốn và 2 trường hợp lỗi biên TRƯỚC khi gõ dòng mã đầu tiên.' },
      { step: 'Bước 2 · Tự viết lõi không chép', detail: 'Tự gõ bản chạy được tối thiểu (kể cả xấu) trong 25 phút trước khi tra cứu hoặc hỏi AI.' },
      { step: 'Bước 3 · Viết ca kiểm thử phá vỡ mã của mình', detail: 'Thử nhập rỗng, ký tự lạ, dữ liệu quá lớn, thao tác lặp để tự tìm lỗi trước người dùng.' },
      { step: 'Bước 4 · Đưa ra ngoài va chạm', detail: 'Đẩy commit công khai hoặc nhờ 1–3 người thật dùng thử mà bạn KHÔNG ngồi cạnh giải thích hộ.' }
    ],
    commonErrorsAndFixes: [
      { error: 'Thấy lỗi liền dán nguyên màn hình lỗi vào AI rồi chép câu trả lời vào cho chạy, không hiểu vì sao hết lỗi.', fix: 'Áp quy tắc Thử Trước: tự đọc dòng lỗi đầu tiên, đoán 1 nguyên nhân trong 3 phút, sau khi sửa xong ghi 2 dòng vào Sổ Khám Mạch.' },
      { error: 'Thiết kế hệ thống quá lớn ngay từ tuần 1 (database phức tạp, đăng nhập, microservices) rồi bỏ ngang giữa chừng.', fix: 'Thu về 1 Lát Cắt Sống chạy 100% cục bộ giải đúng 1 việc cốt lõi trước; chỉ thêm hạ tầng khi có người dùng thật đòi hỏi.' },
      { error: 'Mã chỉ chạy trên "đường đẹp" (happy path), gặp thao tác ngược bước hoặc dữ liệu thiếu là sập.', fix: 'Bắt buộc viết ít nhất 3 bài test ca biên/hồi quy cho mỗi tính năng chính.' }
    ],
    tangibleMilestones: [
      'Mốc 14 ngày: 1 công cụ/lát cắt sản phẩm nhỏ chạy thật + >= 3 bài test tự động pass + lịch sử commit rõ ràng.',
      'Mốc 60–90 ngày: 1 sản phẩm hoàn chỉnh giải quyết bài toán thật có >= 3 người ngoài sử dụng, kèm nhật ký lỗi thực tế đã sửa.',
      'Chứng thực ngoại sinh: Mã nguồn + test chạy được độc lập (Commit/PR) + phản hồi người dùng thật + tự giải thích/sửa lỗi trực tiếp không mở AI.'
    ],
    systemBoundary: {
      thienMenhProvides: 'Kỷ luật Lát Cắt Sống, công cụ Phân Tích Lỗi & Phản Biện Giả Định, nhật ký kiểm thử T0→T1, và phiếu thẩm định mã có dùng AI.',
      externalConnections: 'Trình biên dịch/runtime cục bộ (Node/Python/Git), tài liệu gốc MDN/CS50/Odin, GitHub để lưu lịch sử và nhận review.',
      requiresHumanExpert: 'Chạy mã thực tế trên môi trường thật và đánh giá sâu về kiến trúc, bảo mật, chất lượng mã (cần bộ test thật + kỹ sư nhiều kinh nghiệm review mã).'
    },
    domainMentors: [
      {
        name: 'Thợ rèn Đào',
        role: 'Lò rèn Kỹ nghệ · Góc nhìn Độ bền & Ca biên',
        stance: 'Đồ chỉ đẹp khi để trên kệ mà gặp một nhát va đã nứt thì chưa gọi là thành phẩm.',
        quote: 'Ta chẳng cần biết ngươi xem bao nhiêu bản vẽ kiếm phổ. Đem thanh sắt ngươi tự rèn ra đây, gõ thử ba chỗ yếu nhất: đầu vào rỗng, bước nhảy cóc, và lúc dữ liệu đổi đột ngột. Không gãy mới tính là qua cửa.'
      },
      {
        name: 'Thương nhân Lâm',
        role: 'Sạp hàng Thực chiến · Góc nhìn Người dùng thật',
        stance: 'Mã sạch mấy mà không giải quyết nổi 1 việc có ích cho ai ngoài đời thì vẫn nằm trong ngăn kéo.',
        quote: 'Ông Đào rèn kỹ thì tốt, nhưng đừng giữ thanh dao trong lò cả năm trời đánh bóng mãi không bán. Làm xong lưỡi cắt gọn nhất trong hai tuần, đặt vào tay ba người thật dùng thử xem họ kêu vướng ở đâu trước đã.'
      }
    ]
  },

  {
    id: 'business-operations',
    name: 'Quản Trị, Kinh Doanh & Tạo Giá Trị Kinh Tế (Từ ý tưởng nhỏ đến vận hành có dòng tiền dương)',
    badge: 'Con đường 3 · Kinh doanh & Quản trị',
    coreNature: 'Quyết định dưới bất định, kinh tế học đơn vị (unit economics), kiểm chứng nhu cầu trả tiền thật và quản trị nút cổ chai vận hành — sai lầm đắt giá nhất là tin vào lời khen xã giao thay vì bằng chứng trả tiền.',
    startingDiagnostics: [
      {
        id: 'idea_no_customers',
        label: 'Có ý tưởng sản phẩm/dịch vụ nhưng chưa có khách hàng trả tiền đầu tiên',
        diagnosticCheck: 'Mới hỏi ý kiến bạn bè/người thân (ai cũng khen hay) nhưng chưa kiểm chứng bằng giao dịch hoặc cam kết thật.',
        entryNodes: ['tkc.k04.steelman-falsification', 'tkc.k05.vertical-slice', 'tkc.k09.clear-request-boundary'],
        firstAction15Min: 'Viết 3 câu hỏi phỏng vấn khách hàng KHÔNG dẫn dắt (theo nguyên tắc The Mom Test — chỉ hỏi về hành vi quá khứ & chi phí họ ĐÃ trả, cấm hỏi "bạn có mua nếu tôi làm X không?") và nhắn hẹn 2 người đúng tệp.'
      },
      {
        id: 'busy_low_margin',
        label: 'Đã bán được hàng/dịch vụ nhưng càng làm càng bận mà tiền dư rất ít',
        diagnosticCheck: 'Không tách rõ lãi gộp trên từng đơn vị, chi phí tìm khách và thời gian bỏ ra; ôm làm mọi khâu một mình.',
        entryNodes: ['tkc.k08.bottleneck-leverage', 'tkc.k04.first-principles-root-cause', 'tkc.k06.inversion-premortem'],
        firstAction15Min: 'Mở 1 bảng tính đơn giản tính ĐÚNG 4 số của 1 đơn hàng/dự án gần nhất: Doanh thu − Chi phí trực tiếp − Chi phí tìm khách − Số giờ bạn tự làm = Lãi đóng góp thật/giờ.'
      },
      {
        id: 'team_bottleneck_plateau',
        label: 'Quản lý nhóm nhỏ / kinh doanh ổn định nhưng chạm trần mở rộng',
        diagnosticCheck: 'Mọi quyết định nhỏ và khâu kiểm chất lượng đều kẹt ở chính mình; sợ giao việc vì sợ người khác làm hỏng.',
        entryNodes: ['tkc.k08.bottleneck-leverage', 'tkc.k02.teach-back-feynman', 'tkc.k06.inversion-premortem'],
        firstAction15Min: 'Chọn 1 quy trình lặp lại hàng tuần đang ngốn >= 3 giờ của bạn, viết bản hướng dẫn 1 trang gồm 5 bước + 3 tiêu chí kiểm đầu ra để có thể bàn giao thử nghiệm.'
      }
    ],
    competencyMap: [
      { stage: '1. Kiểm chứng nỗi đau & Nhu cầu thật (Customer Discovery)', prerequisite: 'Phỏng vấn không dẫn dắt, phân biệt lời khen xã giao với hành vi chi tiền thật', output: 'Biên bản >= 5 cuộc phỏng vấn sâu có ghi bằng chứng quá khứ & lý do khách từ chối.' },
      { stage: '2. Kinh tế học đơn vị & Dòng tiền sống còn (Unit Economics)', prerequisite: 'Tính rõ Biên lãi đóng góp, CAC, điểm hòa vốn và kịch bản xấu nhất 3 tháng', output: 'Bảng tính 1 trang Unit Economics + ngưỡng lỗ tối đa chịu được trước khi xuống tiền.' },
      { stage: '3. Lô thử nghiệm có cam kết thật (Paid Pilot)', prerequisite: 'Bán/cung cấp bản gọn nhất lấy thanh toán hoặc đặt cọc thật trước khi đầu tư cố định lớn', output: '>= 1–3 khách hàng không phải người thân trả tiền thật và quay lại/phản hồi.' },
      { stage: '4. Quy trình lặp lại, Nút cổ chai & Đòn bẩy tổ chức', prerequisite: 'Tách khâu tìm khách – giao hàng – chăm sóc, đo nút cổ chai và chuẩn hóa SOP', output: 'Quy trình vận hành lặp qua >= 2 chu kỳ tháng có dòng tiền dương & thời gian chủ giảm.' }
    ],
    freeOpenResources: [
      { name: 'YC Startup School Library (startupschool.org/library)', cost: '$0', role: 'Bài giảng miễn phí trực diện về kiểm chứng nhu cầu, nói chuyện khách hàng và số liệu tăng trưởng.' },
      { name: 'SBA Learning Center / Bảng tính mở (LibreOffice Calc / Google Sheets)', cost: '$0', role: 'Mẫu bảng dòng tiền, điểm hòa vốn và phân tích độ nhạy hoàn toàn miễn phí.' },
      { name: 'Khung phỏng vấn The Mom Test (Rob Fitzpatrick — tóm lược nguyên tắc gốc)', cost: '$0 (tự áp dụng 3 quy tắc cốt lõi)', role: 'Hỏi về đời sống/hành vi quá khứ của khách thay vì rao bán ý tưởng để tránh lời khen giả.' },
      { name: 'Báo cáo tài chính công khai của doanh nghiệp niêm yết cùng ngành', cost: '$0', role: 'Đọc tỷ lệ nền (base rate) về biên lợi nhuận, tồn kho và chu kỳ tiền mặt thật của ngành.' }
    ],
    zeroAiPath:
      'Hoàn toàn KHÔNG cần AI hay phần mềm CRM đắt tiền: dùng 1 sổ tay ghi 5 cuộc nói chuyện khách hàng thật, 1 file bảng tính 4 dòng (Doanh thu · Chi phí biến đổi · Chi phí cố định · Dòng tiền cuối tháng) và 1 buổi đối chiếu thực tế mỗi chiều thứ Sáu.',
    practiceSequence: [
      { step: 'Bước 1 · Viết giả định rủi ro nhất', detail: 'Đặt câu hỏi: "Giả định nào nếu sai sẽ làm mô hình này lỗ ngay tháng đầu?"' },
      { step: 'Bước 2 · Kiểm chứng bằng hành vi thật', detail: 'Nói chuyện với 5 người đúng tệp (không phải bạn bè) về cách họ ĐANG giải quyết vấn đề và họ đang tốn bao nhiêu tiền/thời gian.' },
      { step: 'Bước 3 · Chạy bảng tính độ nhạy', detail: 'Thử giảm doanh thu 30% và tăng chi phí 20% xem biên an toàn tài chính có chịu nổi không (khóa mốc dừng lỗ).' },
      { step: 'Bước 4 · Giao hàng lô nhỏ & Đo giữ chân', detail: 'Thu tiền thật cho lô nhỏ nhất, ghi toàn bộ điểm khách phàn nàn hoặc rời bỏ vào Sổ Khám Mạch.' }
    ],
    commonErrorsAndFixes: [
      { error: 'Thuê mặt bằng/nhập hàng lớn/làm app 6 tháng dựa trên lời khen "ý tưởng hay đấy" của bạn bè.', fix: 'Áp Tiền Nghiệm & kiểm chứng bằng đặt cọc/mua thử từ người lạ trước khi khóa chi phí cố định.' },
      { error: 'Nhầm doanh thu với lợi nhuận và quên tính công sức thời gian của chính mình.', fix: 'Tính Lãi đóng góp thực trên từng đơn hàng sau khi trừ đủ chi phí ẩn, hoàn trả và giờ công.' },
      { error: 'Thấy khách không mua liền giảm giá ồ ạt thay vì tìm nguyên nhân gốc (sai tệp / chưa đủ tin cậy / sai kênh).', fix: 'Dùng Truy Căn Thức hỏi trực diện 3 người vừa từ chối xem rào cản thật là giá hay giá trị/niềm tin.' }
    ],
    tangibleMilestones: [
      'Mốc 14 ngày: 5 biên bản phỏng vấn không dẫn dắt + bảng Unit Economics 1 trang + mốc dừng lỗ tài chính khóa trước.',
      'Mốc 60–90 ngày: Lô thử nghiệm có khách hàng thật trả tiền (không phải người thân) + biên bản đối chiếu dự báo vs dòng tiền thực.',
      'Chứng thực ngoại sinh: Doanh thu/lãi đóng góp thực tế, tỷ lệ khách quay lại hoặc hợp đồng/cam kết thật — KHÔNG chứng thực bằng slide kế hoạch đẹp.'
    ],
    systemBoundary: {
      thienMenhProvides: 'Khung Tiền Nghiệm, Phản Biện Giả Định, Tháo Nút Cổ Chai, cấu trúc câu hỏi kiểm chứng khách hàng và kỷ luật theo dõi tỷ lệ nền.',
      externalConnections: 'Bảng tính tài chính cục bộ, dữ liệu ngành công khai, khách hàng thật ngoài thị trường.',
      requiresHumanExpert: 'Thẩm định pháp lý, thuế, kế toán, ký kết hợp đồng và cố vấn ngành sâu — Thiên Mệnh TUYỆT ĐỐI không thay thế kế toán, luật sư hay đưa lời khuyên đầu tư tài chính.'
    },
    domainMentors: [
      {
        name: 'Thương nhân Lâm',
        role: 'Sạp hàng Kinh thương · Góc nhìn Dòng tiền & Bằng chứng mua thật',
        stance: 'Lời khen không trả được tiền thuê sạp; chỉ khi người lạ móc ví đổi lấy giá trị mới là tín hiệu thật.',
        quote: 'Ai ngồi uống trà với ngươi cũng gật gù khen ý tưởng sáng. Sáng hay không phải mang năm món ra chợ đặt giá hẳn hoi: người lạ có dừng chân, hỏi kỹ, rồi trả tiền không? Không ai mua thì đừng vội giận, hỏi xem họ đang tốn tiền cho cái gì khác.'
      },
      {
        name: 'Ẩn sĩ Tạ Vân',
        role: 'Hiên Bản Đồ · Góc nhìn Biên an toàn & Phản biện hệ thống',
        stance: 'Lợi nhuận ngắn hạn ăn mòn uy tín hoặc đánh cược vượt sức chịu đựng sẽ sập ở chu kỳ sau.',
        quote: 'Lão Lâm nhìn đồng tiền vào hôm nay rất tinh, nhưng ngươi còn phải nhìn ván cờ ba quý tới. Trước khi bỏ vốn, tính sẵn cửa thua xấu nhất: nếu mất trắng khoản này, nhà ngươi có vỡ nền không? Nếu có, thu nhỏ ván thử lại một phần năm.'
      }
    ]
  }
]);

export const DOMAIN_TRACK_MAP = Object.freeze(Object.fromEntries(DOMAIN_TRACKS.map(t => [t.id, t])));

export function getDomainTrack(trackId) {
  return DOMAIN_TRACK_MAP[trackId] || null;
}
