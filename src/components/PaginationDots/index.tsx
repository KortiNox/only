import classNames from "classnames";
import React from "react";

interface PaginationDotsProps {
  activeIndex: number;
  totalItems: number;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
}

const PaginationDots = ({
  activeIndex,
  totalItems,
  setActiveIndex,
}: PaginationDotsProps) => {
  const base = "pagination-dots";

  return (
    <div className={base}>
      {Array.from({ length: totalItems }, (_, index) => (
        <span
          key={index}
          onClick={() => setActiveIndex(index)}
          className={classNames(`${base}-dot`, {
            active: index === activeIndex,
          })}
        ></span>
      ))}
    </div>
  );
};

export default PaginationDots;
