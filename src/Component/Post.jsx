import { memo,useEffect, useState } from "react";

import {
  FiHeart,
  FiMessageCircle,
  FiSend,
  FiMoreHorizontal,
  FiBookmark,
} from "react-icons/fi";

import alex from "../assets/profiles/alex.webp";
import sophia from "../assets/profiles/sophia.webp";
import daniel from "../assets/profiles/daniel.webp";
import emma from "../assets/profiles/emma.webp";
import james from "../assets/profiles/james.webp";

import post1 from "../assets/posts/post1.webp";
import post2 from "../assets/posts/post2.webp";
import post3 from "../assets/posts/post3.jpg";
import post4 from "../assets/posts/post4.webp";
import post5 from "../assets/posts/post5.jpg";

const profileImages = {
  "alex.webp": alex,
  "sophia.webp": sophia,
  "daniel.webp": daniel,
  "emma.webp": emma,
  "james.webp": james,
};

const postImages = {
  "post1.webp": post1,
  "post2.webp": post2,
  "post3.jpg": post3,
  "post4.webp": post4,
  "post5.jpg": post5,
};

const Post = () => {
  const [post, setPost] = useState([]);
  console.log("POST RENDERED");

  useEffect(() => {

  console.log("AFTER EFFECT");

  fetch("http://localhost:3000/posts")
    .then((response) => response.json())
    .then((data) => {
      setPost(data);
    })
    .catch((error) => {
      console.error("Error fetching posts:", error);
    });

  return () => {
    console.log("POST UNMOUNTED");
  };

}, []);

  return (
    <div className="w-full">

      {post.map((item) => (
        <article
          key={item.postId}
          className="
            w-full
            bg-white
            border-b
            border-gray-200
            mb-3
            sm:mb-5
            sm:border
            sm:rounded-xl
            sm:shadow-sm
            overflow-hidden
          "
        >

          {/* HEADER */}
          <div className="w-full flex items-center justify-between px-3 py-3 sm:px-4">

            <div className="flex items-center gap-3 min-w-0">

              <img
                src={profileImages[item.user.profilePicture]}
                alt={item.user.userName}
                className="
                  w-10
                  h-10
                  rounded-full
                  object-cover
                  flex-shrink-0
                "
              />

              <div className="min-w-0">

                <p className="text-sm font-semibold text-gray-900 truncate">
                  {item.user.userName}
                </p>

                <p className="text-xs text-gray-500">
                  {item.timestamp}
                </p>

              </div>

            </div>

            <button
              type="button"
              className="
                p-2
                rounded-full
                hover:bg-gray-100
                active:bg-gray-200
                flex-shrink-0
              "
            >
              <FiMoreHorizontal
                size={22}
                strokeWidth={2}
              />
            </button>

          </div>

          {/* IMAGE */}
          <div className="w-full">

            <img
              src={postImages[item.postImage]}
              alt={`${item.user.userName}'s post`}
              className="
                w-full
                aspect-square
                object-cover
                block
              "
            />

          </div>

          {/* ACTIONS */}
          <div className="flex items-center justify-between px-3 pt-3 sm:px-4">

            <div className="flex items-center gap-4">

              <button
                type="button"
                className="active:scale-90 transition-transform"
              >
                <FiHeart
                  size={25}
                  strokeWidth={1.8}
                />
              </button>

              <button
                type="button"
                className="active:scale-90 transition-transform"
              >
                <FiMessageCircle
                  size={25}
                  strokeWidth={1.8}
                />
              </button>

              <button
                type="button"
                className="active:scale-90 transition-transform"
              >
                <FiSend
                  size={25}
                  strokeWidth={1.8}
                />
              </button>

            </div>

            <button
              type="button"
              className="active:scale-90 transition-transform"
            >
              <FiBookmark
                size={25}
                strokeWidth={1.8}
              />
            </button>

          </div>

          {/* LIKES */}
          <div className="px-3 pt-3 sm:px-4">

            <p className="text-sm font-semibold text-gray-900">
              {item.likes.toLocaleString()} likes
            </p>

          </div>

          {/* CAPTION */}
          <div className="px-3 pt-2 sm:px-4">

            <p className="text-sm text-gray-900 leading-5 break-words">

              <span className="font-semibold mr-2">
                {item.user.userName}
              </span>

              {item.caption}

            </p>

          </div>

          {/* COMMENTS */}
          <div className="px-3 pt-2 sm:px-4">

            <button
              type="button"
              className="text-sm text-gray-500"
            >
              View all {item.comments} comments
            </button>

          </div>

          {/* TIME */}
          <div className="px-3 pt-2 pb-4 sm:px-4">

            <p className="text-[10px] uppercase tracking-wide text-gray-400">
              {item.timestamp}
            </p>

          </div>

        </article>
      ))}

    </div>
  );
};

export default memo(Post);