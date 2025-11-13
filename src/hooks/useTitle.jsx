import { useEffect } from "react";

const useTitle = (title) => {
  useEffect(() => {
    document.title = `${title} | shopmate`;
  }, [title]);
};

export default useTitle;
