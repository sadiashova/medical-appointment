import React, { useState, Suspense } from "react";
import Doctor from "../Doctor/Doctor";

const Doctors = ({ data }) => {
  const [showAll, setShowAll] = useState(false);

  const handleViewAll = () => {
    setShowAll(true);
  };

  const handleViewLess = () => {
    setShowAll(false);
  };

  const doctorsToShow = showAll ? data : data.slice(0, 6);

  return (
    <div>
      <h1 className="text-[40px] font-bold text-center mt-[80px] plus-font">
        Our Best Doctors
      </h1>
      <p className="text-center mb-11 plus-font">
        Our platform connects you with verified, experienced doctors across
        various specialties — all at your convenience. Whether it's a <br />{" "}
        routine checkup or urgent consultation, book appointments in minutes and
        receive quality care you can trust.
      </p>

      <Suspense fallback={<span>Loading....</span>}>
        <div className="grid grid-cols-3 container mx-auto gap-12">
          {doctorsToShow.map((singleDoctor) => (
            <Doctor
              key={singleDoctor.registrationNumber}
              singleDoctor={singleDoctor}
            />
          ))}
        </div>
      </Suspense>

      <div className="text-center mt-5">
        {!showAll ? (
          <button
            onClick={handleViewAll}
            className="text-[18px] font-[700] border border-[#176AE5] rounded-[99px] py-2 px-6 text-[#176AE5] cursor-pointer hover:bg-blue-600 ease-in duration-300 hover:text-white"
          >
            View All
          </button>
        ) : (
          <button
            onClick={handleViewLess}
            className="text-[18px] font-[700] border border-[#176AE5] rounded-[99px] py-2 px-6 text-[#176AE5] cursor-pointer hover:bg-blue-600 ease-in duration-300 hover:text-white"
          >
            View Less
          </button>
        )}
      </div>
    </div>
  );
};

export default Doctors;
