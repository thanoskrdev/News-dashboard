import { CircleDot, Gamepad2, Volleyball, Trophy } from "lucide-react"
import { Link } from "react-router-dom"

const cards = [
  { title: "Football", description: "Latest football news", to: "/sports/football", icon: Trophy },
  { title: "Basketball", description: "Latest basketball news", to: "/sports/basketball", icon: Volleyball },
  { title: "Tennis", description: "Latest tennis news", to: "/sports/tennis", icon: CircleDot },
  { title: "Gaming", description: "Latest gaming news", to: "/hobbies/gaming", icon: Gamepad2 },
]

export function OverviewPage() {
  return (
    <div className="space-y-8">
      <section>
        <p className="mb-2 text-sm font-medium text-primary">Dashboard</p>
        <h2 className="text-3xl font-bold tracking-tight">News hub</h2>
        
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ title, description, to, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="group rounded-xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/50"
          >
            <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-muted group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="size-5" />
            </div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </Link>
        ))}
        
      </section>
    </div>
  )
}