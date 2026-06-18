import React from "react";

const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex gap-2 items-center mb-3">
      <p className="text-black sm:text-2xl text-xl  font-medium title-aclonica">
        {text1}{" "}
        <span className="text-black font-medium title-aclonica">{text2}</span>
      </p>
    </div>
  );
};

export default Title;
