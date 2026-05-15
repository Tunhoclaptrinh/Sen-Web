import type {
  Artifact,
  BaseApiResponse,
} from '@/types';

const MOCK_ARTIFACTS = [
  {
    id: 1,
    name: "Sự tích Hồ Gươm",
    image: "/src/assets/images/products/hero_cookies.png",
    type: "STORY",
    currentLocation: "Hoàn Kiếm",
    dynasty: "Hậu Lê",
    description: "Câu chuyện về vua Lê Lợi trả gươm báu cho Rùa Thần sau khi dẹp loạn quân Minh, biểu tượng cho khát vọng hòa bình. Một câu chuyện bất hủ đi cùng năm tháng.",
    shortDescription: "Gươm báu trả lại hồ xanh, ngàn năm còn đó bóng hình Rùa Thần.",
    historicalContext: "Thế kỷ XV, đất nước bị giặc Minh đô hộ. Lê Lợi phất cờ khởi nghĩa Lam Sơn...",
    culturalSignificance: "Hồ Gươm không chỉ là cảnh đẹp mà còn là linh hồn của thủ đô Hà Nội.",
    images: ["/src/assets/images/products/hero_cookies.png", "/src/assets/images/products/cookie_gift_boxes.png"]
  },
  {
    id: 2,
    name: "Kiến trúc Chùa Một Cột",
    image: "/src/assets/images/products/cookie_one_pillar.png",
    type: "STORY",
    currentLocation: "Ba Đình",
    dynasty: "Nhà Lý",
    description: "Công trình kiến trúc độc đáo tái hiện hình ảnh bông sen nở giữa hồ, mang đậm triết lý nhân sinh và sự thanh cao thoát tục.",
    shortDescription: "Đóa sen nghìn tuổi giữa lòng Hà Nội.",
    historicalContext: "Vua Lý Thái Tông nằm mộng thấy Phật Bà Quan Âm dắt tay lên tòa sen...",
    culturalSignificance: "Biểu tượng tâm linh và kiến trúc độc nhất vô nhị của Việt Nam.",
    images: ["/src/assets/images/products/cookie_one_pillar.png", "/src/assets/images/products/cookie_gift_boxes.png"]
  },
  {
    id: 3,
    name: "Văn Miếu Quốc Tử Giám",
    image: "/src/assets/images/products/cookie_gift_boxes.png",
    type: "STORY",
    currentLocation: "Đống Đa",
    dynasty: "Nhà Lý",
    description: "Biểu tượng của truyền thống hiếu học và trọng dụng nhân tài của dân tộc Việt Nam qua hàng thế kỷ. Nơi hội tụ của các bậc hiền tài."
  },
  {
    id: 4,
    name: "Gốm sứ Bát Tràng",
    image: "/src/assets/images/products/hero_cookies.png",
    type: "STORY",
    currentLocation: "Gia Lâm",
    dynasty: "Nhà Trần",
    description: "Làng nghề truyền thống với những sản phẩm tinh xảo, kể lại câu chuyện về bàn tay khéo léo và khối óc sáng tạo của nghệ nhân Việt."
  }
] as any[];

class ArtifactService {
  async getAll(_params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return {
      success: true,
      data: MOCK_ARTIFACTS,
      message: "Success",
      pagination: {
        page: 1, limit: 10, total: MOCK_ARTIFACTS.length, totalPages: 1
      }
    };
  }

  async getByIds(_ids: number[] | string[]): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getById(id: number | string): Promise<BaseApiResponse<Artifact>> {
    const item = MOCK_ARTIFACTS.find(a => a.id === Number(id)) || MOCK_ARTIFACTS[0];
    return { success: true, data: item, message: "Success" };
  }

  async search(_query: string, _filters: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getRelated(_id: number | string, _params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getByCategory(_categoryId: number, _params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getByPeriod(_period: string, _params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getByType(_type: string, _params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getByCondition(_condition: string, _params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getFeatured(_limit: number = 10): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getTrending(_limit: number = 10): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async searchWithFilters(_query: string, _filters: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getByHeritageSite(_heritageId: number | string, _params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getOnDisplay(_params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getByMaterial(_material: string, _params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async getByYearRange(_minYear: number, _maxYear: number, _params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async incrementViews(_id: number | string): Promise<void> {}

  async getImages(id: number | string): Promise<BaseApiResponse<string[]>> {
    const item = MOCK_ARTIFACTS.find(a => a.id === Number(id)) || MOCK_ARTIFACTS[0];
    return { success: true, data: item.images || [] };
  }

  async updateImages(_id: number | string, _images: string[]): Promise<BaseApiResponse<Artifact>> {
    return this.getById(_id);
  }

  async getByCreator(_creator: string, _params: any = {}): Promise<BaseApiResponse<Artifact[]>> {
    return this.getAll();
  }

  async create(_data: any): Promise<BaseApiResponse<Artifact>> {
    return { success: true, data: { ...MOCK_ARTIFACTS[0], ..._data }, message: "Created" };
  }

  async update(_id: number | string, _data: any): Promise<BaseApiResponse<Artifact>> {
    return { success: true, data: { ...MOCK_ARTIFACTS[0], id: Number(_id), ..._data }, message: "Updated" };
  }

  async delete(_id: number | string): Promise<BaseApiResponse<void>> {
    return { success: true, data: undefined, message: "Deleted" };
  }
}

export default new ArtifactService();