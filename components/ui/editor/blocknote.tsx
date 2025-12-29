"use client";
// Default styles for the mantine editor
import "@blocknote/mantine/style.css";
// Include the included Inter font
import "@blocknote/core/fonts/inter.css";

import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import { useCallback, useEffect, useState } from "react";

export default function BlockNote({
  onContentChange,
}: {
  onContentChange: (markdown: string) => void;
}) {
  const editor = useCreateBlockNote();
  const [markdown, setMarkdown] = useState<string>("");
  const handleChange = () => {
    const markdown = editor.blocksToHTMLLossy();
    setMarkdown(markdown);
  };
  return (
    <div className="w-full h-full">
      <BlockNoteView
        editor={editor}
        onChange={() => {
          handleChange();
          onContentChange(markdown);
        }}
      />
    </div>
  );
}
