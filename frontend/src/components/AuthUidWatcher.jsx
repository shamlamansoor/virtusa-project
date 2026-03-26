import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

function AuthUidWatcher() {
  const [uid, setUid] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const nextUid = user?.uid || "";
      setUid(nextUid);
      console.log("Current Firebase UID:", nextUid || "No user logged in");
    });

    return () => unsubscribe();
  }, []);

  return uid ? <p className="text-xs text-slate-500">UID: {uid}</p> : null;
}

export default AuthUidWatcher;
