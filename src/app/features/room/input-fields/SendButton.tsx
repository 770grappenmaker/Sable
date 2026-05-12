import { Box, Icon, IconButton, Icons, MenuItem, Text } from 'folds';
import type { Dispatch, SetStateAction } from 'react';
import { useRef } from 'react';
import * as css from '../schedule-send/SchedulePickerDialog.css';

type ScheduledSendPopupProps = {
  submit: () => void;
  setShowSchedulePicker: Dispatch<SetStateAction<boolean>>;
  scheduledTime: Date | null;
  canDelayEvents?: boolean;
  inMenu?: boolean;
  closeMenu?: () => void;
};
export function SendButton({
  submit,
  setShowSchedulePicker,
  scheduledTime,
  canDelayEvents,
  inMenu,
  closeMenu,
}: ScheduledSendPopupProps) {
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isLongPress = useRef(false);
  const handleClick = () => {
    if (isLongPress.current) {
      isLongPress.current = false;
      return;
    }
    submit();
  };
  if(inMenu && closeMenu)
    return (
      <MenuItem
        size="300"
        radii="300"
        onClick={() => {handleClick(); closeMenu(); } }
        before={<Icon size="100" src={Icons.Send} />}
      >
        <Text size="B300">Send Message</Text>
      </MenuItem>
    )
  return (
    <Box display="Flex" alignItems="Center">
      <IconButton
        title="Send Message"
        aria-label="Send your composed Message"
        onClick={handleClick}
        onPointerDown={(e) => {
          e.preventDefault();
          isLongPress.current = false;
          if (canDelayEvents) {
            longPressTimer.current = setTimeout(() => {
              isLongPress.current = true;
              setShowSchedulePicker(true);
            }, 1000);
          }
        }}
        onPointerUp={() => {
          if (longPressTimer.current !== null) {
            clearTimeout(longPressTimer.current);
            longPressTimer.current = null;
          }
        }}
        onPointerCancel={() => {
          if (longPressTimer.current !== null) {
            clearTimeout(longPressTimer.current);
            longPressTimer.current = null;
          }
        }}
        variant={scheduledTime ? 'Primary' : 'SurfaceVariant'}
        size="300"
        radii="0"
        className={canDelayEvents ? css.SplitSendButton : undefined}
      >
        <Icon src={scheduledTime ? Icons.Clock : Icons.Send} />
      </IconButton>
    </Box>
  );
}
