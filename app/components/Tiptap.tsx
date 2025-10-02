"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import {
  Table,
  TableCell,
  TableHeader,
  TableKit,
  TableRow,
} from "@tiptap/extension-table";
import { TaskItem, TaskList } from "@tiptap/extension-list";

import Image from "@tiptap/extension-image";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import { useEditorStore } from "../store/use-editor-store";

const Tiptap = () => {
  const { setEditor } = useEditorStore();
  const editor = useEditor({
    onCreate({ editor }) {
      setEditor(editor);
    },
    onDestroy(props) {
      setEditor(null);
    },
    editorProps: {
      attributes: {
        style: "padding-left: 56px; padding-right: 56px;",
        class:
          "focus:outline-none print:border-0 bg-white border border-[#C7C7C7] flex flex-col  min-h-[1054px] w-[816px] pt-10 pr-14 pb-10 cursor-text",
      },
    },
    extensions: [
      StarterKit,
      TextAlign.configure({
        types: ["heading", "paragraph"], // which nodes can have text-align
      }),
      TaskList.configure({}),
      TaskItem.configure({
        nested: true,
      }),
      Image,
      // ImageResize,
      // TableKit,
      // TableRow,
      // TableCell,
      // TableHeader,
      // Table.configure({
      //   resizable: true,
      //   HTMLAttributes: {
      //     class: "my-custom-class",
      //   },
      // }
      // ),
    ],
    content: `
        <table>
          <tbody>
            <tr>
              <th>Name</th>
              <th colspan="3">Description</th>
            </tr>
          </tbody>
            <tr>
              <td>Cyndi Lauper</td>
              <td>Singer</td>
              <td>Songwriter</td>
              <td>Actress</td>
            </tr>
        </table>`,
    immediatelyRender: false,
  });

  return (
    <div className="size-full overflow-x-auto bg-[#f9fbfd] px-4 print:p-0 print:bg-white    print:overflow-visible">
      <div className="min-w-max flex justify-center w-[816px] py-4 print:py-0 mx-auto print:w-full print:min-w-0">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

export default Tiptap;
