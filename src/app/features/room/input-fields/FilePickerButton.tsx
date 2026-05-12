import { Icon, IconButton, Icons, MenuItem, Text } from 'folds';

type ScheduledSendItemProps = {
  handleClick: () => void;
  inMenu?: boolean;
};

export function FilePickerButton({ handleClick, inMenu }: ScheduledSendItemProps) {
  if (inMenu)
    return (
      <MenuItem
        size="300"
        radii="300"
        onClick={handleClick}
        before={<Icon size="100" src={Icons.PlusCircle} />}
      >
        <Text size="B300">Upload File</Text>
      </MenuItem>
    );
  return (
    <IconButton
      onClick={handleClick}
      variant="SurfaceVariant"
      size="300"
      radii="300"
      title="Upload File"
      aria-label="Upload and attach a File"
    >
      <Icon src={Icons.PlusCircle} />
    </IconButton>
  );
}
