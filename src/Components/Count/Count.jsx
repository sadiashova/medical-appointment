import React from "react";
import CountUp from "react-countup";

const Count = () => {
  return (
    <div>
      <h1 className="text-[32px] font-bold text-center mt-20 mb-4">
        We Provide Best Medical Services
      </h1>
      <p className="text-center mb-11">
        Our platform connects you with verified, experienced doctors across
        various specialties — all at your convenience.{" "}
      </p>
      <div className="flex justify-center items-center gap-20 container mx-auto">
        <div className="bg-[#ffffff] w-[302px] h-[283px] items-center px-20 py-11 rounded-2xl">
          <img src="../../../C001-assets/success-doctor.png" alt="" />
          <h1 className="text-[64px] font-bold">
            <CountUp end={199} duration={10} />+
          </h1>
          <p>Total Doctors</p>
        </div>
        <div className="bg-[#ffffff] w-[302px] h-[283px] items-center px-20 py-11 rounded-2xl">
          <img src="../../../C001-assets/success-review.png" alt="" />
          <h1 className="text-[64px] font-bold">
            <CountUp end={467} duration={50} delay={0.5} />+
          </h1>
          <p>Total Reviews</p>
        </div>
        <div className="bg-[#ffffff] w-[302px] h-[283px] items-center px-20 py-11 rounded-2xl">
          <img src="../../../C001-assets/success-patients.png" alt="" />
          <h1 className="text-[64px] font-bold">
            <CountUp end={1900} duration={25} delay={1} />+
          </h1>
          <p>Total Patients</p>
        </div>
        <div className="bg-[#ffffff] w-[302px] h-[283px] px-20 py-11 items-center rounded-2xl">
          <img src="../../../C001-assets/success-staffs.png" alt="" />
          <h1 className="text-[64px] font-bold">
            <CountUp end={300} duration={14} delay={1.5} />+
          </h1>
          <p>Total Staffs</p>
        </div>
      </div>
    </div>
  );
};

export default Count;