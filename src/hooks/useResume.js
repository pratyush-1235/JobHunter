import { useState } from "react";
import { parseResume } from "../utils/resumeParser";

export const useResume = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const uploadResume = async (file) => {
    setLoading(true);
    setError("");
    try {
      return await parseResume(file);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to parse this resume.";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return { uploadResume, loading, error };
};
