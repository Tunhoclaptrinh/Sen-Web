import React from 'react';
import { Modal } from 'antd';
import { QRCodeSVG } from 'qrcode.react';

interface QRModalProps {
  visible: boolean;
  onClose: () => void;
  storyId?: string;
}

const QRModal: React.FC<QRModalProps> = ({ visible, onClose, storyId = 'demo-1' }) => {
  // Determine the URL for the QR code to point to the story landing page
  const qrUrl = `${window.location.origin}/story/${storyId}`;

  return (
    <Modal
      title="Quét để trải nghiệm câu chuyện"
      open={visible}
      onCancel={onClose}
      footer={null}
      centered
      width={360}
      styles={{
        body: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 0',
        }
      }}
    >
      <div style={{ marginBottom: 16, textAlign: 'center', color: '#666' }}>
        Sử dụng ứng dụng Camera hoặc Zalo trên điện thoại để quét mã bên dưới.
      </div>
      
      <div style={{ 
        padding: 16, 
        background: '#fff', 
        borderRadius: 16,
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <QRCodeSVG 
          value={qrUrl} 
          size={220} 
          level="H"
          includeMargin={false}
        />
      </div>
      
      <div style={{ marginTop: 20, fontSize: 13, color: '#888', textAlign: 'center' }}>
        Link: <a href={qrUrl} target="_blank" rel="noreferrer" style={{ wordBreak: 'break-all' }}>{qrUrl}</a>
      </div>
    </Modal>
  );
};

export default QRModal;
