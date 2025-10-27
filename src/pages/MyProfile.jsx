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
    console.log("hello");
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
    <div className="flex flex-row gap-30 min-h-screen justify-center items-center ">
      <div className="card bg-black/30 w-96 shadow-sm mb-40">
        <figure className="px-10 pt-10">
          <img src={user?.photoURL} alt="User" className="rounded-full h-25" />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="h-10 card-title">{user.displayName}</h2>

          <div className="card-actions">
            <h1 className="btn btn-primary">Welcome</h1>
          </div>
        </div>
      </div>
      <div className="mb-40 min-w-80 ">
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
                  Update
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
