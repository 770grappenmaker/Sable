import { mobileOrTablet } from '$utils/user-agent';
import { MicrophoneIcon, StopIcon } from '@phosphor-icons/react';
import { IconButton, MenuItem, Text, color } from 'folds';
import { useRef } from 'react';
import type { AudioMessageRecorderHandle } from '../AudioMessageRecorder';

type SoundRecordingButtonProps = {
  showAudioRecorder: boolean;
  setShowAudioRecorder: React.Dispatch<React.SetStateAction<boolean>>;
  audioRecorderRef: React.RefObject<AudioMessageRecorderHandle>;
  inMenu?: boolean;
  closeMenu?: () => void;
};

export function SoundRecordingButton({
  showAudioRecorder,
  setShowAudioRecorder,
  audioRecorderRef,
  inMenu,
  closeMenu,
}: SoundRecordingButtonProps) {
  const micBtnRef = useRef<HTMLButtonElement>(null);
  const micHoldStartRef = useRef(0);
  const HOLD_THRESHOLD_MS = 400;
  const PointerDownLogic = () => {
    if (!mobileOrTablet()) return;
    if (showAudioRecorder) return;
    micHoldStartRef.current = Date.now();
    setShowAudioRecorder(true);

    function onUp() {
      cleanup();
      const held = Date.now() - micHoldStartRef.current;
      if (held >= HOLD_THRESHOLD_MS) {
        setTimeout(() => {
          audioRecorderRef.current?.stop();
        }, 50);
      } else {
        setTimeout(() => {
          audioRecorderRef.current?.cancel();
        }, 50);
      }
    }
    function cleanup() {
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', cleanup);
    }
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', cleanup);
  };
  const handleClick = () => {
    if (mobileOrTablet() && !showAudioRecorder) return;
    if (showAudioRecorder) {
      audioRecorderRef.current?.stop();
    } else {
      setShowAudioRecorder(true);
    }
  };

  if (inMenu && closeMenu)
    return (
      <MenuItem
        size="300"
        radii="300"
        onClick={() => {
          handleClick();
          if (showAudioRecorder) closeMenu();
        }}
        before={
          showAudioRecorder ? (
            <StopIcon size={20} weight="fill" style={{ color: color.Critical.Main }} />
          ) : (
            <MicrophoneIcon size={20} />
          )
        }
      >
        <Text size="B300">{showAudioRecorder ? 'Stop recording' : 'Record audio message'}</Text>
      </MenuItem>
    );
  // Mic button: always present; icon swaps to Stop while recording
  return (
    <IconButton
      ref={micBtnRef}
      variant={showAudioRecorder ? 'Critical' : 'SurfaceVariant'}
      size="300"
      radii="300"
      title={showAudioRecorder ? 'Stop recording' : 'Record audio message'}
      aria-label={showAudioRecorder ? 'Stop recording' : 'Record audio message'}
      aria-pressed={showAudioRecorder}
      onClick={handleClick}
      onPointerDown={PointerDownLogic}
    >
      {showAudioRecorder ? (
        <StopIcon size={20} weight="fill" style={{ color: color.Critical.Main }} />
      ) : (
        <MicrophoneIcon size={20} />
      )}
    </IconButton>
  );
}
