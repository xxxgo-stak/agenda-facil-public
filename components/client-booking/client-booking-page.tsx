"use client"

import { useState, useEffect } from "react"
import {
  Calendar,
  Clock,
  User,
  Phone,
  Check,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Star,
  Scissors,
  MessageCircle,
} from "lucide-react"

interface Servico {
  id: string
  nome: string
  preco: number
  duracao: number
}

interface HorarioDisponivel {
  horario: string
  disponivel: boolean
}

interface DiaDisponivel {
  data: string
  diaSemana: string
  diaNumero: number
  mes: string
  horarios: HorarioDisponivel[]
}

interface NegocioInfo {
  nome: string
  slug: string
  descricao: string
  categoria: string
  endereco: string
  whatsapp: string
  avaliacao: number
  totalAvaliacoes: number
  foto: string
  servicos: Servico[]
  diasDisponiveis: DiaDisponivel[]
}

interface ClientBookingPageProps {
  slug: string
  onBack?: () => void
}

type Step = "inicio" | "servico" | "data" | "horario" | "dados" | "confirmacao"

function generateDiasDisponiveis(): DiaDisponivel[] {
  const dias: DiaDisponivel[] = []
  const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]
  const meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]

  for (let i = 0; i < 14; i++) {
    const date = new Date()
    date.setDate(date.getDate() + i)

    if (date.getDay() === 0) continue

    const horarios: HorarioDisponivel[] = []
    const horariosBase = [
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
      "17:00",
      "17:30",
      "18:00",
    ]

    horariosBase.forEach((h) => {
      horarios.push({
        horario: h,
        disponivel: Math.random() > 0.3,
      })
    })

    dias.push({
      data: date.toISOString().split("T")[0],
      diaSemana: diasSemana[date.getDay()],
      diaNumero: date.getDate(),
      mes: meses[date.getMonth()],
      horarios,
    })
  }

  return dias
}

export function ClientBookingPage({ slug, onBack }: ClientBookingPageProps) {
  const [step, setStep] = useState<Step>("inicio")
  const [selectedServicos, setSelectedServicos] = useState<Servico[]>([])
  const [selectedDate, setSelectedDate] = useState<DiaDisponivel | null>(null)
  const [selectedHorario, setSelectedHorario] = useState("")
  const [nome, setNome] = useState("")
  const [telefone, setTelefone] = useState("")
  const [observacao, setObservacao] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  // Dados do negócio - em produção viria de uma API baseada no slug
  const [negocio] = useState<NegocioInfo>({
    nome: "Barbearia Premium",
    slug: slug,
    descricao: "A melhor barbearia da cidade. Cortes modernos, ambiente aconchegante e profissionais qualificados.",
    categoria: "Barbearia",
    endereco: "Rua das Flores, 123 - Centro, São Paulo/SP",
    whatsapp: "(11) 99999-0000",
    avaliacao: 4.9,
    totalAvaliacoes: 328,
    foto: "/barbershop-logo.png",
    servicos: [
      { id: "1", nome: "Corte Masculino", preco: 45, duracao: 30 },
      { id: "2", nome: "Barba", preco: 30, duracao: 20 },
      { id: "3", nome: "Corte + Barba", preco: 65, duracao: 45 },
      { id: "4", nome: "Progressiva", preco: 150, duracao: 90 },
      { id: "5", nome: "Pigmentação", preco: 80, duracao: 60 },
      { id: "6", nome: "Sobrancelha", preco: 15, duracao: 10 },
    ],
    diasDisponiveis: generateDiasDisponiveis(),
  })

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 500)
  }, [])

  const toggleServico = (servico: Servico) => {
    if (selectedServicos.find((s) => s.id === servico.id)) {
      setSelectedServicos(selectedServicos.filter((s) => s.id !== servico.id))
    } else {
      setSelectedServicos([...selectedServicos, servico])
    }
  }

  const totalPreco = selectedServicos.reduce((acc, s) => acc + s.preco, 0)
  const totalDuracao = selectedServicos.reduce((acc, s) => acc + s.duracao, 0)

  const formatTelefone = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
    }
    return value
  }

  const handleConfirm = () => {
    setStep("confirmacao")
  }

  const resetBooking = () => {
    setStep("inicio")
    setSelectedServicos([])
    setSelectedDate(null)
    setSelectedHorario("")
    setNome("")
    setTelefone("")
    setObservacao("")
  }

  const horariosDisponiveis = selectedDate?.horarios.filter((h) => h.disponivel) || []

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            {step !== "inicio" && step !== "confirmacao" ? (
              <button
                onClick={() => {
                  const steps: Step[] = ["inicio", "servico", "data", "horario", "dados"]
                  const currentIndex = steps.indexOf(step)
                  if (currentIndex > 0) setStep(steps[currentIndex - 1])
                }}
                className="p-2 hover:bg-muted rounded-xl transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </button>
            ) : onBack && step === "inicio" ? (
              <button onClick={onBack} className="p-2 hover:bg-muted rounded-xl transition-colors">
                <ArrowLeft className="w-5 h-5 text-foreground" />
              </button>
            ) : null}
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-full neon-gradient flex items-center justify-center">
                <Scissors className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-foreground">{negocio.nome}</h1>
                <p className="text-xs text-muted-foreground">{negocio.categoria}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Tela Inicial - Info do Negócio */}
        {step === "inicio" && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <div className="h-32 neon-gradient opacity-80" />
              <div className="px-6 pb-6 -mt-12">
                <div className="w-24 h-24 rounded-2xl bg-card border-4 border-card overflow-hidden mb-4">
                  <img
                    src={negocio.foto || "/placeholder.svg"}
                    alt={negocio.nome}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-1">{negocio.nome}</h2>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-foreground">{negocio.avaliacao}</span>
                  </div>
                  <span className="text-muted-foreground text-sm">({negocio.totalAvaliacoes} avaliações)</span>
                </div>
                <p className="text-muted-foreground mb-4">{negocio.descricao}</p>
                <div className="flex items-start gap-2 text-sm text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{negocio.endereco}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MessageCircle className="w-4 h-4" />
                  <span>{negocio.whatsapp}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep("servico")}
              className="w-full py-4 neon-gradient text-white rounded-2xl font-semibold text-lg hover:opacity-90 transition-opacity neon-glow flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Agendar Horário
            </button>

            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Nossos Serviços</h3>
              <div className="space-y-3">
                {negocio.servicos.slice(0, 4).map((servico) => (
                  <div
                    key={servico.id}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div>
                      <p className="font-medium text-foreground">{servico.nome}</p>
                      <p className="text-sm text-muted-foreground">{servico.duracao} min</p>
                    </div>
                    <span className="font-bold neon-gradient-text">R$ {servico.preco}</span>
                  </div>
                ))}
              </div>
              {negocio.servicos.length > 4 && (
                <button
                  onClick={() => setStep("servico")}
                  className="w-full mt-4 py-2 text-purple-400 text-sm font-medium hover:text-purple-300 transition-colors"
                >
                  Ver todos os {negocio.servicos.length} serviços
                </button>
              )}
            </div>
          </div>
        )}

        {/* Escolher Serviço */}
        {step === "servico" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-1">Escolha os Serviços</h2>
              <p className="text-muted-foreground text-sm">Selecione um ou mais serviços</p>
            </div>
            <div className="space-y-3">
              {negocio.servicos.map((servico) => {
                const isSelected = selectedServicos.find((s) => s.id === servico.id)
                return (
                  <button
                    key={servico.id}
                    onClick={() => toggleServico(servico)}
                    className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${
                      isSelected
                        ? "border-purple-500 bg-purple-500/10"
                        : "border-border bg-card hover:border-purple-500/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                            isSelected ? "border-purple-500 bg-purple-500" : "border-muted-foreground"
                          }`}
                        >
                          {isSelected && <Check className="w-4 h-4 text-white" />}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{servico.nome}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {servico.duracao} minutos
                          </p>
                        </div>
                      </div>
                      <span className="text-lg font-bold neon-gradient-text">R$ {servico.preco}</span>
                    </div>
                  </button>
                )
              })}
            </div>
            {selectedServicos.length > 0 && (
              <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border p-4">
                <div className="max-w-2xl mx-auto">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {selectedServicos.length} serviço(s) · {totalDuracao} min
                      </p>
                      <p className="text-xl font-bold neon-gradient-text">R$ {totalPreco}</p>
                    </div>
                    <button
                      onClick={() => setStep("data")}
                      className="px-6 py-3 neon-gradient text-white rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
                    >
                      Continuar
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
            <div className="h-24" />
          </div>
        )}

        {/* Escolher Data */}
        {step === "data" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-1">Escolha a Data</h2>
              <p className="text-muted-foreground text-sm">Selecione o melhor dia para você</p>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
              {negocio.diasDisponiveis.map((dia) => {
                const temHorario = dia.horarios.some((h) => h.disponivel)
                const isSelected = selectedDate?.data === dia.data
                return (
                  <button
                    key={dia.data}
                    onClick={() => {
                      if (temHorario) {
                        setSelectedDate(dia)
                        setStep("horario")
                      }
                    }}
                    disabled={!temHorario}
                    className={`p-3 rounded-2xl border-2 text-center transition-all ${
                      isSelected
                        ? "border-purple-500 bg-purple-500/10"
                        : temHorario
                          ? "border-border bg-card hover:border-purple-500/50"
                          : "border-border bg-muted opacity-50 cursor-not-allowed"
                    }`}
                  >
                    <p className="text-xs text-muted-foreground">{dia.diaSemana}</p>
                    <p className="text-2xl font-bold text-foreground">{dia.diaNumero}</p>
                    <p className="text-xs text-muted-foreground">{dia.mes}</p>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-card border border-border" />
                <span className="text-muted-foreground">Disponível</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-muted opacity-50" />
                <span className="text-muted-foreground">Indisponível</span>
              </div>
            </div>
          </div>
        )}

        {/* Escolher Horário */}
        {step === "horario" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-1">Escolha o Horário</h2>
              <p className="text-muted-foreground text-sm">
                {selectedDate?.diaSemana}, {selectedDate?.diaNumero} de {selectedDate?.mes}
              </p>
            </div>

            {horariosDisponiveis.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {selectedDate?.horarios.map((h) => (
                  <button
                    key={h.horario}
                    onClick={() => {
                      if (h.disponivel) {
                        setSelectedHorario(h.horario)
                        setStep("dados")
                      }
                    }}
                    disabled={!h.disponivel}
                    className={`py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                      selectedHorario === h.horario
                        ? "border-purple-500 bg-purple-500/10 text-purple-400"
                        : h.disponivel
                          ? "border-border bg-card hover:border-purple-500/50 text-foreground"
                          : "border-border bg-muted text-muted-foreground opacity-50 cursor-not-allowed line-through"
                    }`}
                  >
                    {h.horario}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Nenhum horário disponível nesta data.</p>
                <button
                  onClick={() => setStep("data")}
                  className="mt-4 text-purple-400 font-medium hover:text-purple-300"
                >
                  Escolher outra data
                </button>
              </div>
            )}
          </div>
        )}

        {/* Dados do Cliente */}
        {step === "dados" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-1">Seus Dados</h2>
              <p className="text-muted-foreground text-sm">Preencha suas informações para confirmar</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Nome Completo *</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="Seu nome completo"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">WhatsApp *</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="tel"
                    value={telefone}
                    onChange={(e) => setTelefone(formatTelefone(e.target.value))}
                    className="w-full pl-12 pr-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="(11) 99999-9999"
                    maxLength={15}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Observação (opcional)</label>
                <textarea
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground resize-none"
                  placeholder="Alguma informação adicional?"
                  rows={3}
                />
              </div>
            </div>

            {/* Resumo */}
            <div className="bg-card border border-border rounded-2xl p-4">
              <h3 className="font-semibold text-foreground mb-3">Resumo do Agendamento</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Serviços</span>
                  <span className="text-foreground">{selectedServicos.map((s) => s.nome).join(", ")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Data</span>
                  <span className="text-foreground">
                    {selectedDate?.diaSemana}, {selectedDate?.diaNumero}/{selectedDate?.mes}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Horário</span>
                  <span className="text-foreground">{selectedHorario}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duração</span>
                  <span className="text-foreground">{totalDuracao} minutos</span>
                </div>
                <hr className="border-border my-2" />
                <div className="flex justify-between font-semibold">
                  <span className="text-foreground">Total</span>
                  <span className="neon-gradient-text">R$ {totalPreco}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleConfirm}
              disabled={!nome || !telefone}
              className="w-full py-4 neon-gradient text-white rounded-2xl font-semibold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              Confirmar Agendamento
            </button>
          </div>
        )}

        {/* Confirmação */}
        {step === "confirmacao" && (
          <div className="space-y-6 text-center py-8">
            <div className="w-20 h-20 rounded-full neon-gradient mx-auto flex items-center justify-center neon-glow">
              <Check className="w-10 h-10 text-white" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Agendamento Confirmado!</h2>
              <p className="text-muted-foreground">Você receberá um lembrete no WhatsApp antes do horário marcado.</p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 text-left">
              <h3 className="font-semibold text-foreground mb-4 text-center">Detalhes do Agendamento</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Scissors className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className="text-sm text-muted-foreground">Serviços</p>
                    <p className="font-medium text-foreground">{selectedServicos.map((s) => s.nome).join(", ")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className="text-sm text-muted-foreground">Data e Horário</p>
                    <p className="font-medium text-foreground">
                      {selectedDate?.diaSemana}, {selectedDate?.diaNumero}/{selectedDate?.mes} às {selectedHorario}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className="text-sm text-muted-foreground">Local</p>
                    <p className="font-medium text-foreground">{negocio.endereco}</p>
                  </div>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Valor Total</span>
                  <span className="text-xl font-bold neon-gradient-text">R$ {totalPreco}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/5511999990000?text=Olá! Fiz um agendamento para ${selectedDate?.diaSemana}, ${selectedDate?.diaNumero}/${selectedDate?.mes} às ${selectedHorario}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Enviar mensagem no WhatsApp
              </a>
              <button
                onClick={resetBooking}
                className="w-full py-3 bg-card border border-border text-foreground rounded-xl font-semibold hover:bg-muted transition-colors"
              >
                Fazer novo agendamento
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
