import React from "react";

interface ButtonProps {
  clicked: (e?: any) => void;
  icon?: string | React.ReactNode;
  text?: string;
}

const Button: React.FC<ButtonProps> = (props) => {
  return (
    <div className="v360-menu-btns" onClick={props.clicked}>
      {typeof props.icon === "string" ? (
        <i className={props.icon}></i>
      ) : (
        props.icon
      )}
      {props.text}
    </div>
  );
};

export default Button;
