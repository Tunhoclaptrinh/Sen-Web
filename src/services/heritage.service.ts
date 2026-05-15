import type {
  HeritageSite,
  BaseApiResponse,
} from "@/types";

const MOCK_HERITAGE_SITES = [
  {
    id: 1,
    name: "Bánh Quy Khuê Văn Các",
    image: "/src/assets/images/products/cookie_one_pillar.png",
    type: "MONUMENT",
    rating: 4.9,
    totalReviews: 128,
    region: "Văn Miếu",
    unescoListed: true,
    description: "Mẫu bánh quy biểu tượng cho trí tuệ và truyền thống hiếu học của dân tộc. Từng đường nét kiến trúc của Khuê Văn Các được tái hiện tỉ mỉ trên lớp vỏ bánh giòn tan, thơm mùi bơ Pháp.",
    shortDescription: "Biểu tượng trí tuệ Hà Thành giòn tan vị bơ.",
    ticketPrice: 150000,
    address: "Văn Miếu - Quốc Tử Giám, Đống Đa, Hà Nội",
    images: ["/src/assets/images/products/cookie_one_pillar.png", "/src/assets/images/products/cookie_gift_boxes.png"],
    historicalContext: "Khuê Văn Các được xây dựng năm 1805 dưới thời vua Gia Long, là nơi hội tụ tinh hoa đạo học.",
    culturalSignificance: "Ngày nay, hình ảnh này đại diện cho sự hiếu học và khát vọng vươn tới tầm cao tri thức."
  },
  {
    id: 2,
    name: "Bánh Quy Tháp Rùa",
    image: "/src/assets/images/products/hero_cookies.png",
    type: "TEMPLE",
    rating: 4.8,
    totalReviews: 95,
    region: "Hoàn Kiếm",
    description: "Vị bơ béo ngậy kết hợp cùng hình ảnh Tháp Rùa cổ kính giữa lòng Hà Nội. Sản phẩm là sự kết hợp hoàn hảo giữa ẩm thực hiện đại và biểu tượng văn hóa ngàn năm.",
    shortDescription: "Tâm điểm văn hóa Thăng Long trong từng thớ bánh.",
    ticketPrice: 150000,
    address: "Hồ Hoàn Kiếm, Hà Nội",
    images: ["/src/assets/images/products/hero_cookies.png", "/src/assets/images/products/cookie_gift_boxes.png"],
    historicalContext: "Tháp Rùa đứng sừng sững giữa hồ Gươm, gắn liền với huyền tích Lê Lợi trả gươm báu.",
    culturalSignificance: "Biểu tượng của lòng yêu nước và khát vọng hòa bình của dân tộc Việt Nam."
  },
  {
    id: 3,
    name: "Bánh Quy Chùa Một Cột",
    image: "/src/assets/images/products/cookie_gift_boxes.png",
    type: "TEMPLE",
    rating: 5.0,
    totalReviews: 210,
    region: "Ba Đình",
    description: "Đóa sen nở trên mặt nước được tái hiện tinh xảo trên từng miếng bánh quy. Hương vị thanh tao, ngọt dịu như chính tâm hồn người Tràng An.",
    ticketPrice: 180000,
    address: "Chùa Một Cột, Ba Đình, Hà Nội"
  },
  {
    id: 4,
    name: "Bánh Quy Hoàng Thành",
    image: "/src/assets/images/products/cookie_one_pillar.png",
    type: "HISTORIC_BUILDING",
    rating: 4.7,
    totalReviews: 64,
    region: "Hoàng Diệu",
    description: "Mang hương vị Cốm Hà Nội đặc trưng, gói gọn tinh hoa nghìn năm văn hiến. Mỗi hộp bánh là một chuyến hành trình về với cội nguồn lịch sử.",
    ticketPrice: 165000,
    address: "Hoàng Thành Thăng Long, Hà Nội"
  }
] as any[];

class HeritageService {
  async getAll(_params: any = {}): Promise<BaseApiResponse<HeritageSite[]>> {
    return {
      success: true,
      data: MOCK_HERITAGE_SITES,
      message: "Success",
      pagination: {
        page: 1, limit: 10, total: MOCK_HERITAGE_SITES.length, totalPages: 1
      }
    };
  }

  async getById(id: number | string): Promise<BaseApiResponse<HeritageSite>> {
    const item = MOCK_HERITAGE_SITES.find(s => s.id === Number(id)) || MOCK_HERITAGE_SITES[0];
    return {
      success: true,
      data: item,
      message: "Success"
    };
  }

  async getByIds(ids: (number | string)[]): Promise<BaseApiResponse<HeritageSite[]>> {
    const idSet = new Set(ids.map(id => Number(id)));
    const data = MOCK_HERITAGE_SITES.filter(site => idSet.has(site.id));
    return {
      success: true,
      data,
      message: "Success",
      pagination: { page: 1, limit: data.length, total: data.length, totalPages: 1 },
    };
  }

  async search(_query: string, _filters: any = {}): Promise<BaseApiResponse<HeritageSite[]>> {
    return this.getAll();
  }

  async getNearby(_lat: number, _lng: number, _rad: number = 10, _params: any = {}): Promise<BaseApiResponse<any[]>> {
    return { success: true, data: MOCK_HERITAGE_SITES, message: "Success" };
  }

  async getArtifacts(_id: number | string, _params: any = {}): Promise<BaseApiResponse<any[]>> {
    return { success: true, data: [], message: "Success" };
  }

  async getTimeline(_id: number | string): Promise<BaseApiResponse<any[]>> {
    return { success: true, data: [], message: "Success" };
  }

  async getByRegion(_region: string, _params: any = {}): Promise<BaseApiResponse<HeritageSite[]>> {
    return this.getAll();
  }

  async getByType(_type: string, _params: any = {}): Promise<BaseApiResponse<HeritageSite[]>> {
    return this.getAll();
  }

  async getUNESCO(_params: any = {}): Promise<BaseApiResponse<HeritageSite[]>> {
    return this.getAll();
  }

  async getFeatured(_limit: number = 10): Promise<BaseApiResponse<HeritageSite[]>> {
    return this.getAll();
  }

  async getPopular(_limit: number = 10): Promise<BaseApiResponse<HeritageSite[]>> {
    return this.getAll();
  }

  async getRelated(_id: number | string, _limit: number = 6): Promise<BaseApiResponse<HeritageSite[]>> {
    return this.getAll();
  }

  async incrementViews(_id: number | string): Promise<void> {}

  async getStats(): Promise<BaseApiResponse<any>> {
    return {
      success: true,
      data: { total: MOCK_HERITAGE_SITES.length, unesco: 1, region: { north: 4, center: 0, south: 0 } }
    };
  }

  async getLocations(): Promise<BaseApiResponse<any[]>> {
    return { success: true, data: MOCK_HERITAGE_SITES };
  }

  async create(_payload: any): Promise<BaseApiResponse<HeritageSite>> {
    return this.getById(1);
  }

  async update(_id: number | string, _payload: any): Promise<BaseApiResponse<HeritageSite>> {
    return this.getById(_id);
  }
}

export default new HeritageService();

