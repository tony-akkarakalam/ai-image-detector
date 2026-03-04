"use client";

import Button from "../ui/Button";
import LoadingSpinner from "../animations/LoadingSpinner";

export default function PredictButton({ onClick, disabled, loading }) {
  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full justify-center rounded-2xl px-6 py-3 text-base"
    >
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <LoadingSpinner small />
          Analyzing Image...
        </span>
      ) : (
        "Predict"
      )}
    </Button>
  );
}
