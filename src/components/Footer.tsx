export default function Footer() {
  return (
    <footer className="py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Vantage Systems. Demo project.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-zinc-300">Status</a>
          <a href="#" className="hover:text-zinc-300">Security</a>
          <a href="#" className="hover:text-zinc-300">Terms</a>
        </div>
      </div>
    </footer>
  )
}