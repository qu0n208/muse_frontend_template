function AboutPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="max-w-prose text-muted-foreground">
        This page is a sample route. Add a page by creating a component under{' '}
        <code className="font-mono text-sm">src/pages/</code> and registering
        it in <code className="font-mono text-sm">src/router.tsx</code>.
      </p>
    </div>
  )
}

export default AboutPage
