export default function Footer() {
  return (
    <footer
      className="border-t py-6 text-center text-sm
                    border-neutral-200 dark:border-white/10
                    text-neutral-500 dark:text-neutral-400">
      © {new Date().getFullYear()} Faraz Aghababayi —{" "}
      <span className="opacity-90">
        Built with React, Vite, Tailwind & Framer Motion.
      </span>
    </footer>
  );
}
