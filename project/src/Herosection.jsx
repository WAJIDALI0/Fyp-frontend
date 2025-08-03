import React from "react";
import Globe from "./images/globe-dark.png";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

function Herosection() {
  return (
    <div className="position-relative bg-black text-white d-flex align-items-center justify-content-center min-vh-100 overflow-hidden">
      {/* Globe background */}
      <img
        src={Globe}
        alt="Globe"
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ objectFit: "cover", opacity: 0.1, zIndex: 0 }}
      />

      {/* Left Vertical Line + Dot */}
      <div
        className="position-absolute top-0 bottom-0 mb-4 d-none d-md-block"
        style={{
          left: "120px",
          width: "2px",
          backgroundColor: "#444",
          zIndex: 1,
        }}
      >
        <div
          className="bg-primary rounded-circle position-absolute"
          style={{
            width: "10px",
            height: "10px",
            top: "50%",
            left: "-4px",
            transform: "translateY(-50%)",
          }}
        />
      </div>

      {/* Right Vertical Line + Dot */}
      <div
        className="position-absolute top-0 bottom-0 mb-4 d-none d-md-block"
        style={{
          right: "120px",
          width: "2px",
          backgroundColor: "#444",
          zIndex: 1,
        }}
      >
        <div
          className="bg-primary rounded-circle position-absolute"
          style={{
            width: "10px",
            height: "10px",
            top: "5%",
            right: "-4px",
          }}
        />
      </div>

      {/* Social Icons */}
      <div
        className="position-absolute start-0 top-50 translate-middle-y d-none d-md-flex flex-column align-items-center ms-3"
        style={{ zIndex: 2 }}
      >
        {[FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, i) => (
          <a
            key={i}
            href="javascript:void(0);"
            className="text-white mb-3 fs-5"
            style={{ transition: "0.3s" }}
          >
            <Icon />
          </a>
        ))}
      </div>

      {/* Content */}
      <div className="container position-relative z-2">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8 text-center px-3 px-lg-5">
            <h1 className="display-5 fw-bold mb-4">
              Partner with <span className="text-primary">Tech Hub GB</span>
            </h1>
            <p className="lead text-light mb-4">
              to unlock your business’s full potential through custom web solutions, 
              and let us turn your ideas into reality
            </p>
            <button className="btn btn-primary btn-lg">Contact Us</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Herosection;
