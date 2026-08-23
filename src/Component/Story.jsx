import { useNavigate } from "react-router-dom";

import alex from "../assets/profiles/alex.webp";
import sophia from "../assets/profiles/sophia.webp";
import daniel from "../assets/profiles/daniel.webp";
import emma from "../assets/profiles/emma.webp";
import james from "../assets/profiles/james.webp";

const stories = [
  {
    id: 1,
    username: "alex_morgan",
    image: alex,
  },
  {
    id: 2,
    username: "sophia_wilson",
    image: sophia,
  },
  {
    id: 3,
    username: "daniel_smith",
    image: daniel,
  },
  {
    id: 4,
    username: "emma_johnson",
    image: emma,
  },
  {
    id: 5,
    username: "james_walker",
    image: james,
  },
];

const Story = () => {
  const navigate = useNavigate();

  const openStory = (id) => {
    navigate(`/story/${id}`);
  };
  console.log("STORY RENDERED");

  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div
        className="
          w-full
          flex
          items-center
          gap-3
          sm:gap-4
          md:gap-5
          px-3
          sm:px-4
          md:px-5
          py-3
          sm:py-4
          overflow-x-auto
          overflow-y-hidden
          whitespace-nowrap
          scrollbar-hide
        "
      >
        {stories.map((story) => (
          <button
            key={story.id}
            type="button"
            onClick={() => openStory(story.id)}
            className="
              flex
              flex-col
              items-center
              justify-center
              flex-shrink-0
              w-[64px]
              sm:w-[70px]
              md:w-[74px]
              bg-transparent
              border-none
              cursor-pointer
            "
          >
            <div
              className="
                w-[60px]
                h-[60px]
                sm:w-[66px]
                sm:h-[66px]
                md:w-[70px]
                md:h-[70px]
                rounded-full
                p-[2px]
                sm:p-[3px]
                bg-gradient-to-tr
                from-yellow-400
                via-pink-500
                to-purple-600
              "
            >
              <div className="w-full h-full rounded-full bg-white p-[2px]">
                <img
                  src={story.image}
                  alt={story.username}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>

            <p
              className="
                w-full
                mt-1
                text-[11px]
                sm:text-xs
                text-gray-800
                text-center
                truncate
              "
            >
              {story.username}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export { stories };
export default Story;