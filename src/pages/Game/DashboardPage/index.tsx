import React from "react";
import {
  Card,
  Row,
  Col,
  Typography,
} from "antd";
import Button from "@/components/common/Button";
import {
  RocketOutlined,
  QrcodeOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "./styles.less";

const { Title, Paragraph } = Typography;

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="game-dashboard">
      <div className="dashboard-content">
        {/* Welcome Section */}
        <div className="welcome-section">
          <Title level={2} className="welcome-title">
            Chào mừng bạn đến với <span className="highlight">EcomarTech</span>
          </Title>
          <Paragraph className="welcome-subtitle">
            Khám phá tinh hoa văn hóa Hà Nội qua từng câu chuyện và hiện vật sống động.
          </Paragraph>
        </div>

        {/* Hero Actions Grid */}
        <Row gutter={[32, 32]} justify="center" className="hero-actions-row">
          <Col xs={24} md={12} xl={10}>
            <Card 
              hoverable 
              className="premium-action-card journey-card" 
              onClick={() => navigate("/game/chapters")}
            >
              <div className="card-accent" />
              <div className="card-image-bg" />
              <div className="card-overlay" />
              <div className="card-main-content">
                <div className="icon-wrapper">
                  <RocketOutlined />
                </div>
                <Title level={3} style={{ color: '#ffffff', marginBottom: 8 }}>Hành trình Di sản</Title>
                <Paragraph style={{ color: 'rgba(255,255,255,0.85)', marginBottom: 24 }}>Bắt đầu chuyến du hành thời gian, khám phá câu chuyện đằng sau những chiếc bánh quy nghệ thuật.</Paragraph>
                <Button variant="primary" buttonSize="large" className="action-btn">
                  KHÁM PHÁ NGAY
                </Button>
              </div>
            </Card>
          </Col>
          
          <Col xs={24} md={12} xl={10}>
            <Card 
              hoverable 
              className="premium-action-card scan-card" 
              onClick={() => navigate("/game/scan")}
            >
              <div className="card-accent" />
              <div className="card-image-bg" />
              <div className="card-overlay" />
              <div className="card-main-content">
                <div className="icon-wrapper">
                  <QrcodeOutlined />
                </div>
                <Title level={3} style={{ color: '#ffffff', marginBottom: 8 }}>Quét QR Tầm Bảo</Title>
                <Paragraph style={{ color: 'rgba(255,255,255,0.85)', marginBottom: 24 }}>Quét mã trên vỏ hộp để mở khóa những bí mật lịch sử và thu thập hiện vật số độc bản.</Paragraph>
                <Button variant="primary" buttonSize="large" className="action-btn scan-btn">
                  MỞ CAMERA
                </Button>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default DashboardPage;
