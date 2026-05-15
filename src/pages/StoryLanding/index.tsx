import React, { useState } from 'react';
// import { useParams } from 'react-router-dom';
import { CameraOutlined, VideoCameraOutlined, BuildOutlined } from '@ant-design/icons';
import './styles.less';

// Need to import model-viewer using a dynamic import or normal import
import '@google/model-viewer';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        'ios-src'?: string;
        alt?: string;
        'auto-rotate'?: boolean;
        'camera-controls'?: boolean;
        ar?: boolean;
        'ar-modes'?: string;
        'environment-image'?: string;
        'shadow-intensity'?: string;
      };
    }
  }
}

const StoryLanding: React.FC = () => {
  // const { id } = useParams<{ id: string }>();
  const [viewMode, setViewMode] = useState<'3d' | 'video'>('3d');

  return (
    <div className="story-landing-container">
      <div className="hero-section">
        <div className="view-toggle-container">
          <div className="view-toggle">
            <button 
              className={viewMode === '3d' ? 'active' : ''} 
              onClick={() => setViewMode('3d')}
            >
              <BuildOutlined /> Mô hình 3D
            </button>
            <button 
              className={viewMode === 'video' ? 'active' : ''} 
              onClick={() => setViewMode('video')}
            >
              <VideoCameraOutlined /> Video
            </button>
          </div>
        </div>

        {viewMode === '3d' ? (
          <>
            <div className="ar-badge">
              <CameraOutlined /> AR Experience
            </div>
            
            {/* Model Viewer for AR & 3D */}
            <model-viewer
              src="/models/Meshy_AI_Hanoi_Premium_Cookie__0511041829_texture.glb"
              alt="3D model"
              auto-rotate
              camera-controls
              ar
              ar-modes="webxr scene-viewer quick-look"
              environment-image="neutral"
              shadow-intensity="1"
            >
            </model-viewer>
          </>
        ) : (
          <video 
            className="video-player"
            src="/videos/FSave_Reels_Cool-Vietnam-on-Reels_Media_593332437062729_001_360p.mp4" 
            controlsList="nodownload"
            controls 
            autoPlay
            muted
            loop
            playsInline
          />
        )}
      </div>

      <div className="content-section">
        <h1 className="title">Chuyện chưa kể về Di tích</h1>
        <p className="subtitle">
          Khám phá không gian di sản qua góc nhìn chân thực nhất. Những thước phim tư liệu lịch sử được tái hiện sống động.
        </p>
      </div>
    </div>
  );
};

export default StoryLanding;

