"use client";

import { createClient } from "@/lib/supabase/client";
import { useUserStore } from "@/app/store/user";
import { useEffect } from "react";

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const { setUserId, resetUserId } = useUserStore();
  const supabase = createClient();

  useEffect(() => {
    const updateUser = (user: { id: string } | undefined) => {
      if (user?.id) {
        setUserId(user.id);
      } else {
        resetUserId();
      }
    };

    // 初期セッションチェック
    supabase.auth.getSession().then(({ data }) => {
      updateUser(data?.session?.user);
    });

    // セッション変更を監視
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      updateUser(session?.user);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, setUserId, resetUserId]);

  // Suspense is not required, so just render children
  return <>{children}</>;
  // End of function
}
