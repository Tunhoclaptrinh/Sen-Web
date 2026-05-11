import React from "react";
import { useNavigate } from "react-router-dom";
import { Typography } from "antd";
import { useTranslation } from "react-i18next";
import {
  CalendarOutlined,
  EnvironmentOutlined,
  AppstoreOutlined,
  UserOutlined,
  CommentOutlined,
  ArrowRightOutlined,
  StarFilled,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { resolveImage, getImageUrl } from "@/utils/image.helper";
import { normalizeVietnamese } from "@/utils/helpers";
import { ITEM_TYPES, ItemType } from "@/config/constants";
import "./styles.less";

const { Paragraph } = Typography;

export interface ArticleCardProps {
  data: any;
  type: ItemType | "history" | "article" | "collection" | "exhibition";
  variant?: "default" | "horizontal";
  actions?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  showReadMore?: boolean;
}

const ArticleCard: React.FC<ArticleCardProps> = ({
  data,
  type,
  variant = "default",
  actions,
  secondaryAction,
  showReadMore = true,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleNavigate = () => {
    let path = "";
    if (type === ITEM_TYPES.ARTIFACT) path = `/artifacts/${data.id}`;
    else if (type === ITEM_TYPES.HERITAGE) path = `/heritage-sites/${data.id}`;
    else if (type === "history" || type === "article") path = `/history/${data.id}`;
    else if (type === "collection") path = `/profile/collections/${data.id}`;
    else if (type === "exhibition") path = `/exhibitions/${data.id}`;

    if (path) navigate(path);
  };

  const rawImage =
    resolveImage(data.image) ||
    resolveImage(data.main_image) ||
    resolveImage(data.images) ||
    data.thumbnail;
  const imageUrl = getImageUrl(
    rawImage,
    type === "collection" ? "https://res.cloudinary.com/dmqb5l6bw/image/upload/f_auto,q_auto/v1774355940/sen_web/static/public/images/Game.png" : "https://via.placeholder.com/800x600",
  );

  const normalizedTitle = normalizeVietnamese(data.name || data.title);
  const normalizedDesc = normalizeVietnamese(
    data.short_description || data.shortDescription || data.description || t('common.noInfo'),
  );
  const normalizedAuthor = normalizeVietnamese(data.author_name || data.author || t('common.authorSystem', { defaultValue: 'Hệ thống' }));

  return (
    <div className={`article-card ${type} ${variant}`} onClick={handleNavigate} style={{ cursor: "pointer" }}>
      {type !== "collection" && (
        <div className="card-image-wrapper">
          <div className="card-image" style={{ backgroundImage: `url('${imageUrl}')` }} />
          {/* Optional: Add Region/Location badge if Heritage */}
          {type === ITEM_TYPES.HERITAGE && data.region && (
            <div className="location-badge">
              <EnvironmentOutlined /> {t(`common.regions.${data.region}`, { defaultValue: data.region })}
            </div>
          )}
        </div>
      )}

      <div className="card-content">
        {/* Meta Row: Date | Author | Comments */}
        <div className="card-meta">
          <span className="meta-item">
            <CalendarOutlined /> {dayjs(data.publishDate || data.createdAt || data.created_at).format("DD/MM/YYYY")}
          </span>
          {type === "collection" && (
            <span className="meta-item">
              <AppstoreOutlined /> {data.totalItems ?? data.total_items ?? 0} {t('common.items', { defaultValue: 'mục' })}
            </span>
          )}
          {type !== "collection" && (
            <span className="meta-item">
              <UserOutlined /> {normalizedAuthor}
            </span>
          )}
          {(data.totalReviews !== undefined || data.total_reviews !== undefined || data.commentCount !== undefined) &&
            type !== "collection" && (
              <span className="meta-item">
                <CommentOutlined /> {data.totalReviews ?? data.total_reviews ?? data.commentCount ?? 0}
              </span>
            )}
          {data.rating !== undefined && (data.totalReviews || data.total_reviews) > 0 && (
            <span className="meta-item rating-badge">
              <StarFilled style={{ color: "#fadb14" }} />
              <span className="rating-val">{data.rating || 0}</span>
              <span className="review-count">({data.totalReviews || data.total_reviews})</span>
            </span>
          )}
        </div>

        <h3 className="card-title" title={normalizedTitle}>
          {normalizedTitle}
        </h3>

        {/* Short Description or Truncated Description */}
        <Paragraph className="card-desc" ellipsis={{ rows: 3 }}>
          {normalizedDesc}
        </Paragraph>

        {type === ITEM_TYPES.HERITAGE && data.ticketPrice && (
          <div className="card-price-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
            <span className="price-val" style={{ color: '#6e0a0a', fontWeight: 800, fontSize: '18px' }}>
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(data.ticketPrice)}
            </span>
            <button className="buy-now-btn" style={{ background: '#6e0a0a', color: 'white', border: 'none', padding: '4px 12px', borderRadius: '4px', fontSize: '12px' }}>
              MUA NGAY
            </button>
          </div>
        )}

        <div className="card-footer">
          <div className="footer-left" onClick={(e) => e.stopPropagation()}>
            {secondaryAction}
          </div>
          <div className="footer-right" onClick={(e) => actions && e.stopPropagation()}>
            {actions
              ? actions
              : showReadMore && (
                <button className="read-more-btn">
                  {data.short_description || data.shortDescription ? t('common.cards.readMore') : t('common.cards.explore')} <ArrowRightOutlined />
                </button>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
