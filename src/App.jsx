import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./Component/Sidebar.jsx";
import Feed from "./Component/Feed.jsx";
import StoryViewer from "./Component/StoryViewer.jsx";
import Suggestions from "./Component/Suggestions.jsx";

import instagramText from "./assets/insta-text.webp";

function App() {

  console.log("APP RENDERED");

  return (
    <BrowserRouter basename="/instagram-clone">

      <Routes>

        {/* ================= MAIN PAGE ================= */}

        <Route
          path="/"
          element={
            <div className="min-h-screen w-full bg-white">

              {/* DESKTOP SIDEBAR */}

              <aside
                className="
                  hidden
                  md:block
                  fixed
                  left-0
                  top-0
                  bottom-0
                  w-[20%]
                  bg-white
                  border-r
                  border-gray-200
                  z-50
                "
              >
                <Sidebar />
              </aside>


              {/* MAIN AREA */}

              <main
                className="
                  w-full
                  md:ml-[20%]
                  md:w-[80%]
                "
              >

                <div className="w-full min-h-screen flex">

                  {/* FEED */}

                  <section
                    className="
                      w-full
                      md:w-[62.5%]
                      pt-14
                      md:pt-0
                      pb-20
                      md:pb-0
                    "
                  >
                    <Feed />
                  </section>


                  {/* SUGGESTIONS */}

                  <section
                    className="
                      hidden
                      lg:block
                      w-[37.5%]
                      px-6
                      pt-8
                    "
                  >
                    <Suggestions />
                  </section>

                </div>

              </main>


              {/* MOBILE SIDEBAR */}

              <div
                className="
                  fixed
                  bottom-0
                  left-0
                  right-0
                  z-[100]
                  md:hidden
                  bg-white
                  border-t
                  border-gray-200
                "
              >
                <Sidebar />
              </div>

            </div>
          }
        />


        {/* ================= STORY VIEWER ================= */}

        <Route
          path="/story/:id"
          element={<StoryViewer />}
        />


        {/* ================= MOBILE SUGGESTIONS ================= */}

        <Route
          path="/suggestions"
          element={
            <div className="min-h-screen w-full bg-white pb-20">

              {/* INSTAGRAM HEADER */}

              <div
                className="
                  fixed
                  top-0
                  left-0
                  right-0
                  h-14
                  bg-white
                  border-b
                  border-gray-200
                  flex
                  items-center
                  justify-center
                  z-40
                "
              >
                <img
                  src={instagramText}
                  alt="Instagram"
                  className="
                    w-[110px]
                    h-auto
                    object-contain
                  "
                />
              </div>


              {/* SUGGESTIONS */}

              <div
                className="
                  w-full
                  pt-14
                  px-4
                "
              >

                <h1
                  className="
                    text-lg
                    font-semibold
                    py-4
                  "
                >
                  Suggestions
                </h1>

                <Suggestions />

              </div>


              {/* MOBILE SIDEBAR */}

              <div
                className="
                  fixed
                  bottom-0
                  left-0
                  right-0
                  h-16
                  z-[100]
                  md:hidden
                  bg-white
                  border-t
                  border-gray-200
                "
              >
                <Sidebar />
              </div>

            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;