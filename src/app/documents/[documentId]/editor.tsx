'use client'

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TaskItem, TaskList } from '@tiptap/extension-list';
import { TableKit } from '@tiptap/extension-table';
import ImageResize from 'tiptap-extension-resize-image';
import { TextStyle, FontFamily, Color } from '@tiptap/extension-text-style';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import Image from "@tiptap/extension-image";
import { useEditorStore } from '@/store/use-editor-store';
import TextAlign from '@tiptap/extension-text-align';
import { FontSizeExtensions } from '@/extensions/font-size';
import { LineHeightExtension } from '@/extensions/line-height';
import { Ruler } from './ruler';
import { useLiveblocksExtension } from '@liveblocks/react-tiptap'
import { Threads } from './threads';
import { useStorage } from '@liveblocks/react';

interface EditorProps {
    initialContent?: string | undefined;
}

export const Editor = ({ initialContent }: EditorProps) => {
    const { setEditor } = useEditorStore();
    const liveblocks = useLiveblocksExtension({
        initialContent,
        offlineSupport_experimental: true,
    });

    const leftMargin = useStorage((root) => root.leftMargin);
    const rightMargin = useStorage((root) => root.rightMargin);

    const editor = useEditor({
        onCreate: ({ editor }) => {
            setEditor(editor);
        },

        onDestroy: () => {
            setEditor(null);
        },

        onUpdate: ({ editor }) => {
            setEditor(editor);
        },

        onSelectionUpdate: ({ editor }) => {
            setEditor(editor);
        },

        onTransaction: ({ editor }) => {
            setEditor(editor);
        },

        onFocus: ({ editor }) => {
            setEditor(editor);
        },

        onBlur: ({ editor }) => {
            setEditor(editor);
        },

        onContentError: ({ editor }) => {
            setEditor(editor);
        },

        editorProps: {
            attributes: {
                style: `padding-left: ${leftMargin}px; padding-right: ${rightMargin}px;`,
                class:
                    "focus:outline-none print:boder-0 border bg-white border-editor-border flex flex-col min-h-[1054px] w-[816px] pt-10 pr-14 pb-10 cursor-text",
            },
        },

        extensions: [
            liveblocks,

            StarterKit,

            FontSizeExtensions,

            TaskList,

            TextStyle,

            FontFamily,

            Color,

            LineHeightExtension.configure({
                types: ["heading", "paragraph"],
                defaultLineHeight: "1.5",
            }),

            Link.configure({
                openOnClick: false,
                autolink: true,
                defaultProtocol: "https",
            }),

            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),

            Highlight.configure({
                multicolor: true
            }),

            TaskItem.configure({
                nested: true,
            }),

            TableKit.configure({
                table: { resizable: true },
            }),

            ImageResize.configure({
                inline: false,
            }),

            Image
        ],

        immediatelyRender: false,
    })

    return (
        <div className="size-full overflow-x-auto bg-[#F9FBFD] px-4">
            <Ruler />
            <div className="min-w-max flex justify-center py-4 mx-auto">
                <EditorContent editor={editor} />
                <Threads editor={editor} />
            </div>
        </div>
    )
}