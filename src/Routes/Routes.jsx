import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Errorpage from "../pages/Errorpage/Errorpage";
import DoctorDetails from "../pages/Doctordetails/DoctorDetails";
import BookDetails from "../pages/BookDetails/BookDetails";
import Home from "../pages/Home/Home";
import BookingCard from "../Components/BookingCard/BookingCard";
import Blog from "../pages/Home/Blog";
import Contack from "../pages/BookDetails/Contack";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <Errorpage />,
    children: [
      {
        index: true, 
        element: <Home />,
        loader: () => fetch("/doctorsData.json"),
      },
      {
        path:'/my-booking',
        element:<BookDetails/>
      },
      {
        path:'/Blogs',
        element:<Blog/>
      },
      {
        path:'/Contact',
        element:<Contack/>
      },
      {
        path: "doctorDetails/:RegNo",
        loader: () => fetch("/doctorsData.json"),
        element: <DoctorDetails />,
      },
      {
        path: "bookDetails/:registrationNumber",
        loader: () => fetch("/doctorsData.json"),
        element: <BookDetails />,
      },
      {
        path: "my-booking",
        element: <BookingCard />,
      },
    ],
  },
]);
