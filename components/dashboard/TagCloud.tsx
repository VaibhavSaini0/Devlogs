export function TagCloud({
  tags,
}: {
  tags: { name: string; count: number }[]
}) {
  return (
    <div className="bg-card border rounded-lg">

      {/* Header */}
      <div className="px-6 py-4 border-b">
        <h3 className="text-base font-semibold">
          Top Tags
        </h3>
      </div>

      {/* Content */}
      <div className="p-6">

        {tags.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No tags used yet.
          </p>
        ) : (

          <div className="space-y-3">

            {tags.map((tag) => {
              const max = tags[0].count
              const pct = (tag.count / max) * 100

              return (
                <div key={tag.name}>

                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-mono">
                      {tag.name}
                    </span>

                    <span className="text-muted-foreground">
                      {tag.count}
                    </span>
                  </div>

                  <div className="h-2 bg-muted rounded-full overflow-hidden">

                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />

                  </div>

                </div>
              )
            })}

          </div>

        )}

      </div>

    </div>
  )
}