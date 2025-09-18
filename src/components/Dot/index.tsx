import classNames from "classnames";
import React, { useEffect, useState } from "react";

import { IDot } from "types/main";

interface props {
  dot: IDot;
  handleDotClick: (index: number) => void;
}

const Dot = ({ dot, handleDotClick }: props) => {
  const base = "dot";
  const [showTitle, setShowTitle] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (dot.active) {
      timeout = setTimeout(() => setShowTitle(true), 700);
    } else {
      setShowTitle(false);
    }

    return () => {
      clearTimeout(timeout);
    };
  }, [dot.active]);

  return (
    <div
      className={classNames(base, { active: dot.active })}
      style={{
        transform: `translate(${dot.positon.x}px, ${
          dot.positon.y
        }px) rotate(${-dot.totalRotation}deg)`,
      }}
      onClick={() => !dot.active && handleDotClick(dot.index)}
    >
      <div className={`${base}__content`}>
        <span className={`${base}__content-text`}>{dot.currentEvent}</span>
        {dot?.event?.title && (
          <span className={classNames(`${base}__content-title`, { showTitle })}>
            {dot.event.title}
          </span>
        )}
      </div>
    </div>
  );
};
export default Dot;
