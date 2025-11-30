
import { useState } from "react";
import { useAxios } from "./useAxios";

export const useLogin = () => {
  const axios = useAxios();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loginRequest = async (email, password) => {
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("Email", email);
      formData.append("Password", password);

      const response = await axios.post("/Auth/login", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loginRequest, loading, error };
};
