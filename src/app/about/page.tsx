import React from "react";
import Image from "next/image";
import CloudImage from "../../../public/cloud-hosting.png";

const page = () => {
  return (
    <div className="container m-auto flex flex-col justify-between items-center px-5 md:flex-row">
      <div>
        <Image src={CloudImage} alt="cloud" width={500} height={500} priority />
      </div>
      
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold text-gray-800 p-5">About Page</h1>
        <p className="px-5 text-gray-600">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex ducimus
          ab cupiditate quo tempore molestiae temporibus hic voluptatum possimus
          ea numquam, dolore saepe sunt ratione fugiat labore iusto delectus
          velit!
        </p>
      </div>
    </div>
  );
};

export default page;
