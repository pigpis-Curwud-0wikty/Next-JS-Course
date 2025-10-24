import React from "react";
import Image from "next/image";
import CloudImage from "../../../public/cloud-hosting.png";

const page = () => {
  return (
    <div className="fix-height container m-auto">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-gray-800 p-5">About Page</h1>
        <p className="px-5 text-gray-600">
          The best web hosting solution for your online success.
        </p>
      </div>
    </div>
  );
};

export default page;
