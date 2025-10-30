import {
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import React, { useContext, useRef, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { auth } from "../firebase/firebase.config";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  // const [user, setUser] = useState(null);
  const { setUser } = useContext(AuthContext);
  const [show, setShow] = useState(false);

  const emailRef = useRef(null);
  const navigate = useNavigate();

  const location = useLocation();
  // console.log(location);
  const from = location.state || "/";

  const provider = new GoogleAuthProvider();
  const handleGoogleSignIn = (e) => {
    e.preventDefault();
    signInWithPopup(auth, provider)
      .then((res) => {
        setUser(res.user);
        console.log(res.user);
        toast.success("loggedin successfully");
        navigate(from);
      })
      .catch((error) => toast.error(error.code));
  };

  const handleForget = (e) => {
    e.preventDefault();
    const email = emailRef.current.value;
    sendPasswordResetEmail(auth, email)
      .then(() => toast.success("Check your email to reset password"))
      .catch((error) => toast.error(error.code));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    signInWithEmailAndPassword(auth, email, password)
      .then((res) => {
        // if (!res.user.emailVerified) {
        //   toast.error("Your email is not varified for this account...");
        //   return;
        // }...........removed
        // console.log(res.user.emailVerified);
        toast.success("Logged in successfully...");
        setUser(res.user);
        // console.log(res.user);
        navigate(from);
      })
      .catch((error) => {
        toast.error(error.code, error.message);
        // console.log(error.message);
      });
  };
  // console.log(user);
  return (
    <div>
      {/* Login form starts */}
      <div className="hero  min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse  ml-0 lg:ml-20 ">
          <div className="text-center lg:text-left ">
            <h1 className="text-5xl font-bold">Login now!</h1>
            <p className="py-6">
              Step into the green world! Learn about indoor plants, nurture your
              passion, and get expert consultation to grow beautifully.
            </p>
          </div>
          <div className="card bg-black/40 w-full max-w-sm shrink-0 shadow-2xl ">
            <div className="card-body">
              <form onSubmit={handleLogin}>
                <fieldset className="fieldset ">
                  {/* Email */}

                  <label className="label font-bold text-[15px]">Email</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="Email"
                    name="email"
                    ref={emailRef}
                  />

                  {/* Password */}

                  <label className="label font-bold text-[15px]">
                    Password
                  </label>
                  <div>
                    <input
                      type={show ? "text" : "password"}
                      className="input pr-10"
                      placeholder="Password"
                      name="password"
                    ></input>
                    <span
                      onClick={() => setShow(!show)}
                      className="absolute right-12 bottom-51 cursor-pointer z-100"
                    >
                      {show ? (
                        <FaEyeSlash size={15}></FaEyeSlash>
                      ) : (
                        <FaEye size={15}></FaEye>
                      )}
                    </span>
                  </div>
                  <div className="border border-gray-700  mt-5"></div>
                  <div className="mb-5">
                    <button
                      type="button"
                      onClick={handleForget}
                      className="hover:underline cursor-pointer"
                    >
                      Forget Password?
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-neutral bg-black/50 border-none "
                  >
                    Sign up
                  </button>
                </fieldset>
              </form>
              <button onClick={handleGoogleSignIn} className="btn btn-white">
                <FcGoogle className="text-xl" />
                Google sign-in
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Login form ends */}
    </div>
  );
};

export default Login;
