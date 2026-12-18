"use client"

import { CalendarCheck, CalendarX, Clock, TrendingUp, Users, ArrowRight } from "lucide-react"
import type { Agendamento, Screen, Servico } from "../agenda-facil"

interface DashboardProps {
  agendamentos: Agendamento[]
  servicos: Servico[]
  setScreen: (screen: Screen) => void
}

export function Dashboard({ agendamentos, servicos, setScreen }: DashboardProps) {
  const hoje = "2025-02-12"
  const agendamentosHoje = agendamentos.filter((a) => a.data === hoje)
  const confirmados = agendamentosHoje.filter((a) => a.status === "confirmado").length
  const pendentes = agendamentosHoje.filter((a) => a.status === "pendente").length
  const cancelados = agendamentosHoje.filter((a) => a.status === "cancelado").length

  const receitaHoje = agendamentosHoje
    .filter((a) => a.status === "confirmado")
    .reduce((acc, a) => {
      const servico = servicos.find((s) => s.id === a.servicoId)
      return acc + (servico?.preco || 0)
    }, 0)

  const proximosAgendamentos = agendamentosHoje
    .filter((a) => a.status !== "cancelado")
    .sort((a, b) => a.horario.localeCompare(b.horario))
    .slice(0, 4)

  const stats = [
    {
      label: "Agendamentos Hoje",
      value: agendamentosHoje.length,
      icon: Clock,
      color: "bg-purple-500/20 text-purple-400",
    },
    {
      label: "Confirmados",
      value: confirmados,
      icon: CalendarCheck,
      color: "bg-emerald-500/20 text-emerald-400",
    },
    {
      label: "Pendentes",
      value: pendentes,
      icon: Users,
      color: "bg-amber-500/20 text-amber-400",
    },
    {
      label: "Cancelados",
      value: cancelados,
      icon: CalendarX,
      color: "bg-red-500/20 text-red-400",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Visão geral do seu negócio</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-card border border-border rounded-2xl p-5">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Revenue Card */}
      <div className="neon-gradient neon-glow rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm">Receita Estimada Hoje</p>
            <p className="text-4xl font-bold mt-2">R$ {receitaHoje.toFixed(2)}</p>
            <div className="flex items-center gap-2 mt-3 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+12% em relação a ontem</span>
            </div>
          </div>
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
            <TrendingUp className="w-10 h-10" />
          </div>
        </div>
      </div>

      {/* Próximos Agendamentos */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Próximos Agendamentos</h2>
          <button
            onClick={() => setScreen("agenda")}
            className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors"
          >
            Ver todos <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          {proximosAgendamentos.length === 0 ? (
            <p className="text-muted-foreground text-sm py-4 text-center">Nenhum agendamento para hoje</p>
          ) : (
            proximosAgendamentos.map((agendamento) => {
              const servico = servicos.find((s) => s.id === agendamento.servicoId)
              return (
                <div key={agendamento.id} className="flex items-center justify-between p-4 bg-muted rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                      <span className="text-purple-400 font-semibold text-sm">{agendamento.horario}</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{agendamento.cliente}</p>
                      <p className="text-sm text-muted-foreground">{servico?.nome}</p>
                    </div>
                  </div>
                  <span
                    className={`
                    px-3 py-1 rounded-full text-xs font-medium
                    ${
                      agendamento.status === "confirmado"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-amber-500/20 text-amber-400"
                    }
                  `}
                  >
                    {agendamento.status === "confirmado" ? "Confirmado" : "Pendente"}
                  </span>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
