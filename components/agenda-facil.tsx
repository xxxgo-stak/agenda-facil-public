"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { Dashboard } from "./screens/dashboard"
import { Agenda } from "./screens/agenda"
import { Servicos } from "./screens/servicos"
import { LinkPublico } from "./screens/link-publico"
import { ClienteFlow } from "./screens/cliente-flow"
import { Configuracoes } from "./screens/configuracoes"
import { NovoNegocio } from "./screens/novo-negocio"
import { CadastroEmpreendedor } from "./screens/cadastro-empreendedor"
import { LoginPage } from "./auth/login-page"
import { SignupPage, type SignupData } from "./auth/signup-page"
import { useTenant } from "@/contexts/tenant-context"

interface AgendaFacilProps {
  onBackToLanding: () => void
  onPreviewClientBooking?: (slug: string) => void
}

export type Screen =
  | "dashboard"
  | "agenda"
  | "servicos"
  | "public"
  | "cliente"
  | "configuracoes"
  | "novo-negocio"
  | "cadastro-empreendedor"

export interface Servico {
  id: string
  nome: string
  preco: number
  duracao: number
  tenantId: string
}

export interface Agendamento {
  id: string
  servicoId: string
  cliente: string
  telefone: string
  data: string
  horario: string
  status: "confirmado" | "pendente" | "cancelado"
  tenantId: string
}

const servicosIniciais: Servico[] = [
  { id: "1", nome: "Corte Masculino", preco: 35, duracao: 30, tenantId: "1" },
  { id: "2", nome: "Barba", preco: 25, duracao: 20, tenantId: "1" },
  { id: "3", nome: "Progressiva", preco: 150, duracao: 90, tenantId: "1" },
  { id: "4", nome: "Corte + Barba", preco: 55, duracao: 45, tenantId: "1" },
  { id: "5", nome: "Corte Feminino", preco: 80, duracao: 60, tenantId: "2" },
  { id: "6", nome: "Escova", preco: 45, duracao: 40, tenantId: "2" },
  { id: "7", nome: "Coloração", preco: 200, duracao: 120, tenantId: "2" },
  { id: "8", nome: "Corte Simples", preco: 30, duracao: 25, tenantId: "3" },
]

const agendamentosIniciais: Agendamento[] = [
  {
    id: "1",
    servicoId: "1",
    cliente: "João Silva",
    telefone: "(11) 99999-1234",
    data: "2025-02-12",
    horario: "09:00",
    status: "confirmado",
    tenantId: "1",
  },
  {
    id: "2",
    servicoId: "3",
    cliente: "Maria Santos",
    telefone: "(11) 98888-5678",
    data: "2025-02-12",
    horario: "10:00",
    status: "confirmado",
    tenantId: "1",
  },
  {
    id: "3",
    servicoId: "2",
    cliente: "Lucas Oliveira",
    telefone: "(11) 97777-9012",
    data: "2025-02-12",
    horario: "11:30",
    status: "pendente",
    tenantId: "1",
  },
  {
    id: "4",
    servicoId: "5",
    cliente: "Ana Costa",
    telefone: "(11) 96666-3456",
    data: "2025-02-12",
    horario: "14:00",
    status: "confirmado",
    tenantId: "2",
  },
  {
    id: "5",
    servicoId: "6",
    cliente: "Fernanda Lima",
    telefone: "(11) 95555-7890",
    data: "2025-02-12",
    horario: "15:00",
    status: "pendente",
    tenantId: "2",
  },
]

export default function AgendaFacil({ onBackToLanding, onPreviewClientBooking }: AgendaFacilProps) {
  const { currentTenant, isAuthenticated, login, signup } = useTenant()
  const [screen, setScreen] = useState<Screen>("dashboard")
  const [authScreen, setAuthScreen] = useState<"login" | "signup">("login")
  const [servicos, setServicos] = useState<Servico[]>(servicosIniciais)
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>(agendamentosIniciais)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isAuthenticated) {
    if (authScreen === "login") {
      return (
        <LoginPage
          onLogin={(email, password) => login(email, password)}
          onGoToSignup={() => setAuthScreen("signup")}
          onBackToLanding={onBackToLanding}
        />
      )
    }

    return (
      <SignupPage
        onSignup={(data: SignupData) => signup(data)}
        onGoToLogin={() => setAuthScreen("login")}
        onBackToLanding={onBackToLanding}
      />
    )
  }

  const tenantServicos = servicos.filter((s) => s.tenantId === currentTenant?.id)
  const tenantAgendamentos = agendamentos.filter((a) => a.tenantId === currentTenant?.id)

  const addServico = (servico: Omit<Servico, "id" | "tenantId">) => {
    if (!currentTenant) return
    setServicos([...servicos, { ...servico, id: Date.now().toString(), tenantId: currentTenant.id }])
  }

  const updateServico = (id: string, servico: Omit<Servico, "id" | "tenantId">) => {
    setServicos(servicos.map((s) => (s.id === id ? { ...servico, id, tenantId: s.tenantId } : s)))
  }

  const deleteServico = (id: string) => {
    setServicos(servicos.filter((s) => s.id !== id))
  }

  const addAgendamento = (agendamento: Omit<Agendamento, "id" | "tenantId">) => {
    if (!currentTenant) return
    setAgendamentos([...agendamentos, { ...agendamento, id: Date.now().toString(), tenantId: currentTenant.id }])
  }

  const updateAgendamentoStatus = (id: string, status: Agendamento["status"]) => {
    setAgendamentos(agendamentos.map((a) => (a.id === id ? { ...a, status } : a)))
  }

  const deleteAgendamento = (id: string) => {
    setAgendamentos(agendamentos.filter((a) => a.id !== id))
  }

  const handleCadastroComplete = (data: any) => {
    console.log("Cadastro completo:", data)
    setScreen("dashboard")
  }

  if (!currentTenant) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Nenhum negócio selecionado</h1>
          <p className="text-muted-foreground">Por favor, crie um negócio para continuar.</p>
        </div>
      </div>
    )
  }

  if (screen === "cadastro-empreendedor") {
    return <CadastroEmpreendedor onComplete={handleCadastroComplete} onBack={() => setScreen("dashboard")} />
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar screen={screen} setScreen={setScreen} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <main className="flex-1 lg:ml-64">
        <div className="p-4 lg:p-8">
          {screen === "dashboard" && (
            <Dashboard agendamentos={tenantAgendamentos} servicos={tenantServicos} setScreen={setScreen} />
          )}
          {screen === "agenda" && (
            <Agenda
              agendamentos={tenantAgendamentos}
              servicos={tenantServicos}
              onUpdateStatus={updateAgendamentoStatus}
              onDelete={deleteAgendamento}
            />
          )}
          {screen === "servicos" && (
            <Servicos servicos={tenantServicos} onAdd={addServico} onUpdate={updateServico} onDelete={deleteServico} />
          )}
          {screen === "public" && <LinkPublico onPreviewClientBooking={onPreviewClientBooking} />}
          {screen === "cliente" && <ClienteFlow servicos={tenantServicos} onBook={addAgendamento} />}
          {screen === "configuracoes" && <Configuracoes />}
          {screen === "novo-negocio" && <NovoNegocio onClose={() => setScreen("dashboard")} />}
        </div>
      </main>
    </div>
  )
}
