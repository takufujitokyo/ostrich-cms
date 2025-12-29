"use client";
import type { Database } from "@/database.types";
import { Button, TextField, Select, Switch } from "@radix-ui/themes";
import { apiFieldSchema, apiSchema } from "@/app/schemas/api";
import { Form } from "radix-ui";
import { useEffect, useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { FIELD_TYPES } from "@/app/constants/field";
import { X } from "lucide-react";
export default function FormPage() {
  // ステート定義
  const [apiId, setApiId] = useState<string>("");
  const [apis, setApis] =
    useState<Database["public"]["Tables"]["apis"]["Row"]>();
  const [apiFields, setApiFields] = useState<
    Database["public"]["Tables"]["api_fields"]["Row"][]
  >([]);

  // 初期値を設定する
  useEffect(() => {
    const id = uuidv4();
    setApiId(id);
    setApis({ ...apis!, id: id });
    setApiFields([
      {
        api_id: id,
        content_id: null,
        created_at: new Date().toISOString(),
        display_name: "",
        id: "",
        field_type: "",
        options: null,
        required: true,
      },
    ]);
  }, []);

  const updateName = (name: string) => {
    setApis({
      ...apis!,
      name: name,
    });
  };

  const updateEndpoint = (endpoint: string) => {
    setApis({
      ...apis!,
      endpoint: endpoint,
    });
  };

  const updateDescription = (description: string) => {
    setApis({
      ...apis!,
      description: description,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(apis);
    const apiResult = apiSchema.parse({
      name: apis!.name,
      endpoint: apis!.endpoint,
      description: apis!.description,
      fields: apiFields,
    });

    const apiFieldResult = apiFieldSchema.parse(apiFields);
    console.log(apiResult);
    console.log(apiFieldResult);
  };

  return (
    <>
      <h1>APIを作成する</h1>
      <Form.Root onSubmit={handleSubmit}>
        <Form.Field name="name" className="FormField">
          <Form.Label>API名</Form.Label>
          <Form.Control asChild>
            <TextField.Root onChange={(e) => updateName(e.target.value)} />
          </Form.Control>
        </Form.Field>
        <Form.Field name="endpoint" className="FormField">
          <Form.Label>エンドポイント名</Form.Label>
          <Form.Control asChild>
            <TextField.Root onChange={(e) => updateEndpoint(e.target.value)} />
          </Form.Control>
        </Form.Field>
        <Form.Field name="description" className="FormField">
          <Form.Label>説明</Form.Label>
          <Form.Control asChild>
            <TextField.Root
              onChange={(e) => updateDescription(e.target.value)}
            />
          </Form.Control>
        </Form.Field>
        <div>
          {apiFields.length > 0 &&
            apiFields.map((field, index) => (
              <div key={`${field.id}-${index}`}>
                <button
                  onClick={() => {
                    setApiFields((prev) => {
                      return prev.filter((f, i) => i !== index);
                    });
                  }}
                >
                  <X />
                </button>
                <Form.Field name="field_display_name" className="FormField">
                  <Form.Label>フィールド名</Form.Label>
                  <Form.Control asChild>
                    <TextField.Root
                      onChange={(e) => {
                        setApiFields((prev) => {
                          return prev.map((f, i) => {
                            if (i === index) {
                              return {
                                ...f,
                                display_name: e.target.value,
                              };
                            }
                            return f;
                          });
                        });
                      }}
                      value={field.display_name || ""}
                    />
                  </Form.Control>
                </Form.Field>
                <Form.Field name="field_content_id" className="FormField">
                  <Form.Label>フィールドID</Form.Label>
                  <Form.Control asChild>
                    <TextField.Root
                      onChange={(e) => {
                        setApiFields((prev) => {
                          return prev.map((f, i) => {
                            if (i === index) {
                              return {
                                ...f,
                                content_id: e.target.value,
                              };
                            }
                            return f;
                          });
                        });
                      }}
                      value={field.content_id || ""}
                    />
                  </Form.Control>
                </Form.Field>
                <Form.Field name="field_field_type" className="FormField">
                  <Form.Label>フィールドタイプ</Form.Label>
                  <Form.Control asChild>
                    <Select.Root
                      value={field.field_type || ""}
                      onValueChange={(value) => {
                        setApiFields((prev) => {
                          return prev.map((f, i) => {
                            if (i === index) {
                              return { ...f, field_type: value };
                            }
                            return f;
                          });
                        });
                      }}
                    >
                      <Select.Trigger>
                        {FIELD_TYPES.find(
                          (fieldType) => fieldType.value === field.field_type
                        )?.label || "フィールドタイプを選択してください"}
                      </Select.Trigger>
                      <Select.Content>
                        {FIELD_TYPES.map((fieldType) => (
                          <Select.Item
                            key={fieldType.value}
                            value={fieldType.value}
                          >
                            {fieldType.label}
                          </Select.Item>
                        ))}
                      </Select.Content>
                    </Select.Root>
                  </Form.Control>
                </Form.Field>
                <Form.Field name="field_required" className="FormField">
                  <Form.Label>必須</Form.Label>
                  <Form.Control asChild>
                    <Switch
                      className="SwitchRoot"
                      checked={field.required}
                      onCheckedChange={(checked: boolean) => {
                        setApiFields((prev) =>
                          prev.map((f, i) =>
                            i === index ? { ...f, required: checked } : f
                          )
                        );
                      }}
                    ></Switch>
                  </Form.Control>
                </Form.Field>
              </div>
            ))}
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setApiFields([
                ...apiFields,
                {
                  api_id: apis!.id,
                  content_id: null,
                  created_at: new Date().toISOString(),
                  display_name: "",
                  id: "",
                  field_type: "",
                  options: null,
                  required: true,
                },
              ])
            }
          >
            フィールドを追加
          </Button>
        </div>
        <Button type="submit" variant="solid">
          APIを作成する
        </Button>
      </Form.Root>
    </>
  );
}
