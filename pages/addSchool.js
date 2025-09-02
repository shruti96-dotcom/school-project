import { useForm } from "react-hook-form";
import { useState } from "react";
import styles from "../styles/AddSchool.module.css";

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    const formData = new FormData();

    // 👇 Correct: pick the actual file from FileList
    for (const key in data) {
      if (key === "image") {
        formData.append("image", data.image[0]); 
      } else {
        formData.append(key, data[key]);
      }
    }

    try {
      const res = await fetch("/api/schools/add", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      setMessage(result.message || "School added successfully!");
    } catch (err) {
      setMessage("Error adding school");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Add a New School</h1>
      {message && <p className={styles.message}>{message}</p>}

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <input
          className={styles.input}
          placeholder="School Name"
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && <p className={styles.error}>{errors.name.message}</p>}

        <input
          className={styles.input}
          placeholder="Address"
          {...register("address", { required: "Address is required" })}
        />
        <input
          className={styles.input}
          placeholder="City"
          {...register("city", { required: "City is required" })}
        />
        <input
          className={styles.input}
          placeholder="State"
          {...register("state", { required: "State is required" })}
        />

        <input
          className={styles.input}
          placeholder="Contact"
          type="number"
          {...register("contact", { required: "Contact is required" })}
        />
        <input
          className={styles.input}
          placeholder="Email"
          type="email"
          {...register("email_id", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email",
            },
          })}
        />

        <input
          className={styles.input}
          type="file"
          accept="image/*"
          {...register("image", { required: "Image is required" })}
        />

        <button type="submit" className={styles.button}>
          Add School
        </button>
      </form>
    </div>
  );
}
