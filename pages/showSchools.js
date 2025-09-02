import { useEffect, useState } from "react";
import styles from "../styles/ShowSchools.module.css";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSchools() {
      try {
        const res = await fetch("/api/schools");
        const data = await res.json();
        setSchools(data.schools || []);
      } catch (error) {
        console.error("Error fetching schools:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchSchools();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>School List</h1>
      <div className={styles.grid}>
        {schools.map((school) => (
          <div key={school.id} className={styles.card}>
            {/* 👇 image with fallback */}
            <img
              src={school.image ? school.image : "/schoolImages/default.png"}
              alt={school.name}
              className={styles.image}
            />
            <h2>{school.name}</h2>
            <p>{school.address}, {school.city}, {school.state}</p>
           
          </div>
        ))}
      </div>
    </div>
  );
}
