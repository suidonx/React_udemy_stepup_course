import { useCallback } from "react";
import { toaster } from "../components/ui/toaster";

type Props = {
  title: string;
  type: "info" | "warning" | "success" | "error";
};

export const useMessage = () => {
  const showMessage = useCallback((props: Props) => {
    const { title, type } = props;
    toaster.create({
      title: title,
      duration: 2000,
      closable: true,
      type: type,
    });
  }, []);
  return { showMessage };
};
