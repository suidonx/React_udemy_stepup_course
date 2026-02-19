import { Center, Spinner, Wrap, WrapItem } from "@chakra-ui/react";
import { memo, useCallback, useEffect, useState } from "react";
import { UserCard } from "../organisms/user/UserCard";
import { useAllUsers } from "../../hooks/useAllUsers";
import { UserDetailModal } from "../organisms/user/UserDetailModal";
import { useSelectUser } from "../../hooks/useSelectUser";
import { useLoginUser } from "../../hooks/useLoginUser";

export const UserManagement = memo(() => {
  const { getUsers, loading, users } = useAllUsers();
  useEffect(() => {
    getUsers();
  }, []);

  const [open, setOpen] = useState(false);
  const { onSelectUser, selectedUser } = useSelectUser();

  const { loginUser } = useLoginUser();

  const onClickUser = useCallback(
    (id: number) => {
      onSelectUser({ id, users });
      setOpen(true);
    },
    [users, onSelectUser],
  );

  return (
    <>
      {loading ? (
        <Center h="100vh">
          <Spinner color="black" />
        </Center>
      ) : (
        <Wrap p={{ base: 4, md: 10 }}>
          {users?.map((user) => (
            <WrapItem key={user.id} mx="auto">
              <UserCard
                id={user.id}
                imageUrl="https://picsum.photos/800/600"
                userName={user.username}
                fullName={user.name}
                onClick={() => onClickUser(user.id)}
              />
            </WrapItem>
          ))}
        </Wrap>
      )}
      <UserDetailModal
        open={open}
        setOpen={setOpen}
        user={selectedUser}
        isAdmin={loginUser?.isAdmin}
      />
    </>
  );
});
