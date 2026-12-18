"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Check, X, Trash2, Phone, Clock } from "lucide-react"
import type { Agendamento, Servico } from "../agenda-facil"

interface AgendaProps {
  agendamentos: Agendamento[]
  servicos: Servico[]
  onUpdateStatus: (id: string, status: Agendamento["status"]) => void
  onDelete: (id: string) => void
}

export function Agenda({ agendamentos, servicos, onUpdateStatus, onDelete }: AgendaProps) {
  const [selectedDate, setSelectedDate] = useState("2025-02-12")

  const dates = [
    { date: "2025-02-10", label: "Seg", day: "10" },
    { date: "2025-02-11", label: "Ter", day: "11" },
    { date: "2025-02-12", label: "Qua", day: "12" },
    { date: "2025-02-13", label: "Qui", day: "13" },
    { date: "2025-02-14", label: "Sex", day: "14" },
    { date: "2025-02-15", label: "Sáb", day: "15" },
    { date: "2025-02-16", label: "Dom", day: "16" },
  ]

  const agendamentosDoDia = agendamentos
    .filter((a) => a.data === selectedDate)
    .sort((a, b) => a.horario.localeCompare(b.horario))

  const getStatusColor = (status: Agendamento["status"]) => {
    switch (status) {
      case "confirmado":
        return "border-l-emerald-500 bg-emerald-500/5"
      case "pendente":
        return "border-l-amber-500 bg-amber-500/5"
      case "cancelado":
        return "border-l-red-500 bg-red-500/5"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Agenda</h1>
        <p className="text-muted-foreground mt-1">Gerencie seus agendamentos</p>
      </div>

      {/* Date Picker */}
      <div className="bg-card border border-border rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5 text-muted-foreground" />
          </button>
          <span className="font-semibold text-foreground">Fevereiro 2025</span>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {dates.map((d) => {
            const count = agendamentos.filter((a) => a.data === d.date && a.status !== "cancelado").length
            return (
              <button
                key={d.date}
                onClick={() => setSelectedDate(d.date)}
                className={`
                  flex flex-col items-center p-3 rounded-xl transition-all
                  ${selectedDate === d.date ? "neon-gradient text-white neon-glow" : "hover:bg-muted"}
                `}
              >
                <span className={`text-xs ${selectedDate === d.date ? "text-white/80" : "text-muted-foreground"}`}>
                  {d.label}
                </span>
                <span className="text-lg font-semibold mt-1">{d.day}</span>
                {count > 0 && (
                  <span
                    className={`
                    text-xs mt-1 px-2 py-0.5 rounded-full
                    ${selectedDate === d.date ? "bg-white/20 text-white" : "bg-purple-500/20 text-purple-400"}
                  `}
                  >
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Agendamentos do Dia */}
      <div className="space-y-3">
        <h2 className="font-semibold text-foreground">
          {agendamentosDoDia.length} agendamento{agendamentosDoDia.length !== 1 ? "s" : ""} para este dia
        </h2>

        {agendamentosDoDia.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-8 text-center">
            <p className="text-muted-foreground">Nenhum agendamento para esta data</p>
          </div>
        ) : (
          agendamentosDoDia.map((agendamento) => {
            const servico = servicos.find((s) => s.id === agendamento.servicoId)
            return (
              <div
                key={agendamento.id}
                className={`
                  bg-card border border-border rounded-2xl p-5 border-l-4
                  ${getStatusColor(agendamento.status)}
                `}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-muted flex flex-col items-center justify-center">
                      <span className="text-lg font-bold text-foreground">{agendamento.horario.split(":")[0]}</span>
                      <span className="text-xs text-muted-foreground">:{agendamento.horario.split(":")[1]}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-lg">{agendamento.cliente}</p>
                      <p className="text-purple-400 font-medium">{servico?.nome}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5" />
                          {agendamento.telefone}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {servico?.duracao} min
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {agendamento.status === "pendente" && (
                      <>
                        <button
                          onClick={() => onUpdateStatus(agendamento.id, "confirmado")}
                          className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-medium hover:bg-emerald-600 transition-colors"
                        >
                          <Check className="w-4 h-4" />
                          Confirmar
                        </button>
                        <button
                          onClick={() => onUpdateStatus(agendamento.id, "cancelado")}
                          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                          Cancelar
                        </button>
                      </>
                    )}
                    {agendamento.status !== "pendente" && (
                      <span
                        className={`
                        px-4 py-2 rounded-xl text-sm font-medium
                        ${
                          agendamento.status === "confirmado"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-red-500/20 text-red-400"
                        }
                      `}
                      >
                        {agendamento.status === "confirmado" ? "Confirmado" : "Cancelado"}
                      </span>
                    )}
                    <button
                      onClick={() => onDelete(agendamento.id)}
                      className="p-2 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
