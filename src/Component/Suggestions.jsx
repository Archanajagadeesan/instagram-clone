import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import alex from "../assets/profiles/alex.webp";
import sophia from "../assets/profiles/sophia.webp";
import daniel from "../assets/profiles/daniel.webp";
import emma from "../assets/profiles/emma.webp";
import james from "../assets/profiles/james.webp";

const profileImages = {
  "alex.webp": alex,
  "sophia.webp": sophia,
  "daniel.webp": daniel,
  "emma.webp": emma,
  "james.webp": james,
};

const CURRENT_USER_ID = 101;


/* =========================================================
   SINGLE SUGGESTION USER
========================================================= */

function SuggestionUser({
  user,
  initialFollowing,
}) {
  const navigate = useNavigate();

  // Changed this line
  const [following, setFollowing] = useState(
    () => initialFollowing
  );

  const [loading, setLoading] = useState(false);


  /* ================= FOLLOW ================= */

  const handleFollow = async (event) => {
    event.stopPropagation();

    if (loading || following) return;

    // Change UI immediately
    setFollowing(true);

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:3000/followers",
        {
          userId: CURRENT_USER_ID,
          followingId: Number(user.profileId),
        }
      );

    } catch (error) {
      console.error("Follow error:", error);

      // If request fails, return to Follow
      setFollowing(false);

    } finally {
      setLoading(false);
    }
  };


  /* ================= UNFOLLOW ================= */

  const handleUnfollow = async (event) => {
    event.stopPropagation();

    if (loading || !following) return;

    // Change UI immediately
    setFollowing(false);

    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:3000/followers?userId=${CURRENT_USER_ID}&followingId=${Number(
          user.profileId
        )}`
      );

      if (response.data.length === 0) {
        return;
      }

      const followerId = response.data[0].id;

      await axios.delete(
        `http://localhost:3000/followers/${followerId}`
      );

    } catch (error) {
      console.error("Unfollow error:", error);

      // If delete fails, return to Following
      setFollowing(true);

    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="flex items-center justify-between w-full">

      {/* ================= USER ================= */}

      <div
        className="
          flex
          items-center
          gap-3
          min-w-0
          cursor-pointer
        "
        onClick={() =>
          navigate(`/profile/${user.profileId}`)
        }
      >

        <img
          src={profileImages[user.profilePicture]}
          alt={user.username}
          className="
            w-10
            h-10
            rounded-full
            object-cover
            flex-shrink-0
          "
        />

        <div className="min-w-0">

          <p
            className="
              text-sm
              font-semibold
              text-gray-900
              truncate
            "
          >
            {user.username}
          </p>

          <p className="text-xs text-gray-500">
            Suggested for you
          </p>

        </div>

      </div>


      {/* ================= FOLLOW / UNFOLLOW ================= */}

      {!following ? (

        <button
          type="button"
          disabled={loading}
          onClick={handleFollow}
          className="
            w-[48px]
            text-xs
            font-semibold
            text-blue-500
            hover:text-blue-700
            flex-shrink-0
            ml-3
            text-center
            disabled:opacity-50
          "
        >
          Follow
        </button>

      ) : (

        <div
          className="
            flex
            items-center
            gap-3
            flex-shrink-0
            ml-3
          "
        >

          {/* FOLLOWING */}

          <span
            className="
              text-xs
              font-semibold
              text-gray-500
              whitespace-nowrap
            "
          >
            Following
          </span>


          {/* UNFOLLOW */}

          <button
            type="button"
            disabled={loading}
            onClick={handleUnfollow}
            className="
              w-[58px]
              text-xs
              font-semibold
              text-blue-500
              hover:text-blue-700
              text-center
              disabled:opacity-50
            "
          >
            Unfollow
          </button>

        </div>

      )}

    </div>
  );
}


/* =========================================================
   SUGGESTIONS
========================================================= */

function Suggestions() {
  console.log("SUGGESTIONS RENDERED");

  const navigate = useNavigate();

  const [suggestions, setSuggestions] = useState([]);
  const [followers, setFollowers] = useState([]);


  /* ================= FETCH DATA ================= */

  useEffect(() => {

    const fetchData = async () => {

      try {

        const suggestionsResponse =
          await axios.get(
            "http://localhost:3000/suggestions"
          );

        const followersResponse =
          await axios.get(
            "http://localhost:3000/followers"
          );

        setSuggestions(
          suggestionsResponse.data
        );

        setFollowers(
          followersResponse.data
        );

      } catch (error) {

        console.error(
          "Error fetching suggestions:",
          error
        );

      }

    };

    fetchData();

  }, []);


  return (
    <div className="w-full">

      {/* ================= YOUR PROFILE ================= */}

      <div
        className="
          flex
          items-center
          justify-between
          w-full
        "
      >

        <div
          className="
            flex
            items-center
            gap-3
            min-w-0
            cursor-pointer
          "
          onClick={() =>
            navigate(`/profile/${CURRENT_USER_ID}`)
          }
        >

          <img
            src={alex}
            alt="alex_morgan"
            className="
              w-12
              h-12
              rounded-full
              object-cover
              flex-shrink-0
            "
          />

          <p
            className="
              text-sm
              font-semibold
              text-gray-900
              truncate
            "
          >
            alex_morgan
          </p>

        </div>


        <button
          type="button"
          className="
            text-xs
            font-semibold
            text-blue-500
          "
        >
          Switch
        </button>

      </div>


      {/* ================= HEADER ================= */}

      <div
        className="
          flex
          items-center
          justify-between
          mt-7
          mb-5
        "
      >

        <p
          className="
            text-sm
            font-semibold
            text-gray-500
          "
        >
          Suggestions for you
        </p>


        <button
          type="button"
          className="
            text-xs
            font-semibold
            text-gray-900
          "
        >
          See All
        </button>

      </div>


      {/* ================= USERS ================= */}

      <div className="flex flex-col gap-5">

        {suggestions.map((user) => {

          const alreadyFollowing =
            followers.some(
              (follower) =>
                Number(follower.userId) ===
                  Number(CURRENT_USER_ID) &&
                Number(follower.followingId) ===
                  Number(user.profileId)
            );

          return (
            <SuggestionUser
              key={user.id}
              user={user}
              initialFollowing={alreadyFollowing}
            />
          );

        })}

      </div>

    </div>
  );
}


export default Suggestions;