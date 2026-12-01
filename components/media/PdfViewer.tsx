type Props = {
  src: string;
  label: string;
};

export function PdfViewer({ src, label }: Props) {
  return (
    <section className="mt-12" aria-labelledby="pdf-viewer-title">
      <h3 id="pdf-viewer-title" className="font-display text-2xl text-royal">
        {label}
      </h3>
      <p className="mt-2 text-sm text-obsidian/60">
        Replace <code className="text-mauve">media.pdf.src</code> with your pitch deck when ready.
      </p>
      <iframe
        title={label}
        src={src}
        className="mt-6 h-[70vh] w-full rounded-sm border border-royal/15 bg-surface-muted"
      />
    </section>
  );
}