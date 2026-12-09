export function SiteFooter() {
  return (
    <footer className="mt-auto py-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
      Built by the factory
      {" · "}
      <a
        href="#top"
        className="underline"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        Back to top
      </a>
    </footer>
  );
}
