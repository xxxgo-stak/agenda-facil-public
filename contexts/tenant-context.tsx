"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface Tenant {
  id: string
  nome: string
  slug: string
  logo?: string
  plano: "free" | "pro" | "enterprise"
  limiteAgendamentos: number
  agendamentosUsados: number
  createdAt: string
  configuracoes: {
    corPrimaria: string
    horarioAbertura: string
    horarioFechamento: string
    diasFuncionamento: string[]
    mensagemConfirmacao: string
    whatsapp: string
    endereco: string
  }
}

export interface Usuario {
  id: string
  nome: string
  email: string
  telefone?: string
  cpf?: string
  avatar?: string
  role: "owner" | "admin" | "staff"
  tenants: string[]
}

export interface SignupData {
  nome: string
  email: string
  telefone: string
  cpf: string
  senha: string
  nomeEmpresa: string
  categoria: string
  cnpj: string
  descricao: string
  cep: string
  endereco: string
  numero: string
  complemento: string
  bairro: string
  cidade: string
  estado: string
  whatsapp: string
  instagram: string
  website: string
}

interface TenantContextType {
  usuario: Usuario | null
  tenants: Tenant[]
  currentTenant: Tenant | null
  isAuthenticated: boolean
  setCurrentTenant: (tenant: Tenant) => void
  addTenant: (tenant: Omit<Tenant, "id" | "createdAt">) => void
  updateTenant: (id: string, data: Partial<Tenant>) => void
  deleteTenant: (id: string) => void
  login: (email: string, password: string) => boolean
  signup: (data: SignupData) => boolean
  logout: () => void
}

const TenantContext = createContext<TenantContextType | undefined>(undefined)

export function TenantProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [currentTenant, setCurrentTenant] = useState<Tenant | null>(null)

  const isAuthenticated = usuario !== null

  const addTenant = (tenant: Omit<Tenant, "id" | "createdAt">) => {
    const newTenant: Tenant = {
      ...tenant,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split("T")[0],
    }
    setTenants([...tenants, newTenant])
    if (usuario) {
      setUsuario({ ...usuario, tenants: [...usuario.tenants, newTenant.id] })
    }
    return newTenant
  }

  const updateTenant = (id: string, data: Partial<Tenant>) => {
    setTenants(tenants.map((t) => (t.id === id ? { ...t, ...data } : t)))
    if (currentTenant?.id === id) {
      setCurrentTenant({ ...currentTenant, ...data })
    }
  }

  const deleteTenant = (id: string) => {
    setTenants(tenants.filter((t) => t.id !== id))
    if (currentTenant?.id === id) {
      const remaining = tenants.filter((t) => t.id !== id)
      setCurrentTenant(remaining[0] || null)
    }
  }

  const login = (email: string, password: string) => {
    if (email && password) {
      // Simula usuário logado com dados de exemplo
      const demoTenants: Tenant[] = [
        {
          id: "1",
          nome: "Barbearia Premium",
          slug: "barbearia-premium",
          plano: "pro",
          limiteAgendamentos: 1000,
          agendamentosUsados: 750,
          createdAt: "2024-01-15",
          configuracoes: {
            corPrimaria: "#8b5cf6",
            horarioAbertura: "09:00",
            horarioFechamento: "19:00",
            diasFuncionamento: ["seg", "ter", "qua", "qui", "sex", "sab"],
            mensagemConfirmacao: "Obrigado por agendar conosco!",
            whatsapp: "(11) 99999-0000",
            endereco: "Rua das Flores, 123 - Centro",
          },
        },
      ]

      setUsuario({
        id: "1",
        nome: "Carlos Silva",
        email: email,
        role: "owner",
        tenants: ["1"],
      })
      setTenants(demoTenants)
      setCurrentTenant(demoTenants[0])
      return true
    }
    return false
  }

  const signup = (data: SignupData) => {
    const newTenantId = Date.now().toString()

    const newTenant: Tenant = {
      id: newTenantId,
      nome: data.nomeEmpresa,
      slug: data.nomeEmpresa.toLowerCase().replace(/\s+/g, "-"),
      plano: "free",
      limiteAgendamentos: 100,
      agendamentosUsados: 0,
      createdAt: new Date().toISOString().split("T")[0],
      configuracoes: {
        corPrimaria: "#8b5cf6",
        horarioAbertura: "09:00",
        horarioFechamento: "18:00",
        diasFuncionamento: ["seg", "ter", "qua", "qui", "sex"],
        mensagemConfirmacao: "Seu agendamento foi confirmado!",
        whatsapp: data.whatsapp || data.telefone,
        endereco: `${data.endereco}, ${data.numero} - ${data.bairro}, ${data.cidade}/${data.estado}`,
      },
    }

    const newUsuario: Usuario = {
      id: Date.now().toString(),
      nome: data.nome,
      email: data.email,
      telefone: data.telefone,
      cpf: data.cpf,
      role: "owner",
      tenants: [newTenantId],
    }

    setUsuario(newUsuario)
    setTenants([newTenant])
    setCurrentTenant(newTenant)
    return true
  }

  const logout = () => {
    setUsuario(null)
    setTenants([])
    setCurrentTenant(null)
  }

  return (
    <TenantContext.Provider
      value={{
        usuario,
        tenants,
        currentTenant,
        isAuthenticated,
        setCurrentTenant,
        addTenant,
        updateTenant,
        deleteTenant,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </TenantContext.Provider>
  )
}

export function useTenant() {
  const context = useContext(TenantContext)
  if (!context) {
    throw new Error("useTenant deve ser usado dentro de TenantProvider")
  }
  return context
}
