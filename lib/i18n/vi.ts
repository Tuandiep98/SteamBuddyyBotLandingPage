import type { Translations } from "./types";

const vi: Translations = {
  nav: {
    features: "Tính năng",
    howItWorks: "Cách hoạt động",
    pricing: "Bảng giá",
    faq: "FAQ",
    openTelegram: "Mở trên Telegram",
  },
  hero: {
    badge: "Trợ lý game cá nhân",
    headline2: "Ngay trong Telegram",
    description:
      "Tìm game, theo dõi khuyến mãi, nhận thông báo theo sở thích và gợi ý game phù hợp với bạn.",
    btnPrimary: "Bắt đầu trên Telegram",
    btnSecondary: "Khám phá tính năng",
    statUsers: "Người dùng",
    statSearches: "Lượt tìm kiếm",
    statOnline: "Luôn sẵn sàng",
  },
  features: {
    label: "Tính năng",
    heading: "Mọi thứ bạn cần về Steam",
    sub: "Không cần mở browser, không cần đăng nhập — mọi thứ ngay trong Telegram.",
    items: [
      {
        title: "Tìm game thông minh",
        desc: "Tìm kiếm theo tên, thể loại, tag, hoặc mô tả. Kết quả chính xác từ Steam database.",
      },
      {
        title: "Thông báo khuyến mãi",
        desc: "Nhận alert ngay khi game trong wishlist của bạn giảm giá. Không bỏ lỡ deal nào.",
      },
      {
        title: "Gợi ý cá nhân hóa",
        desc: "Đề xuất game dựa trên sở thích và lịch sử chơi. Càng dùng càng thông minh.",
      },
      {
        title: "Thống kê Steam ID",
        desc: "Xem thống kê tài khoản, thời gian chơi, thành tích từ bất kỳ Steam ID nào.",
      },
      {
        title: "Random game",
        desc: "Không biết chơi gì? Để Steam Buddy gợi ý ngẫu nhiên một game phù hợp với bạn.",
      },
      {
        title: "Top cộng đồng",
        desc: "Xem game đang được cộng đồng wishlist nhiều nhất, trending theo tuần.",
      },
    ],
  },
  highlights: {
    items: [
      { title: "Nhanh chóng", desc: "Tìm game kết quả trong vài giây" },
      { title: "Cá nhân hóa", desc: "Gợi ý theo sở thích riêng của bạn" },
      { title: "Hoàn toàn miễn phí", desc: "Không mất phí, không quảng cáo" },
    ],
  },
  howItWorks: {
    label: "Cách hoạt động",
    heading: "Đơn giản trong 3 bước",
    steps: [
      {
        title: "Mở Telegram",
        desc: "Tìm kiếm @SteamBuddyyBot trong Telegram hoặc nhấn nút bên dưới.",
      },
      {
        title: "Nhấn Start",
        desc: "Bắt đầu chat với bot. Không cần đăng ký, không cần tài khoản.",
      },
      {
        title: "Khám phá game",
        desc: "Tìm game, xem khuyến mãi, nhận gợi ý — tất cả trong một cuộc trò chuyện.",
      },
    ],
    btn: "Thử ngay miễn phí →",
  },
  pricing: {
    label: "Bảng giá",
    heading: "Chọn gói phù hợp",
    sub: "Bắt đầu miễn phí, nâng cấp khi bạn cần thêm.",
    free: {
      name: "Free",
      period: "/tháng",
      sub: "Miễn phí mãi mãi",
      btn: "Dùng miễn phí",
      features: [
        "20 lượt tìm game / ngày",
        "Xem khuyến mãi Steam",
        "Random game",
        "Kiểm tra Steam ID",
        "Thông báo wishlist",
        "Gợi ý cá nhân hóa",
        "Ưu tiên hỗ trợ",
      ],
    },
    premium: {
      name: "Premium",
      period: "/tháng",
      sub: "huỷ bất kỳ lúc nào",
      btn: "Nâng cấp Premium →",
      badge: "Phổ biến nhất",
      features: [
        "Không giới hạn tìm kiếm",
        "Xem khuyến mãi Steam",
        "Random game",
        "Kiểm tra Steam ID",
        "Thông báo giảm giá wishlist",
        "Gợi ý game cá nhân hóa",
        "Ưu tiên hỗ trợ",
      ],
    },
  },
  faq: {
    label: "FAQ",
    heading: "Câu hỏi thường gặp",
    items: [
      {
        q: "Steam Buddy có miễn phí không?",
        a: "Gói Free hoàn toàn miễn phí mãi mãi. Gói Premium mở thêm thông báo wishlist, gợi ý cá nhân hóa và không giới hạn tìm kiếm.",
      },
      {
        q: "Tôi có cần tài khoản Steam không?",
        a: "Không bắt buộc. Bạn có thể tìm game và xem khuyến mãi mà không cần đăng nhập. Một số tính năng như thống kê cần Steam ID công khai.",
      },
      {
        q: "Bot có lưu dữ liệu của tôi không?",
        a: "Chúng tôi chỉ lưu sở thích game bạn đã chọn để cá nhân hóa gợi ý. Không lưu thông tin cá nhân hay tài khoản.",
      },
      {
        q: "Bot hoạt động trên nền tảng nào?",
        a: "Telegram — iOS, Android, Desktop, và Web đều dùng được.",
      },
    ],
  },
  cta: {
    heading: "Sẵn sàng khám phá game?",
    sub: "Hàng nghìn game đang chờ bạn. Bắt đầu ngay trong Telegram — miễn phí, không cần đăng ký.",
    btn: "Mở Steam Buddy trên Telegram",
    scanQr: "Scan QR hoặc nhấn nút bên dưới",
  },
  footer: {
    privacy: "Chính sách bảo mật",
  },
};

export default vi;
