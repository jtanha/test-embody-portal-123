"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// dialog styles
const dialogStyle = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const dialogContentStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "8px",
  width: "300px",
  textAlign: "center" as const,
};

const errorType = {
  wrongpass: "Wrong Password!",
};

function ErrorContent() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");

  return (
    <div style={dialogStyle}>
      <div style={dialogContentStyle} className="w-1/3">
        <h1 className="mb-2 text-3xl">{errorType[status]}</h1>
        <hr />
        <p className="mt-2">Please try again ...</p>
        <a href="/signin">
          <button className="mt-5 rounded-xl bg-red-600 px-10 py-2 text-xl font-bold text-white">
            Try Again
          </button>
        </a>
      </div>
    </div>
  );
}

export default function Error() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ErrorContent />
    </Suspense>
  );
}
