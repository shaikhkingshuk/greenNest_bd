import React from "react";

const Register = () => {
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
            <div className="card-body ">
              <fieldset className="fieldset">
                <label className="label font-bold text-[15px]">Email</label>
                <input type="email" className="input" placeholder="Email" />
                <label className="label font-bold text-[15px]">Password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Password"
                />
                <div className="border-gray-700 border-1  my-5"></div>
                <button className="btn btn-neutral ">Register</button>
              </fieldset>
            </div>
          </div>
        </div>
      </div>
      {/* Login form ends */}
    </div>
  );
};

export default Register;
