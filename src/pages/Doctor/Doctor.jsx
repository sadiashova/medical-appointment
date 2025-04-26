import React from "react";
import { MdCastForEducation } from "react-icons/md";
import { Link } from "react-router";

const Doctor = ({ singleDoctor }) => {
  const { name, image, education, registrationNumber } = singleDoctor;
  return (
    <div className="">
      <div className="card bg-base-100 shadow-sm">
        <figure>
          <img
            className="w-[347px] h-[248px] rounded-2xl mt-8"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {name}
            <div className="badge badge-secondary">NEW</div>
          </h2>
          <p>{education}</p>
          <div className="border-1 border-[#0F0F0F1A] border-dashed"></div>
          <h1 className="text-[18px] font-[500]">
            {" "}
            Reg No: {registrationNumber}
          </h1>

          <Link to={`/DoctorDetails/${registrationNumber}`}>
            <div className="card-actions">
              <button
                type="button"
                className="text-[20px] font-[700] w-full border border-[#176AE5] rounded-[99px] py-2 mt-3 text-[#176AE5] cursor-pointer hover:bg-blue-600 ease-in duration-300 hover:text-white"
              >
                View Details
              </button>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Doctor;
