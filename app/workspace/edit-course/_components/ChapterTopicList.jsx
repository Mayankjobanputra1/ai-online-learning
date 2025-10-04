import React from "react";

function ChapterTopicList({ course }) {
  const courseLayout = course?.courseJson?.course;

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="font-extrabold text-5xl text-gray-800 text-center mb-16 tracking-tight">
Chapter & Topics
      </h2>

      <div className="flex flex-col items-center justify-center space-y-16">
        {courseLayout?.chapters?.map((chapter, chapterIndex) => (
          <div key={chapterIndex} className="flex flex-col items-center w-full max-w-2xl">

            {/* Chapter Card - Enhanced Design */}
            <div className="p-6 md:p-8 border shadow-lg rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-700 text-white w-full transform hover:scale-105 transition-transform duration-300 ease-in-out">
              <h2 className="text-center text-sm md:text-base opacity-90 mb-1">Chapter {chapterIndex + 1}</h2>
              <h2 className="font-extrabold text-xl md:text-2xl text-center mb-3">
                {chapter?.chapterName || "Untitled Chapter"}
              </h2>
              <div className="flex justify-center gap-6 text-xs md:text-sm opacity-80">
                <span>Duration: {chapter?.duration || "N/A"}</span>
                <span className="font-medium">Topics: {chapter?.topics?.length || 0}</span>
              </div>
            </div>

            {/* Topics List - Refined Layout */}
            <div className="relative mt-8">
              {/* Central vertical line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gray-300 h-full"></div>

              {chapter?.topics?.map((topic, topicIndex) => (
                <div
                  key={topicIndex}
                  className="flex items-center w-full my-6 relative z-10"
                >
                  {/* Topic Number Circle - Modernized */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 h-10 w-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-sm shadow-md ring-4 ring-white">
                    {topicIndex + 1}
                  </div>

                  {/* Content for Odd Index (Right Side of Line) */}
                  {(topicIndex + 1) % 2 !== 0 ? (
                    <>
                      {/* Empty Space for alignment on the left */}
                      <div className="flex-1 text-right pr-20 invisible sm:visible"></div> {/* Adjusted spacing */}

                      {/* Topic Description Box - Right */}
                      <div className="flex-1 bg-white p-3 md:p-4 rounded-xl shadow-md border border-gray-100 ml-16 md:ml-24 transform hover:translate-x-2 transition-transform duration-200 ease-in-out cursor-pointer">
                        <p className="font-medium text-gray-700 text-sm md:text-base">{topic}</p>
                      </div>
                    </>
                  ) : (
                    /* Content for Even Index (Left Side of Line) */
                    <>
                      {/* Topic Description Box - Left */}
                      <div className="flex-1 bg-white p-3 md:p-4 rounded-xl shadow-md border border-gray-100 mr-16 md:mr-24 transform hover:-translate-x-2 transition-transform duration-200 ease-in-out cursor-pointer">
                        <p className="font-medium text-gray-700 text-sm md:text-base">{topic}</p>
                      </div>

                      {/* Empty Space for alignment on the right */}
                      <div className="flex-1 text-right pl-20 invisible sm:visible"></div> {/* Adjusted spacing */}
                    </>
                  )}
                </div>
              ))}

              {/* Final Completion Indicator - Stylish */}
              <div className="relative flex justify-center mt-10">
                <div className="h-10 w-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold shadow-lg ring-4 ring-white z-10 transform hover:scale-110 transition-transform duration-300 ease-in-out">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Separator between chapters - More prominent */}
            {chapterIndex < courseLayout?.chapters?.length - 1 && (
              <div className="w-4/5 h-px bg-gray-300 my-16 opacity-70"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChapterTopicList;