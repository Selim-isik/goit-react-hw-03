import { Formik, Form, Field, ErrorMessage } from "formik";
import { nanoid } from "nanoid";
import * as Yup from "yup";
import styles from "./ContactForm.module.css";

const contactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "İsim en az 3 karakter olmalı")
    .max(50, "İsim en fazla 50 karakter olmalı")
    .required("İsim zorunludur"),
  number: Yup.string()
    .min(3, "Numara en az 3 karakter olmalı")
    .max(50, "Numara en fazla 50 karakter olmalı")
    .required("Numara zorunludur"),
});

const ContactForm = ({ onAdd }) => {
  const initialValues = { name: "", number: "" };

  const handleSubmit = (values, { resetForm }) => {
    onAdd({
      id: nanoid(),
      name: values.name,
      number: values.number,
    });
    resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={contactSchema}
    >
      <Form className={styles.form}>
        <label className={styles.label}>
          İsim
          <Field className={styles.field} type="text" name="name" />
          <ErrorMessage className={styles.error} name="name" component="div" />
        </label>
        <label className={styles.label}>
          Numara
          <Field className={styles.field} type="text" name="number" />
          <ErrorMessage
            className={styles.error}
            name="number"
            component="div"
          />
        </label>
        <button className={styles.btn} type="submit">
          Kişi Ekle
        </button>
      </Form>
    </Formik>
  );
};

export default ContactForm;
