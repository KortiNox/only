import React, { useEffect, useState } from "react";

import { ITimelineItem } from "types/main";

interface props {
  items: ITimelineItem[];
  activeIndex: number;
}

const YearRange = ({ items, activeIndex }: props) => {
  const base = "year-range";
  const [currentStartYear, setCurrentStartYear] = useState(
    items[0].yearRange[0]
  );
  const [currentEndYear, setCurrentEndYear] = useState(items[0].yearRange[1]);

  useEffect(() => {
    const newYearRange = items[activeIndex].yearRange;
    let startInterval: NodeJS.Timeout;
    let endInterval: NodeJS.Timeout;

    const animateStartYear = () => {
      startInterval = setInterval(() => {
        setCurrentStartYear((prevYear) => {
          const direction = prevYear < newYearRange[0] ? 1 : -1;
          const nextYear = prevYear + direction;

          if (
            (direction === 1 && nextYear > newYearRange[0]) ||
            (direction === -1 && nextYear < newYearRange[0])
          ) {
            clearInterval(startInterval);
            return newYearRange[0];
          }
          return nextYear;
        });
      }, 25);
    };

    const animateEndYear = () => {
      endInterval = setInterval(() => {
        setCurrentEndYear((prevYear) => {
          const direction = prevYear < newYearRange[1] ? 1 : -1;
          const nextYear = prevYear + direction;

          if (
            (direction === 1 && nextYear > newYearRange[1]) ||
            (direction === -1 && nextYear < newYearRange[1])
          ) {
            clearInterval(endInterval);
            return newYearRange[1];
          }
          return nextYear;
        });
      }, 25);
    };

    animateStartYear();
    animateEndYear();

    return () => {
      clearInterval(startInterval);
      clearInterval(endInterval);
    };
  }, [activeIndex]);

  return (
    <div className={base}>
      <span className={`${base}__year start`}>{currentStartYear}</span>
      <span className={`${base}__year end`}>{currentEndYear}</span>
    </div>
  );
};
export default YearRange;
