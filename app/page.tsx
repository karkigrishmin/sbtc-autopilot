export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-4">
          Welcome to{' '}
          <span className="text-bitcoin-500">sBTC Autopilot</span>
        </h1>
        <p className="text-center text-muted-foreground text-lg">
          AI-powered Bitcoin DeFi portfolio manager for Stacks blockchain
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
            <h3 className="font-semibold">Next.js 15</h3>
            <p className="text-sm text-muted-foreground">React 19</p>
          </div>
          <div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
            <h3 className="font-semibold">TypeScript</h3>
            <p className="text-sm text-muted-foreground">Type Safety</p>
          </div>
          <div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
            <h3 className="font-semibold">Tailwind CSS</h3>
            <p className="text-sm text-muted-foreground">Styling</p>
          </div>
        </div>
      </div>
    </main>
  );
}
