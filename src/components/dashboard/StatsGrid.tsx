import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { title: "Projects", value: "0" },
  { title: "AI Sessions", value: "0" },
  { title: "Templates", value: "12+" },
  { title: "Deployments", value: "0" },
];

export default function StatsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <Card key={item.title}>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">
              {item.title}
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              {item.value}
            </h2>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}