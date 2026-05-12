import React from "react";
import { FaRocket } from "react-icons/fa6";

const SimpleForm = () => {
  return (
    <div className="bg-white  flex justify-center items-center">
      <div className="bg-[#F0F2FC]  h-auto w-full flex flex-row justify-center items-center">
        {/* left */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-md bg-[#FFDAD4] px-3 py-1 text-[#842417]">
            <FaRocket size={12} />
            <span>We are hiring</span>
          </p>
          <p className="text-[48px] text-[#070941] font-bold">
            Shape the future of <span className="text-[#A43B2C]">fluid  <br/> Transit</span>.
          </p>
          <p className="max-w-[550px] text-[16px] text-[#46464F] ">Join a team of visionaries, engineers, and designers dedicated to
making bus travel a premium, seamless experience for everyone. We
value innovation, elegance, and the art of the journey.</p>
        </div>
        {/* right */}
        <div >
          <img src="/Container.png" alt="" className="w-[544px]  h-[600px]"/>
        </div>
      </div>
    </div>
  );
};

export default SimpleForm;
