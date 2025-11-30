import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const GovContext = createContext();

export const GovProvider = ({ children }) => {
  const [governmentEntities, setGovernmentEntities] = useState([]);
  const [loadingEntities, setLoadingEntities] = useState(true);

  // دالة fetchEntities متاحة لكل اللي يستخدموا الكونتكست
  const fetchEntities = async () => {
    try {
      setLoadingEntities(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "https://localhost:44352/api/GovernmentAgency/all",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setGovernmentEntities(res.data.agencies || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingEntities(false);
    }
  };

  useEffect(() => {
    fetchEntities();
  }, []);

  return (
    <GovContext.Provider value={{ governmentEntities, loadingEntities, fetchEntities }}>
      {children}
    </GovContext.Provider>
  );
};

export const useGov = () => useContext(GovContext);
