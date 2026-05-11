import React from "react";

import { Image, Modal } from "antd";
import { QRCodeSVG } from "qrcode.react";
import { useTranslation } from "react-i18next";
import "./styles.less";


// Import brand assets
import FTU_LOGO from "./FTU_logo.svg";
import FIIS_LOGO from "./fiis_logo.png";
import COOL_LOGO from "./cool_logo.png";
import NGA_PHOTO from "../Poster/Photo/Nga.jpg";
import KIM_PHOTO from "../Poster/Photo/Kim.jpg";
import BOX_PHOTO from "./Photo/Box.jpg";
import BOX_PUZZLE_PHOTO from "./Photo/BoxPuzzle.jpg";
import COOKIE_PHOTO from "./Photo/Cookie.jpg";
import NEW_POSTER_PHOTO from "./Photo/NewPoster4x5.png";
import COOKIE1_PHOTO from "./Photo/Cookie1.png";
import COOKIE2_PHOTO from "./Photo/Cookie2.png";
import COOKIE3_PHOTO from "./Photo/Cookie3.png";
import COOKIE4_PHOTO from "./Photo/Cookie4.png";
const DUY_PHOTO = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774356936/sen_web/static/src/pages/Poster/Photo/Duy.jpg";
const TUAN_PHOTO = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774357064/sen_web/static/src/pages/Poster/Photo/Tuan.jpg";
const HIEU_PHOTO = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774357030/sen_web/static/src/pages/Poster/Photo/Hieu.jpg";
const NGUYET_PHOTO = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774357034/sen_web/static/src/pages/Poster/Photo/Nguyet.jpg";
const smokeLeft = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774356055/sen_web/static/src/assets/images/background/smoke-left.png";
const smokeRight = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774356059/sen_web/static/src/assets/images/background/smoke-right.png";
const lotus1 = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774356040/sen_web/static/src/assets/images/background/lotus-1.png";
const lotus2 = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774356043/sen_web/static/src/assets/images/background/lotus-2.png";
const lotus3 = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774356045/sen_web/static/src/assets/images/background/lotus-3.png";
const bronzeDrum = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774356033/sen_web/static/src/assets/images/background/bronze-drum.png";

interface PosterPageProps {
  standalone?: boolean;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatar?: string;
  department: string;
  contact: string;
}



interface ValuePropositionItem {
  id: number;
  title: string;
  summary: string;
  details: string[];
}

interface BusinessModelItem {
  id: number;
  title: string;
  points: string[];
  details: string[];
  image?: string;
}

interface SolutionFeatureItem {
  id: number;
  icon: string;
  title: string;
  summary: string;
  details: string[];
}

interface QrItem {
  id: number;
  label: string;
  badge: string;
  title: string;
  summary: string;
  destination: string;
  defaultUrl: string;
  details: string[];
}

interface ProblemItem {
  id: number;
  title: string;
  summary: string;
  details: string[];
}

interface InsightDetail {
  sectionLabel: string;
  title: string;
  summary?: string;
  details: string[];
}

type TeamDisplayMode = "all" | "sv-startup" | "p-innovation" | "i-startup" | "ytkd-2026";

const toTranslatedArray = <T,>(value: unknown, fallback: T[]): T[] => {
  return Array.isArray(value) ? (value as T[]) : fallback;
};

const QR_FALLBACK_VALUE = "https://sen.vn";
const defaultPosterAppUrl = import.meta.env.VITE_POSTER_ANDROID_URL || "https://example.com/sen-android-app";
const defaultPosterWebsiteUrl = import.meta.env.VITE_POSTER_WEBSITE_URL || import.meta.env.VITE_SITE_URL || QR_FALLBACK_VALUE;
const defaultMockupImage = NEW_POSTER_PHOTO;

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Nguyễn Văn Hiếu",
    role: "AI Engineer",
    avatar: HIEU_PHOTO,
    department: "Công nghệ",
    contact: "0917579522 | nguyenhieu32005@gmail.com",
  },
  {
    id: 2,
    name: "Nguyễn Tiến Tuấn",
    role: "Lead/Tech/Product",
    avatar: TUAN_PHOTO,
    department: "Sản phẩm",
    contact: "0945650883 | tuannguyentien16@gmail.com",
  },
  {
    id: 3,
    name: "Trần Thành Duy",
    role: "Developer/Presenter",
    avatar: DUY_PHOTO,
    department: "Phát triển",
    contact: "0866028877 | dandythenubit@gmail.com",
  },
  {
    id: 4,
    name: "Phan Thị Thu Nguyệt",
    role: "Designer/Communications",
    avatar: NGUYET_PHOTO,
    department: "Thiết kế",
    contact: "0389829196 | phanthithunguyet628@gmail.com",
  },
];

const problemItems: ProblemItem[] = [
  {
    id: 1,
    title: "Việc tìm hiểu văn hóa, lịch sử thiếu tương tác, trải nghiệm",
    summary:
      "Nội dung lịch sử trong trường học chủ yếu được truyền đạt qua lý thuyết, khiến học sinh khó hứng thú và ít chủ động khám phá.",
    details: [
      "Phương pháp học còn thiên về ghi nhớ, thiếu hoạt động trải nghiệm thực tế.",
      "Học sinh khó hình dung bối cảnh lịch sử khi chỉ tiếp cận qua sách và bài giảng.",
      "Động lực tự học giảm khi thiếu cơ chế tương tác và phản hồi liên tục.",
    ],
  },
  {
    id: 2,
    title: "Tiếp cận một chiều, hạn chế chủ động",
    summary: "Nội dung chủ yếu đi theo hình thức đọc - chép, khó tạo hứng thú lâu dài, Mức độ ghi nhớ giảm khi thiếu hoạt động tương tác và phản hồi trực tiếp.",
    details: [
      "Nội dung chủ yếu đi theo hình thức đọc - chép, khó tạo hứng thú lâu dài.",
      "Người học ít cơ hội gắn kiến thức với bối cảnh thực tế tại di tích, bảo tàng.",
      "Mức độ ghi nhớ giảm khi thiếu hoạt động tương tác và phản hồi trực tiếp.",
    ],
  },
  {
    id: 3,
    title: "Khoảng cách lý thuyết & thực tế",
    summary: "Học sinh ít có cơ hội kết nối kiến thức trong sách với các địa điểm lịch sử và văn hóa ngoài đời.",
    details: [
      "Hạn chế chủ động, Tìm hiểu di sản ngoài lớp học còn thấp, lịch sử trở thành môn học để thi hơn là để khám phá.",
      "Hoạt động học tập gắn với di sản ngoài lớp học còn chưa thường xuyên.",
      "Người học khó liên hệ bài học lịch sử với bối cảnh văn hóa tại địa phương.",
      "Kiến thức dễ rời rạc nếu thiếu trải nghiệm theo ngữ cảnh thực tế.",
    ],
  },
];





const valuePropositionItems: ValuePropositionItem[] = [
  {
    id: 1,
    title: "Nền tảng chuyên biệt tìm hiểu văn hóa",
    summary: "Dành riêng cho văn hóa, du lịch, giáo dục; học liệu số + game hóa + AI.",
    details: [
      "Chuyển từ học thuộc lòng sang học qua nhiệm vụ và thử thách.",
      "AI hỗ trợ đặt câu hỏi và phản hồi theo ngữ cảnh lịch sử.",
      "Nội dung số giúp học sinh chủ động khám phá theo tốc độ cá nhân.",
    ],
  },
  {
    id: 2,
    title: "Kết nối Thực - Số",
    summary: "Liên kết kiến thức thực tế qua mã QR + nhiệm vụ tại bảo tàng và di tích.",
    details: [
      "Kết nối bài học trên lớp với hoạt động tại bảo tàng và di tích.",
      "QR và nhiệm vụ tương tác tạo cầu nối giữa lý thuyết và thực hành.",
      "Giáo viên có thể tổ chức học tập theo dự án gắn với không gian di sản.",
    ],
  },
  {
    id: 3,
    title: "AI Nhân vật lịch sử",
    summary: "Phản hồi dựa trên dữ liệu nội bộ được kiểm duyệt, theo ngữ cảnh lịch sử.",
    details: [
      "Dữ liệu trả lời được xây từ kho tri thức đã duyệt theo từng chủ điểm.",
      "Giữ phong cách đối thoại gần gũi nhưng vẫn đảm bảo chính xác nội dung.",
      "Có thể mở rộng thêm nhân vật theo các giai đoạn lịch sử khác nhau.",
    ],
  },
];

const businessModelItems: BusinessModelItem[] = [
  {
    id: 1,
    title: "Khách hàng mục tiêu",
    points: ["Trường học / Tổ chức giáo dục", "Bảo tàng, khu di tích, khu du lịch"],
    details: [
      "Sản phẩm phục vụ cả bối cảnh học tập trong trường và ngoài không gian di sản.",
      "Có thể triển khai theo lớp học, theo trường hoặc theo chương trình trải nghiệm.",
      "Mở rộng dần sang nhóm người học lịch sử tự nguyện ngoài nhà trường.",
    ],
  },
  {
    id: 2,
    title: "Nguồn doanh thu",
    points: ["Phí triển khai SaaS", "Bản quyền nội dung (game, học liệu)"],
    details: [
      "Thu phí theo gói sử dụng nền tảng và số lượng người dùng.",
      "Khai thác doanh thu từ bản quyền học liệu và kịch bản lịch sử số.",
      "Kết hợp doanh thu chia sẻ từ các dịch vụ và trải nghiệm tại điểm đến.",
    ],
  },
  {
    id: 3,
    title: "Cấu trúc chi phí",
    points: [
      "Phát triển, vận hành nền tảng",
      "Xây dựng và kiểm duyệt nội dung",
    ],
    details: [
      "Ưu tiên đầu tư cho công nghệ lõi, vận hành ổn định và bảo mật dữ liệu.",
      "Ngân sách nội dung tập trung vào chất lượng học liệu và kiểm duyệt lịch sử.",
      "Chi phí mở rộng thị trường gắn với thử nghiệm thực địa và tăng trưởng người dùng.",
    ],
  },
  {
    id: 4,
    title: "Đối tác then chốt",
    points: [
      "Trường học, tổ chức giáo dục",
      "Giáo viên, chuyên gia lịch sử - giáo dục",
      "Bảo tàng, di tích và địa điểm văn hóa",
    ],
    details: [
      "Đối tác công nghệ hỗ trợ triển khai hạ tầng và tích hợp hệ thống.",
      "Đối tác giáo dục đảm bảo sản phẩm phù hợp chương trình học thực tế.",
      "Đối tác văn hóa tạo điểm chạm trải nghiệm lịch sử ngoài lớp học.",
    ],
  },
];

const solutionFeatureItems: SolutionFeatureItem[] = [
  {
    id: 1,
    icon: "✨",
    title: "Gamified Learning",
    summary: "Thử thách đa phương tiện tăng động lực khám phá.",
    details: [
      "Thiết kế hành trình học theo cấp độ để duy trì động lực khám phá.",
      "Kết hợp điểm thưởng, huy hiệu và thử thách theo bối cảnh lịch sử.",
      "Tăng chủ động học tập nhờ cơ chế phản hồi tức thời sau mỗi nhiệm vụ.",
    ],
  },
  {
    id: 2,
    icon: "🤖",
    title: "AI Chatbot trợ lý",
    summary: "Hỏi đáp AI/nhân vật lịch sử theo ngữ cảnh.",
    details: [
      "Người học có thể đặt câu hỏi tự nhiên theo từng mốc sự kiện.",
      "Câu trả lời dựa trên dữ liệu đã kiểm duyệt để đảm bảo độ tin cậy.",
      "Hỗ trợ đào sâu kiến thức thay vì chỉ ghi nhớ thông tin rời rạc.",
    ],
  },
  {
    id: 3,
    icon: "🏛️",
    title: "Bảo tàng số cá nhân",
    summary: "Sưu tầm hiện vật số từ mã QR thực địa.",
    details: [
      "Mỗi lượt quét QR mở ra hiện vật số, câu chuyện và nhiệm vụ tại chỗ.",
      "Dữ liệu trải nghiệm được lưu thành hồ sơ học tập cá nhân.",
      "Giúp học sinh kết nối kiến thức trong sách với bối cảnh lịch sử ngoài đời.",
    ],
  },
  {
    id: 4,
    icon: "⚙️",
    title: "CMS xây dựng nội dung",
    summary: "Quản lý và xây dựng màn chơi dễ dàng, có kiểm duyệt.",
    details: [
      "Cho phép tạo và cập nhật bài học, kịch bản nhiệm vụ theo từng chủ đề.",
      "Tích hợp quy trình kiểm duyệt để đảm bảo chất lượng học liệu.",
      "Giúp mở rộng nội dung nhanh khi triển khai tại nhiều trường và di tích.",
    ],
  },
];

const qrItems: QrItem[] = [
  {
    id: 1,
    label: "APP(Android)",
    badge: "SCAN APP",
    title: "QR Ứng dụng Android",
    summary: "QR này dẫn tới bản trải nghiệm ứng dụng SEN trên thiết bị Android.",
    destination: "Trang tải và demo bản app Android",
    defaultUrl: defaultPosterAppUrl,
    details: [
      "Dùng camera hoặc ứng dụng quét mã QR để mở liên kết.",
      "Khuyến nghị quét bằng điện thoại Android để cài đặt nhanh.",
      "Có thể dùng để demo trực tiếp các tính năng chính của SEN.",
    ],
  },
  {
    id: 2,
    label: "WEBSITE",
    badge: "SCAN WEB",
    title: "QR Website Trải nghiệm",
    summary: "QR này dẫn đến website trải nghiệm của dự án SEN.",
    destination: "Landing page / website demo SEN",
    defaultUrl: defaultPosterWebsiteUrl,
    details: [
      "Phù hợp khi trình bày nhanh trên màn hình hoặc poster in.",
      "Cho phép người xem truy cập ngay nội dung giới thiệu và demo.",
      "Có thể chia sẻ rộng rãi trong sự kiện hoặc pitching day.",
    ],
  },
  {
    id: 3,
    label: "FANPAGE",
    badge: "SCAN FB",
    title: "QR Fanpage SEN",
    summary: "QR này dẫn tới fanpage chính thức của SEN trên Facebook.",
    destination: "Fanpage SEN trên Facebook",
    defaultUrl: "https://www.facebook.com/profile.php?id=61586454543352",
    details: [
      "Quét QR để mở fanpage trực tiếp trên trình duyệt hoặc ứng dụng Facebook.",
      "Phù hợp để người xem theo dõi thông tin cập nhật của dự án.",
      "Có thể dùng trong poster, slide và tài liệu truyền thông.",
    ],
  },
];

const eduSentiaTeamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Trần Thành Duy",
    role: "Developer/Presenter",
    avatar: DUY_PHOTO,
    department: "Kỹ thuật",
    contact: "0866028877 | dandythenubit@gmail.com",
  },
  {
    id: 2,
    name: "Nguyễn Tiến Tuấn",
    role: "Lead/Tech/Product",
    avatar: TUAN_PHOTO,
    department: "Quản trị sản phẩm",
    contact: "0945650883 | tuannguyentien16@gmail.com",
  },
  {
    id: 3,
    name: "Đoàn Thanh Nga",
    role: "Marketing Strategist",
    avatar: NGA_PHOTO,
    department: "Chuyên môn",
    contact: "0399493958 | doanthanhnga@gmail.com",
  },
  {
    id: 4,
    name: "Nguyễn Thị Kim",
    role: "Business Strategist",
    avatar: KIM_PHOTO,
    department: "Kinh doanh",
    contact: "0842032481 | nguyenthikimthcstt@gmail.com",
  },
];

const eduSentiaProblemItems: ProblemItem[] = [
  {
    id: 1,
    title: "Quà lưu niệm còn phổ thông",
    summary: "Nhiều sản phẩm quen thuộc như móc khóa, postcard, đặc sản chưa đủ mới lạ và khác biệt.",
    details: [
      "Mẫu mã rập khuôn, chưa thể hiện được sự tinh tế và tâm huyết của người tặng.",
      "Thiếu tính ứng dụng và giá trị thẩm mỹ để trưng bày lâu dài.",
      "Cạnh tranh gay gắt với các mặt hàng sản xuất công nghiệp giá rẻ.",
    ],
  },
  {
    id: 2,
    title: "Thiếu câu chuyện văn hóa",
    summary: "Quà lưu niệm có hình ảnh Hà Nội nhưng chưa giúp khách hiểu và kể lại ý nghĩa địa danh.",
    details: [
      "Thông tin đi kèm hời hợt hoặc không có, làm giảm giá trị tinh thần của món quà.",
      "Khách du lịch khó cảm nhận được chiều sâu văn hóa đằng sau các biểu tượng.",
      "Món quà chưa đóng vai trò là sứ giả kể chuyện cho du khách.",
    ],
  },
  {
    id: 3,
    title: "Khó lưu giữ lâu dài",
    summary: "Nhiều món quà chỉ dùng một lần hoặc ít giá trị trưng bày, chưa tạo được cảm giác muốn giữ lại và sưu tầm.",
    details: [
      "Chất liệu dễ hư hỏng, không bền vững theo thời gian.",
      "Kích thước quá lớn hoặc quá nhỏ, khó khăn trong việc vận chuyển và bài trí.",
      "Thiếu tính hệ thống để khuyến khích khách hàng sưu tập và lưu giữ.",
    ],
  },
];


const eduSentiaValuePropositionItems: ValuePropositionItem[] = [
  {
    id: 1,
    title: "Mang ký ức Hà Nội về nhà",
    summary: "Biến trải nghiệm tham quan thành một món quà lưu niệm có thể giữ lại lâu dài.",
    details: [
      "Mô hình 3D sống động tái hiện trung thực các địa danh mang tính biểu tượng.",
      "Món quà mang đậm dấu ấn cá nhân và cảm xúc từ chuyến hành trình khám phá.",
      "Gói gọn cả không gian văn hóa Hà Nội trong một tấm thiệp tinh tế.",
    ],
  },
  {
    id: 2,
    title: "Quà tặng văn hóa dễ tiếp cận",
    summary: "Nhỏ gọn, đẹp mắt, có ý nghĩa và phù hợp để tặng bạn bè, người thân sau chuyến đi.",
    details: [
      "Trọng lượng nhẹ, dễ dàng bỏ túi hoặc gửi bưu điện ra nước ngoài.",
      "Thiết kế thẩm mỹ cao, phù hợp với nhiều phong cách trang trí nội thất.",
      "Giá thành hợp lý cho một sản phẩm thủ công mỹ nghệ đầy sáng tạo.",
    ],
  },
  {
    id: 3,
    title: "Sưu tầm thành bộ địa danh",
    summary: "Mỗi tấm thiệp là một mảnh ghép Hà Nội, khuyến khích khách mua nhiều mẫu để hoàn thiện bộ sưu tập.",
    details: [
      "Xây dựng hành trình sưu tầm thú vị qua các điểm đến nổi tiếng của thủ đô.",
      "Khơi dậy niềm tự hào về di sản văn hóa qua từng mô hình thu nhỏ.",
      "Tạo giá trị cộng thêm cho du khách khi sở hữu trọn bộ sản phẩm độc đáo.",
    ],
  },
];

const eduSentiaBusinessModelItems: BusinessModelItem[] = [
  {
    id: 1,
    title: "Khuê Văn Các",
    image: COOKIE1_PHOTO,
    points: ["Giáo viên Tiểu học cá nhân.", " Nhóm/Tổ chuyên chuyên môn giáo viên Tiểu học"],
    details: [
      "Sản phẩm tập trung giải quyết nỗi đau của giáo viên trong việc đổi mới dạy học.",
      "Mở rộng sang hỗ trợ phụ huynh đồng hành cùng con trong quá trình tự học.",
      "Cung cấp giải pháp cho các tổ chức giáo dục muốn số hóa chương trình dạy.",
    ],
  },
  {
    id: 2,
    title: "Nhà thờ lớn",
    image: COOKIE2_PHOTO,
    points: ["Gói thuê bao Pro / Team Pack", "Bản quyền kho học liệu số"],
    details: [
      "Thu phí theo mô hình Freemium với các tính năng nâng cao cho GV/Trường.",
      "Khai thác doanh thu từ việc cung cấp các bộ học liệu chuyên sâu theo chủ đề.",
      "Phí hỗ trợ triển khai và tập huấn chuyên môn cho các đơn vị giáo dục.",
    ],
  },
  {
    id: 3,
    title: "H.Thành Thăng Long",
    image: COOKIE3_PHOTO,
    points: [
      "Phát triển và bảo trì công nghệ",
      "Sản xuất nội dung học liệu số",
    ],
    details: [
      "Ưu tiên đầu tư vào công nghệ AI và trải nghiệm người dùng mượt mà.",
      "Ngân sách xây dựng kho học liệu phong phú và quy trình kiểm duyệt chuyên môn.",
      "Chi phí xây dựng cộng đồng giáo viên và hỗ trợ người dùng cuối.",
    ],
  },
  {
    id: 4,
    title: "Chùa Một Cột",
    image: COOKIE4_PHOTO,
    points: [
      "Sở/Phòng GD&ĐT, Nhà xuất bản & Chuyên gia",
      "Cộng đồng giáo viên tiểu học",
    ],
    details: [
      "Hợp tác với cơ quan quản lý để đảm bảo tính pháp lý và chuyên môn.",
      "Kết nối với chuyên gia để liên tục cập nhật xu hướng giáo dục mới.",
      "Xây dựng mạng lưới giáo viên nòng cốt để lan tỏa sản phẩm tự nhiên.",
    ],
  },
];

const eduSentiaSolutionFeatureItems: SolutionFeatureItem[] = [
  {
    id: 1,
    icon: "🎨",
    title: "Thiết kế pop-up 3D (Thiệp/Hộp)",
    summary: "Khi mở ra, thiệp dựng thành mô hình giấy nổi của một địa danh Hà Nội.",
    details: [
      "Kỹ thuật cắt laser chính xác và lắp ráp thủ công tỉ mỉ từng chi tiết.",
      "Sử dụng giấy mỹ thuật cao cấp, bền màu và thân thiện với môi trường.",
      "Hiệu ứng thị giác ấn tượng, mang lại sự bất ngờ và thú vị cho người nhận.",
    ],
  },
  {
    id: 2,
    icon: "🏛️",
    title: "Bộ sưu tập nhiều địa danh",
    summary: "Gồm các mẫu như Tháp Rùa, Văn Miếu, Chùa Một Cột, Cầu Long Biên, phố cổ.",
    details: [
      "Tái hiện sống động các công trình kiến trúc lịch sử tiêu biểu của Hà Nội.",
      "Liên tục cập nhật thêm các địa danh mới theo dòng chảy thời gian.",
      "Đảm bảo tính đồng nhất về phong cách thiết kế trên toàn bộ sưu tập.",
    ],
  },
  {
    id: 3,
    icon: "📖",
    title: "Tích hợp câu chuyện ngắn",
    summary: "Mỗi thiệp có phần giới thiệu/QR kể ngắn về lịch sử và ý nghĩa của địa danh.",
    details: [
      "Nội dung được biên soạn súc tích, dễ hiểu và giàu tính nhân văn.",
      "Liên kết với kho dữ liệu số để mở rộng trải nghiệm khám phá thông tin.",
      "Giúp món quà trở thành một cuốn sách nhỏ về văn hóa và lịch sử.",
    ],
  },
  {
    id: 4,
    icon: "🏠",
    title: "Dễ trưng bày & trang trí",
    summary: "Có thể đặt trên bàn học, bàn làm việc, kệ sách hoặc góc lưu niệm.",
    details: [
      "Kích thước tối ưu để làm vật trang trí cho không gian sống và làm việc.",
      "Thiết kế có thể đứng vững trên các bề mặt phẳng mà không cần giá đỡ.",
      "Vẻ đẹp trang nhã, góp phần tôn vinh không gian xung quanh.",
    ],
  },
];

const eduSentiaQrItems: QrItem[] = [
  {
    id: 1,
    label: "ĐẶT MUA",
    badge: "SCAN WEB",
    title: "QR Đặt mua sản phẩm",
    summary: "Quét mã để đặt mua ngay bộ sưu tập bánh Cookie danh lam Hà Nội.",
    destination: "Trang sản phẩm Cool Vietnam",
    defaultUrl: "https://coolvietnam.myharavan.com/products/bo-suu-tap-banh-cookie-hinh-danh-lam-ha-noi",
    details: [
      "Dùng camera điện thoại để mở liên kết cửa hàng.",
      "Đặt mua trực tuyến bộ sưu tập bánh cookie di sản.",
      "Nhận hàng tận nơi với dịch vụ vận chuyển nhanh chóng.",
    ],
  },
  {
    id: 2,
    label: "FANPAGE",
    badge: "SCAN FB",
    title: "Fanpage Cool Vietnam",
    summary: "Quét mã để truy cập fanpage chính thức của Cool Vietnam trên Facebook.",
    destination: "Facebook: Cool Vietnam",
    defaultUrl: "https://www.facebook.com/coolvietnambiz/",
    details: [
      "Theo dõi fanpage để cập nhật sản phẩm và sự kiện mới nhất.",
      "Liên hệ đặt hàng và tư vấn qua Facebook Messenger.",
      "Xem các bài đăng về văn hóa và di sản Hà Nội.",
    ],
  },
  {
    id: 3,
    label: "KHẢO SÁT",
    badge: "SURVEY",
    title: "Khảo sát ý kiến khách hàng",
    summary: "Quét mã để đóng góp ý kiến giúp EcomarTech hoàn thiện sản phẩm hơn.",
    destination: "Google Forms Survey",
    defaultUrl: "https://forms.gle/VDng9rM1vVzW6bvSA",
    details: [
      "Ý kiến của bạn rất quan trọng để chúng tôi cải thiện chất lượng.",
      "Chỉ mất chưa đầy 2 phút để hoàn thành khảo sát.",
      "Cảm ơn bạn đã đồng hành cùng hành trình di sản của chúng tôi.",
    ],
  },
];

const getMemberNameClass = (name: string) => {
  const compactNameLength = name.replace(/\s+/g, "").length;

  if (compactNameLength >= 16) {
    return "member-name member-name--xlong";
  }

  if (compactNameLength >= 12) {
    return "member-name member-name--long";
  }

  return "member-name";
};

const PosterPage: React.FC<PosterPageProps> = ({ standalone = false }) => {
  const { t } = useTranslation(["poster", "posterEduSentia"]);

  const [selectedMember, setSelectedMember] = React.useState<TeamMember | null>(null);
  const [selectedInsight, setSelectedInsight] = React.useState<InsightDetail | null>(null);
  const [selectedQr, setSelectedQr] = React.useState<QrItem | null>(null);
  const [teamDisplayMode] = React.useState<TeamDisplayMode>("ytkd-2026");

  const [isMockupPreviewOpen, setIsMockupPreviewOpen] = React.useState(false);
  const [mockupPreviewIndex, setMockupPreviewIndex] = React.useState(0);

  const posterNs = teamDisplayMode === "ytkd-2026" ? "posterEduSentia:" : "poster:";

  const translatedTeamMembers = React.useMemo(
    () => toTranslatedArray<Partial<TeamMember>>(t(`${posterNs}teamMembers`, { returnObjects: true }), []),
    [t, posterNs]
  );

  const localizedTeamMembers = React.useMemo(
    () => {
      const baseMembers = teamDisplayMode === "ytkd-2026" ? eduSentiaTeamMembers : teamMembers;
      return baseMembers.map((member, index) => ({
        ...member,
        ...(translatedTeamMembers[index] || {}),
      }));
    },
    [translatedTeamMembers, teamDisplayMode]
  );

  const localizedProblemItems = React.useMemo(
    () => toTranslatedArray<ProblemItem>(t(`${posterNs}problemItems`, { returnObjects: true }), teamDisplayMode === "ytkd-2026" ? eduSentiaProblemItems : problemItems),
    [t, posterNs, teamDisplayMode]
  );



  const localizedValuePropositionItems = React.useMemo(
    () =>
      toTranslatedArray<ValuePropositionItem>(
        t(`${posterNs}valuePropositionItems`, { returnObjects: true }),
        teamDisplayMode === "ytkd-2026" ? eduSentiaValuePropositionItems : valuePropositionItems
      ),
    [t, posterNs, teamDisplayMode]
  );

  const localizedBusinessModelItems = React.useMemo(
    () =>
      toTranslatedArray<BusinessModelItem>(
        t(`${posterNs}businessModelItems`, { returnObjects: true }),
        teamDisplayMode === "ytkd-2026" ? eduSentiaBusinessModelItems : businessModelItems
      ),
    [t, posterNs, teamDisplayMode]
  );

  const localizedSolutionFeatureItems = React.useMemo(
    () =>
      toTranslatedArray<SolutionFeatureItem>(
        t(`${posterNs}solutionFeatureItems`, { returnObjects: true }),
        teamDisplayMode === "ytkd-2026" ? eduSentiaSolutionFeatureItems : solutionFeatureItems
      ),
    [t, posterNs, teamDisplayMode]
  );

  const translatedQrItems = React.useMemo(
    () => toTranslatedArray<Partial<QrItem>>(t(`${posterNs}.qrItems`, { returnObjects: true }), []),
    [t, posterNs]
  );

  const localizedQrItems = React.useMemo(
    () => {
      const baseQrItems = teamDisplayMode === "ytkd-2026" ? eduSentiaQrItems : qrItems;
      return baseQrItems.map((item, index) => ({
        ...item,
        ...(translatedQrItems[index] || {}),
        defaultUrl: item.defaultUrl,
      }));
    },
    [translatedQrItems, teamDisplayMode]
  );

  const visibleTeamMembers = React.useMemo(() => {
    return localizedTeamMembers;
  }, [localizedTeamMembers]);

  const totalTeamCount = visibleTeamMembers.length;
  const isNineMembers = totalTeamCount === 9;
  const topRowCount = isNineMembers ? 3 : totalTeamCount > 4 ? 3 : Math.ceil(totalTeamCount / 2);
  const middleRowCount = isNineMembers ? 3 : 0;

  const topRowTeamMembers = visibleTeamMembers.slice(0, topRowCount);
  const middleRowTeamMembers = visibleTeamMembers.slice(topRowCount, topRowCount + middleRowCount);
  const bottomRowTeamMembers = visibleTeamMembers.slice(topRowCount + middleRowCount);

  const isTopRowThreeMembers = topRowTeamMembers.length === 3;
  const isTopRowTwoMembers = topRowTeamMembers.length === 2;

  const mockupGalleryEntries = React.useMemo(() => {
    return [
      { path: "./Photo/BoxPuzzle.jpg", url: BOX_PUZZLE_PHOTO },
      { path: "./Photo/Box.jpg", url: BOX_PHOTO },
      { path: "./Photo/Cookie.jpg", url: COOKIE_PHOTO },
      { path: "./Photo/NewPoster4x5.png", url: NEW_POSTER_PHOTO },
    ];
  }, []);

  const mockupDefaultIndex = 0;

  const mockupGalleryImages = React.useMemo(
    () => mockupGalleryEntries.map(({ url }) => url),
    [mockupGalleryEntries]
  );

  const mockupCoverImage = mockupGalleryEntries[mockupDefaultIndex]?.url || defaultMockupImage;

  // Print mode: condense 7 milestones into 5 for poster printing






  React.useEffect(() => {
    if (!selectedQr) {
      return;
    }

    const matchedItem = localizedQrItems.find((item) => item.id === selectedQr.id);
    if (matchedItem) {
      setSelectedQr(matchedItem);
    }
  }, [localizedQrItems, selectedQr]);

  const normalizeQrLink = (rawValue: string) => {
    const trimmedValue = rawValue.trim();

    if (!trimmedValue) {
      return "";
    }

    if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmedValue)) {
      return trimmedValue;
    }

    return `https://${trimmedValue}`;
  };

  const getQrCodeValue = (item: QrItem) => normalizeQrLink(item.defaultUrl) || QR_FALLBACK_VALUE;

  const handleMemberClick = (member: TeamMember) => {
    setSelectedMember(member);
  };

  const handleMemberKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, member: TeamMember) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleMemberClick(member);
    }
  };

  const closeMemberModal = () => {
    setSelectedMember(null);
  };

  const openQrDetail = (item: QrItem) => {
    setSelectedQr(item);
  };

  const closeQrModal = () => {
    setSelectedQr(null);
  };

  const openValueDetail = (item: ValuePropositionItem) => {
    setSelectedInsight({
      sectionLabel: t(`${posterNs}labels.sectionValueProposition`, { defaultValue: "Value Proposition" }),
      title: item.title,
      summary: item.summary,
      details: item.details,
    });
  };

  const openProblemDetail = (item: ProblemItem) => {
    setSelectedInsight({
      sectionLabel: t(`${posterNs}labels.sectionProblem`, { defaultValue: "Problem" }),
      title: item.title,
      summary: item.summary,
      details: item.details,
    });
  };

  const openBusinessDetail = (item: BusinessModelItem) => {
    setSelectedInsight({
      sectionLabel: t(`${posterNs}labels.sectionBusinessModel`, { defaultValue: "Business Model" }),
      title: item.title,
      summary: item.points.join(" • "),
      details: item.details,
    });
  };



  const openSolutionOverviewDetail = () => {
    setMockupPreviewIndex(mockupDefaultIndex);
    setIsMockupPreviewOpen(true);
  };

  const openSolutionFeatureDetail = (item: SolutionFeatureItem) => {
    setSelectedInsight({
      sectionLabel: t(`${posterNs}labels.sectionSolution `, { defaultValue: "Mockup" }),
      title: item.title,
      summary: item.summary,
      details: item.details,
    });
  };

  const closeInsightModal = () => {
    setSelectedInsight(null);
  };



  const handleInsightKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, openDetail: () => void) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDetail();
    }
  };

  const handleQrKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, item: QrItem) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openQrDetail(item);
    }
  };

  return (
    <div className={`poster-page-wrapper${standalone ? " poster-page-wrapper--standalone" : ""}`}>
      {!standalone && (
        <div className="heritage-decor-layer">
          <div className="bronze-drum-rotating"></div>
          <div className="lac-bird-drifting"></div>
          <div className="lotus-floating-1"></div>
          <div className="lotus-floating-2"></div>
        </div>
      )}

      <div className="poster-container-inner">
        {/* Internal Card Decorations */}
        <div className="poster-internal-bg">
          <div className="dot-pattern-overlay"></div>
          <div className="internal-drum">
            <img src={bronzeDrum} alt="" />
          </div>
          <div className="smoke-layer smoke-left">
            <img src={smokeLeft} alt="" />
          </div>
          <div className="smoke-layer smoke-right">
            <img src={smokeRight} alt="" />
          </div>
          <div className="flower-layer flower-1">
            <img src={lotus1} alt="" />
          </div>
          <div className="flower-layer flower-2">
            <img src={lotus2} alt="" />
          </div>
          <div className="flower-layer flower-3">
            <img src={lotus3} alt="" />
          </div>
        </div>


        <header className="poster-header">
          <div className="poster-hero-decor" aria-hidden="true">
            <img src={bronzeDrum} alt="" className="hero-drum hero-drum-1" />
            <img src={bronzeDrum} alt="" className="hero-drum hero-drum-2" />
            <img src={smokeLeft} alt="" className="hero-smoke hero-smoke-1" />
            <img src={lotus1} alt="" className="hero-lotus hero-lotus-1" />
            <img src={lotus2} alt="" className="hero-lotus hero-lotus-2" />
          </div>

          <div className="poster-logos">
            <img src={FTU_LOGO} alt="FTU Logo" className="header-logo-img" />
            <img src={FIIS_LOGO} alt="FIIS Logo" className="header-logo-img" />
            <img src={COOL_LOGO} alt="Cool Logo" className="header-logo-img" />
          </div>
          <div className="poster-tagline">{t(`${posterNs}tagline`, "Thực hiện bởi nhóm EcomarTech" )}</div>
        </header>

        <div className="poster-content-grid">
          {/* PROBLEM */}
          <section className="poster-section problem-section">
            <div className="poster-section-header">
              <h2>{t(`${posterNs}sections.problem`, { defaultValue: "Problem" })}</h2>
            </div>
            <div className="poster-problem-list">
              {localizedProblemItems.map((item, index) => (
                <div
                  key={item.id}
                  className="poster-problem-item poster-problem-item--interactive"
                  role="button"
                  tabIndex={0}
                  aria-label={t(`${posterNs}accessibility.viewProblemDetail`, { title: item.title, defaultValue: `Xem chi tiết vấn đề: ${item.title}` })}
                  onClick={() => openProblemDetail(item)}
                  onKeyDown={(event) => handleInsightKeyDown(event, () => openProblemDetail(item))}
                >
                  <div className="poster-number-icon">{index + 1}</div>
                  <div className="poster-item-text">
                    <b>{item.title}</b>
                    <p>{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* VALUE PROPOSITION */}
          <section className="poster-section value-proposition">
            <div className="poster-section-header">
              <h2>{t(`${posterNs}sections.valueProposition`, { defaultValue: "Value Proposition" })}</h2>
            </div>
            <div className="poster-value-grid">
              {localizedValuePropositionItems.map((item) => (
                <div
                  key={item.id}
                  className="poster-value-card poster-value-card--interactive"
                  role="button"
                  tabIndex={0}
                  aria-label={t(`${posterNs}accessibility.viewValueDetail`, { title: item.title, defaultValue: `Xem chi tiết: ${item.title}` })}
                  onClick={() => openValueDetail(item)}
                  onKeyDown={(event) => handleInsightKeyDown(event, () => openValueDetail(item))}
                >
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* SOLUTION MOCKUP */}
          <section className="poster-section solution-section">
            <div className="poster-section-header">
              <h2>{t(`${posterNs}sections.solution `, { defaultValue: "Mockup" })}</h2>
            </div>
            <div
              className="poster-mockup-placeholder poster-mockup-placeholder--interactive"
              role="button"
              tabIndex={0}
              aria-label={t("poster:accessibility.viewSolutionMockup", { defaultValue: "Xem bộ ảnh mockup giải pháp" })}
              onClick={openSolutionOverviewDetail}
              onKeyDown={(event) => handleInsightKeyDown(event, openSolutionOverviewDetail)}
            >
              <img src={mockupCoverImage} alt="SEN Game Mockup" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div className="ai-generated-badge">✨ AI-generated</div>
            </div>
          </section>

          {/* BUSINESS MODEL */}
          <section className="poster-section business-model">
            <div className="poster-section-header">
              <h2>{t(`${posterNs}sections.businessModeld`, { defaultValue: "Cookie" })}</h2>
            </div>
            <div className="poster-biz-grid">
              {localizedBusinessModelItems.map((item) => (
                <div
                  key={item.id}
                  className="poster-biz-box poster-biz-box--interactive"
                  role="button"
                  tabIndex={0}
                  aria-label={t(`${posterNs}accessibility.viewBusinessDetail`, { title: item.title, defaultValue: `Xem chi tiết mô hình: ${item.title}` })}
                  onClick={() => openBusinessDetail(item)}
                  onKeyDown={(event) => handleInsightKeyDown(event, () => openBusinessDetail(item))}
                >
                  <h4>{item.title}</h4>
                  <div className="biz-card-content-wrapper">
                    {item.image && (
                      <div className="biz-card-image">
                        <img src={item.image} alt={item.title} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="poster-revenue-target">
              {t(`${posterNs}revenueTarget`, { defaultValue: teamDisplayMode === "ytkd-2026" ? "Bánh cookie hình danh lam." : "Hòa vốn năm thứ 3, doanh thu 7 tỷ đồng năm thứ 5." })}
            </div>
          </section>

          {/* SOLUTION FEATURES (REPLACING ROADMAP) */}
          <section className="poster-section roadmap-section">
            <div className="poster-section-header">
              <h2>{t(`${posterNs}sections.keyFeatures`, { defaultValue: "Key Features" })}</h2>
            </div>
            <div className="poster-feature-grid" style={{ marginTop: 10 }}>
              {localizedSolutionFeatureItems.map((item) => (
                <div
                  key={item.id}
                  className="poster-feature-item poster-feature-item--interactive"
                  role="button"
                  tabIndex={0}
                  aria-label={t(`${posterNs}accessibility.viewSolutionDetail`, { title: item.title, defaultValue: `Xem chi tiết giải pháp: ${item.title}` })}
                  onClick={() => openSolutionFeatureDetail(item)}
                  onKeyDown={(event) => handleInsightKeyDown(event, () => openSolutionFeatureDetail(item))}
                >
                  <div className="feature-icon">{item.icon}</div>
                  <div className="feature-content">
                    <h4>{item.title}</h4>
                    <p>{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* TEAM */}
          <section className="poster-section team-section">
            <div className="poster-section-header poster-section-header--team">
              <h2>{t(`${posterNs}sections.team`, { defaultValue: "Team" })}</h2>
            </div>
            <div className="poster-team-grid">
              <div
                className={`poster-team-row poster-team-row--count-${topRowTeamMembers.length}${isTopRowThreeMembers ? " poster-team-row--raise-middle" : ""}${
                  isTopRowTwoMembers ? " poster-team-row--spread-two" : ""
                }`}
              >
                {topRowTeamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="poster-member"
                    role="button"
                    tabIndex={0}
                    aria-label={t(`${posterNs}accessibility.viewTeamMemberDetail`, { name: member.name, defaultValue: `Xem thông tin thành viên ${member.name}` })}
                    onClick={() => handleMemberClick(member)}
                    onKeyDown={(event) => handleMemberKeyDown(event, member)}
                  >
                    <div className="member-avatar-placeholder">
                      {member.avatar ? (
                        <img src={member.avatar} alt={member.name} className="member-avatar-img" />
                      ) : (
                        <span className="member-avatar-initial">{member.name.trim().charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <h6 className={getMemberNameClass(member.name)}>{member.name}</h6>
                  </div>
                ))}
              </div>

              {middleRowTeamMembers.length > 0 && (
                <div className={`poster-team-row poster-team-row--middle poster-team-row--count-${middleRowTeamMembers.length}`}>
                  {middleRowTeamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="poster-member"
                      role="button"
                      tabIndex={0}
                      aria-label={t(`${posterNs}accessibility.viewTeamMemberDetail`, { name: member.name, defaultValue: `Xem thông tin thành viên ${member.name}` })}
                      onClick={() => handleMemberClick(member)}
                      onKeyDown={(event) => handleMemberKeyDown(event, member)}
                    >
                      <div className="member-avatar-placeholder">
                        {member.avatar ? (
                          <img src={member.avatar} alt={member.name} className="member-avatar-img" />
                        ) : (
                          <span className="member-avatar-initial">{member.name.trim().charAt(0).toUpperCase()}</span>
                        )}
                      </div>
                      <h6 className={getMemberNameClass(member.name)}>{member.name}</h6>
                    </div>
                  ))}
                </div>
              )}

              {bottomRowTeamMembers.length > 0 && (
                <div className={`poster-team-row poster-team-row--bottom poster-team-row--count-${bottomRowTeamMembers.length}`}>
                  {bottomRowTeamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="poster-member"
                      role="button"
                      tabIndex={0}
                      aria-label={t(`${posterNs}accessibility.viewTeamMemberDetail`, { name: member.name, defaultValue: `Xem thông tin thành viên ${member.name}` })}
                      onClick={() => handleMemberClick(member)}
                      onKeyDown={(event) => handleMemberKeyDown(event, member)}
                    >
                      <div className="member-avatar-placeholder">
                        {member.avatar ? (
                          <img src={member.avatar} alt={member.name} className="member-avatar-img" />
                        ) : (
                          <span className="member-avatar-initial">{member.name.trim().charAt(0).toUpperCase()}</span>
                        )}
                      </div>
                      <h6 className={getMemberNameClass(member.name)}>{member.name}</h6>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        <footer className="poster-footer">
          <div className="poster-qr-area">
            {/* <div className="qr-group-label">{t("poster:footer.qrGroupLabel ", { defaultValue: "PITCH DECK / DEMO" })}</div> */}

            <div className="qr-grid">
              {localizedQrItems.map((item) => (
                <div
                  key={item.id}
                  className="qr-item qr-item--interactive"
                  role="button"
                  tabIndex={0}
                  aria-label={t(`${posterNs}accessibility.viewQrDetail`, { label: item.label, defaultValue: `Xem chi tiết mã QR ${item.label}` })}
                  onClick={() => openQrDetail(item)}
                  onKeyDown={(event) => handleQrKeyDown(event, item)}
                >
                  <div className="qr-placeholder">
                    <QRCodeSVG
                      value={getQrCodeValue(item)}
                      size={56}
                      level="M"
                      includeMargin={false}
                      bgColor="#ffffff"
                      fgColor="#111111"
                      className="qr-code-svg"
                    />
                  </div>
                  <div className="qr-info">
                    <div className="qr-label">{item.label}</div>
                    <div className="scan-me-badge">{item.badge}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="poster-footer-content">
            <div className="poster-impact-text">
              {t(`${posterNs}footer.impactText`, { defaultValue: teamDisplayMode === "ytkd-2026" ? "Mang một Hà Nội ngọt ngào về nhà!" : "Nơi lịch sử không chỉ được ghi nhớ, mà được sống lại!" })}
            </div>
            {teamDisplayMode === "ytkd-2026" && (
              <div className="poster-footer-contact">
                <p>📍 81 Nguyễn Thái Học, Văn Miếu Quốc Tử Giám, Hà Nội</p>
                <p>📞 096 294 9755 | 📧 coolvietnam123@gmail.com</p>
              </div>
            )}
          </div>
        </footer>

        <div style={{ width: 0, height: 0, overflow: "hidden" }} aria-hidden="true">
          <Image.PreviewGroup
            preview={{
              visible: isMockupPreviewOpen,
              current: mockupPreviewIndex,
              onVisibleChange: (visible) => setIsMockupPreviewOpen(visible),
              onChange: (current) => setMockupPreviewIndex(current),
            }}
          >
            {mockupGalleryImages.map((imageSrc, index) => (
              <Image key={imageSrc} src={imageSrc} alt={`mockup-${index + 1}`} />
            ))}
          </Image.PreviewGroup>
        </div>
      </div>

      <Modal
        title={
          selectedQr
            ? `${t("poster:modal.qrTitlePrefix", { defaultValue: "QR Chi tiết" })} - ${selectedQr.label}`
            : t("poster:modal.qrTitle", { defaultValue: "QR Chi tiết" })
        }
        open={Boolean(selectedQr)}
        onCancel={closeQrModal}
        footer={null}
        centered
        width={720}
      >
        {selectedQr && (
          <div style={{ display: "grid", rowGap: 14 }}>
            <div style={{ display: "grid", justifyItems: "center", rowGap: 12 }}>
              <div
                style={{
                  width: 320,
                  height: 320,
                  border: "2px solid #c5a065",
                  borderRadius: 8,
                  overflow: "hidden",
                  flexShrink: 0,
                  background: "#fff",
                  boxShadow: "2px 2px 0 rgba(197, 160, 101, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <QRCodeSVG
                  value={getQrCodeValue(selectedQr)}
                  size={288}
                  level="M"
                  includeMargin={true}
                  bgColor="#ffffff"
                  fgColor="#111111"
                  className="qr-code-svg"
                />
              </div>
              <div style={{ minWidth: 0, textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#3f1e1e", marginBottom: 6 }}>{selectedQr.title}</div>
                <div style={{ fontSize: 14, color: "#6b4b3b", lineHeight: 1.45 }}>{selectedQr.summary}</div>
                <div style={{ marginTop: 8, fontSize: 13, color: "#4b3a2a" }}>
                  <strong>{t("poster:modal.destinationLabel", { defaultValue: "Đích đến" })}:</strong> {getQrCodeValue(selectedQr)}
                </div>
              </div>
            </div>
            <div style={{ borderTop: "1px solid #f0e0c0", paddingTop: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#8b1d1d", marginBottom: 8 }}>
                {t(`${posterNs}modal.usageTitle`, { defaultValue: "Thông tin sử dụng" })}
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, display: "grid", rowGap: 6, color: "#4b3a2a", fontSize: 14 }}>
                {selectedQr.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        title={
          selectedInsight
            ? `${selectedInsight.sectionLabel} - ${t(`${posterNs}modal.detailTitle`, { defaultValue: "Chi tiết" })}`
            : t(`${posterNs}modal.detailTitle`, { defaultValue: "Chi tiết" })
        }
        open={Boolean(selectedInsight)}
        onCancel={closeInsightModal}
        footer={null}
        centered
        width={620}
      >
        {selectedInsight && (
          <div style={{ display: "grid", rowGap: 12 }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#3f1e1e", marginBottom: 6 }}>{selectedInsight.title}</div>
              {selectedInsight.summary && (
                <div style={{ fontSize: 14, color: "#6b4b3b", lineHeight: 1.45 }}>{selectedInsight.summary}</div>
              )}
            </div>
            <div style={{ borderTop: "1px solid #f0e0c0", paddingTop: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#8b1d1d", marginBottom: 8 }}>
                {t("poster:modal.detailInfoTitle", { defaultValue: "Thông tin chi tiết" })}
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, display: "grid", rowGap: 6, color: "#4b3a2a", fontSize: 14 }}>
                {selectedInsight.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        title={t("poster:modal.memberTitle", { defaultValue: "Thông tin thành viên" })}
        open={Boolean(selectedMember)}
        onCancel={closeMemberModal}
        footer={null}
        centered
        width={560}
      >
        {selectedMember && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
              <div
                style={{
                  width: 136,
                  height: 136,
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "2px solid #c5a065",
                  flexShrink: 0,
                  background: "#f7f1e1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#8b1d1d",
                  fontWeight: 700,
                  fontSize: 42,
                }}
              >
                {selectedMember.avatar ? (
                  <Image
                    src={selectedMember.avatar}
                    alt={selectedMember.name}
                    width={136}
                    height={136}
                    preview={{ mask: t("poster:modal.avatarPreviewMask", { defaultValue: "Xem ảnh lớn" }) }}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                ) : (
                  selectedMember.name.trim().charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#3f1e1e" }}>{selectedMember.name}</div>
                <div style={{ fontSize: 15, color: "#8b1d1d", fontWeight: 600 }}>
                  {selectedMember.role || t("poster:modal.memberFallbackRole", { defaultValue: "Thành viên dự án" })}
                </div>
              </div>
            </div>

            <div style={{ display: "grid", rowGap: 8, fontSize: 14, color: "#4b3a2a" }}>
              <div>
                <strong>{t("poster:modal.contactLabel", { defaultValue: "Liên hệ" })}:</strong> {selectedMember.contact}
              </div>
            </div>
          </div>
        )}
      </Modal>


    </div>
  );
};

export default PosterPage;
