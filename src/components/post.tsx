import type { Post as IPost } from "../pages/main";
import { db, auth } from "../config/firebase";
import { collection, addDoc, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";

interface Props {
  post: IPost;
}

interface Like {
  likeId: string;
  userId: string;
}

export const Post = ({ post }: Props) => {
  const [user] = useAuthState(auth);
  const [likes, setLikes] = useState<Like[]>([]);

  const likesRef = collection(db, "likes");

  const getLikes = async () => {
    const likesQuery = query(likesRef, where("postId", "==", post.id));
    const data = await getDocs(likesQuery);
    setLikes(data.docs.map((doc) => ({
      userId: doc.data().userId,
      likeId: doc.id,
    })));
  };

  const addLike = async () => {
    if (!user) return;
    const newDoc = await addDoc(likesRef, { userId: user.uid, postId: post.id });
    setLikes((prev) => [...prev, { userId: user.uid, likeId: newDoc.id }]);
  };

  const removeLike = async () => {
    if (!user) return;
    const likeToDeleteQuery = query(
      likesRef,
      where("postId", "==", post.id),
      where("userId", "==", user.uid)
    );
    const likeToDeleteData = await getDocs(likeToDeleteQuery);
    if (likeToDeleteData.empty) return;

    const likeId = likeToDeleteData.docs[0].id;
    const likeToDelete = doc(db, "likes", likeId);
    await deleteDoc(likeToDelete);
    setLikes((prev) => prev.filter((like) => like.likeId !== likeId));
  };

  const hasUserLiked = likes.some((like) => like.userId === user?.uid);

  useEffect(() => {
    getLikes();
  }, []);

  return (
    <div className="post-card">
      <div className="post-header">
        <h2 className="post-title">{post.title}</h2>
      </div>

      <div className="post-body">
        <p>{post.description}</p>
      </div>

      <div className="post-footer">
        <span>✍️ {post.username}</span>
        <button onClick={hasUserLiked ? removeLike : addLike}>
          {hasUserLiked ? "👎" : "👍"} {likes.length}
        </button>
      </div>
    </div>
  );
};
