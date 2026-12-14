import { isAxiosError } from "axios";

interface ApiError {
  error?: string;
  message?: string;
}

export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ApiError>(error)) {
    return (
      error.response?.data?.error ??
      error.response?.data?.message ??
      error.message
    );
  }

  return "Something went wrong. Please try again.";
}
