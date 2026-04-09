import { Card } from 'flowbite-react'

function ShoppingSkeleton() {
  return (
    <div className="grid gap-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <Card key={index} className="rounded-[1.75rem] border border-white/70 bg-white/70 shadow-sm backdrop-blur">
          <div className="space-y-4 animate-pulse" role="status" aria-label="Loading shopping items">
            <div className="flex items-center justify-between gap-3">
              <div className="h-6 w-40 rounded-full bg-slate-200" />
              <div className="h-6 w-20 rounded-full bg-slate-200" />
            </div>
            <div className="h-4 w-24 rounded-full bg-slate-200" />
            <div className="flex gap-2">
              <div className="h-10 flex-1 rounded-xl bg-slate-200" />
              <div className="h-10 flex-1 rounded-xl bg-slate-200" />
              <div className="h-10 flex-1 rounded-xl bg-slate-200" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

export default ShoppingSkeleton
