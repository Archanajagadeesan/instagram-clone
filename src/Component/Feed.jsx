import { memo } from "react";
import Story from "./Story.jsx";
import Post from "./Post.jsx";

function Feed() {
    console.log("FEED RENDERED");

  return (
    <div className="w-full">
      <Story />
      <Post />
    </div>
  );
}

export default memo(Feed);