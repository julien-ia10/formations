'use client';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useState } from 'react';

// Éditeur de texte façon Notion : barre d'outils + raccourcis (# titre, - liste, **gras**, Ctrl+B…).
export function Editeur({ nom, initial }: { nom: string; initial: string }) {
  const [html, setHtml] = useState(initial);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, defaultProtocol: 'https' },
      }),
    ],
    content: initial,
    immediatelyRender: false,
    editorProps: { attributes: { class: 'texte-riche zone-edition', 'aria-label': 'Texte sous la vidéo' } },
    onUpdate: ({ editor: e }) => setHtml(e.getHTML()),
  });

  const b = (label: string, titre: string, actif: boolean, fn: () => void) => (
    <button type="button" title={titre} aria-label={titre} className={actif ? 'actif' : ''} onMouseDown={(e) => e.preventDefault()} onClick={fn}>
      {label}
    </button>
  );
  const lien = () => {
    if (!editor) return;
    const avant = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Adresse du lien (vide pour retirer) :', avant ?? 'https://');
    if (url === null) return;
    if (!url.trim()) editor.chain().focus().extendMarkRange('link').unsetLink().run();
    else editor.chain().focus().extendMarkRange('link').setLink({ href: url.trim() }).run();
  };

  return (
    <div className="editeur">
      <div className="barre-outils" role="toolbar" aria-label="Mise en forme">
        {editor && (
          <>
            {b('Titre', 'Grand titre', editor.isActive('heading', { level: 2 }), () => editor.chain().focus().toggleHeading({ level: 2 }).run())}
            {b('Sous-titre', 'Petit titre', editor.isActive('heading', { level: 3 }), () => editor.chain().focus().toggleHeading({ level: 3 }).run())}
            <span className="sep" />
            {b('G', 'Gras', editor.isActive('bold'), () => editor.chain().focus().toggleBold().run())}
            {b('I', 'Italique', editor.isActive('italic'), () => editor.chain().focus().toggleItalic().run())}
            {b('S', 'Souligné', editor.isActive('underline'), () => editor.chain().focus().toggleUnderline().run())}
            <span className="sep" />
            {b('• Liste', 'Liste à puces', editor.isActive('bulletList'), () => editor.chain().focus().toggleBulletList().run())}
            {b('1. Liste', 'Liste numérotée', editor.isActive('orderedList'), () => editor.chain().focus().toggleOrderedList().run())}
            {b('</> Code', 'Bloc à copier (prompt, commande)', editor.isActive('codeBlock'), () => editor.chain().focus().toggleCodeBlock().run())}
            {b('❝', 'Citation', editor.isActive('blockquote'), () => editor.chain().focus().toggleBlockquote().run())}
            {b('🔗 Lien', 'Lien', editor.isActive('link'), lien)}
            {b('—', 'Séparateur', false, () => editor.chain().focus().setHorizontalRule().run())}
          </>
        )}
      </div>
      <EditorContent editor={editor} />
      <input type="hidden" name={nom} value={html} />
    </div>
  );
}
