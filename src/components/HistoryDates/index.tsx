import React from "react";

import { timelineData } from "mockData/timeLine";

import useWindowSize from "hooks/useWindowSize";

import GradientLine from "components/GradientLine";
import Circle from "components/Circle";
import Lines from "components/Lines";

const HistoryDates = () => {
  const base = "history-dates";
  const { tablet } = useWindowSize();

  return (
    <div className={base}>
      <div className={`${base}__header`}>
        {!tablet && <GradientLine />}
        <h2 className={`${base}__title`}>Исторические даты</h2>
      </div>

      {!tablet && <Lines />}
      <Circle items={timelineData} />
    </div>
  );
};
export default HistoryDates;
