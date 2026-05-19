export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-24 flex items-center justify-center">
      <div className="animate-pulse space-y-4 text-center">
        <div className="h-8 w-48 bg-muted rounded mx-auto" />
        <div className="h-4 w-96 bg-muted rounded mx-auto" />
        <div className="h-64 w-full max-w-3xl bg-muted rounded mx-auto mt-8" />
      </div>
    </div>
  )
}
