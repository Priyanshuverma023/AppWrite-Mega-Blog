import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import service from '../appwrite/config';
import { Button, Container } from '../components';
import parse from 'html-react-parser';
import { useSelector } from 'react-redux';

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth?.userData);

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      service.getPost(slug).then((post) => {
        if (post) setPost(post);
        else navigate('/');
      });
    } else navigate('/');
  }, [slug, navigate]);

  const deletePost = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      service.deletePost(post.$id).then((status) => {
        if (status) {
          service.deleteFile(post.featuredImage);
          navigate('/');
        }
      });
    }
  };

  return post ? (
    <div className='py-8'>
      <Container>
        {/* Action Buttons - Moved above image */}
        {isAuthor && (
          <div className='flex justify-end gap-3 mb-4'>
            <Link to={`/edit-post/${post.$id}`}>
              <Button bgcolor='bg-green-600 hover:bg-green-700'>
                Edit Post
              </Button>
            </Link>
            <Button 
              bgcolor='bg-red-600 hover:bg-red-700' 
              onClick={deletePost}
            >
              Delete Post
            </Button>
          </div>
        )}

        {/* Featured Image */}
        <div className='w-full mb-6'>
          <img
            src={service.getFilePreview(post.featuredImage)}
            alt={post.title}
            className='w-full rounded-xl object-cover max-h-[500px]'
            onError={(e) => {
              console.error('Image failed to load');
              e.target.style.display = 'none';
            }}
          />
        </div>

        {/* Post Title */}
        <div className='w-full mb-6'>
          <h1 className='text-3xl md:text-4xl font-bold text-gray-900'>
            {post.title}
          </h1>
        </div>

        {/* Post Content */}
        <div className='prose prose-lg max-w-none'>
          {parse(post.content)}
        </div>
      </Container>
    </div>
  ) : (
    <div className="flex items-center justify-center min-h-[400px]">
      <p className="text-xl text-gray-600">Loading post...</p>
    </div>
  );
}