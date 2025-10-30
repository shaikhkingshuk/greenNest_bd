import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { user, setUser, loading } = useContext(AuthContext);

  // console.log("The user we get : ", user);
  if (loading) {
    return <p className="text-center">Loading profile...</p>;
  }

  // const [name, setName] = useState(user?.displayName || "");
  // const [photoURL, setPhotoURL] = useState(user?.photoURL || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    const displayName = e.target.name.value
      ? e.target.name.value
      : user.displayName;
    const photoURL = e.target.photo.value
      ? e.target.photo.value
      : user.photoURL;

    // console.log(displayName, photoURL);
    // console.log("hello");
    // console.log(auth.currentUser);
    updateProfile(auth.currentUser, {
      displayName,
      photoURL,
    })
      .then(() => {
        toast.success("Profile updated...");
        setUser({
          ...auth.currentUser,
          displayName,
          photoURL,
        });
      })
      .catch((error) => {
        toast.error(error.code);
      });
  };

  // console.log(user);
  return (
    <div className="p-4 flex flex-col md:flex-row md:gap-20 lg:gap-30 min-h-screen justify-center items-center ">
      <div className="card bg-black/30 max-w-96 w-full shadow-sm md:mb-40">
        <figure className="px-10 pt-10">
          <img
            src={user?.photoURL}
            alt="User"
            className="rounded-full w-25 h-25"
          />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="h-10 card-title">{user?.displayName}</h2>
          <h2 className="h-10 card-title">{user?.email}</h2>
        </div>
      </div>
      <div className="mt-10 md:mt-0 md:mb-40 max-w-85 w-full ">
        <form onSubmit={handleSubmit}>
          <div className="card bg-black/30 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <fieldset className="fieldset">
                {/* Name */}

                <label className="label font-black text-[14px]">Name</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Name"
                  name="name"
                  // value={user?.displayName}
                />
                <label className="label font-black text-[14px]">
                  Photo URL
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="Photo URL"
                  name="photo"
                  // value={user?.photoURL}
                />

                <button type="submit" className="btn btn-neutral mt-4">
                  Update Profile
                </button>
              </fieldset>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MyProfile;
