import React, { useState } from 'react';
import authService from '../appwrite/auth';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../store/authSlice';
import { Button, Input, Logo } from './index';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';

function SignUP() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loadingCreate, setLoadingCreate] = useState(false);
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const create = async (data) => {
    setError('');
    setLoadingCreate(true);
    try {
          const userData = await authService.createAccount(data);
          if (userData) {
            dispatch(login({ userData }));
        navigate('/');
      } else {
        setError('Failed to create account');
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError(err.message || 'An error occurred while creating account');
    } finally {
      setLoadingCreate(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
        <div className="mb-4 flex justify-center">
          <Logo width="90px" variant="wordmark" />
        </div>

        <h2 className="text-xl font-semibold text-center mb-4">
          Sign up to create your account
        </h2>

        <p className="text-center text-base text-gray-600 mb-6">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-blue-600 hover:underline"
          >
            Sign In
          </Link>
        </p>

        {error && (
          <p className="text-red-600 text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleSubmit(create)} className="space-y-5">
          <Input
            label="Full Name:"
            placeholder="Enter your full name"
            {...register('name', { required: true })}
          />
          {errors.name && (
            <p className="text-sm text-red-500 mt-1">Full name is required</p>
          )}

          <Input
            label="Email"
            placeholder="Enter your email"
            type="email"
            {...register('email', { required: true })}
          />
          {errors.email && (
            <p className="text-sm text-red-500 mt-1">Email is required</p>
          )}

          <Input
            label="Password:"
            type="password"
            placeholder="Enter your password"
            {...register('password', { required: true })}
          />
          {errors.password && (
            <p className="text-sm text-red-500 mt-1">Password is required</p>
          )}

          <Button type="submit" className="w-full" disabled={loadingCreate}>
            {loadingCreate ? 'Creating...' : 'Create Account'}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default SignUP;
