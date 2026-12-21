import React from "react";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <>
      <Link to={"/"}>
        <div className="flex items-center shrink-0 gap-4">
          <img
            src="/images/logo.jpg"
            alt="Shri Vyankatesh Engg & Infra"
            className="h-20 sm:h-20 w-auto object-contain rounded-full hover:border-amber-500 border-2 border-amber-400"
          />
          <h1 className="text-2xl font-extrabold sm:text-3xl">
            Shri Vyankatesh{" "}
            <p className="text-amber-900 text-[15px] font-bold">
              Engineering & Infra solution
            </p>
          </h1>
        </div>
      </Link>
    </>
  );
};

export default Logo;
