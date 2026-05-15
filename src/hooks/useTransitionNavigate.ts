import { useCallback, startTransition } from "react";
import { useNavigate, type NavigateOptions, type To } from "react-router-dom";

type TransitionNavigate = (to: To | number, options?: NavigateOptions) => void;

const useTransitionNavigate = (): TransitionNavigate => {
  const navigate = useNavigate();

  return useCallback(
    (to: To | number, options?: NavigateOptions) => {
      startTransition(() => {
        if (typeof to === "number") {
          navigate(to);
          return;
        }
        navigate(to, options);
      });
    },
    [navigate],
  );
};

export default useTransitionNavigate;
