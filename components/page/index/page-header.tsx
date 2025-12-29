"use client";
import { createClient } from "@/lib/supabase/client";
import { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { Button } from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/app/store/user";
export default function PageHeader() {
  const router = useRouter();
  const [, setData] = useState<{ session: Session | null } | null>(null);
  const supabase = createClient();
  const { userId, setUserId } = useUserStore();
  console.log(userId);
  useEffect(() => {
    const fetchSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        console.error(error);
        return;
      }
      if (data) {
        console.log(data);
        setData(data);
      }
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("user_id")
        .eq("user_id", data?.session?.user.id);
      if (userError) {
        console.error(userError);
        return;
      }
    };

    fetchSession();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <div>
      <h1>Hello, {userId}</h1>
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}
