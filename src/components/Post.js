import React, { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getFirestore, collection, addDoc, serverTimestamp, onSnapshot, query, orderBy } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDDRSfr6gCksc30GZ2gFmOr-idp90Xo0nc",
  authDomain: "think-labs0.firebaseapp.com",
  projectId: "think-labs0",
  storageBucket: "think-labs0.appspot.com",
  messagingSenderId: "412306940626",
  appId: "1:412306940626:web:f87bb779742256c05b830b",
  measurementId: "G-ZLM1E24JF1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export default function Post() {
  const [showGoogle, setShowGoogle] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showPenPage, setShowPenPage] = useState(false);
  const [posts, setPosts] = useState([]);
  const [newPostContent, setNewPostContent] = useState("");

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Inter&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    document.body.style.fontFamily = "'Inter', sans-serif";

    const timer = setTimeout(() => setIsLoading(false), 1500);

    const q = query(collection(db, "posts"), orderBy("time", "desc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const postsData = [];
      querySnapshot.forEach((doc) => {
        postsData.push({ id: doc.id, ...doc.data() });
      });
      setPosts(postsData);
    });

    return () => {
      document.body.style.fontFamily = "";
      clearTimeout(timer);
      unsubscribe();
    };
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, provider);
      setShowGoogle(false);
    } catch (error) {
      console.error("Error signing in with Google", error);
    }
  };

  const handlePublishPost = async () => {
    if (newPostContent.trim() === "") return;

    try {
      await addDoc(collection(db, "posts"), {
        community: "u/Username",
        title: "New Post",
        author: "Username",
        replyTo: null,
        time: serverTimestamp(),
        content: newPostContent,
        likes: 0,
      });

      setNewPostContent("");
      setShowPenPage(false);
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white dark:bg-black">
        <svg
          className="animate-spin h-12 w-12 text-blue-500"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          ></path>
        </svg>
      </div>
    );
  }

  if (showGoogle) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white dark:bg-black">
        <div className="flex flex-col items-start p-4">
          <div className="text-[15px] text-[#42576C] dark:text-[#ccc] mb-2">
            Step 1 of 1
          </div>
          <div className="text-[25px] text-black dark:text-white mb-4">
            Email Required
          </div>
          <button
            onClick={handleGoogleSignIn}
            className="flex items-center gap-2 border border-transparent rounded-full px-5 py-2 bg-[#131313] text-[#E3E3E3] text-[16px]"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/1024px-Google_Favicon_2025.svg.png"
              alt="Google Icon"
              className="w-[27px] h-[27px]"
            />
            Continue with Google
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30px"
              height="30px"
              viewBox="0 0 16 16"
            >
              <path
                fill="#fff"
                d="m5.157 13.069l4.611-4.685a.546.546 0 0 0 0-.768L5.158 2.93a.55.55 0 0 1 0-.771a.53.53 0 0 1 .759 0l4.61 4.684a1.65 1.65 0 0 1 0 2.312l-4.61 4.684a.53.53 0 0 1-.76 0a.55.55 0 0 1 0-.771"
              />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  if (showPenPage) {
    return (
      <div className="min-h-screen flex justify-center bg-white dark:bg-black">
        <div className="w-full max-w-xl md:border-x border-gray-300 dark:border-neutral-800">
          <div className="flex items-center gap-2 p-4 border-b border-gray-300 dark:border-neutral-800">
            <button onClick={() => setShowPenPage(false)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25px"
                height="25px"
                viewBox="0 0 24 24"
                className="text-black dark:text-white"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M21 12H3m0 0l8.5-8.5M3 12l8.5 8.5"
                />
              </svg>
            </button>
            <h1 className="text-xl font-semibold text-black dark:text-white">
              Pen Page
            </h1>
          </div>
          <div className="p-4 flex items-start gap-3">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCrjul8judcZLjdYgsBBZ0HWz8v1__4J57k2_fO2cz7lPImMpTHhXp7ss&s=10"
              alt="User"
              className="w-[55px] h-[55px] rounded-[5px]"
            />
            <div className="flex flex-col w-full">
              <span className="text-black dark:text-white text-lg">Username</span>
              <button
                onClick={handlePublishPost}
                className="text-[13px] px-3 py-1 border border-neutral-400 dark:border-neutral-600 text-neutral-600 dark:text-neutral-300 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
                style={{ width: "fit-content" }}
              >
                Publish this post
              </button>
              <textarea
                placeholder="What's happening?"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="mt-3 w-full resize-none bg-transparent text-black dark:text-white placeholder-neutral-500 focus:outline-none"
                rows="3"
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col items-center relative">
      <div className="w-full max-w-xl md:border-x border-gray-300 dark:border-neutral-800">
        <div className="border-t w-full border-gray-300 dark:border-neutral-800">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25px"
                height="25px"
                viewBox="0 0 24 24"
                className="text-black dark:text-white"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M21 12H3m0 0l8.5-8.5M3 12l8.5 8.5"
                />
              </svg>
            </div>
            <button
              className="text-white"
              style={{
                borderRadius: "25px",
                width: "110px",
                height: "35px",
                backgroundColor: "#1878F3",
              }}
              onClick={() => setShowGoogle(true)}
            >
              Get started
            </button>
          </div>
        </div>
        {posts.map((post) => (
          <div
            key={post.id}
            className="border-t border-b w-full border-gray-300 dark:border-neutral-800 p-4 relative"
          >
            <div className="flex items-start gap-3">
              <img
                src="https://www.redditstatic.com/avatars/defaults/v2/avatar_default_1.png"
                alt="avatar"
                className="w-10 h-10 rounded-[5px]"
              />
              <div className="flex-1">
                <div className="text-sm text-neutral-500">
                  <span className="font-semibold text-black dark:text-white">
                    {post.community}
                  </span>
                  {post.title && (
                    <>
                      <span className="mx-1">•</span>
                      <span>{post.title}</span>
                    </>
                  )}
                </div>
                <div className="text-sm text-neutral-500 mt-1">
                  <span className="font-semibold text-black dark:text-white">
                    {post.author}
                  </span>
                  {post.replyTo && <span> replied to </span>}
                  {post.replyTo && (
                    <span className="text-blue-500">{post.replyTo}</span>
                  )}
                  <span> {post.time}</span>
                </div>
                <p className="text-md text-black dark:text-white mt-2">
                  {post.content}
                </p>
                <div className="flex justify-between items-center gap-4 mt-3">
                  <button
                    className="px-3 py-1 text-sm border-2 border-black dark:border-white bg-transparent text-black dark:text-white"
                    style={{ borderRadius: "25px" }}
                  >
                    Comment
                  </button>
                  <div className="flex items-center gap-4">
                    <button>
                      <img
                        src="https://cdn3.iconfinder.com/data/icons/font-awesome-regular-1/512/thumbs-up-1024.png"
                        alt="like"
                        className="w-[25px] h-[25px] dark:invert"
                      />
                    </button>
                    <span className="text-sm text-black dark:text-white">
                      {post.likes}
                    </span>
                    <button>
                      <img
                        src="https://cdn3.iconfinder.com/data/icons/font-awesome-regular-1/512/thumbs-down-1024.png"
                        alt="dislike"
                        className="w-[25px] h-[25px] dark:invert"
                        style={{ transform: "scaleX(-1)" }}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div
          className="fixed bottom-6 right-6 flex items-center justify-center rounded-full w-[60px] h-[60px] bg-[#F0F0F0] dark:bg-[#1A1A1A] cursor-pointer"
          style={{ boxShadow: "none" }}
          onClick={() => setShowPenPage(true)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40px"
            height="40px"
            viewBox="0 0 24 24"
            className="text-black dark:text-white"
          >
            <path
              fill="currentColor"
              d="M20.235 11.284a2.3 2.3 0 0 0-3.01-.149l-1.781-5.391a2.48 2.48 0 0 0-2.1-1.7l-8.581-.93a1.5 1.5 0 0 0-1.648 1.651l.93 8.579a2.48 2.48 0 0 0 1.7 2.1l5.39 1.77a2.26 2.26 0 0 0-.51 1.43a2.257 2.257 0 0 0 2.25 2.25a2.26 2.26 0 0 0 1.591-.661l5.77-5.769a2.25 2.25 0 0 0 0-3.181Zm-14.18 3.21a1.5 1.5 0 0 1-1.02-1.26l-.9-8.39l4.01 4.01a1.19 1.19 0 0 0 .281 1.221a1.167 1.167 0 1 0 1.649-1.651a1.14 1.14 0 0 0-1.209-.269l-4.02-4.02l8.39.9a1.48 1.48 0 0 1 1.259 1.02l1.931 5.86l-4.51 4.51Zm11.709-2.51a1.25 1.25 0 0 1 2.13.891a1.24 1.24 0 0 1-.369.88l-5.771 5.77a1.277 1.277 0 0 1-1.769 0a1.253 1.253 0 0 1 0-1.76Z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
