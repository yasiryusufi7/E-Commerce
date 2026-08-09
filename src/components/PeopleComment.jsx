import React from "react";
import { FaStar } from "react-icons/fa6";

const PeopleComment = ({ comments }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full max-w-6xl mx-auto">
      {comments.map((comment) => (
        <div
          key={comment.id}
          className="bg-white border border-cream-300 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col"
        >
          <div className="flex mb-4 gap-1 text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar key={i} className="size-5" />
            ))}
          </div>
          <p className="text-base mb-4 font-serif text-plum-500 leading-relaxed flex-1">
            {comment.comment}
          </p>
          <h1 className="text-base font-serif text-wine-900 font-bold">
            {comment.userName}
          </h1>
        </div>
      ))}
    </div>
  );
};

export default PeopleComment;
