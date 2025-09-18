import { useEffect, useState } from "react";

const useWindowSize = (): {
  windowSize: { innerWidth: number; innerHeight: number };
  desktop: boolean;
  tablet: boolean;
} => {
  const [windowSize, setWindowSize] = useState(() => ({
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
  }));
  const [desktop, setDesktop] = useState(window.innerWidth >= 1024);
  const [tablet, setTablet] = useState(window.innerWidth < 768);

  useEffect(() => {
    const resize = () => {
      setWindowSize({
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
      });

      setTablet(window.innerWidth < 768);
      setDesktop(window.innerWidth >= 1024);
    };

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  return { windowSize, desktop, tablet };
};

export default useWindowSize;
