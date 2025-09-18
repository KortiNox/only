import classNames from "classnames";
import React, { HTMLAttributes, ReactNode } from "react";

interface props extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className: string;
  disabled?: boolean;
  buttonRef?: React.RefObject<null>;
  mode?: "white";
}

const Button = ({
  children,
  className,
  disabled,
  buttonRef,
  mode,
  ...rest
}: props) => {
  const base = "button-base";

  return (
    <button
      {...rest}
      ref={buttonRef}
      disabled={disabled}
      className={classNames(base, {
        [`${base}__${className}`]: className,
        [`mode-${mode}`]: mode,
      })}
    >
      {children}
    </button>
  );
};
export default Button;
