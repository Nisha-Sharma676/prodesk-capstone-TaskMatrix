"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser, clearUser } from "@/store/userSlice";

export default function UserSync({ user }) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      dispatch(
        setUser({
          name: user.user_metadata?.full_name || "",
          email: user.email,
          uid: user.id,
        })
      );
    } else {
      dispatch(clearUser());
    }
  }, [user, dispatch]);

  return null;
}
