import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function StatsCard({
  title,
  value,
}: {
  title: string
  value: number
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-3xl font-mono font-bold">
          {value}
        </div>
      </CardContent>
    </Card>
  )
}