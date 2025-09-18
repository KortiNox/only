import React, { useMemo, useRef, useState } from "react";

import {
  DEGREES_CIRCLE,
  HALF_CIRCLE,
  RADIUS_CIRCLE,
  TARGET_ANGLE,
} from "common/constants";

import { IDot, ITimelineItem } from "types/main";

import PaginationDots from "components/PaginationDots";
import SwipeComponent from "components/SwipeComponent";
import YearRange from "components/YearRange";
import Button from "components/Base/Button";
import Dot from "components/Dot";

import useWindowSize from "hooks/useWindowSize";

import ChevronIcon6 from "assets/icons/chevron-left-icon-6.svg";
import ChevronIcon from "assets/icons/chevron-icon.svg";

interface props {
  items: ITimelineItem[];
}

const Circle = ({ items }: props) => {
  const base = "circle";
  const [activeIndex, setActiveIndex] = useState(0);
  const [totalRotation, setTotalRotation] = useState(0);
  const { tablet } = useWindowSize();

  const circleRef = useRef<HTMLDivElement>(null);

  const activeItem = useMemo(() => activeIndex + 1, [activeIndex]);
  const totalItems = useMemo(() => items.length, [items]);

  const actionsText = useMemo(() => {
    return `0${activeItem}/0${totalItems}`;
  }, [activeItem, totalItems]);

  const handleDotClick = (index: number) => {
    const angleStep = DEGREES_CIRCLE / items.length;
    const selectedAngle = TARGET_ANGLE + index * angleStep + totalRotation;

    let rotationAngle = selectedAngle - TARGET_ANGLE;
    let resultAngle = DEGREES_CIRCLE - rotationAngle;

    if (resultAngle > HALF_CIRCLE) {
      resultAngle -= DEGREES_CIRCLE;
    } else if (resultAngle < -HALF_CIRCLE) {
      resultAngle += DEGREES_CIRCLE;
    }

    setTotalRotation((prevRotation) => prevRotation + resultAngle);

    if (circleRef.current) {
      circleRef.current.style.transform = `rotate(${
        totalRotation + rotationAngle
      }deg)`;
    }

    setActiveIndex(index);
  };

  return (
    <div className={`${base}__container`}>
      {!!items && <YearRange activeIndex={activeIndex} items={items} />}
      {tablet && <div className={`${base}__divider`} />}
      {!tablet && (
        <div
          className={base}
          ref={circleRef}
          style={{ transform: `rotate(${totalRotation}deg) ` }}
        >
          {items.map((item, index, array) => {
            const radius = RADIUS_CIRCLE;
            const angleStep = DEGREES_CIRCLE / items.length;
            const angle = TARGET_ANGLE + index * angleStep;
            const angleRad = (angle * Math.PI) / HALF_CIRCLE;

            const x = Math.cos(angleRad) * radius;
            const y = Math.sin(angleRad) * radius;

            const dot: IDot = {
              positon: {
                x,
                y,
              },
              active: index === activeIndex,
              totalRotation,
              index,
              currentEvent: index + 1,
              totalEvents: array.length,
              event: item,
            };

            return (
              <Dot key={item.id} handleDotClick={handleDotClick} dot={dot} />
            );
          })}
        </div>
      )}
      <div className={`${base}__actions`}>
        <div className={`${base}__actions-text`}>{actionsText}</div>
        <div className={`${base}__actions-buttons`}>
          <Button
            onClick={() => {
              const newIndex = activeIndex - 1;
              setActiveIndex(newIndex);
              handleDotClick(newIndex);
            }}
            disabled={activeItem === 1}
            className={`${base}__left`}
          >
            <span>{tablet ? <ChevronIcon6 /> : <ChevronIcon />}</span>
          </Button>
          <Button
            onClick={() => {
              const newIndex = activeIndex + 1;
              setActiveIndex(newIndex);
              handleDotClick(newIndex);
            }}
            disabled={activeItem === totalItems}
            className={`${base}__right`}
          >
            <span>{tablet ? <ChevronIcon6 /> : <ChevronIcon />}</span>
          </Button>
        </div>
      </div>
      {tablet && (
        <PaginationDots
          setActiveIndex={setActiveIndex}
          activeIndex={activeIndex}
          totalItems={items.length}
        />
      )}
      <SwipeComponent items={items} activeIndex={activeIndex} />
    </div>
  );
};

export default Circle;
