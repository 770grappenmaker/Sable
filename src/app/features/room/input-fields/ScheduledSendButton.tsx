import { Icon, IconButton, Icons, MenuItem, Text } from 'folds';

type ScheduledSendItemProps = {
  handleClick: () => void;
  inMenu?: boolean;
};

export function ScheduledSendItem({ handleClick, inMenu }: ScheduledSendItemProps) {
  if (inMenu)
    return (
      <MenuItem
        size="300"
        radii="300"
        onClick={handleClick}
        before={<Icon size="100" src={Icons.Clock} />}
      >
        <Text size="B300">Schedule Send</Text>
      </MenuItem>
    );
  return (
    <IconButton onClick={handleClick} size="300">
      <Icon src={Icons.Clock} />
    </IconButton>
  );
}
