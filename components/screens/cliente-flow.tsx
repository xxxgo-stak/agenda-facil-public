"use client"

import { useState } from "react"
import { Check, ChevronRight, Clock, User, Phone, ArrowLeft } from "lucide-react"
import type { Agendamento, Servico } from "../agenda-facil"

interface ClienteFlowProps {
  servicos: Servico[]
  onBook: (agendamento: Omit<Agendamento, "id">) => void
}

type Step = "servico" | "data" | "horario" | "dados" | "confirmacao"

export function ClienteFlow({ servicos, onBook }: ClienteFlowProps) {
  const [step, setStep] = useState<Step>("servico")
  const [selectedServico, setSelectedServico] = useState<Servico | null>(null)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedHorario, setSelectedHorario] = useState("")
  const [nome, setNome] = useState("")
  const [telefone, setTelefone] = useState("")

  const steps = [
    { id: "servico" as Step, label: "Serviço" },
    { id: "data" as Step, label: "Data" },
    { id: "horario" as Step, label: "Horário" },
    { id: "dados" as Step, label: "Dados" },
    { id: "confirmacao" as Step, label: "Confirmação" },
  ]

  const dates = [
    { date: "2025-02-12", label: "Hoje", weekday: "Qua" },
    { date: "2025-02-13", label: "Amanhã", weekday: "Qui" },
    { date: "2025-02-14", label: "14/02", weekday: "Sex" },
    { date: "2025-02-15", label: "15/02", weekday: "Sáb" },
    { date: "2025-02-17", label: "17/02", weekday: "Seg" },
  ]

  const horarios = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
  ]

  const handleConfirm = () => {
    if (selectedServico && selectedDate && selectedHorario && nome && telefone) {
      onBook({
        servicoId: selectedServico.id,
        cliente: nome,
        telefone,
        data: selectedDate,
        horario: selectedHorario,
        status: "pendente",
      })
      setStep("confirmacao")
    }
  }

  const resetFlow = () => {
    setStep("servico")
    setSelectedServico(null)
    setSelectedDate("")
    setSelectedHorario("")
    setNome("")
    setTelefone("")
  }

  const currentStepIndex = steps.findIndex((s) => s.id === step)

  const goBack = () => {
    if (currentStepIndex > 0) {
      setStep(steps[currentStepIndex - 1].id)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Agendar Horário</h1>
        <p className="text-muted-foreground mt-1">Simulação do fluxo do cliente</p>
      </div>

      {/* Progress Steps */}
      <div className="bg-card border border-border rounded-2xl p-4 mb-6">
        <div className="flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div
                className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${currentStepIndex >= i ? "neon-gradient text-white" : "bg-muted text-muted-foreground"}
              `}
              >
                {currentStepIndex > i ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground mx-1 hidden sm:block" />}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-card border border-border rounded-2xl p-6">
        {step === "servico" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Escolha o Serviço</h2>
            <div className="grid gap-3">
              {servicos.map((servico) => (
                <button
                  key={servico.id}
                  onClick={() => {
                    setSelectedServico(servico)
                    setStep("data")
                  }}
                  className={`
                    w-full p-4 rounded-xl border-2 text-left transition-all
                    ${
                      selectedServico?.id === servico.id
                        ? "border-purple-500 bg-purple-500/10"
                        : "border-border hover:border-purple-500/50"
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{servico.nome}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <Clock className="w-4 h-4" />
                        {servico.duracao} minutos
                      </p>
                    </div>
                    <span className="text-xl font-bold neon-gradient-text">R$ {servico.preco.toFixed(2)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "data" && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <button onClick={goBack} className="p-2 hover:bg-muted rounded-xl transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-semibold text-foreground">Escolha a Data</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {dates.map((d) => (
                <button
                  key={d.date}
                  onClick={() => {
                    setSelectedDate(d.date)
                    setStep("horario")
                  }}
                  className={`
                    p-4 rounded-xl border-2 transition-all
                    ${selectedDate === d.date ? "border-purple-500 bg-purple-500/10" : "border-border hover:border-purple-500/50"}
                  `}
                >
                  <p className="font-semibold text-foreground">{d.label}</p>
                  <p className="text-sm text-muted-foreground">{d.weekday}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "horario" && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <button onClick={goBack} className="p-2 hover:bg-muted rounded-xl transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-semibold text-foreground">Escolha o Horário</h2>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {horarios.map((h) => (
                <button
                  key={h}
                  onClick={() => {
                    setSelectedHorario(h)
                    setStep("dados")
                  }}
                  className={`
                    p-3 rounded-xl border-2 font-medium transition-all
                    ${
                      selectedHorario === h
                        ? "border-purple-500 bg-purple-500/10 text-purple-400"
                        : "border-border hover:border-purple-500/50 text-foreground"
                    }
                  `}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "dados" && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <button onClick={goBack} className="p-2 hover:bg-muted rounded-xl transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-semibold text-foreground">Seus Dados</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Nome Completo</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="Seu nome"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Telefone (WhatsApp)</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="tel"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="(11) 99999-9999"
                  />
                </div>
              </div>
            </div>

            {/* Resumo */}
            <div className="bg-muted rounded-xl p-4 mt-6">
              <h3 className="font-semibold text-foreground mb-3">Resumo</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Serviço</span>
                  <span className="text-foreground">{selectedServico?.nome}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Data</span>
                  <span className="text-foreground">{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Horário</span>
                  <span className="text-foreground">{selectedHorario}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="font-bold neon-gradient-text">R$ {selectedServico?.preco.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleConfirm}
              disabled={!nome || !telefone}
              className="w-full py-3 neon-gradient text-white rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirmar Agendamento
            </button>
          </div>
        )}

        {step === "confirmacao" && (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full neon-gradient neon-glow flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Agendamento Realizado!</h2>
            <p className="text-muted-foreground mb-6">Você receberá uma confirmação por WhatsApp em breve.</p>
            <div className="bg-muted rounded-xl p-4 text-left mb-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Serviço</span>
                  <span className="text-foreground">{selectedServico?.nome}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Data</span>
                  <span className="text-foreground">{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Horário</span>
                  <span className="text-foreground">{selectedHorario}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cliente</span>
                  <span className="text-foreground">{nome}</span>
                </div>
              </div>
            </div>
            <button
              onClick={resetFlow}
              className="px-6 py-3 neon-gradient text-white rounded-xl font-medium hover:opacity-90 transition-opacity neon-glow"
            >
              Fazer Novo Agendamento
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
