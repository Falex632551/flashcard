import React from 'react';
import { GoogleIcon } from './icons/GoogleIcon';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-3xl font-bold mb-2">Flashcards</h1>
        <p className="text-gray-600 mb-8">A simple way to study.</p>
        <div className="border border-gray-200 rounded-lg p-8">
          <h2 className="text-xl font-semibold mb-6">Sign In</h2>
          <button
            onClick={onLogin}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200"
          >
            <GoogleIcon className="w-5 h-5" />
            <span className="text-sm font-semibold text-gray-700">Sign in with Google</span>
          </button>
          <p className="text-xs text-gray-400 mt-6">
            By signing in, you agree to save your flashcard data to your browser's local storage. This app does not actually connect to your Google account.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;