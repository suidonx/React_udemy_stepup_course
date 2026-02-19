import {
  Box,
  Button,
  CloseButton,
  Dialog,
  Field,
  Image,
  Input,
  Portal,
  Stack,
  Text,
} from "@chakra-ui/react";
import {
  memo,
  useEffect,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import type { User } from "../../../types/api/user";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  user: User | null;
  isAdmin?: boolean;
};

export const UserDetailModal = memo((props: Props) => {
  const { open, setOpen, user, isAdmin = false } = props;

  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    setUsername(user?.username ?? "");
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
    setPhone(user?.phone ?? "");
  }, [user]);

  const onClickUpdate = () => alert();

  const onChangeUserName = (e: ChangeEvent<HTMLInputElement>) =>
    setUsername(e.target.value);
  const onChangeName = (e: ChangeEvent<HTMLInputElement>) =>
    setName(e.target.value);
  const onChangeEmail = (e: ChangeEvent<HTMLInputElement>) =>
    setEmail(e.target.value);
  const onChangePhone = (e: ChangeEvent<HTMLInputElement>) =>
    setPhone(e.target.value);

  return (
    <Dialog.Root lazyMount open={open} onOpenChange={(e) => setOpen(e.open)}>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content bg="" color="#ccc">
            <Dialog.Header>
              <Dialog.Title>ユーザー詳細</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Stack>
                <Field.Root>
                  <Field.Label>名前</Field.Label>
                  <Input
                    value={username}
                    readOnly={!isAdmin}
                    onChange={onChangeUserName}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>フルネーム</Field.Label>
                  <Input
                    value={name}
                    readOnly={!isAdmin}
                    onChange={onChangeName}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>MAIL</Field.Label>
                  <Input
                    placeholder="me@example.com"
                    value={email}
                    readOnly={!isAdmin}
                    onChange={onChangeEmail}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>TEL</Field.Label>
                  <Input
                    value={phone}
                    readOnly={!isAdmin}
                    onChange={onChangePhone}
                  />
                </Field.Root>
              </Stack>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline">Cancel</Button>
              </Dialog.ActionTrigger>
              {isAdmin && <Button onClick={onClickUpdate}>更新</Button>}
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild onClick={() => setOpen(false)}>
              <CloseButton />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
});
