import React, { useState } from "react";
import { toast } from "react-toastify";
import { auth } from "../firebase/firebase.config";
import {
  createUserWithEmailAndPassword,
  // sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router";

const Register = () => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const displayName = e.target.name.value;
    const photoURL = e.target.photo.value;
    // console.log("ffdsf", { email, password, displayName, photoURL });
    // return;

    const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegEx.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const passRegEx = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    if (!passRegEx.test(password)) {
      toast.error(
        "Password must be at least 6 characters long and include both an uppercase and a lowercase letter."
      );
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        updateProfile(result.user, {
          displayName,
          photoURL,
        })
          .then(() => {
            toast.success("profile info added");
            // sendEmailVerification(result.user)
            //   .then(() => toast.success("Email varification sent..."))
            //   .catch((errors) => console.log(errors.code, errors.message));
            // .......removed email varification following given instruction
            navigate("/");
          })
          .catch(() => {
            // console.log(val.code, val.message);
          });
        // console.log(result);
        toast.success("Successfully signed-in...");
      })
      .catch((error) => {
        toast.success(error.message);
        // console.log(error.code, error.message);
      });
  };
  return (
    <div>
      {/* Login form starts */}
      <div className="hero  min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse  ml-0 lg:ml-20 ">
          <div className="text-center lg:text-left ">
            <h1 className="text-5xl font-bold">Register now!</h1>
            <p className="py-6">
              Join our green community today! Discover, learn, and grow with us
              as you start your journey toward a healthier and more beautiful
              living space.
            </p>
          </div>
          <div className="card bg-black/40 w-full max-w-sm shrink-0 shadow-2xl ">
            <div className="card-body">
              <form onSubmit={handleRegister}>
                <fieldset className="fieldset ">
                  {/* Name */}

                  <label className="label font-bold text-[15px]">Name</label>
                  <input
                    type="test"
                    className="input"
                    placeholder="Name"
                    name="name"
                  />
                  {/* Photo URL */}

                  <label className="label font-bold text-[15px]">
                    Photo URL
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Photo URL"
                    name="photo"
                  />
                  {/* Email */}

                  <label className="label font-bold text-[15px]">Email</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="Email"
                    name="email"
                  />

                  {/* Password */}

                  <label className="label font-bold text-[15px]">
                    Password
                  </label>
                  <div>
                    <input
                      type={show ? "text" : "password"}
                      className="input pr-9"
                      placeholder="Password"
                      name="password"
                    ></input>
                    <span
                      onClick={() => setShow(!show)}
                      className="absolute right-11 bottom-33 cursor-pointer z-100"
                    >
                      {show ? (
                        <FaEyeSlash size={15}></FaEyeSlash>
                      ) : (
                        <FaEye size={15}></FaEye>
                      )}
                    </span>
                  </div>
                  <div className="border border-gray-700  my-5"></div>
                  <button
                    type="submit"
                    className="btn btn-neutral bg-black/50 border-none "
                  >
                    Sign up
                  </button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* Login form ends */}
    </div>
  );
};

export default Register;
