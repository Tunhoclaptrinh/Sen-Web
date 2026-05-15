import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Spin, message, Row, Col, Typography, Empty, Button, Divider, Tag, Tabs, Timeline, Dropdown } from "antd";
import { useTranslation } from "react-i18next";
import {
  EnvironmentOutlined,
  HeartOutlined,
  HeartFilled,
  CalendarOutlined,
  StarFilled,
  UserOutlined,
  CommentOutlined,
  ShareAltOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  BankOutlined,
  GlobalOutlined,
  SafetyCertificateFilled,
  CameraOutlined,
  RocketOutlined,
  ShopOutlined,
  ReadOutlined,
  HistoryOutlined,
  FolderAddOutlined,
  CrownFilled,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  MoreOutlined,
  CompassOutlined,
  GoogleOutlined,
} from "@ant-design/icons";
import { Image } from "antd";
import dayjs from "dayjs";
import { fetchHeritageSiteById } from "@store/slices/heritageSlice";
import favoriteService from "@/services/favorite.service";
import heritageService from "@/services/heritage.service";
import artifactService from "@/services/artifact.service";
import historyService from "@/services/history.service";
import gameService from "@/services/game.service";
import { RootState, AppDispatch } from "@/store";
import ArticleCard from "@/components/common/cards/ArticleCard";
import type { HeritageSite, TimelineEvent, Artifact, HistoryArticle } from "@/types";
import { getImageUrl, resolveImage } from "@/utils/image.helper";
import AddToCollectionModal from "@/components/common/AddToCollectionModal";
import SeoHead from "@/components/common/SeoHead";
import { useViewTracker } from "@/hooks/useViewTracker";
import { usePrerenderReady } from "@/hooks/usePrerenderReady";
import { ITEM_TYPES } from "@/config/constants";
import ReviewSection from "@/components/common/Review/ReviewSection";
import EmbeddedGameZone from "@/components/Game/EmbeddedGameZone";
import { trackViewProduct } from "@/utils/analytics";
import { buildAbsoluteUrl, toMetaDescription } from "@/utils/seo.utils";
import { injectContextualLinks } from "@/utils/seo.linker";
import env from "@/config/env.config";
import "./styles.less";

const { Title } = Typography;

const HeritageDetailPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { currentItem: site, loading, error } = useSelector((state: RootState) => state.heritage);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth); // Get auth state

  const [isFavorite, setIsFavorite] = useState(false);
  const [relatedSites, setRelatedSites] = useState<HeritageSite[]>([]);
  const [siteArtifacts, setSiteArtifacts] = useState<Artifact[]>([]);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([]);
  const [relatedHistoryArr, setRelatedHistoryArr] = useState<HistoryArticle[]>([]);
  const [discoveryLevels, setDiscoveryLevels] = useState<any[]>([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [showGame, setShowGame] = useState(false);
  const [selectedLevelId, setSelectedLevelId] = useState<number | null>(null);
  const trackedProductIdRef = useRef<string | null>(null);
  // const [scrollY, setScrollY] = useState(0);
  const [showFloatingBar, setShowFloatingBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // setScrollY(window.scrollY);
      if (window.scrollY > 500) {
        setShowFloatingBar(true);
      } else {
        setShowFloatingBar(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track view
  useViewTracker(ITEM_TYPES.HERITAGE, id);

  useEffect(() => {
    if (id) {
      dispatch(fetchHeritageSiteById(id));
      window.scrollTo(0, 0);
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (site && site.id) {
      fetchRelatedData(site);
      if (isAuthenticated) {
        checkFavoriteStatus(site.id);
      }
    }

    // Make all images in article content clickable for preview
    const handleImageClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'IMG' && target.closest('.article-body-content')) {
        // const src = (target as HTMLImageElement).src;
        // Find if this image is in our existing gallery or show it individually
        setPreviewVisible(true);
      }
    };

    document.addEventListener('click', handleImageClick);
    return () => document.removeEventListener('click', handleImageClick);
  }, [site, isAuthenticated]);

  useEffect(() => {
    if (!site?.id) return;

    const normalizedId = String(site.id);
    if (trackedProductIdRef.current === normalizedId) return;

    trackedProductIdRef.current = normalizedId;
    trackViewProduct({
      itemId: normalizedId,
      itemName: site.name,
      itemType: "heritage",
      sourceScreen: "HeritageDetailPage",
    });
  }, [site?.id, site?.name]);

  const checkFavoriteStatus = async (siteId: number) => {
    try {
      const res = await favoriteService.check("heritageSite", siteId) as any;
      if (res.success && res.data) {
        setIsFavorite(res.data.isFavorited || res.data === true);
      }
    } catch (error) {
      console.error("Failed to check favorite status", error);
    }
  };

  const fetchRelatedData = async (currentItem: HeritageSite) => {
    try {
      const currentId = currentItem.id.toString();

      // 1. Fetch related sites (prioritize explicit links)
      const relSiteIds = currentItem.relatedHeritageIds || [];
      let relatedSitesData: HeritageSite[] = [];

      if (relSiteIds.length > 0) {
        const resRel = await heritageService.getAll({
          ids: relSiteIds.join(","),
        });
        if (resRel.data) relatedSitesData = resRel.data;
      }

      // If we don't have enough, fill with high-quality mock landmarks
      if (relatedSitesData.length < 3) {
        const mockLandmarks: HeritageSite[] = [
          {
            id: 101,
            name: "Chùa Bái Đính",
            region: "Bắc",
            type: "historical",
            image: "https://images.unsplash.com/photo-1596701062351-8c2c14d1fcd1?w=800",
            shortDescription: "Chùa Bái Đính thuộc quần thể danh thắng Tràng An (Ninh Bình), là một trong những quần thể chùa lớn nhất Việt Nam.",
            address: "Gia Viễn, Ninh Bình",
            createdAt: "2026-03-02T00:00:00Z",
            authorName: "Admin Sen",
            commentCount: 0,
            views: 1250,
            rating: 4.8
          } as any,
          {
            id: 102,
            name: "Đền Hùng",
            region: "Bắc",
            type: "historical",
            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800",
            shortDescription: "Đền Hùng là quần thể di tích lịch sử, văn hóa tọa lạc trên núi Nghĩa Lĩnh, tỉnh Phú Thọ, thờ các Vua Hùng Vương.",
            address: "Hy Cương, Việt Trì, Phú Thọ",
            createdAt: "2026-03-02T00:00:00Z",
            authorName: "Admin Sen",
            commentCount: 0,
            views: 980,
            rating: 4.9
          } as any,
          {
            id: 103,
            name: "Làng cổ Đường Lâm",
            region: "Bắc",
            type: "historical",
            image: "https://images.unsplash.com/photo-1621252179027-94459d278660?w=800",
            shortDescription: "Làng cổ Đường Lâm thuộc thị xã Sơn Tây, Hà Nội, được xem là một trong những ngôi làng cổ tiêu biểu còn bảo tồn nguyên vẹn cấu trúc làng Việt cổ.",
            address: "Sơn Tây, Hà Nội",
            createdAt: "2026-03-01T00:00:00Z",
            authorName: "Admin Sen",
            commentCount: 0,
            views: 1560,
            rating: 4.7
          } as any
        ];
        
        relatedSitesData = [...relatedSitesData, ...mockLandmarks].slice(0, 3);
      }
      setRelatedSites(relatedSitesData);

      // 2. Fetch artifacts (from backlink AND relatedArtifactIds)
      const resBackArtifacts = await heritageService.getArtifacts(currentId);
      const relArtIds = currentItem.relatedArtifactIds || [];

      const allArtifacts = resBackArtifacts.data || [];
      if (relArtIds.length > 0) {
        const resRelArt = await artifactService.getAll({
          ids: relArtIds.join(","),
        });
        if (resRelArt.data) {
          const existingIds = new Set(allArtifacts.map((a) => a.id));
          resRelArt.data.forEach((a) => {
            if (!existingIds.has(a.id)) allArtifacts.push(a);
          });
        }
      }
      setSiteArtifacts(allArtifacts);

      // 3. Fetch History (prioritize explicit links + fill up to 3)
      const relHistIds = currentItem.relatedHistoryIds || [];
      const relatedHistoryData: HistoryArticle[] = [];
      if (relHistIds.length > 0) {
        const resHist = await historyService.getByIds(relHistIds);
        if (resHist.data) relatedHistoryData.push(...resHist.data);
      }

      if (relatedHistoryData.length < 3) {
        const resRelated = await historyService.getRelated(currentId, 6);
        if (resRelated.data) {
          const existingIds = new Set(relatedHistoryData.map((h) => h.id));
          resRelated.data.forEach((h: any) => {
            if (!existingIds.has(h.id) && relatedHistoryData.length < 3) {
              relatedHistoryData.push(h);
            }
          });
        }
      }
      setRelatedHistoryArr(relatedHistoryData);

      // 4. Fetch Timeline
      const resTimeline = await heritageService.getTimeline(currentId);
      if (resTimeline.success && resTimeline.data) setTimelineEvents(resTimeline.data);

      // 5. Fetch Related Levels (Game) - Prefer auto-populated data
      if (currentItem.relatedLevels && currentItem.relatedLevels.length > 0) {
        setDiscoveryLevels(currentItem.relatedLevels);
      } else {
        try {
          const resLevels = await gameService.getAll({
            relatedHeritageIds: currentId,
            limit: 4,
          });
          if (resLevels.success && resLevels.data) setDiscoveryLevels(resLevels.data);
        } catch (err) {
          console.error("Failed to query related levels", err);
        }
      }
    } catch (e) {
      console.error("Failed to fetch related data", e);
    }
  };

  useEffect(() => {
    if (error) {
      message.error(error);
      navigate("/heritage-sites");
    }
  }, [error, navigate]);

  usePrerenderReady(!loading);

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      message.warning(t('common.reviews.loginRequired'));
      return;
    }
    if (!id) return;
    try {
      if (isFavorite) {
        await favoriteService.remove("heritageSite", Number(id));
        setIsFavorite(false);
        message.success(t('common.actions.favorited')); // Reusing for success message context
      } else {
        await favoriteService.add("heritageSite", Number(id));
        setIsFavorite(true);
        message.success(t('common.actions.favorite'));
      }
    } catch (error) {
      message.error(t('error.failed')); // Assuming error.failed exists or using a generic one
    }
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard
      .writeText(url)
      .then(() => {
        message.success("Đã sao chép liên kết vào bộ nhớ tạm!");
      })
      .catch(() => {
        message.error("Không thể sao chép liên kết");
      });
  };

  const handleStartGame = (levelId?: number) => {
    if (levelId) {
      setSelectedLevelId(levelId);
    } else {
      // Demo fallback: use level 1 or 2 based on site ID
      const demoId = site && site.id ? (Number(site.id) % 2 === 0 ? 1 : 2) : 1;
      setSelectedLevelId(demoId);
    }
    setShowGame(true);
  };

  if (loading)
    return (
      <>
        <SeoHead
          title={t("heritage.browse.heroTitle")}
          description={t("heritage.browse.heroSubtitle")}
          path={id ? `/heritage-sites/${id}` : "/heritage-sites"}
          image="https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774355946/sen_web/static/public/images/Zero_home.jpg"
        />
        <div className="loading-container">
          <Spin size="large" tip={t('common.loading')} />
        </div>
      </>
    );
  if (!site)
    return (
      <>
        <SeoHead
          title={t("heritage.browse.heroTitle")}
          description={t("heritage.browse.heroSubtitle")}
          path="/heritage-sites"
          image="https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774355946/sen_web/static/public/images/Zero_home.jpg"
        />
        <Empty description={t('heritage.browse.empty')} />
      </>
    );

  const relatedHistory = relatedHistoryArr.length > 0 ? relatedHistoryArr : site.relatedHistory || [];

  // Use helper to resolve main image
  const rawImage = resolveImage(site.mainImage) || resolveImage(site.image) || resolveImage(site.images);
  const mainImage = getImageUrl(rawImage, "https://images.unsplash.com/photo-1599525281489-0824b223c285?w=1200");
  const publishDate = site.publishDate || site.createdAt || new Date().toISOString();
  const authorName = site.authorName || site.author || "Hệ thống";
  const detailPath = id ? `/heritage-sites/${id}` : "/heritage-sites";
  const seoDescription = toMetaDescription(
    site.shortDescription || site.description || `${site.name} - thong tin di san van hoa Viet Nam`
  );

  // Prepare dictionary for SEO Linker - Filter out items with missing names
  const linkableItems = [
    ...relatedSites.filter(h => h && h.name).map(h => ({ id: h.id, name: h.name, type: 'heritage' as const })),
    ...siteArtifacts.filter(a => a && a.name).map(a => ({ id: a.id, name: a.name, type: 'artifact' as const }))
  ];

  const enhancedDescription = injectContextualLinks(site.description || "", linkableItems, site.id);

  const heritageJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: site.name,
    description: seoDescription,
    url: buildAbsoluteUrl(detailPath),
    image: [mainImage],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address || "",
      addressLocality: site.region || "",
      addressCountry: "VN",
    },
    author: {
      "@type": "Organization",
      name: authorName,
    },
    copyrightHolder: {
      "@type": "Organization",
      name: authorName,
    },
  };

  return (
    <div className="heritage-blog-page">
      <SeoHead
        title={site.name}
        description={seoDescription}
        path={detailPath}
        image={mainImage}
        preloadImage={env.SEO_PRELOAD_HERO ? mainImage : undefined}
        type="article"
        useBrandedOg={env.SEO_BRANDED_OG}
        keywords={["di san", "di tich", "van hoa viet nam", site.name]}
        jsonLd={heritageJsonLd}
      />

      {/* 0. Nav Back */}
      <div className="nav-back-wrapper">
        <Button
          type="default"
          shape="circle"
          icon={<ArrowLeftOutlined />}
          size="large"
          onClick={() => navigate("/heritage-sites")}
          className="nav-back-btn"
        />
      </div>

      {/* 1. RESTORED HERO SECTION */}
      <section className="detail-hero">
        <div 
          className="hero-bg" 
          style={{ 
            backgroundImage: `url('${mainImage}')`,
            cursor: 'pointer'
          }} 
          onClick={() => setPreviewVisible(true)}
        />
        <div className="hero-overlay">
          <div className="hero-content">
            <Tag color="var(--primary-color)" style={{ border: "none", marginBottom: 16 }}>
              {t(`common.heritageTypes.${site.type}`, { defaultValue: t('common.heritage') })}
            </Tag>
            <h1>{site.name}</h1>
            <div className="hero-meta">
              <span>
                <EnvironmentOutlined /> {site.address || site.region}
              </span>
              {site.ticketPrice && (
                <span className="price-badge" style={{ fontSize: '24px', fontWeight: 800, color: '#FFD700' }}>
                   {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(site.ticketPrice)}
                </span>
              )}
              <Button 
                type="primary" 
                size="large" 
                icon={<ShopOutlined />} 
                style={{ background: '#FFD700', color: '#6e0a0a', border: 'none', fontWeight: 700 }}
                onClick={() => window.open("https://coolvietnam.myharavan.com/products/bo-suu-tap-banh-cookie-hinh-danh-lam-ha-noi", "_blank")}
              >
                {t('heritage.detail.bookNow')}
              </Button>
            </div>
          </div>

          {/* Gallery Button */}
          <div style={{ position: "absolute", bottom: 32, right: 32 }}>
            <Button
              icon={<CameraOutlined />}
              size="large"
              className="gallery-btn"
              onClick={() => setPreviewVisible(true)}
            >
              {t('heritage.detail.viewGallery')}
            </Button>
          </div>

          {/* Hidden Preview Group */}
          <div style={{ display: "none" }}>
            <Image.PreviewGroup
              preview={{
                visible: previewVisible,
                onVisibleChange: (vis) => setPreviewVisible(vis),
              }}
            >
              {Array.from(
                new Set([
                  ...(site.mainImage ? [resolveImage(site.mainImage)] : []),
                  ...(site.image ? [resolveImage(site.image)] : []),
                  ...(site.gallery || []),
                  ...(site.images || []),
                ]),
              )
                .filter((item): item is string => !!item)
                .map((img, idx) => {
                  const src = getImageUrl(img);
                  return <Image key={idx} src={src} />;
                })}
            </Image.PreviewGroup>
          </div>
        </div>
      </section>

      <div className="content-container">
        <Tabs
          defaultActiveKey="description"
          className="heritage-tabs"
          centered
          items={[
            {
              key: "description",
              label: t('heritage.detail.tabs.description'),
              children: (
                <div className="article-main-wrapper">
                  {/* Article Header Meta */}
                  <div
                    className="article-meta-header"
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                      <SpaceItem icon={<CalendarOutlined />} text={dayjs(publishDate).format("MMM D, YYYY")} />
                      <SpaceItem icon={<UserOutlined />} text={authorName} />
                      <SpaceItem icon={<CommentOutlined />} text={`${site.commentCount || 0} comments`} />
                      <SpaceItem icon={<HistoryOutlined />} text={`${site.views || 0} views`} />
                      <SpaceItem icon={<StarFilled style={{ color: "#fadb14" }} />} text={`${site.rating || 0}/5`} />
                    </div>
                    <div className="action-row" style={{ display: "flex", gap: 8 }}>
                      <Button
                        type="text"
                        icon={isFavorite ? <HeartFilled style={{ color: "#ff4d4f" }} /> : <HeartOutlined />}
                        onClick={handleToggleFavorite}
                      >
                        {isFavorite ? t('common.actions.favorited') : t('common.actions.favorite')}
                      </Button>
                      <Button type="text" icon={<ShareAltOutlined />} onClick={handleShare}>
                        {t('common.actions.share')}
                      </Button>
                      <Button type="text" icon={<FolderAddOutlined />} onClick={() => setShowCollectionModal(true)}>
                        {t('common.actions.saveToCollection')}
                      </Button>
                    </div>

                    <AddToCollectionModal
                      visible={showCollectionModal}
                      onCancel={() => setShowCollectionModal(false)}
                      item={{
                        id: site.id,
                        type: ITEM_TYPES.HERITAGE,
                        name: site.name,
                      }}
                    />
                  </div>

                  {/* Main Title */}
                  <h2 className="article-main-title">{site.name}</h2>
                  <div className="article-body-content" dangerouslySetInnerHTML={{ __html: enhancedDescription || "" }} />

                  {site.references && (
                    <div className="references-section">
                      <h3>{t('heritage.detail.references')}</h3>
                      <div className="references-content" dangerouslySetInnerHTML={{ __html: site.references }} />
                    </div>
                  )}

                  {/* Footer Stats/Divider only - Actions removed */}
                  <div className="article-footer-info">
                    <Divider />
                  </div>
                </div>
              ),
            },
            {
              key: "info",
              label: t('heritage.detail.tabs.info'),
              children: (
                <div className="article-main-wrapper">
                  <div className="info-tab-content" style={{ maxWidth: 900, margin: "0 auto" }}>
                    <div className="info-card-widget large-format">
                      <Row gutter={[48, 24]}>
                        <Col xs={24} md={12}>
                          <h3 className="info-section-title">{t('heritage.detail.visitingDetails')}</h3>
                          <ul className="info-grid-list">
                            <li>
                              <div className="icon-wrapper">
                                <ClockCircleOutlined />
                              </div>
                              <div className="info-text">
                                <span className="label">Hạn sử dụng</span>
                                <span className="value">6 tháng kể từ ngày sản xuất</span>
                              </div>
                            </li>
                            <li>
                              <div className="icon-wrapper">
                                <DollarOutlined />
                              </div>
                              <div className="info-text">
                                <span className="label">{t('heritage.detail.ticketPrice')}</span>
                                <span className="value highlight">
                                  {site.ticketPrice ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(site.ticketPrice) : t('common.noInfo')}
                                </span>
                              </div>
                            </li>
                            <li>
                              <div className="icon-wrapper">
                                <CalendarOutlined />
                              </div>
                              <div className="info-text">
                                <span className="label">Quy cách đóng gói</span>
                                <span className="value">Hộp thiếc cao cấp 12 chiếc</span>
                              </div>
                            </li>
                            <li>
                              <div className="icon-wrapper">
                                <BankOutlined />
                              </div>
                              <div className="info-text">
                                <span className="label">Nguyên liệu chính</span>
                                <span className="value">Bơ Pháp, Bột mì thượng hạng, Hương sen Tây Hồ</span>
                              </div>
                            </li>
                          </ul>
                        </Col>
                        <Col xs={24} md={12}>
                          <h3 className="info-section-title">{t('heritage.detail.locationRating')}</h3>
                          <ul className="info-grid-list">
                            <li>
                              <div className="icon-wrapper">
                                <EnvironmentOutlined />
                              </div>
                              <div className="info-text">
                                <span className="label">{t('heritage.detail.address')}</span>
                                <span className="value">{site.address || site.region || t('common.noInfo')}</span>
                              </div>
                            </li>
                            <li>
                              <div className="icon-wrapper star-icon">
                                <StarFilled />
                              </div>
                              <div className="info-text">
                                <span className="label">{t('heritage.detail.visitorRating')}</span>
                                <span className="value">
                                  {site.rating ? `${site.rating}/5` : `${site.rating || 0}/5`}{" "}
                                  <span className="sub">({site.totalReviews || 0} {t('common.reviews_count', { defaultValue: 'đánh giá' })})</span>
                                </span>
                              </div>
                            </li>
                            <li>
                              <div className="icon-wrapper">
                                <GlobalOutlined />
                              </div>
                              <div className="info-text">
                                <span className="label">{t('heritage.detail.region')}</span>
                                <span className="value">{site.region ? t(`common.regions.${site.region}`, { defaultValue: site.region }) : t('common.noInfo')}</span>
                              </div>
                            </li>
                            {site.unescoListed && (
                              <li>
                                <div className="icon-wrapper unesco-icon">
                                  <SafetyCertificateFilled />
                                </div>
                                <div className="info-text">
                                  <span className="label">{t('heritage.detail.titleLabel')}</span>
                                  <span className="value highlight-unesco">{t('heritage.detail.unescoTitle')}</span>
                                </div>
                              </li>
                            )}
                          </ul>
                        </Col>
                      </Row>

                      <Divider dashed />

                      <div className="info-footer-actions">
                        <div className="booking-note">
                          <span>{t('heritage.detail.bookingNote')}</span>
                          <span className="promo-text">{t('heritage.detail.bookingPromo', { defaultValue: 'Đặt vé với SEN để nhận ưu đãi đặc biệt!' })}</span>
                        </div>
                        <div className="action-buttons">
                          <Dropdown
                            trigger={['click']}
                            menu={{
                              items: [
                                {
                                  key: 'sen-map',
                                  label: 'Bản đồ SEN (Tầm bảo & Checkin)',
                                  icon: <RocketOutlined />,
                                  onClick: () => {
                                    const lat = site.latitude;
                                    const lng = site.longitude;
                                    navigate(`/map?id=${site.id}&type=${ITEM_TYPES.HERITAGE}&lat=${lat}&lng=${lng}&action=hunt`);
                                  }
                                },
                                {
                                  key: 'google-maps',
                                  label: 'Google Maps (Tên & Địa chỉ)',
                                  icon: <GoogleOutlined />,
                                  onClick: () => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.name + " " + (site.address || site.region || ""))}`, "_blank")
                                },
                                {
                                  key: 'google-maps-coord',
                                  label: 'Google Maps (Tọa độ chính xác)',
                                  icon: <CompassOutlined />,
                                  onClick: () => {
                                    const lat = site.latitude;
                                    const lng = site.longitude;
                                    window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, "_blank");
                                  }
                                }
                              ]
                            }}
                          >
                            <Button
                              size="large"
                              className="direction-btn"
                              icon={<EnvironmentOutlined />}
                            >
                              {t('heritage.detail.getDirections')} <MoreOutlined />
                            </Button>
                          </Dropdown>
                          <Button
                            type="primary"
                            size="large"
                            className="booking-btn-large"
                            onClick={() => {
                              window.open("https://coolvietnam.myharavan.com/products/bo-suu-tap-banh-cookie-hinh-danh-lam-ha-noi", "_blank");
                            }}
                          >
                            MUA NGAY TRÊN HARAVAN
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ),
            },
            {
              key: "discovery",
              label: t('heritage.detail.tabs.discovery'),
              children: (
                <div className="article-main-wrapper">
                  {/* 1. Related Games / Interactive (Mock UI) */}
                  <div className="discovery-block">
                    <Title level={3}>
                      <RocketOutlined /> {t('heritage.detail.interactiveExp')}
                    </Title>
                    <p>{t('heritage.detail.interactiveSubtitle', { defaultValue: 'Tham gia các màn chơi tương tác để hiểu rõ hơn về di sản này.' })}</p>
                    {showGame && selectedLevelId ? (
                      <EmbeddedGameZone
                        levelId={selectedLevelId}
                        onClose={() => setShowGame(false)}
                        onNavigateToFullGame={() => navigate("/game/chapters")}
                      />
                    ) : (
                      <Row gutter={[24, 24]}>
                        {discoveryLevels && discoveryLevels.length > 0 ? (
                          discoveryLevels.map((level: any) => (
                            <Col xs={24} md={12} key={level.id}>
                              <div className="game-card-mini">
                                <div
                                  className="game-thumb"
                                  style={{
                                    backgroundImage: `url(${level.thumbnail || level.backgroundImage || level.image})`,
                                  }}
                                />
                                <div className="game-info">
                                  <h4>{level.name}</h4>
                                  <div className="desc">{level.description}</div>
                                </div>
                                <Button
                                  type="primary"
                                  shape="round"
                                  icon={<RocketOutlined />}
                                  onClick={() => handleStartGame(level.id)}
                                >
                                  {t('heritage.detail.playNow')}
                                </Button>
                              </div>
                            </Col>
                          ))
                        ) : (
                          <Col span={24}>
                            <div className="game-cta-banner">
                              <RocketOutlined className="cta-icon" />
                              <div className="cta-content">
                                <h4>Khám phá thế giới game lịch sử</h4>
                                <p>Hàng chục màn chơi hấp dẫn đang chờ bạn khám phá!</p>
                              </div>
                              <Button
                                type="primary"
                                size="large"
                                shape="round"
                                icon={<ArrowRightOutlined />}
                                onClick={() => navigate("/game/chapters")}
                              >
                                {t('common.cards.explore')}
                              </Button>
                            </div>
                          </Col>
                        )}
                      </Row>
                    )}
                    <Divider />
                  </div>

                  {/* 2. Related Artifacts (Distinct Section) */}
                  {siteArtifacts.length > 0 && (
                    <div className="discovery-block">
                      <Title level={3}>
                        <ReadOutlined /> {t('heritage.detail.relatedArtifacts')}
                      </Title>

                      <p>{t('heritage.detail.artifactsSubtitle', { defaultValue: 'Những bảo vật quý giá gắn liền với di tích này.' })}</p>
                      <Row gutter={[24, 24]}>
                        {siteArtifacts.map((artifact: Artifact) => (
                          <Col xs={24} sm={12} md={8} key={`a-${artifact.id}`}>
                            <ArticleCard data={artifact} type={ITEM_TYPES.ARTIFACT} />
                          </Col>
                        ))}
                      </Row>
                      <Divider />
                    </div>
                  )}

                  {/* 3. Related History (Distinct Section) */}
                  {relatedHistory.length > 0 && (
                    <div className="discovery-block">
                      <Title level={3}>
                        <HistoryOutlined /> {t('heritage.detail.relatedHistory')}
                      </Title>
                      <p>{t('heritage.detail.historySubtitle', { defaultValue: 'Các sự kiện và câu chuyện lịch sử liên quan.' })}</p>
                      <Row gutter={[24, 24]}>
                        {relatedHistory.map((item: HistoryArticle) => (
                          <Col xs={24} sm={12} md={8} key={`h-${item.id}`}>
                            <ArticleCard data={item} type="history" />
                          </Col>
                        ))}
                      </Row>
                      <Divider />
                    </div>
                  )}

                  {/* 4. Related Products (Mock UI) */}
                  <div className="discovery-block" style={{ marginBottom: 0 }}>
                    <Title level={3}>
                      <ShopOutlined /> {t('heritage.detail.relatedProducts')}
                    </Title>
                    <p>{t('heritage.detail.productsSubtitle', { defaultValue: 'Quà lưu niệm và các tác phẩm văn hóa đặc sắc.' })}</p>
                    <Row gutter={[24, 24]} style={{ display: "flex" }}>
                      <Col xs={24} sm={12} md={6}>
                        <div className="product-card">
                          <div className="prod-img">
                            <img
                              src="https://images.unsplash.com/photo-1599525281489-0824b223c285?w=400"
                              alt="Mô hình"
                            />
                          </div>
                          <h4>Mô hình Hoàng Thành Thăng Long cao cấp</h4>
                          <div className="price">450,000 đ</div>
                          <Button>Xem chi tiết</Button>
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={6}>
                        <div className="product-card">
                          <div className="prod-img">
                            <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" alt="Sách" />
                          </div>
                          <h4>Sách: Lịch sử Thăng Long - Hà Nội ngàn năm</h4>
                          <div className="price">220,000 đ</div>
                          <Button>Xem chi tiết</Button>
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={6}>
                        <div className="product-card">
                          <div className="prod-img">
                            <img src="https://images.unsplash.com/photo-1512418490979-92798ccc13b0?w=400" alt="Tranh" />
                          </div>
                          <h4>Tranh in Điện Kính Thiên thời Lê sơ</h4>
                          <div className="price">180,000 đ</div>
                          <Button>Xem chi tiết</Button>
                        </div>
                      </Col>
                      <Col xs={24} sm={12} md={6}>
                        <div className="product-card">
                          <div className="prod-img">
                            <img
                              src="https://images.unsplash.com/photo-1618354691373-d851c5c3a991?w=400"
                              alt="Móc khóa"
                            />
                          </div>
                          <h4>Móc khóa Rồng đá Hoàng Thành tinh xảo</h4>
                          <div className="price">45,000 đ</div>
                          <Button>Xem chi tiết</Button>
                        </div>
                      </Col>
                    </Row>
                  </div>

                  {/* Empty State */}
                </div>
              ),
            },
            {
              key: "timeline",
              label: t('heritage.detail.tabs.timeline'),
              children: (
                <div className="article-main-wrapper">
                  <div className="cultural-header-wrapper">
                    <div className="heritage-corner top-left">
                      <div className="inner-line-h" />
                      <div className="inner-line-v" />
                    </div>
                    <div className="heritage-corner top-right">
                      <div className="inner-line-h" />
                      <div className="inner-line-v" />
                    </div>
                    <div className="heritage-corner bottom-left">
                      <div className="inner-line-h" />
                      <div className="inner-line-v" />
                    </div>
                    <div className="heritage-corner bottom-right">
                      <div className="inner-line-h" />
                      <div className="inner-line-v" />
                    </div>

                    <div className="cultural-sub-title">
                      <CrownFilled style={{ fontSize: 18, color: "var(--gold-color)" }} />
                      Di sản trường tồn
                    </div>

                    <h3 className="cultural-main-title">Sự Kiện Lịch Sử</h3>
                  </div>
                  {timelineEvents.length > 0 ? (
                    <Timeline mode="alternate">
                      {timelineEvents.map((event) => (
                        <Timeline.Item key={event.id} label={event.year}>
                          <strong>{event.title}</strong>
                          <p>{event.description}</p>
                        </Timeline.Item>
                      ))}
                    </Timeline>
                  ) : (
                    <Empty description={t('common.noInfo')} />
                  )}
                </div>
              ),
            },
          ]}
        />
      </div>

      {/* REVIEWS SECTION */}
      <div className="reviews-bottom-section">
        <div className="content-container">
          <ReviewSection
            type="heritage_site"
            referenceId={Number(id)}
            rating={site.rating}
            totalReviews={site.totalReviews}
            onSuccess={() => id && dispatch(fetchHeritageSiteById(id))}
          />
        </div>
      </div>

      {/* RELATED SECTION (Bottom) */}
      <div className="related-bottom-section">
        <div className="content-container">
          <Divider />
          <div className="related-section-header" style={{ textAlign: 'center', marginBottom: 60 }}>
            <Title level={2} style={{ fontFamily: 'var(--font-serif)', fontSize: 48, fontWeight: 800, marginBottom: 20 }}>
              Bộ sưu tập khác
            </Title>
            <div style={{ width: 60, height: 4, background: 'var(--primary-color)', margin: '0 auto' }} />
          </div>
          <Row gutter={[24, 24]}>
            {relatedSites.map((item) => (
              <Col xs={24} sm={12} md={8} key={item.id}>
                <ArticleCard data={item} type={ITEM_TYPES.HERITAGE} />
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* 4. PREMIUM FLOATING ACTION BAR */}
      <div className={`premium-floating-bar ${showFloatingBar ? 'active' : ''}`}>
        <div className="bar-container">
          <div className="product-brief">
            <div className="brief-img" style={{ backgroundImage: `url('${mainImage}')` }} />
            <div className="brief-content">
              <h4>{site.name}</h4>
              <div className="brief-price">
                {site.ticketPrice ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(site.ticketPrice) : '---'}
              </div>
            </div>
          </div>
          <div className="bar-actions">
             <Button 
                type="primary" 
                size="large" 
                icon={<ShopOutlined />} 
                className="btn-buy-now"
                onClick={() => window.open("https://coolvietnam.myharavan.com/products/bo-suu-tap-banh-cookie-hinh-danh-lam-ha-noi", "_blank")}
              >
                MUA NGAY TRÊN HARAVAN
              </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Components
const SpaceItem = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <span className="meta-space-item">
    {icon} <span style={{ marginLeft: 6 }}>{text}</span>
  </span>
);

export default HeritageDetailPage;
