export default function Footer() {
  return (
    <footer className="border-t mt-auto">
      <div className="container mx-auto flex flex-col items-center gap-2 py-6 px-4 md:flex-row md:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="mailto:hello@example.com" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Email
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            YouTube
          </a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Bilibili
          </a>
        </div>
      </div>
    </footer>
  )
}
