import React from "react";
import { FaRocket } from "react-icons/fa6";

const heroCopy = {
  badge: "We are hiring",
  title: "Shape the future of",
  highlight: "Fluid Transit",
  description:
    "Join a team of visionaries, engineers, and designers dedicated to making bus travel a premium, seamless experience for everyone. We value innovation, elegance, and the art of the journey.",
};

const Career = () => {
  return (
    <section className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-white px-6 py-16">
      <div className="flex w-full max-w-6xl flex-col-reverse items-center justify-between gap-12 rounded-[32px] bg-[#F0F2FC] px-8 py-12 md:flex-row md:px-14">
        <div className="max-w-[550px]">
          <p className="inline-flex items-center gap-2 rounded-md bg-[#FFDAD4] px-3 py-1 text-sm font-medium text-[#842417]">
            <FaRocket size={12} />
            <span>{heroCopy.badge}</span>
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-[#070941] md:text-[56px]">
            {heroCopy.title}{" "}
            <span className="text-[#A43B2C]">{heroCopy.highlight}</span>.
          </h1>

          <p className="mt-5 max-w-[520px] text-base leading-7 text-[#46464F]">
            {heroCopy.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button className="rounded-full bg-[#A43B2C] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#A43B2C]/20 transition hover:bg-[#842417]">
              View Openings
            </button>
            <button className="rounded-full border border-[#D6D8E7] bg-white px-6 py-3 text-sm font-semibold text-[#070941] transition hover:border-[#A43B2C] hover:text-[#A43B2C]">
              Our Culture
            </button>
          </div>
        </div>

        <div className="w-full max-w-[500px]">
          <img
            src="/Container.png"
            alt="Modern transit office overlooking a city skyline"
            className="h-auto w-full rounded-[28px] object-cover shadow-2xl shadow-[#070941]/20"
          />
        </div>
      </div>
    </section>
  );
};

export default Career;
