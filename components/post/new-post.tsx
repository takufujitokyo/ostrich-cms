"use client";
import { Button } from "@radix-ui/themes";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";
export default function NewPost() {
  const router = useRouter();
  return <Button onClick={() => router.push("/post/new")}>New Post</Button>;
}
