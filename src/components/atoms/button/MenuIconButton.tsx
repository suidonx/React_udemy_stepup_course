import { HamburgerIcon } from "@chakra-ui/icons";
import { IconButton } from "@chakra-ui/react";
import { memo } from "react";

type Props = {
  onClickOpen: () => void;
};

export const MenuIconButton = memo((props: Props) => {
  const { onClickOpen } = props;

  return (
    <IconButton
      aria-label="menu"
      size="sm"
      variant="ghost"
      display={{ base: "block", md: "none" }}
      onClick={onClickOpen}
    >
      <HamburgerIcon />
    </IconButton>
  );
});
