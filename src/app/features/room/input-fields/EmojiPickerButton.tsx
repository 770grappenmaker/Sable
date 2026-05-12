import { EmojiBoard, EmojiBoardTab } from '$components/emoji-board';
import { UseStateProvider } from '$components/UseStateProvider';
import { mobileOrTablet } from '$utils/user-agent';
import { Icon, IconButton, Icons, MenuItem, PopOut, Text } from 'folds';
import type { Room } from 'matrix-js-sdk';
import { useRef } from 'react';
import type { Editor } from 'slate';
import { ReactEditor } from 'slate-react';

type EmojiPickerItemProps = {
  imagePackRooms: Room[];
  handleEmoticonSelect: (key: string, shortcode: string) => void;
  handleStickerSelect: (mxc: string, shortcode: string, label: string) => Promise<void>;
  editor: Editor;
  asStickers?: boolean;
  inMenu?: boolean;
  closeMenu?: () => void;
};

export function EmojiPickerButton({
  imagePackRooms,
  handleEmoticonSelect,
  handleStickerSelect,
  editor,
  asStickers,
  inMenu,
  closeMenu,
}: EmojiPickerItemProps) {
  const emojiBtnRef = useRef<HTMLButtonElement>(null);

  return (
    <UseStateProvider initial={undefined}>
      {(emojiBoardTab: EmojiBoardTab | undefined, setEmojiBoardTab) => (
        <PopOut
          offset={16}
          alignOffset={-44}
          position="Top"
          align="End"
          anchor={
            emojiBoardTab === undefined ? undefined : emojiBtnRef.current?.getBoundingClientRect()
          }
          content={
            <EmojiBoard
              tab={emojiBoardTab}
              onTabChange={setEmojiBoardTab}
              imagePackRooms={imagePackRooms}
              returnFocusOnDeactivate={false}
              onEmojiSelect={handleEmoticonSelect}
              onCustomEmojiSelect={handleEmoticonSelect}
              onStickerSelect={handleStickerSelect}
              requestClose={() => {
                setEmojiBoardTab((t) => {
                  if (t) {
                    if (!mobileOrTablet()) ReactEditor.focus(editor);
                    return undefined;
                  }
                  return t;
                });
              }}
            />
          }
        >
          {inMenu && closeMenu ? (
            <MenuItem
              ref={emojiBtnRef}
              size="300"
              radii="300"
              onClick={() => {
                setEmojiBoardTab(asStickers ? EmojiBoardTab.Sticker : EmojiBoardTab.Emoji);
              }}
              before={
                <Icon size="100" src={asStickers ? Icons.Sticker : Icons.Smile} filled={!!emojiBoardTab} />
              }
            >
              <Text size="B300">{asStickers ? 'Open Sticker Picker' : 'Open Emoji Picker'}</Text>
            </MenuItem>
          ) : (
            <IconButton
              ref={emojiBtnRef}
              aria-pressed={!!emojiBoardTab}
              onClick={() =>
                setEmojiBoardTab(asStickers ? EmojiBoardTab.Sticker : EmojiBoardTab.Emoji)
              }
              variant="SurfaceVariant"
              size="300"
              radii="300"
              title={asStickers ? 'open sticker picker' : 'open emoji picker'}
              aria-label={asStickers ? 'Open Sticker Picker' : 'Open Emoji Picker'}
            >
              <Icon src={asStickers ? Icons.Sticker : Icons.Smile} filled={!!emojiBoardTab} />
            </IconButton>
          )}
        </PopOut>
      )}
    </UseStateProvider>
  );
}
