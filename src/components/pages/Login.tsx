import { Box, Flex, Heading, Input, Separator, Stack } from "@chakra-ui/react";
import { memo, useState, type ChangeEvent } from "react";
import { PrimaryButton } from "../atoms/button/PrimaryButton";
import { useAuth } from "../../hooks/useAuth";
import { Toaster } from "../ui/toaster";

export const Login = memo(() => {
  const [userId, setUserId] = useState("");
  const { login, loading } = useAuth();
  const onClickLogin = () => login(userId);

  const onChangeUserId = (e: ChangeEvent<HTMLInputElement>) => {
    setUserId(e.target.value);
  };
  return (
    <Flex align="center" justify="center" height="100vh">
      <Box bg="white" w="sm" p={4} borderRadius="md" shadow="md">
        <Heading as="h1" color="black" size="lg" textAlign="center">
          ユーザー管理アプリ
        </Heading>
        <Separator my={4} />
        <Stack gap={6} py={4} px={10}>
          <Input
            placeholder="ユーザーID"
            color="black"
            value={userId}
            onChange={onChangeUserId}
          />
          <PrimaryButton
            onClick={onClickLogin}
            loading={loading}
            disabled={userId === ""}
          >
            ログイン
          </PrimaryButton>
        </Stack>
      </Box>
    </Flex>
  );
});
