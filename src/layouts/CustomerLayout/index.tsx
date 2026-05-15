import { useEffect, useRef } from "react";
import { Button, Space } from "antd";
import { Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { RootState } from "@/store";
import { SOUND_ASSETS } from "@/hooks/useSound";
import { getImageUrl } from "@/utils/image.helper";
import AudioSettingsPopover from "@/components/Game/AudioSettingsPopover";
import { SoundOutlined, MutedOutlined } from "@ant-design/icons";
import "./styles.less";
import GameLanguageSwitcher from "@/components/Game/GameLanguageSwitcher";
import { useTranslation } from "react-i18next";
import useTransitionNavigate from "@/hooks/useTransitionNavigate";

const CustomerLayout: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useTransitionNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  // BGM Logic
  const { isMuted, bgmVolume, selectedBgmKey, isBgmAutoMuted, userInteracted } = useSelector((state: RootState) => state.audio);
  const { currentLevel } = useSelector((state: RootState) => state.game);
  const bgmAudioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<{ interval: NodeJS.Timeout | null, targetVolume: number }>({ interval: null, targetVolume: 0 });

  // Handle User Interaction for Autoplay
  useEffect(() => {
    const handleInteraction = () => {
      if (!userInteracted) {
        dispatch({ type: 'audio/setUserInteracted' });
      }
    };
    window.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleInteraction);
    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, [userInteracted, dispatch]);

  useEffect(() => {
    // 1. Resolve level music if it exists (check keys first, then assume path)
    const levelBgmRaw = currentLevel?.backgroundMusic;
    const levelBgmResolved = levelBgmRaw ? ((SOUND_ASSETS as any)[levelBgmRaw] || levelBgmRaw) : null;
    const hasLevelMusic = !!levelBgmResolved;
    if (isBgmAutoMuted !== hasLevelMusic) {
      dispatch({ type: 'audio/setBgmAutoMuted', payload: hasLevelMusic });
    }

    // 3. Determine if we should let CustomBgmPlayer take control
    // If we have a custom track and NO level music is forcing priority
    if (selectedBgmKey?.startsWith("CUSTOM_") && !hasLevelMusic) {
      if (bgmAudioRef.current) {
        bgmAudioRef.current.pause();
        bgmAudioRef.current.volume = 0;
      }
      return;
    }

    // 4. Fallback chain for built-in audio
    const musicPath =
      levelBgmResolved ||
      (selectedBgmKey && (SOUND_ASSETS as any)[selectedBgmKey]) ||
      SOUND_ASSETS.BGM_HISTORICAL;

    if (!musicPath) return;

    const bgmUrl = getImageUrl(musicPath);
    const fullUrl = new URL(bgmUrl, window.location.origin).href;
    const isGamePath = location.pathname.startsWith('/game/');
    const targetVolume = (isMuted || !isGamePath || (hasLevelMusic ? false : isBgmAutoMuted)) ? 0 : bgmVolume;


    const fadeTo = (audio: HTMLAudioElement, target: number, onComplete?: () => void) => {
      if (fadeRef.current.interval) clearInterval(fadeRef.current.interval);

      const safeTarget = Math.max(0, Math.min(1, target));
      const step = 0.05;
      const intervalTime = 50;

      fadeRef.current.interval = setInterval(() => {
        if (!audio) {
          clearInterval(fadeRef.current.interval!);
          return;
        }

        const current = audio.volume;
        if (Math.abs(current - safeTarget) < step) {
          audio.volume = safeTarget;
          clearInterval(fadeRef.current.interval!);
          if (onComplete) onComplete();
        } else {
          audio.volume = current + (current < safeTarget ? step : -step);
        }
      }, intervalTime);
    };

    if (!bgmAudioRef.current) {
      bgmAudioRef.current = new Audio(fullUrl);
      bgmAudioRef.current.loop = true;
      bgmAudioRef.current.volume = 0;
      
      if (userInteracted) {
        bgmAudioRef.current.play().catch(e => console.log("BGM Play Error:", e));
        fadeTo(bgmAudioRef.current, targetVolume);
      }
    } else {
      const isSameTrack = bgmAudioRef.current.src === fullUrl;
      
      if (!isSameTrack) {
        fadeTo(bgmAudioRef.current, 0, () => {
          if (bgmAudioRef.current) {
            bgmAudioRef.current.src = fullUrl;
            if (userInteracted) {
              bgmAudioRef.current.play().catch(e => console.log("BGM Play Error:", e));
              fadeTo(bgmAudioRef.current, targetVolume);
            }
          }
        });
      } else {
        fadeTo(bgmAudioRef.current, targetVolume);
      }
    }

    return () => {
      if (fadeRef.current.interval) clearInterval(fadeRef.current.interval);
    };
  }, [location.pathname, isMuted, bgmVolume, selectedBgmKey, currentLevel, isBgmAutoMuted, userInteracted, dispatch]);

  const handleLogout = () => {
    dispatch(logout() as any);
    navigate("/");
  };

  return (
    <div className="customer-layout">
      {/* Header Overlay */}
      <div className="customer-header">
        <div className="header-left">
          <Button 
            className="back-btn" 
            icon={<span className="back-icon">←</span>}
            onClick={() => navigate(-1)}
          >
            {t('common.back')}
          </Button>
        </div>
        
        <div className="header-center">
          <div className="game-brand" onClick={() => navigate("/game/dashboard")}>
            <span className="brand-sen">SEN</span>
            <span className="brand-web">Journey</span>
          </div>
        </div>

        <div className="header-right">
          <Space size="middle">
            <GameLanguageSwitcher />
            
            <AudioSettingsPopover>
              <Button 
                type="text" 
                icon={isMuted ? <MutedOutlined /> : <SoundOutlined />} 
                className="audio-btn"
              />
            </AudioSettingsPopover>

            <div className="user-info" onClick={() => navigate("/profile")}>
              <span className="username">{user?.name}</span>
              <img 
                src={user?.avatar ? getImageUrl(user.avatar) : "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} 
                alt="avatar" 
                className="user-avatar" 
              />
            </div>
            
            <Button 
              type="text" 
              onClick={handleLogout}
              className="logout-btn"
            >
              {t('nav.logout')}
            </Button>
          </Space>
        </div>
      </div>

      <div className="customer-content">
        <Outlet />
      </div>
    </div>
  );
};

export default CustomerLayout;
