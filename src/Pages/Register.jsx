import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext'; // Will uncomment later

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        photoURL: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [passwordErrors, setPasswordErrors] = useState([]);

    const { register, googleLogin } = useAuth(); // Will uncomment later
    const navigate = useNavigate();

    const validatePassword = (password) => {
        const errors = [];

        if (password.length < 6) {
            errors.push('Password must be at least 6 characters long');
        }

        if (!/[A-Z]/.test(password)) {
            errors.push('Password must contain at least one uppercase letter');
        }

        if (!/[a-z]/.test(password)) {
            errors.push('Password must contain at least one lowercase letter');
        }

        return errors;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Validate password in real-time
        if (name === 'password') {
            setPasswordErrors(validatePassword(value));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Final password validation
        const errors = validatePassword(formData.password);
        if (errors.length > 0) {
            setPasswordErrors(errors);
            toast.error('Please fix password requirements');
            return;
        }

        setLoading(true);

        try {
            await register(formData.email, formData.password, formData.name, formData.photoURL); // Will uncomment later
            toast.success('Registration successful!'); // Temporary
            navigate('/');
        } catch (error) {
            toast.error('Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
         setLoading(true);
        try {
            await googleLogin(); // Will uncomment later
            toast.success('Google registration successful!'); // Temporary
            navigate('/');
        } catch (error) {
            toast.error('Google registration failed.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div>
                    <div className="text-center">
                        <h2 className="mt-6 text-3xl font-extrabold text-base-content">
                            Create your account
                        </h2>
                        <p className="mt-2 text-sm text-base-content/60">
                            Join TastyBites today
                        </p>
                    </div>
                </div>

                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="label">
                                    <span className="label-text">Full Name</span>
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    className="input input-bordered w-full"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                />
                            </div>

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="label">
                                    <span className="label-text">Email address</span>
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="input input-bordered w-full"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                />
                            </div>

                            {/* Photo URL Field */}
                            <div>
                                <label htmlFor="photoURL" className="label">
                                    <span className="label-text">Photo URL</span>
                                </label>
                                <input
                                    id="photoURL"
                                    name="photoURL"
                                    type="url"
                                    className="input input-bordered w-full"
                                    placeholder="Enter your photo URL"
                                    value={formData.photoURL}
                                    onChange={handleInputChange}
                                />
                            </div>

                            {/* Password Field */}
                            <div>
                                <label htmlFor="password" className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="new-password"
                                        required
                                        className={`input input-bordered w-full pr-10 ${passwordErrors.length > 0 ? 'input-error' : ''
                                            }`}
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <FaEyeSlash className="h-5 w-5 text-gray-400" />
                                        ) : (
                                            <FaEye className="h-5 w-5 text-gray-400" />
                                        )}
                                    </button>
                                </div>

                                {/* Password Requirements */}
                                {passwordErrors.length > 0 && (
                                    <div className="mt-2">
                                        {passwordErrors.map((error, index) => (
                                            <p key={index} className="text-sm text-error">
                                                • {error}
                                            </p>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Submit Button */}
                            <div>
                                <button
                                    type="submit"
                                    disabled={loading || passwordErrors.length > 0}
                                    className="btn btn-primary w-full"
                                >
                                    {loading ? (
                                        <span className="loading loading-spinner loading-sm"></span>
                                    ) : (
                                        'Create Account'
                                    )}
                                </button>
                            </div>
                        </form>

                        {/* Divider */}
                        <div className="divider">Or continue with</div>

                        {/* Social Login Buttons */}
                        <div className="space-y-3">
                            <button
                                onClick={handleGoogleLogin}
                                className="btn w-full bg-white text-black border-[#e5e5e5]">
                                <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                Login with Google
                            </button>
                        </div>

                        {/* Login Link */}
                        <div className="text-center mt-6">
                            <p className="text-sm text-base-content/60">
                                Already have an account?{' '}
                                <Link to="/login" className="link link-primary font-medium">
                                    Sign in here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
