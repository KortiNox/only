import classNames from "classnames";
import { Swiper, SwiperSlide } from "swiper/react";
import React, { useEffect, useRef, useState } from "react";

import { ITimelineItem } from "types/main";

import ChevronIcon10 from "assets/icons/chevron-right-icon-10.svg";

import useWindowSize from "hooks/useWindowSize";

import Button from "components/Base/Button";

import "swiper/css/navigation";
import "swiper/css";

interface props {
  items: ITimelineItem[];
  activeIndex: number;
}

const SwipeComponent = ({ items, activeIndex }: props) => {
  const base = "swipe-component";
  const [slides, setSlises] = useState<ITimelineItem | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [show, setShow] = useState(true);
  const swiperRef = useRef<any>(null);
  const { tablet } = useWindowSize();

  useEffect(() => {
    setShow(false);
    setTimeout(() => {
      swiperRef.current.swiper.slideTo(0);
      setSlises(items[activeIndex]);
    }, 500);
  }, [activeIndex]);

  useEffect(() => {
    setTimeout(() => setShow(true), 300);
  }, [slides]);

  return (
    <div className={classNames(`${base}__container`, { show })}>
      <Swiper
        ref={swiperRef}
        spaceBetween={80}
        slidesPerView={tablet ? 1.5 : 3}
        onReachBeginning={() => setIsBeginning(true)}
        onReachEnd={() => setIsEnd(false)}
        onSlideChange={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
      >
        {!!slides &&
          slides.events?.map((event, index) => (
            <SwiperSlide className={`${base}__slide-wrapper`} key={index}>
              <div className={`${base}__slide`}>
                <h3 className={`${base}__slide-title`}>{event.year}</h3>
                <p className={`${base}__slide-description`}>{event.event}</p>
              </div>
            </SwiperSlide>
          ))}
      </Swiper>
      {!isBeginning && !tablet && (
        <Button
          mode="white"
          onClick={() => {
            swiperRef.current?.swiper.slidePrev();
          }}
          className={`${base}__button-left`}
        >
          <ChevronIcon10 />
        </Button>
      )}
      {!isEnd && !tablet && (
        <Button
          mode="white"
          onClick={() => swiperRef.current?.swiper.slideNext()}
          className={`${base}__button-right`}
        >
          <ChevronIcon10 />
        </Button>
      )}
    </div>
  );
};
export default SwipeComponent;
