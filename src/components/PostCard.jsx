import React from 'react';
import service from '../appwrite/config';
import { Link } from 'react-router-dom';

function PostCard({ $id, title, featuredImage }) {
  return (
    <Link to={`/post/${$id}`}>
      <div className="w-full bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
        <div className="w-full flex justify-center mb-4">
          <img
            src={service.getFilePreview(featuredImage)}
            alt={title}
            className="rounded-xl w-full object-cover"
          />
        </div>
        <h2 className="text-xl font-bold text-gray-800">
          {title}
        </h2>
      </div>
    </Link>
  );
}

export default PostCard;
