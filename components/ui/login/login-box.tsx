"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../card";
import * as Form from "@radix-ui/react-form";
import { TextField } from "@radix-ui/themes";
import { Button } from "@radix-ui/themes";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/app/store/user";
export default function LoginBox() {
  const { userId, setUserId } = useUserStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const handleLogin = async () => {
    try {
      const { data, error } = await createClient().auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        console.error(error);
        return;
      }
      if (data) {
        setUserId(data.user.id);
        router.push("/");
      }
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <Card className="max-w-md w-full p-6 space-y-4">
      <CardHeader className="flex flex-col gap-2 p-0">
        <CardTitle className="text-2xl font-bold">
          Ostrich CMSにログインする
        </CardTitle>
        <CardDescription>
          Ostrich
          CMSにログインするには、以下のフォームにメールアドレスとパスワードを入力してください。
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 p-0">
        <Form.Root>
          <div className="flex flex-col gap-2">
            <Form.Field name="email" className="FormField">
              <Form.Label>メールアドレス</Form.Label>
              <Form.Control asChild>
                <TextField.Root
                  placeholder="メールアドレス"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                ></TextField.Root>
              </Form.Control>
            </Form.Field>
            <Form.Field name="password" className="FormField">
              <Form.Label>パスワード</Form.Label>
              <Form.Control asChild>
                <TextField.Root
                  placeholder="パスワード"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                ></TextField.Root>
              </Form.Control>
            </Form.Field>
          </div>
        </Form.Root>
      </CardContent>
      <CardFooter className="flex justify-center p-0">
        <Button type="submit" size="3" onClick={handleLogin}>
          ログインする
        </Button>
      </CardFooter>
    </Card>
  );
}
