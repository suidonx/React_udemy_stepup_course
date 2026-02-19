import { Button, Drawer } from "@chakra-ui/react";
import { memo } from "react";

type Props = {
  open: boolean;
  onOpenChange: (e: { open: boolean }) => void;
  onClickHome: () => void;
  onClickUserManagement: () => void;
  onClickSetting: () => void;
};

export const MenuDrawer = memo((props: Props) => {
  const {
    open,
    onOpenChange,
    onClickHome,
    onClickSetting,
    onClickUserManagement,
  } = props;
  return (
    <Drawer.Root
      placement="start"
      size="xs"
      open={open}
      onOpenChange={onOpenChange}
    >
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Title />
          </Drawer.Header>
          <Drawer.Body p={0} bg="gray.100">
            <Button
              w="100%"
              onClick={() => {
                onClickHome();
                onOpenChange({ open: false });
              }}
            >
              TOP
            </Button>
            <Button
              w="100%"
              onClick={() => {
                onClickUserManagement();
                onOpenChange({ open: false });
              }}
            >
              ユーザー一覧
            </Button>
            <Button
              w="100%"
              onClick={() => {
                onClickSetting();
                onOpenChange({ open: false });
              }}
            >
              設定
            </Button>
          </Drawer.Body>
          <Drawer.Footer />
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  );
});
