import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";
import { useState, useEffect } from "react";
import { Post } from "../components/post";

export interface Post{
  id: string;
  userId: string;
  title: string;
  description: string;
  username: string;
}

export const Main = () => {

  const [postList, setPostList] = useState<Post[] | null>(null);
  const postsRef = collection(db, "post");

  const getPosts = async () => {
    const data = await getDocs(postsRef);
    console.log(data.docs.map((doc) => ({...doc.data(), id: doc.id})));
    setPostList(data.docs.map((doc) => ({...doc.data(), id: doc.id})) as Post[]);
  }

  useEffect(() => {
    getPosts();
  }, [])


  return <div>
    {postList?.map((post) => (
      <Post key={post.id} post={post}/>
    ))}
  </div>;
};
