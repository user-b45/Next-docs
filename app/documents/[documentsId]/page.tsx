import Editor from "./Editor";
import React from "react";
import Toolbar from "./Toolbar";
import Topbar from "./Topbar";

interface DocumentsIdPageProps {
  params: {
    documentsId: string;
  };
}
export default function DocumentsIdPage({ params }: DocumentsIdPageProps) {
  return (
    <div className="h-screen  ">
      <Topbar />
      <div className="w-full bg-secondary/60 border-b">
        <div className="mx-auto w-full max-w-screen-lg px-3 md:px-4 py-2">
          <Toolbar />
        </div>
      </div>
      <Editor />
    </div>
  );
}
