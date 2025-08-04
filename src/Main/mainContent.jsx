import React from "react";
import Banner from "../assets/Banner.png";

function Main() {
  return (
    <>
      <div className="relative">
        <img
          className="object-cover h-[30em] w-full brightness-50"
          src={Banner}
          alt="banner"
        />

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center px-4">
          <h2 className="text-2xl font-medium mb-2">Welcome To</h2>
          <h1 className="text-4xl font-medium tracking-wider mb-3">
            Helping Hands NGO
          </h1>
          <h3 className="text-lg font-normal">
            Together, we can make a difference
          </h3>
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <button className="bg-white text-black px-4 py-2 font-medium text-sm rounded-full">
              Donate Now
            </button>
            <button className="bg-white text-black px-4 py-2 font-medium text-sm rounded-full">
              Become a Volunteer
            </button>
          </div>
        </div>
      </div>

      <div className="w-full px-6 md:px-20 py-10">
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          <div>
            <h2 className="text-2xl font-medium">About Us</h2>
            <p className="my-4 text-sm">
              Helping Hands is a non-profit organization founded in 2015. <br />
              Our mission is to provide education, healthcare, and livelihood{" "}
              <br />
              to underprivileged children and women across India.
            </p>
            <ul className="text-sm mt-5 list-disc ml-5 leading-6">
              <li>Education Drives</li>
              <li>Healthcare Camps</li>
              <li>Women Empowerment Workshops</li>
              <li>Skill Development Programs</li>
            </ul>
          </div>

          <div className="text-center w-full lg:w-1/2">
            <h1 className="text-2xl font-normal">Volunteer Form</h1>
            <h5 className="font-medium text-sm mb-3">Join Our Team</h5>
            <form className="flex flex-col gap-3">
              <input
                className="border-2 border-gray-600 px-3 py-2 rounded-lg"
                type="text"
                placeholder="Type your name"
              />
              <input
                className="border-2 border-gray-600 px-3 py-2 rounded-lg"
                type="email"
                placeholder="Type your email"
              />
              <input
                className="border-2 border-gray-600 px-3 py-2 rounded-lg"
                type="number"
                placeholder="Type your phone number"
              />
              <textarea
                className="border-2 border-gray-600 px-3 py-2 rounded-lg"
                placeholder="Tell us about yourself"
              ></textarea>
              <button
                className="px-4 bg-blue-400 rounded-full text-white py-2 font-medium"
                type="submit"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
