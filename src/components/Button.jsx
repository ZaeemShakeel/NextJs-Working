"use client";

const Button = () => {
  return (
    <>
      <button
        className="px-6 py-2 bg-black text-white rounded-lg m-3 cursor-pointer"
        onClick={() => alert("Button Clicked")}
      >
        Click Me!
      </button>
    </>
  );
};

export default Button;
