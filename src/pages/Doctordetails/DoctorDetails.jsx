import React from "react";
import { useLoaderData, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

const DoctorDetails = () => {
  const { RegNo } = useParams();
  const navigate = useNavigate();

  const data = useLoaderData();
  const singleDoctor = data.find(
    (doctor) => doctor.registrationNumber == RegNo
  );
  const {
    image,
    name,
    education,
    hospitalName,
    registrationNumber,
    consultationFee,
  } = singleDoctor;

  const handleBook = () => {
    const existingBookings =
      JSON.parse(localStorage.getItem("doctorInfo")) || [];

    const isAlreadyBooked = existingBookings.some(
      (booking) => booking.registrationNumber === registrationNumber
    );

    // console.log("isAlreadyBooked", isAlreadyBooked);

    if (isAlreadyBooked) {
      toast.error("You have already booked an appointment with this doctor.");
      return;
    }

    const newBooking = { name, education, consultationFee, registrationNumber };

    const updatedBookings = [...existingBookings, newBooking];

    localStorage.setItem("doctorInfo", JSON.stringify(updatedBookings));
    toast("Successfully Booked !")
    navigate(`/bookDetails/${registrationNumber}`);
  };

  return (
    <div className="b">
      <div className="bg-[#ffffff] rounded-2xl p-10 mx-20 mt-11">
        <h1 className="text-[32px] font-bold text-center mb-3">
          Doctor’s Profile Details
        </h1>
        <p className="text-center">His practice focuses on preventative care, chronic disease management such as diabetes, hypertension, <br /> and cardiovascular conditions, and complex diagnostic evaluations.
        </p>
      </div>
      <div className="flex gap-10 bg-[#ffffff] mx-20 my-11 rounded-2xl p-12">
        <div>
          <img className="w-[335px] h-[383px] rounded-2xl" src={image} alt="" />
        </div>
        <div>
          <h1 className="text-[28px] font bold ">{name}</h1>
          <p className="my-2">{education}</p>
          <p>
            Working at <br />{" "}
            <span className="text-[32px] font bold mb-2">{hospitalName}</span>
          </p>
          <div className="border-1 border-[#0F0F0F1A] border-dashed my-3"></div>
          <p>Reg No: {registrationNumber}</p>
          <div className="border-1 border-[#0F0F0F1A] border-dashed my-3"></div>
          <h4>
            ConsultationFee: {consultationFee} (incl.vat) per consultation
          </h4>
        </div>
      </div>
      <div className="bg-[#ffffff] mx-20 p-8 rounded-2xl">
        <h1 className="text-[32px] font-bold text-center mb-3">
          Book an Appointment
        </h1>
        <div className="border-1 border-[#0F0F0F1A] border-dashed my-2"></div>
        <div className="flex justify-between mt-3">
          <button>Availability</button>
          <button className="bg-[#09982F1A] text-[#09982F] rounded-[99px] p-2">
            Doctor Available Today
          </button>
        </div>
        <div className="border-1 border-[#0F0F0F1A] border-dashed my-3"></div>
        <p className="bg-[#FFA0001A] text-[#FFA000] w-[1000px] rounded-[99px] p-1 my-4">
          Due to high patient volume, we are currently accepting appointments
          for today only. We appreciate your understanding and cooperation.
        </p>
        <button
          onClick={handleBook}
          type="button"
          className="text-[20px] font-[700] w-full border bg-[#176AE5] 
            rounded-[99px] py-2 text-white mt-4 cursor-pointer hover:bg-blue-800 ease-in duration-300"
        >
          Book Appoinment Now
        </button>
      </div>
    </div>
  );
};

export default DoctorDetails;
