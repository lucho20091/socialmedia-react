import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase/client";
export default function SignInPage() {
  const [isSignIn, setIsSignIn] = useState(true);
  const signIn = async (formData) => {
    const email = formData.get("email");
    const password = formData.get("password");
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      console.log(error.message);
      return;
    }
  };
  const signUp = async (formData) => {
    const email = formData.get("email");
    const password = formData.get("password");
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      console.log(error.message);
      return;
    }
  };

  return (
    <form
      action={isSignIn ? signIn : signUp}
      className="flex flex-col gap-4 mt-4 w-full"
    >
      <h2 className="text-center text-2xl font-bold">
        {!isSignIn ? "Sign Up" : "Sign In"}
      </h2>
      <input
        type="text"
        name="email"
        placeholder="email"
        className="px-4 py-2 text-black"
      />
      <input
        type="text"
        name="password"
        placeholder="password"
        className="px-4 py-2 text-black"
      />
      <button className="px-4 py-2 bg-blue-100 text-black">
        {!isSignIn ? "Sign Up" : "Sign In"}
      </button>
      <button
        type="button"
        className="px-4 py-2 bg-red-100 text-black"
        onClick={() => setIsSignIn((prev) => !prev)}
      >
        {isSignIn ? "Sign Up" : "Sign In"}
      </button>
    </form>
  );
}
