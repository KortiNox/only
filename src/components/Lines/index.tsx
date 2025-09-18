import React from "react";

const Lines = () => {
  const base = "lines";

  return (
    <div className={`${base}__container`}>
      <div className={`${base}__line ${base}__line-top`}></div>
      <div className={`${base}__line ${base}__line-left`}></div>
    </div>
  );
};
export default Lines;
