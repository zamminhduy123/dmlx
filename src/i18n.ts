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
      h1: 'We build AI products. Four live, more on the way',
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
    },
  },
  vi: {
    title: 'dmlx: studio sản phẩm AI',
    description: 'dmlx là studio sản phẩm AI gồm các kỹ sư phần mềm và nhà nghiên cứu AI. Chúng tôi làm difflx, Topokkey, Đậu và DichPDF, và nhận dự án AI thuê ngoài khi còn chỗ.',
    nav: { products: 'Sản phẩm', caps: 'Năng lực', build: 'Hợp tác', partners: 'Đối tác', contact: 'Liên hệ', theme: 'Đổi giao diện' },
    glance: {
      label: 'Tóm tắt',
      products: ['Sản phẩm', '4 sản phẩm đang chạy: difflx, Topokkey, Đậu, DichPDF'],
      caps: ['Năng lực', 'Tạo ảnh bằng AI, học máy phát hiện xâm nhập, sản phẩm LLM, kỹ thuật phần mềm'],
      partners: ['Đối tác', 'Tìm đối tác phân phối và người làm marketing ứng dụng'],
    },
    slot: { hero: (d: string) => `Nhận một dự án thuê ngoài · từ ${d}`, build: (d: string) => `Còn 1 chỗ · từ ${d}`, off: (d: string) => `Đã kín lịch · chỗ tiếp theo ${d}` },
    hero: {
      h1: 'Chúng tôi làm sản phẩm AI. Bốn đã chạy, còn nhiều nữa',
      lead: 'dmlx là studio sản phẩm AI gồm các kỹ sư phần mềm và nhà nghiên cứu AI. Chúng tôi phát hành ứng dụng của riêng mình trên Mac, iPhone và web, và nhận dự án AI thuê ngoài khi còn chỗ.',
      cta1: 'Xem sản phẩm', cta2: 'Thuê chúng tôi làm dự án',
    },
    products: {
      h2: 'Sản phẩm',
      lead: 'Bốn sản phẩm đang chạy trên macOS, iOS và web, do chính chúng tôi xây dựng và vận hành.',
      cols: ['Sản phẩm', 'Chức năng', 'Nền tảng', 'Trạng thái'],
      rows: [
        ['Tạo và chỉnh sửa ảnh bằng cách nhắn tin, chạy hoàn toàn trên Mac', 'Beta miễn phí'],
        ['Bàn phím học tiếng Hàn, kiểm tra câu ngay khi bạn gõ', 'Beta miễn phí'],
        ['Sửa CV chuẩn ATS và luyện phỏng vấn theo từng JD', 'Đang chạy'],
        ['Dịch PDF sang tiếng Việt, giữ nguyên bố cục, bảng và công thức', 'Đang chạy'],
      ],
      flagship: 'Hai trong số đó, đang chạy trực tiếp',
      difflx: {
        status: 'macOS · beta miễn phí',
        lead: 'Tạo và chỉnh sửa ảnh chỉ bằng cách nhắn tin. Miễn phí và riêng tư, ngay trên máy Mac của bạn.',
        feats: ['Mô tả một bức ảnh, rồi nói cần sửa gì', 'Một agent tự chọn ảnh, viết prompt và chọn model', 'Giữ mọi phiên bản: v1, v2, v3', 'Không tài khoản, không cloud, không tính phí theo ảnh'],
      },
      topokkey: {
        status: 'iOS · beta miễn phí',
        lead: 'Bàn phím học tiếng Hàn cho iPhone, có sẵn trình kiểm tra câu. Mỗi cuộc trò chuyện thật đều thành bài luyện tập.',
        feats: ['Tự viết tin nhắn, rồi bấm Check', 'Xem sai ở đâu và vì sao', 'Chỉ giữ những chỗ sửa bạn đồng ý', 'Câu được chèn vào tin nhắn. Bạn tự bấm Gửi.'],
      },
    },
    caps: {
      h2: 'Năng lực',
      lead: 'Những gì chúng tôi làm tốt, và bạn có thể thấy ở đâu.',
      items: [
        ['Tạo ảnh bằng AI', 'Mô hình diffusion trên Apple Silicon: tạo ảnh, chỉnh sửa, và chạy model lớn trong bộ nhớ của một chiếc laptop', 'difflx'],
        ['Học máy cho bảo mật', 'Học máy và học sâu để phát hiện xâm nhập trong dữ liệu mạng và log', 'Nghiên cứu'],
        ['Sản phẩm LLM', 'Dịch tài liệu, phân tích CV, luyện phỏng vấn và kiểm tra ngữ pháp', 'DichPDF · Đậu · Topokkey'],
        ['Ứng dụng và web', 'Ứng dụng macOS và iOS native, bàn phím tùy chỉnh, và sản phẩm web có thanh toán', 'Cả bốn'],
      ],
    },
    build: {
      h2: 'Hợp tác',
      intro: 'Có hai cách: mang dự án đến cho chúng tôi, hoặc giúp sản phẩm của chúng tôi đến với nhiều người hơn.',
      h3: 'Mang dự án đến cho chúng tôi',
      lead: 'Hãy mang bài toán còn nhiễu đến cho chúng tôi. Sản phẩm của chúng tôi luôn được ưu tiên, nên chỉ nhận dự án thuê ngoài khi còn chỗ. Khi nhận, chính những người làm sản phẩm của chúng tôi sẽ làm sản phẩm của bạn: kỹ sư để xây, nhà nghiên cứu để tìm chỗ nó hỏng.',
      steps: [
        ['Tuần 0 · nhiễu', 'Trao đổi', '30 phút. Bạn mô tả vấn đề, chúng tôi nói thật AI có phải công cụ phù hợp không.'],
        ['Tuần 1 · tín hiệu đầu', 'Bản mẫu', 'Một model chạy được trên dữ liệu của bạn, kèm số liệu đánh giá.'],
        ['Tuần 2–8 · rõ nét', 'Bàn giao', 'Code production, báo cáo đánh giá, và bàn giao toàn bộ cho bạn.'],
      ],
      tags: ['Tạo ảnh bằng AI', 'Tính năng LLM & agent', 'Phát hiện & giám sát', 'Bản mẫu nghiên cứu → sản phẩm'],
    },
    partners: {
      h3: 'Giúp sản phẩm của chúng tôi phát triển',
      lead: 'Chúng tôi làm nhanh và muốn làm nhiều hơn. Điều chúng tôi cần là những người biết đưa sản phẩm đến tay người dùng, cho bốn sản phẩm hiện có và những sản phẩm sắp tới.',
      roles: [
        ['Đối tác phân phối', 'Đưa sản phẩm vào các kênh: được giới thiệu trên app store, đại lý B2B, trường học và đại học, và cộng đồng ở Việt Nam và Hàn Quốc.'],
        ['Marketing ứng dụng', 'Ra mắt và phát triển từng ứng dụng: trang store, nội dung, cộng đồng và chiến dịch.'],
      ],
      terms: 'Làm từ xa, linh hoạt, có thể bắt đầu như một dự án phụ. Các điều khoản như chia doanh thu hay cổ phần sẽ cùng thống nhất trong buổi trao đổi đầu tiên.',
      cta: 'Gửi thư cho chúng tôi về hợp tác',
      subject: 'Hợp tác',
    },
    contact: {
      h2: 'Liên hệ',
      lead: 'Hãy cho chúng tôi biết bạn muốn xây gì, hoặc cần hệ thống AI phát hiện điều gì. Chúng tôi trả lời trong vòng hai ngày.',
      copy: 'Sao chép',
    },
  },
} as const;

export type Lang = keyof typeof t;
