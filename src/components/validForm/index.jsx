import { useForm } from "react-hook-form";
import React from "react";
import styles from "./styles.module.css";
function ValidForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    console.log("Данные формы", data);
  }

  const emailValue = watch("email");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.formContainer}>
      <div className={styles.inputsForm}>
        <label>First name</label>
        <input
          type="text"
          placeholder="First name.."
          {...register("firstName", { required: "Введите имя" })}
        />
        {errors.firstName && (
          <p className={styles.error}>{errors.firstName.message}</p>
        )}
      </div>

      <div className={styles.inputsForm}>
        <label>Last name</label>
        <input
          type="text"
          placeholder="Last name..."
          {...register("lastName", { required: "Введите фамилию" })}
        />
        {errors.lastName && (
          <p className={styles.error}>{errors.lastName.message}</p>
        )}
      </div>

      <div className={styles.inputsForm}>
        <label>E-mail</label>
        <input
          type="text"
          placeholder="E-mail"
          {...register("email", {
            required: "Введите E-mail",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Некорректный формат Email",
            },
          })}
        />
        {errors.email && <p className={styles.error}>{errors.email.message}</p>}
      </div>

      <div className={styles.inputsForm}>
        <label>E-mail check</label>
        <input
          type="text"
          placeholder="E-mail"
          {...register("repeatEmail", {
            required: "Введите повторно E-mail",
            validate: (value) => value === emailValue || "E-mail не совпадает",
          })}
        />
        {errors.repeatEmail && (
          <p className={styles.repeatEmail}>{errors.repeatEmail.message}</p>
        )}
      </div>

      <button type="submit" className={styles.submitBtn}>
        Register
      </button>
    </form>
  );
}
export default ValidForm;
