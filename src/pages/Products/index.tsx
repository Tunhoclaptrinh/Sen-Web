import React, { useEffect } from "react";
import { Row, Col, Typography, Button, Breadcrumb, Image } from "antd";
import { AppstoreOutlined, HomeOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchHeritageSites } from "@store/slices/heritageSlice";
import { RootState, AppDispatch } from "@/store";
import FeatureCard from "@/components/common/cards/FeatureCard";
import { ITEM_TYPES } from "@/config/constants";
// import { getImageUrl } from "@/utils/image.helper";
import SeoHead from "@/components/common/SeoHead";
import "./styles.less";

// Real Product Photos
import HERO_COOKIES from "@/assets/images/products/hero_cookies.png";
import MISSION_COOKIE from "@/assets/images/products/cookie_one_pillar.png";
import COOKIE_GIFT_BOXES from "@/assets/images/products/cookie_gift_boxes.png";
import CORP_RED_VELVET from "@/assets/images/products/corp_red_velvet_real_1778443087591.png";
import CORP_SILK_CREAM from "@/assets/images/products/corp_silk_cream_real_1778443105110.png";
import CORP_KRAFT_VINTAGE from "@/assets/images/products/corp_kraft_vintage_real_1778443123781.png";
import CORP_LACQUER_LUXURY from "@/assets/images/products/corp_lacquer_luxury_real_1778443144088.png";
import COOKIE_ONE_PILLAR from "@/assets/images/products/cookie_one_pillar_real_1778443319551.png";
import COOKIE_KHUE_VAN_CAC from "@/assets/images/products/cookie_khue_van_cac_real_1778443340863.png";

const { Title, Paragraph } = Typography;

const ProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { items: sites } = useSelector((state: RootState) => state.heritage);

  useEffect(() => {
    dispatch(fetchHeritageSites({ _limit: 20 }));
    window.scrollTo(0, 0);
  }, [dispatch]);

  const giftSets = [
    { id: 'g1', name: "Set Quà Hà Nội Hoài Niệm", price: "450.000 đ", desc: "Bộ 6 bánh di sản trong hộp thiếc phong cách Vintage", img: COOKIE_GIFT_BOXES },
    { id: 'g2', name: "Set Quà Ký ức Thăng Long", price: "850.000 đ", desc: "Hộp lụa cao cấp kèm bộ trà sen Tây Hồ thượng hạng", img: HERO_COOKIES },
    { id: 'g3', name: "Hộp Bánh Di Sản (Size L)", price: "320.000 đ", desc: "Tuyển tập 12 mẫu bánh thắng cảnh Hà Nội", img: MISSION_COOKIE },
    { id: 'g4', name: "Set Quà Tết Đoàn Viên", price: "1.250.000 đ", desc: "Phiên bản giới hạn với khay sơn mài khảm trai", img: CORP_LACQUER_LUXURY },
  ];

  const corporateGifts = [
    { id: 'c1', name: "Tinh Hoa Thăng Long", desc: "Hộp nhung đỏ cao cấp & Bánh Trống Đồng", img: CORP_RED_VELVET },
    { id: 'c2', name: "Hương Sen Hà Thành", desc: "Lụa tơ tằm & Bánh vị Trà Sen", img: CORP_SILK_CREAM },
    { id: 'c3', name: "Ký ức Phố Cổ", desc: "Hộp giấy Kraft nghệ thuật & Landmark", img: CORP_KRAFT_VINTAGE },
    { id: 'c4', name: "Quà tặng Ngoại Giao", desc: "Sơn mài khảm trai & Bộ Trà Thượng Hạng", img: CORP_LACQUER_LUXURY },
  ];

  return (
    <div className="products-page">
      <SeoHead
        title="Sản phẩm - EcomaTech Heritage"
        description="Bộ sưu tập quà tặng di sản và bánh quy nghệ thuật Hà Nội."
        path="/products"
      />

      {/* Hero Section */}
      <section className="products-hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <Breadcrumb
              className="products-breadcrumb"
              items={[
                { title: <><HomeOutlined /> Trang chủ</>, href: "/" },
                { title: "Sản phẩm" },
              ]}
            />
            <Title level={1} className="hero-title">Bộ sưu tập <span className="highlight">Di sản & Quà tặng</span></Title>
            <Paragraph className="hero-desc">
              Khám phá tinh hoa ẩm thực kết hợp cùng nghệ thuật di sản Việt Nam qua từng chiếc bánh và set quà được chế tác tỉ mỉ.
            </Paragraph>
          </div>
        </div>
      </section>

      {/* 1. Heritage Cookies */}
      <section className="product-section">
        <div className="section-container">
          <div className="section-header">
            <AppstoreOutlined className="section-icon" />
            <Title level={2} className="section-title">Bánh Quy Di Sản</Title>
            <Paragraph className="section-subtitle">
              Tái hiện các danh lam thắng cảnh Thăng Long qua nghệ thuật tạo hình bánh quy.
            </Paragraph>
          </div>

          <Row gutter={[24, 24]}>
            {sites.map((site, index) => {
              const realImages = [
                COOKIE_ONE_PILLAR,
                COOKIE_KHUE_VAN_CAC,
                MISSION_COOKIE,
                HERO_COOKIES
              ];
              const displaySite = { 
                ...site, 
                image: realImages[index] || site.image,
                price: site.ticketPrice ? new Intl.NumberFormat("vi-VN").format(site.ticketPrice) + " đ" : "45.000 đ"
              };
              
              return (
                <Col xs={24} sm={12} md={8} lg={6} key={site.id}>
                  <FeatureCard 
                    data={displaySite} 
                    variant="portrait" 
                    cardType={ITEM_TYPES.HERITAGE}
                    onDetailClick={() => navigate(`/heritage-sites/${site.id}`)}
                  />
                </Col>
              );
            })}
          </Row>
        </div>
      </section>

      {/* 2. Gift Sets */}
      <section className="product-section alternate">
        <div className="section-container">
          <div className="section-header">
            <ShoppingCartOutlined className="section-icon" />
            <Title level={2} className="section-title">Bộ Sưu Tập Quà Tặng</Title>
            <Paragraph className="section-subtitle">
              Sự kết hợp tinh tế giữa bánh di sản và các sản vật văn hóa đặc sắc.
            </Paragraph>
          </div>

          <Row gutter={[24, 24]}>
            {giftSets.map(item => (
              <Col xs={24} sm={12} md={6} key={item.id}>
                <FeatureCard 
                  data={{
                    id: item.id,
                    name: item.name,
                    image: item.img,
                    price: item.price,
                    desc: item.desc,
                    type: 'gift'
                  }} 
                  variant="portrait" 
                  cardType={ITEM_TYPES.HERITAGE}
                />
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* 3. Corporate Gifts */}
      <section className="product-section">
        <div className="section-container">
          <div className="section-header">
            <Title level={2} className="section-title">Giải Pháp Quà Tặng Doanh Nghiệp</Title>
            <Paragraph className="section-subtitle">
              Nâng tầm thương hiệu qua những món quà mang đậm bản sắc văn hóa dân tộc.
            </Paragraph>
          </div>

          <Row gutter={[32, 32]}>
            {corporateGifts.map(pkg => (
              <Col xs={24} sm={12} lg={6} key={pkg.id}>
                <div className="corp-package-card">
                  <div className="card-image">
                    <Image src={pkg.img} alt={pkg.name} preview={false} />
                    <div className="image-overlay" />
                  </div>
                  <div className="card-info">
                    <h3>{pkg.name}</h3>
                    <p>{pkg.desc}</p>
                    <Button type="primary" className="quote-btn">LIÊN HỆ BÁO GIÁ</Button>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="products-footer-cta">
        <Title level={2}>Bạn muốn tìm kiếm một món quà đặc biệt?</Title>
        <Paragraph>Chúng tôi luôn sẵn sàng hỗ trợ bạn cá nhân hóa món quà theo ý muốn.</Paragraph>
        <Button type="primary" size="large" className="main-cta-btn">NHẬN TƯ VẤN NGAY</Button>
      </section>
    </div>
  );
};

export default ProductsPage;
