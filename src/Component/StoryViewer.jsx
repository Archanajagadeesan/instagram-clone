import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import { stories } from "./Story";

const StoryViewer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(
    stories.findIndex((story) => story.id === Number(id))
  );

  useEffect(() => {
    if (currentIndex === -1) {
      navigate("/");
    }
  }, [currentIndex, navigate]);

  useEffect(() => {
    if (currentIndex === -1) return;

    const timer = setTimeout(() => {
      if (currentIndex < stories.length - 1) {
        const nextStory = stories[currentIndex + 1];

        setCurrentIndex(currentIndex + 1);
        navigate(`/story/${nextStory.id}`, { replace: true });
      } else {
        navigate("/");
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentIndex, navigate]);

  if (currentIndex === -1) {
    return null;
  }

  const currentStory = stories[currentIndex];

  const previousStory = () => {
    if (currentIndex > 0) {
      const story = stories[currentIndex - 1];

      setCurrentIndex(currentIndex - 1);
      navigate(`/story/${story.id}`, { replace: true });
    }
  };

  const nextStory = () => {
    if (currentIndex < stories.length - 1) {
      const story = stories[currentIndex + 1];

      setCurrentIndex(currentIndex + 1);
      navigate(`/story/${story.id}`, { replace: true });
    } else {
      navigate("/");
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">

      {/* Story Container */}
      <div className="relative w-full h-full sm:w-[420px] sm:h-full md:h-[95vh] md:rounded-xl overflow-hidden bg-black">

        {/* Progress Bars */}
        <div className="absolute top-3 left-3 right-3 z-30 flex gap-1">

          {stories.map((story, index) => (
            <div
              key={story.id}
              className="h-[3px] flex-1 rounded-full bg-white/40 overflow-hidden"
            >
              <div
                className={`
                  h-full
                  bg-white
                  rounded-full
                  ${
                    index < currentIndex
                      ? "w-full"
                      : index === currentIndex
                      ? "w-full animate-pulse"
                      : "w-0"
                  }
                `}
              />
            </div>
          ))}

        </div>

        {/* User Header */}
        <div className="absolute top-7 left-4 right-4 z-30 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <img
              src={currentStory.image}
              alt={currentStory.username}
              className="w-9 h-9 rounded-full object-cover border-2 border-white"
            />

            <p className="text-white text-sm font-semibold">
              {currentStory.username}
            </p>

          </div>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="
              w-9
              h-9
              rounded-full
              bg-black/30
              flex
              items-center
              justify-center
              text-white
              hover:bg-black/50
            "
          >
            <FiX size={24} />
          </button>

        </div>

        {/* Story Image */}
        <img
          src={currentStory.image}
          alt={currentStory.username}
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
          "
        />

        {/* Left Click Area */}
        <button
          type="button"
          onClick={previousStory}
          className="
            absolute
            left-0
            top-0
            bottom-0
            w-1/3
            z-20
            cursor-pointer
          "
        >
          <span className="sr-only">
            Previous story
          </span>
        </button>

        {/* Right Click Area */}
        <button
          type="button"
          onClick={nextStory}
          className="
            absolute
            right-0
            top-0
            bottom-0
            w-2/3
            z-20
            cursor-pointer
          "
        >
          <span className="sr-only">
            Next story
          </span>
        </button>

        {/* Visible Navigation Arrows - Desktop */}
        <button
          type="button"
          onClick={previousStory}
          className="
            hidden
            md:flex
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            z-30
            w-10
            h-10
            rounded-full
            bg-black/40
            text-white
            items-center
            justify-center
          "
        >
          <FiChevronLeft size={28} />
        </button>

        <button
          type="button"
          onClick={nextStory}
          className="
            hidden
            md:flex
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            z-30
            w-10
            h-10
            rounded-full
            bg-black/40
            text-white
            items-center
            justify-center
          "
        >
          <FiChevronRight size={28} />
        </button>

      </div>

    </div>
  );
};

export default StoryViewer;