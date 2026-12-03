export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-2 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-[0.9375rem] text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Jigna Saija</p>
        <p>
          Site by{' '}
          <a
            href="https://github.com/jaival"
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet inline-flex min-h-11 items-center sm:min-h-0"
          >
            Jaival Saija
          </a>
        </p>
      </div>
    </footer>
  );
}
