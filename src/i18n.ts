// One switch for client availability, shown in the hero and in Work with us.
export const SLOT = { open: true, date: { en: 'Feb 2027', vi: 'tháng 2/2027' } };

// Product index: where each product lives.
export const PRODUCTS = [
  { name: 'difflx', url: 'https://difflx.dmlx.app', platform: 'macOS' },
  { name: 'Topokkey', url: 'https://topokkey.dmlx.app', platform: 'iOS' },
  { name: 'Đậu', url: 'https://daucv.com', platform: 'Web' },
  { name: 'DichPDF', url: 'https://dichpdf.dmlx.app', platform: 'Web' },
] as const;

export const t = {
  en: {
    title: 'dmlx: AI product studio',
    description: 'dmlx is an AI product studio of software engineers and AI researchers. We build difflx, Topokkey, Đậu and DichPDF, and take on outsourced AI projects when a slot is free.',
    nav: { products: 'Products', caps: 'Capabilities', build: 'Work with us', partners: 'Partners', contact: 'Contact', theme: 'Switch theme' },
    glance: {
      label: 'At a glance',
      products: ['Products', '4 live: difflx, Topokkey, Đậu, DichPDF'],
      caps: ['Capabilities', 'Generative imaging, ML for intrusion detection, LLM products, software engineering'],
      partners: ['Partners', 'Looking for a distribution partner and an app marketer'],
    },
    slot: { hero: (d: string) => `Open for one outsourced project · from ${d}`, build: (d: string) => `1 slot open · from ${d}`, off: (d: string) => `Fully booked · next slot ${d}` },
    hero: {
      h1: 'Denoise studio: from random seed to real products.',
      lead: 'dmlx is an AI product studio of software engineers and AI researchers. We ship our own apps on Mac, iPhone and the web, and take on outsourced AI projects when a slot is free.',
      cta1: 'See products', cta2: 'Hire us for a project',
    },
    products: {
      h2: 'Products',
      lead: 'Four products live across macOS, iOS and the web, built and run by us.',
      cols: ['Product', 'What it does', 'Platform', 'Status'],
      rows: [
        ['Make and edit images by chatting, fully on your Mac', 'Free beta'],
        ['Korean study keyboard that checks your sentences as you type', 'Free beta'],
        ['Fixes your CV for ATS and runs mock interviews, matched to a job description', 'Live'],
        ['Translates PDFs into Vietnamese and keeps the layout, tables and formulas', 'Live'],
      ],
      flagship: 'Two of them, playing live',
      difflx: {
        status: 'macOS · free beta',
        lead: 'Make and edit images just by asking. Free and private, on your Mac.',
        feats: ['Describe an image, then say what to change', 'An agent picks the image, the prompt and the model', 'Every version kept: v1, v2, v3', 'No account, no cloud, no per-image fees'],
      },
      topokkey: {
        status: 'iOS · free beta',
        lead: 'A study keyboard for iPhone with a checker built in. Every real chat becomes Korean practice.',
        feats: ['Write the message yourself, then tap Check', 'See what is wrong and why', 'Keep only the fixes you agree with', 'It lands in your message. You press Send.'],
      },
    },
    caps: {
      h2: 'Capabilities',
      lead: 'What we know well, and where you can see it.',
      items: [
        ['Generative imaging', 'Diffusion models on Apple Silicon: generating, editing, and fitting large models into a laptop’s memory', 'difflx'],
        ['Security ML', 'Machine learning and deep learning for intrusion detection in network and log data', 'Research'],
        ['LLM products', 'Document translation, CV analysis, interview practice and grammar checking', 'DichPDF · Đậu · Topokkey'],
        ['Apps and web', 'Native macOS and iOS apps, custom keyboards, and web products with billing', 'All four'],
      ],
    },
    build: {
      h2: 'Work with us',
      intro: 'Two ways: bring us a project, or help us get our products to more people.',
      h3: 'Bring us a project',
      lead: 'Bring us the noisy problem. Our products come first, so we take outsourced work only when a slot is free. When we do, the people who build our products build yours: engineers to ship it, researchers to find where it breaks.',
      steps: [
        ['Week 0 · noise', 'Call', '30 minutes. You describe the problem, we say honestly whether AI is the right tool.'],
        ['Week 1 · first signal', 'Prototype', 'A working model on your data, with numbers on how well it does.'],
        ['Weeks 2–8 · clean', 'Ship', 'Production code, evaluation reports, and everything handed over to you.'],
      ],
      tags: ['Generative imaging', 'LLM features & agents', 'Detection & monitoring', 'Research prototype → product'],
    },
    partners: {
      h3: 'Help us grow our products',
      lead: 'We build fast and want to build more. What we need are people who know how to get products to users, for the four we have and the ones coming next.',
      roles: [
        ['Distribution partner', 'Get our products into channels: app store features, B2B resellers, schools and universities, and communities in Vietnam and Korea.'],
        ['App marketer', 'Launch and grow each app: store pages, content, communities and campaigns.'],
      ],
      terms: 'Remote and flexible, and it can start as a side project. Terms such as revenue share or equity are agreed together in a first call.',
      cta: 'Write to us about partnering',
      subject: 'Partnership',
    },
    contact: {
      h2: 'Contact',
      lead: 'Tell us what you want to build, or what you need an AI system to catch. We reply within two days.',
      copy: 'Copy',
      copied: 'Copied',
      copyFail: 'Select & copy',
    },
  },
  vi: {
    title: 'dmlx: AI product studio',
    description: 'dmlx là AI product studio gồm các kỹ sư phần mềm và nhà nghiên cứu AI. Bọn mình tự làm difflx, Topokkey, Đậu, DichPDF và nhận làm dự án AI khi trống slot.',
    nav: { products: 'Sản phẩm', caps: 'Năng lực', build: 'Hợp tác', partners: 'Đối tác', contact: 'Liên hệ', theme: 'Đổi giao diện' },
    glance: {
      label: 'Tổng quan',
      products: ['Sản phẩm', '4 sản phẩm đang chạy: difflx, Topokkey, Đậu, DichPDF'],
      caps: ['Năng lực', 'AI tạo ảnh, ML phát hiện xâm nhập, sản phẩm LLM, phát triển phần mềm'],
      partners: ['Đối tác', 'Tìm đối tác phân phối và app marketer'],
    },
    slot: { hero: (d: string) => `Đang mở 1 slot dự án · từ ${d}`, build: (d: string) => `Còn 1 slot · từ ${d}`, off: (d: string) => `Đã kín lịch · slot tới từ ${d}` },
    hero: {
      h1: 'Denoise studio: từ nhiễu tưởng thành sản phẩm thực tế.',
      lead: 'dmlx là AI product studio gồm các kỹ sư phần mềm và nhà nghiên cứu AI. Bọn mình tự làm app trên Mac, iPhone, web và nhận dự án AI khi trống slot.',
      cta1: 'Xem sản phẩm', cta2: 'Thuê làm dự án',
    },
    products: {
      h2: 'Sản phẩm',
      lead: '4 sản phẩm đang chạy trên macOS, iOS và web. Bọn mình tự xây và vận hành toàn bộ.',
      cols: ['Sản phẩm', 'Chức năng', 'Nền tảng', 'Trạng thái'],
      rows: [
        ['Nhắn tin để tạo và sửa ảnh, chạy hoàn toàn trên Mac', 'Beta miễn phí'],
        ['Bàn phím học tiếng Hàn, soát lỗi câu ngay lúc bạn gõ', 'Beta miễn phí'],
        ['Sửa CV chuẩn ATS và luyện phỏng vấn theo từng JD', 'Đang chạy'],
        ['Dịch PDF sang tiếng Việt, giữ nguyên layout, bảng và công thức', 'Đang chạy'],
      ],
      flagship: 'Xem thử 2 sản phẩm chạy trực tiếp',
      difflx: {
        status: 'macOS · beta miễn phí',
        lead: 'Nhắn yêu cầu là có ảnh, cần sửa cứ nhắn tiếp. Miễn phí, riêng tư, chạy ngay trên máy Mac của bạn.',
        feats: ['Mô tả ảnh bạn muốn, rồi nhắn thêm chỗ cần sửa', 'Agent tự chọn ảnh, viết prompt và chọn model phù hợp', 'Lưu đủ mọi phiên bản: v1, v2, v3', 'Không cần tài khoản, không đẩy lên cloud, không tính phí từng ảnh'],
      },
      topokkey: {
        status: 'iOS · beta miễn phí',
        lead: 'Bàn phím học tiếng Hàn cho iPhone, tích hợp sẵn tính năng soát lỗi. Nhắn tin hằng ngày là luyện tiếng Hàn luôn.',
        feats: ['Tự gõ tin nhắn, rồi bấm Check', 'Xem rõ sai chỗ nào và vì sao sai', 'Chỉ giữ lại những chỗ sửa bạn thấy hợp lý', 'Tự điền vào khung chat. Bạn xem lại rồi bấm Gửi.'],
      },
    },
    caps: {
      h2: 'Năng lực',
      lead: 'Những mảng bọn mình làm tốt, kèm sản phẩm thực tế.',
      items: [
        ['AI tạo ảnh', 'Chạy model diffusion trên Apple Silicon: tạo ảnh, chỉnh ảnh và ép model lớn chạy gọn trong RAM laptop', 'difflx'],
        ['ML cho bảo mật', 'Ứng dụng machine learning và deep learning để phát hiện xâm nhập từ dữ liệu mạng và log', 'Nghiên cứu'],
        ['Sản phẩm LLM', 'Dịch tài liệu, tối ưu CV, luyện phỏng vấn và soát ngữ pháp', 'DichPDF · Đậu · Topokkey'],
        ['App & web', 'App native cho macOS và iOS, bàn phím tùy chỉnh và sản phẩm web tích hợp thanh toán', 'Cả bốn'],
      ],
    },
    build: {
      h2: 'Hợp tác',
      intro: 'Có 2 cách: đặt bọn mình làm dự án, hoặc đồng hành đưa sản phẩm ra thị trường.',
      h3: 'Đặt làm dự án',
      lead: 'Cứ đưa bài toán còn rối của bạn cho bọn mình. Bọn mình ưu tiên sản phẩm nhà nên chỉ nhận dự án ngoài khi trống slot. Đã nhận là chính team làm sản phẩm trực tiếp làm cho bạn. Kỹ sư lo build chạy thật, nhà nghiên cứu lo soi điểm gãy.',
      steps: [
        ['Tuần 0 · nhiễu', 'Trao đổi', '30 phút. Bạn nêu vấn đề, bọn mình nói thẳng AI có hợp hay không.'],
        ['Tuần 1 · tín hiệu đầu', 'Làm prototype', 'Một model chạy thử trên dữ liệu thật của bạn, kèm số liệu đo đạc rõ ràng.'],
        ['Tuần 2–8 · rõ nét', 'Bàn giao', 'Code production, báo cáo đánh giá và bàn giao trọn bộ cho bạn.'],
      ],
      tags: ['AI tạo ảnh', 'Tính năng LLM & agent', 'Phát hiện & giám sát', 'Prototype nghiên cứu → sản phẩm'],
    },
    partners: {
      h3: 'Đồng hành phát triển sản phẩm',
      lead: 'Bọn mình làm sản phẩm nhanh và muốn làm thêm nhiều nữa. Đang cần người giỏi đưa 4 sản phẩm hiện có (và nhiều sản phẩm sắp tới) tới tay người dùng.',
      roles: [
        ['Đối tác phân phối', 'Mở kênh phân phối cho sản phẩm: lên đề xuất App Store, đại lý B2B, trường học, đại học và cộng đồng tại Việt Nam, Hàn Quốc.'],
        ['App marketer', 'Lo khâu ra mắt và tăng trưởng cho từng app: trang App Store, content, cộng đồng và chạy chiến dịch.'],
      ],
      terms: 'Làm remote, linh hoạt, bắt đầu như dự án phụ cũng được. Chuyện chia doanh thu hay cổ phần sẽ bàn thẳng trong buổi trao đổi đầu tiên.',
      cta: 'Gửi email bàn hợp tác',
      subject: 'Hợp tác',
    },
    contact: {
      h2: 'Liên hệ',
      lead: 'Cứ nhắn cho bọn mình thứ bạn muốn làm, hoặc bài toán cần AI xử lý. Bọn mình trả lời trong vòng 2 ngày.',
      copy: 'Copy',
      copied: 'Đã copy',
      copyFail: 'Bôi đen để copy',
    },
  },
} as const;

export type Lang = keyof typeof t;
