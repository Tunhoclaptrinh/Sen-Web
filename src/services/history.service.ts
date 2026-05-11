import ReviewableBaseService from "./reviewable.service";
import type {HistoryArticle, HistoryArticleDTO, BaseApiResponse, QueryParams} from "@/types";

/**
 * History Service - Handles Cultural Articles
 */
class HistoryService extends ReviewableBaseService<HistoryArticle, HistoryArticleDTO, HistoryArticleDTO> {
  constructor() {
    super("/history");
  }

  async getAll(_params: QueryParams = {}): Promise<BaseApiResponse<HistoryArticle[]>> {
    return {
      success: true,
      data: [
        {
          id: 1,
          title: "Huyền thoại Hồ Gươm và khát vọng hòa bình",
          thumbnail: "/src/assets/images/products/hero_cookies.png",
          shortDescription: "Câu chuyện về thanh gươm Thuận Thiên và sự tích Rùa Thần trả gươm báu.",
          author: "Ban Biên Tập Sen",
          views: 1250,
          status: "published",
          createdAt: "2024-01-20T08:00:00Z"
        },
        {
          id: 2,
          title: "Kiến trúc độc bản Chùa Một Cột qua các thời kỳ",
          thumbnail: "/src/assets/images/products/cookie_one_pillar.png",
          shortDescription: "Khám phá vẻ đẹp kiến trúc 'đóa sen nở trên mặt nước' độc nhất vô nhị.",
          author: "Nhà nghiên cứu Văn hóa",
          views: 850,
          status: "published",
          createdAt: "2024-01-22T10:00:00Z"
        },
        {
          id: 3,
          title: "Văn Miếu - Biểu tượng trí tuệ nghìn năm",
          thumbnail: "/src/assets/images/products/cookie_gift_boxes.png",
          shortDescription: "Hành trình tìm về cội nguồn của nền giáo dục và khoa bảng Việt Nam.",
          author: "Sử gia Hà Nội",
          views: 2100,
          status: "published",
          createdAt: "2024-01-25T14:30:00Z"
        }
      ] as any,
      pagination: {
        page: 1,
        limit: 10,
        total: 3,
        totalPages: 1
      }
    };
  }

  async getById(id: number | string): Promise<BaseApiResponse<HistoryArticle>> {
    const mocks = [
      {
        id: 1,
        title: "Huyền thoại Hồ Gươm và khát vọng hòa bình",
        thumbnail: "/src/assets/images/products/hero_cookies.png",
        content: "<p>Hồ Gươm không chỉ là một danh thắng đẹp mà còn là biểu tượng thiêng liêng về truyền thống chống giặc ngoại xâm của dân tộc. Truyền thuyết kể rằng, sau khi dẹp tan quân Minh, vua Lê Lợi đã trả lại gươm báu cho Rùa Thần...</p>",
        author: "Ban Biên Tập Sen",
        views: 1250,
        createdAt: "2024-01-20T08:00:00Z"
      },
      {
        id: 2,
        title: "Kiến trúc độc bản Chùa Một Cột qua các thời kỳ",
        thumbnail: "/src/assets/images/products/cookie_one_pillar.png",
        content: "<p>Chùa Một Cột, hay Liên Hoa Đài, được vua Lý Thái Tông cho xây dựng năm 1049. Công trình mang đậm triết lý Phật giáo và khát vọng về sự thanh cao, bền vững của vương triều.</p>",
        author: "Nhà nghiên cứu Văn hóa",
        views: 850,
        createdAt: "2024-01-22T10:00:00Z"
      }
    ];
    return {
      success: true,
      data: mocks.find(m => m.id === Number(id)) as any || mocks[0]
    };
  }

  async getByIds(ids: number[] | string[]): Promise<BaseApiResponse<HistoryArticle[]>> {
    const res = await this.getAll();
    const idList = Array.isArray(ids) ? ids.map(Number) : [Number(ids)];
    return {
      success: true,
      data: res.data.filter(h => idList.includes(h.id))
    };
  }

  async getRelated(_id: number | string, _limit: number = 5): Promise<BaseApiResponse<HistoryArticle[]>> {
    const res = await this.getAll();
    return {
      success: true,
      data: res.data.slice(0, _limit)
    };
  }

  async incrementViews(_id: number | string): Promise<void> {
    return Promise.resolve();
  }

  async getStats(): Promise<any> {
    return { totalArticles: 3, totalViews: 4200 };
  }
}

export default new HistoryService();
