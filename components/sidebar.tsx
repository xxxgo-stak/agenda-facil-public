"use client"

import { Calendar, LayoutDashboard, Link2, Scissors, UserCircle, Menu, X, Settings, UserCog } from "lucide-react"
import type { Screen } from "./agenda-facil"
import { TenantSelector } from "./tenant-selector"

interface SidebarProps {
  screen: Screen
  setScreen: (screen: Screen) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

const menuItems = [
  { id: "dashboard" as Screen, name: "Dashboard", icon: LayoutDashboard },
  { id: "agenda" as Screen, name: "Agenda", icon: Calendar },
  { id: "servicos" as Screen, name: "Serviços", icon: Scissors },
  { id: "public" as Screen, name: "Link Público", icon: Link2 },
  { id: "cliente" as Screen, name: "Agendamento", icon: UserCircle },
  { id: "cadastro-empreendedor" as Screen, name: "Meu Perfil", icon: UserCog },
  { id: "configuracoes" as Screen, name: "Configurações", icon: Settings },
]

export function Sidebar({ screen, setScreen, sidebarOpen, setSidebarOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg neon-gradient neon-glow flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-foreground">Agenda Fácil</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-card border-r border-border
        transform transition-transform duration-200 ease-in-out
        lg:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl neon-gradient neon-glow flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">Agenda Fácil</h1>
              <p className="text-xs text-muted-foreground">Gestão de Agendamentos</p>
            </div>
          </div>

          <div className="mb-6">
            <TenantSelector
              onOpenSettings={() => {
                setScreen("configuracoes")
                setSidebarOpen(false)
              }}
              onOpenNewTenant={() => {
                setScreen("novo-negocio")
                setSidebarOpen(false)
              }}
            />
          </div>

          <nav className="space-y-1 flex-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = screen === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setScreen(item.id)
                    setSidebarOpen(false)
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                    transition-all duration-150
                    ${
                      isActive
                        ? "neon-gradient text-white neon-glow"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </button>
              )
            })}
          </nav>
        </div>
      </aside>

      {/* Spacer for mobile header */}
      <div className="lg:hidden h-14" />
    </>
  )
}
