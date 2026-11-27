import type { ComponentType } from "react"
import { CircleDot, Gamepad2, Trophy, Volleyball } from "lucide-react"

export type NavItem = {
  label: string
  to: string
  icon: ComponentType<{ className?: string }>
}

export const sports: NavItem[] = [
  { label: "Football", to: "/sports/football", icon: Trophy },
  { label: "Basketball", to: "/sports/basketball", icon: Volleyball },
  { label: "Tennis", to: "/sports/tennis", icon: CircleDot },
]

export const hobbies: NavItem[] = [
  { label: "Gaming", to: "/hobbies/gaming", icon: Gamepad2 },
]