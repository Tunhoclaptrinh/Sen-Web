import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Row, Col, Typography, Button, Modal, Tag, Space, Divider, Image } from "antd";
import { ArrowRightOutlined, ShopOutlined, CloseOutlined, EnvironmentOutlined, GlobalOutlined } from "@ant-design/icons";
import { fetchHeritageSites } from "@store/slices/heritageSlice";
import { fetchArtifacts } from "@store/slices/artifactSlice";
import { RootState, AppDispatch } from "@/store";
import FeatureCard from "@/components/common/cards/FeatureCard";
import { ITEM_TYPES } from "@/config/constants";
import { getImageUrl } from "@/utils/image.helper";
import SeoHead from "@/components/common/SeoHead";
import { buildAbsoluteUrl } from "@/utils/seo.utils";
import { usePrerenderReady } from "@/hooks/usePrerenderReady";
import "./styles.less";
// const brandTitle = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774362654/sen_web/static/src/assets/images/logo2.png";
// const headerLogo = "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774362654/sen_web/static/src/assets/images/logo.png";
import Background from "@/components/Background";
import HERO_COOKIES from "@/assets/images/products/hero_cookies.png";
import QRModal from "@/components/Story/QRModal";
import MISSION_COOKIE from "@/assets/images/products/cookie_one_pillar.png";
import COOKIE_GIFT_BOXES from "@/assets/images/products/cookie_gift_boxes.png";

// Real Product Photos
import DIY_KIT_REAL from "@/assets/images/products/diy_kit_real_photo_1778443070590.png";
import CORP_RED_VELVET from "@/assets/images/products/corp_red_velvet_real_1778443087591.png";
import CORP_SILK_CREAM from "@/assets/images/products/corp_silk_cream_real_1778443105110.png";
import CORP_KRAFT_VINTAGE from "@/assets/images/products/corp_kraft_vintage_real_1778443123781.png";
import CORP_LACQUER_LUXURY from "@/assets/images/products/corp_lacquer_luxury_real_1778443144088.png";
import COOKIE_ONE_PILLAR from "@/assets/images/products/cookie_one_pillar_real_1778443319551.png";
import COOKIE_KHUE_VAN_CAC from "@/assets/images/products/cookie_khue_van_cac_real_1778443340863.png";

const { Title, Paragraph } = Typography;

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { items: sites } = useSelector((state: RootState) => state.heritage);
  const [isSeoReady, setIsSeoReady] = useState(false);
  const [isQRVisible, setIsQRVisible] = useState(false);

  // State for background animation
  const [isShaking, setIsShaking] = useState(false);
  const [selectedSite, setSelectedSite] = useState<any>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [heroPreviewVisible, setHeroPreviewVisible] = useState(false);
  const shakeTimer = useRef<NodeJS.Timeout | null>(null);

  const handleOpenModal = (site: any) => {
    setSelectedSite(site);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  useEffect(() => {
    const handleInteraction = () => {
      setIsShaking(true);
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
      shakeTimer.current = setTimeout(() => {
        setIsShaking(false);
      }, 3000);
    };

    window.addEventListener("scroll", handleInteraction);
    window.addEventListener("mousemove", handleInteraction);

    return () => {
      window.removeEventListener("scroll", handleInteraction);
      window.removeEventListener("mousemove", handleInteraction);
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadInitialData = async () => {
      await Promise.allSettled([
        dispatch(fetchHeritageSites({ _limit: 4, _sort: 'views,rating', _order: 'desc,desc' })),
        dispatch(fetchArtifacts({ _limit: 4, _sort: 'views,rating', _order: 'desc,desc' })),
      ]);

      if (isMounted) {
        setIsSeoReady(true);
      }
    };

    void loadInitialData();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  usePrerenderReady(isSeoReady);

  const homeJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "SEN",
      url: buildAbsoluteUrl("/"),
      logo: "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774362654/sen_web/static/src/assets/images/logo.png",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "SEN",
      url: buildAbsoluteUrl("/"),
      inLanguage: "vi-VN",
    },
  ];

  return (
    <div className="home-page">
      <SeoHead
        title="EcomarTech - Bánh quy di sản & Câu chuyện văn hoá Hà Nội"
        description="Mang ký ức Hà Nội về nhà qua những chiếc bánh quy tạo hình danh lam thắng cảnh."
        path="/"
        image={HERO_COOKIES}
        keywords={[
          "bánh quy hà nội",
          "quà tặng văn hóa",
          "hanoi souvenir",
          "đặc sản hà nội",
          "EcomarTech cookies",
        ]}
        jsonLd={homeJsonLd}
      />

      <Modal
        open={isModalVisible}
        onCancel={handleCloseModal}
        footer={null}
        width={1200}
        closeIcon={<CloseOutlined style={{ fontSize: 20, color: '#8b1d1d' }} />}
        className="heritage-quickview-modal"
        centered
      >
        {selectedSite && (
          <div className="quickview-container">
            <Row gutter={[0, 0]} align="stretch">
              <Col xs={24} md={12}>
                <div className="qv-image-wrapper">
                  <Image src={getImageUrl(selectedSite.image)} alt={selectedSite.name} />
                </div>
              </Col>
              <Col xs={24} md={12}>
                <div className="qv-content">
                  <Tag color="gold" className="qv-tag">{selectedSite.type === 'monument' ? 'Bánh Di Sản' : 'Sản phẩm'}</Tag>
                  <Title level={2} className="qv-title">{selectedSite.name}</Title>
                  <div className="qv-meta">
                    <Space split={<Divider type="vertical" />}>
                      <span><EnvironmentOutlined /> {selectedSite.region}</span>
                      {selectedSite.unescoListed && <span><GlobalOutlined /> Di sản UNESCO</span>}
                    </Space>
                  </div>
                  <Paragraph className="qv-price" style={{ color: '#8b1d1d', fontWeight: 800, fontSize: 24, margin: '16px 0' }}>
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(selectedSite.ticketPrice || 150000)}
                  </Paragraph>
                  <Paragraph className="qv-desc">
                    {selectedSite.description}
                  </Paragraph>
                  <div className="qv-actions">
                    <Button 
                      type="primary" 
                      size="large" 
                      icon={<ShopOutlined />} 
                      className="buy-btn"
                      onClick={() => window.open("https://coolvietnam.myharavan.com/products/bo-suu-tap-banh-cookie-hinh-danh-lam-ha-noi", "_blank")}
                    >
                      MUA NGAY TRÊN HARAVAN
                    </Button>
                    <Button 
                      size="large" 
                      className="detail-btn"
                      onClick={() => {
                        handleCloseModal();
                        navigate(`/heritage-sites/${selectedSite.id}`);
                      }}
                    >
                      XEM CHI TIẾT CÂU CHUYỆN
                    </Button>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        )}
      </Modal>

      {/* 1. Hero Section */}
      <Background 
        className="hero-section" 
        useFullBackground={true}
        showDrum={false} 
        showLeaf={false}
        showLotus={true}
        wrapperStyle={{ minHeight: '100vh', cursor: 'zoom-in' }}
        onClick={() => setHeroPreviewVisible(true)}
      >
        <div className="hero-content" onClick={(e) => e.stopPropagation()} style={{ cursor: 'default' }}>
          <div className="brand-title">
            <h1 className="brand-text-hero">EcomarTech</h1>
          </div>
          <p className="hero-subtitle">{t('home.heroSubtitle')}</p>
          <Button className="cta-button" onClick={() => navigate("/products")}>
            {t('home.exploreNow')}
          </Button>
        </div>
        
        {/* Hidden Image for Hero Preview */}
        <div style={{ display: 'none' }}>
          <Image
            src={HERO_COOKIES}
            preview={{
              visible: heroPreviewVisible,
              onVisibleChange: (value) => setHeroPreviewVisible(value),
            }}
          />
        </div>
      </Background>

      {/* 2. Mission Section (Sứ mệnh của Sen) */}
      <section className="mission-section">
        <div className="mission-bg-container">
          <img src="https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774355964/sen_web/static/public/images/hoatiettrongdong.png" alt="" className={`mission-drum-img ${isShaking ? "shaking" : ""}`} />
        </div>
        <div className="mission-container">
          <div className="mission-image-col">
            <Image
              src={MISSION_COOKIE}
              alt="Hanoi Heritage Cookie"
              className="mission-main-img"
            />
          </div>
          <div className="mission-text-col">
            <span className="sub-header">{t('home.mission.subHeader')}</span>
            <Title level={2} className="header-title">
              {t('home.mission.title')}
            </Title>
            <Paragraph className="mission-desc">
              {t('home.mission.desc1')}
            </Paragraph>
            <Paragraph className="mission-desc">
              {t('home.mission.desc2')}
            </Paragraph>
              <button className="action-btn green-btn" onClick={() => navigate("/poster-4x5")}>
                Về EcomarTech
              </button>
          </div>
        </div>
      </section>

      {/* 2.5 Gap */}
      <div style={{ height: 60 }} />

      {/* 3. Featured Heritage Section (Cookie Collection) */}
      <section className="featured-heritage-section">
        <div className="section-container">
          <Title level={2} className="header-title">
            Bộ sưu tập Bánh Di sản
          </Title>
          <Paragraph className="section-subtitle">
            Mỗi chiếc bánh là một tác phẩm nghệ thuật, mang tâm hồn và câu chuyện của mảnh đất Thăng Long.
          </Paragraph>
          <Row gutter={[24, 24]} justify="center">
            {sites?.slice(0, 4).map((site, index) => {
              const realImages = [
                COOKIE_ONE_PILLAR,
                COOKIE_KHUE_VAN_CAC,
                MISSION_COOKIE,
                HERO_COOKIES
              ];
              const displaySite = { ...site, image: realImages[index] || site.image };
              
              return (
                <Col xs={24} sm={12} md={6} key={site.id}>
                  <div className="feature-card-wrapper">
                    <FeatureCard 
                      data={displaySite} 
                      variant="portrait" 
                      cardType={ITEM_TYPES.HERITAGE} 
                      onDetailClick={() => handleOpenModal(displaySite)}
                    />
                  </div>
                </Col>
              );
            })}
          </Row>
        </div>
      </section>

      {/* 3.1 DIY Icing Kit Section */}
      <section className="product-feature-section diy-kit">
        <div className="product-feature-container">
          <div className="feature-text-col">
            <span className="sub-header">Sáng tạo cùng Di sản</span>
            <Title level={2} className="header-title">Bộ Kit DIY Icing - Tự tay vẽ nên Ký ức</Title>
            <Paragraph className="feature-desc">
              Trở thành "nghệ nhân" tí hon khi tự tay trang trí những chiếc bánh quy danh lam thắng cảnh với bộ màu Icing rực rỡ. Một trải nghiệm văn hóa thú vị dành cho cả gia đình.
            </Paragraph>
            <Button className="action-btn" onClick={() => window.open("https://coolvietnam.myharavan.com", "_blank")}>
              KHÁM PHÁ BỘ KIT
            </Button>
          </div>
          <div className="feature-image-col">
            <Image src={DIY_KIT_REAL} alt="DIY Icing Kit" className="feature-img" />
          </div>
        </div>
      </section>

      {/* 3.2 Signature Gift Collection (Grid Style) */}
      <section className="featured-heritage-section gift-sets">
        <div className="section-container">
          <span className="sub-header">Tinh Hoa Quà Việt</span>
          <Title level={2} className="header-title">Bộ sưu tập Quà tặng Tinh hoa</Title>
          <Paragraph className="section-subtitle">
            Sự kết hợp hoàn hảo giữa hương vị truyền thống và thiết kế bao bì nghệ thuật, sang trọng.
          </Paragraph>
          
          <Row gutter={[24, 24]} justify="center">
            {[
              { id: 'g1', name: "Set Quà Hà Nội Hoài Niệm", price: "450.000 đ", desc: "Bộ 6 bánh di sản trong hộp thiếc phong cách Vintage", img: COOKIE_GIFT_BOXES },
              { id: 'g2', name: "Set Quà Ký ức Thăng Long", price: "850.000 đ", desc: "Hộp lụa cao cấp kèm bộ trà sen Tây Hồ thượng hạng", img: HERO_COOKIES },
              { id: 'g3', name: "Hộp Bánh Di Sản (Size L)", price: "320.000 đ", desc: "Tuyển tập 12 mẫu bánh thắng cảnh Hà Nội", img: MISSION_COOKIE },
              { id: 'g4', name: "Set Quà Tết Đoàn Viên", price: "1.250.000 đ", desc: "Phiên bản giới hạn với khay sơn mài khảm trai", img: CORP_LACQUER_LUXURY },
            ].map(item => (
              <Col xs={24} sm={12} md={6} key={item.id}>
                <div className="feature-card-wrapper">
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
                    onDetailClick={() => handleOpenModal({
                      id: item.id,
                      name: item.name,
                      image: item.img,
                      price: item.price,
                      desc: item.desc,
                      type: 'gift'
                    })}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* 3.3 Corporate Gifts Section (Grid Style) */}
      <section className="corporate-gifts-section">
        <div className="section-container">
          <div className="section-header">
            <span className="sub-header">Giải pháp Quà tặng Văn hóa</span>
            <Title level={2} className="header-title">Quà tặng Doanh nghiệp - Gửi gắm Tinh hoa</Title>
            <Paragraph className="section-subtitle">
              Giải pháp quà tặng ngoại giao và đối tác đẳng cấp, mang đậm dấu ấn văn hóa Hà Nội.
            </Paragraph>
          </div>
          
          <Row gutter={[32, 32]} className="corporate-grid">
            {[
              { id: 1, name: "Tinh Hoa Thăng Long", desc: "Hộp nhung đỏ cao cấp & Bánh Trống Đồng", img: CORP_RED_VELVET },
              { id: 2, name: "Hương Sen Hà Thành", desc: "Lụa tơ tằm & Bánh vị Trà Sen", img: CORP_SILK_CREAM },
              { id: 3, name: "Ký ức Phố Cổ", desc: "Hộp giấy Kraft nghệ thuật & Landmark", img: CORP_KRAFT_VINTAGE },
              { id: 4, name: "Quà tặng Ngoại Giao", desc: "Sơn mài khảm trai & Bộ Trà Thượng Hạng", img: CORP_LACQUER_LUXURY },
            ].map(pkg => (
              <Col xs={24} sm={12} lg={6} key={pkg.id}>
                <div className="corp-package-card">
                  <div className="card-image" onClick={() => handleOpenModal({ ...pkg, image: pkg.img, price: "Liên hệ" })}>
                    <Image src={pkg.img} alt={pkg.name} preview={false} />
                  </div>
                  <div className="card-info">
                    <h3>{pkg.name}</h3>
                    <p>{pkg.desc}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>

          <div style={{ textAlign: 'center', marginTop: 60 }}>
            <Button className="action-btn" size="large" onClick={() => window.open("https://coolvietnam.myharavan.com", "_blank")}>
              LIÊN HỆ TƯ VẤN QUÀ TẶNG
            </Button>
          </div>
        </div>
      </section>


      {/* 5. Experience Section (Game as Storytelling) */}
      <section className="game-section">
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 60px" }}>
          <div className="section-header" style={{ textAlign: "center", marginBottom: 60 }}>
            <Title level={2} className="header-title">
              Trải nghiệm <span style={{ color: "var(--primary-color)" }}>Câu chuyện Di sản</span>
            </Title>
            <Paragraph className="section-subtitle">
              Mỗi chiếc bánh không chỉ là hương vị, mà là một hành trình tương tác ngược dòng thời gian.
            </Paragraph>
          </div>

          <Row gutter={[48, 0]} align="stretch" className="game-container">
            <Col xs={24} lg={14}>
              <div className="game-image-wrapper">
                <Image src="https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774355929/sen_web/static/public/images/MapGame.jpg" alt="Interactive Journey" />
                <div className="image-overlay-glow" />
              </div>
            </Col>

            <Col xs={24} lg={10}>
              <div className="game-info-card">
                <div className="card-icon-header">
                  {/* <img src={headerLogo} alt="Sen Logo" style={{ height: 48, marginBottom: 20 }} /> */}
                </div>
                <h3 className="card-title">Hành trình Bánh Quy Danh Lam</h3>

                <div className="card-description-box">
                  <Paragraph className="card-desc">
                    Sử dụng công nghệ tương tác để khám phá kiến trúc Khuê Văn Các, Tháp Rùa hay Chùa Một Cột ngay trên tay bạn.
                  </Paragraph>
                  <Paragraph className="card-desc">
                    Quét mã QR trên hộp bánh để mở ra những chương hồi lịch sử sống động và tham gia vào những thử thách văn hóa thú vị.
                  </Paragraph>
                </div>

                <Button
                  className="experience-btn"
                  size="large"
                  icon={<ArrowRightOutlined />}
                  onClick={() => navigate("/game/chapters")}
                >
                  BẮT ĐẦU HÀNH TRÌNH
                </Button>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* 5. Bottom CTA Layout */}
      <section className="bottom-cta-section">
        <img src="https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774355964/sen_web/static/public/images/hoatiettrongdong.png" alt="drum" className={`bg-drum-bottom ${isShaking ? "shaking" : ""}`} />
        <div className="section-container">
          <div className="bg-circle-images">
            {/* Using dummy images or reusing specific heritage/artifact images for the circle collage */}
            {sites?.[0] && (
              <>
                <div className="circle-img-wrapper side">
                  <Image src={COOKIE_GIFT_BOXES} alt="Gift Box" />
                </div>
                <div className="circle-img-wrapper center">
                  <Image src={HERO_COOKIES} alt="Heritage Cookie" />
                </div>
                <div className="circle-img-wrapper side">
                  <Image src={MISSION_COOKIE} alt="One Pillar Cookie" />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="cta-content">
          <Title level={2} className="header-title">
            {t('home.cta.ready')}
          </Title>
          <Paragraph className="cta-desc">{t('home.cta.desc')}</Paragraph>
          <button className="main-cta-btn" onClick={() => navigate("/auth/register")}>
            {t('home.cta.btn')}
          </button>
        </div>
      </section>

      {/* Floating QR AR Story Test Button */}
      <Button 
        type="primary" 
        shape="round" 
        size="large" 
        onClick={() => setIsQRVisible(true)} 
        style={{ position: 'fixed', bottom: 30, right: 30, zIndex: 9999, boxShadow: '0 4px 12px rgba(0,0,0,0.3)', background: '#15803d', borderColor: '#15803d' }} 
      >
        Trải nghiệm Hộp quà 3D
      </Button>

      <QRModal visible={isQRVisible} onClose={() => setIsQRVisible(false)} />
    </div>
  );
};

export default Home;
