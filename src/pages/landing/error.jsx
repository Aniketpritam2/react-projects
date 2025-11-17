import React from "react";
import { Link } from "react-router-dom";
import { Button } from "/src/components/ui/Button.jsx";

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 text-gray-900">
      <h1 className="text-5xl font-bold mb-4">Oops!</h1>
      <p className="text-lg mb-6">Something went wrong. Please try again later.</p>

      {/* CTA to go back home */}
      <Link to="/">
        <Button
          className="px-6 py-3 rounded-full font-semibold"
          style={{
            backgroundColor: "var(--brand-primary)",
            color: "var(--bg-primary)",
          }}
        >
          Go Back Home
        </Button>
      </Link>
    </div>
  );
};

export default ErrorPage;
