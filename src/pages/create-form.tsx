import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { addDoc, collection } from "firebase/firestore";
import { db, auth } from "../config/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";

interface CreateFormData {
  title: string;
  description: string;
}

export const CreateForm = () => {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  const schema = yup.object().shape({
    title: yup.string().required("Pole wymagane"),
    description: yup.string().required("Pole wymagane"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateFormData>({
    resolver: yupResolver(schema),
  });

  const postsRef = collection(db, "post");

  const onCreatePost = async (data: CreateFormData) => {
    await addDoc(postsRef, {
      ...data,
      username: user?.displayName,
      userId: user?.uid,
    });
    navigate("/");
  };

  return (
    <div className="page create-post">
      <h2>✍️ Nowy post</h2>
      <form className="create-form" onSubmit={handleSubmit(onCreatePost)}>
        <input
          placeholder="Tytuł posta..."
          {...register("title")}
          className={errors.title ? "error-input" : ""}
        />
        {errors.title && <p className="error-message">{errors.title.message}</p>}

        <textarea
          placeholder="Treść posta..."
          {...register("description")}
          className={errors.description ? "error-input" : ""}
        ></textarea>
        {errors.description && (
          <p className="error-message">{errors.description.message}</p>
        )}

        <button type="submit">Utwórz post</button>
      </form>
    </div>
  );
};
