"use client"

import type React from "react"
import { useState } from "react"
import { ArrowLeft, Building2, Check } from "lucide-react"
import { useTenant } from "@/contexts/tenant-context"

interface NovoNegocioProps {
  onClose: () => void
}

export function NovoNegocio({ onClose }: NovoNegocioProps) {
  const { addTenant, setCurrentTenant, tenants } = useTenant()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    nome: "",
    slug: "",
    plano: "free" as "free" | "pro" | "enterprise",
  })

  const planos = [
    {
      id: "free" as const,
      nome: "Gratuito",
      preco: "R$ 0",
      recursos: ["100 agendamentos/mês", "1 usuário", "Link público"],
    },
    {
      id: "pro" as const,
      nome: "Profissional",
      preco: "R$ 49/mês",
      recursos: ["1.000 agendamentos/mês", "5 usuários", "Personalização", "Relatórios"],
      popular: true,
    },
    {
      id: "enterprise" as const,
      nome: "Empresarial",
      preco: "R$ 149/mês",
      recursos: ["Ilimitado", "Usuários ilimitados", "API", "Suporte prioritário"],
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else {
      const limites = { free: 100, pro: 1000, enterprise: 5000 }
      addTenant({
        nome: form.nome,
        slug: form.slug,
        plano: form.plano,
        limiteAgendamentos: limites[form.plano],
        agendamentosUsados: 0,
        configuracoes: {
          corPrimaria: "#8b5cf6",
          horarioAbertura: "09:00",
          horarioFechamento: "18:00",
          diasFuncionamento: ["seg", "ter", "qua", "qui", "sex"],
          mensagemConfirmacao: "Obrigado por agendar conosco!",
          whatsapp: "",
          endereco: "",
        },
      })
      // Selecionar o novo tenant
      setTimeout(() => {
        const newTenant = tenants[tenants.length - 1]
        if (newTenant) setCurrentTenant(newTenant)
      }, 100)
      setStep(3)
    }
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3">
        {step < 3 && (
          <button
            onClick={step === 1 ? onClose : () => setStep(1)}
            className="p-2 hover:bg-muted rounded-xl transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {step === 3 ? "Negócio Criado!" : "Criar Novo Negócio"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {step === 1 && "Preencha as informações básicas"}
            {step === 2 && "Escolha seu plano"}
            {step === 3 && "Seu negócio está pronto para usar"}
          </p>
        </div>
      </div>

      {/* Progress */}
      {step < 3 && (
        <div className="flex items-center gap-2">
          <div className={`h-1 flex-1 rounded-full ${step >= 1 ? "neon-gradient" : "bg-muted"}`} />
          <div className={`h-1 flex-1 rounded-full ${step >= 2 ? "neon-gradient" : "bg-muted"}`} />
        </div>
      )}

      {step === 1 && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nome do Negócio</label>
              <input
                type="text"
                value={form.nome}
                onChange={(e) => {
                  setForm({
                    ...form,
                    nome: e.target.value,
                    slug: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                  })
                }}
                className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                placeholder="Ex: Barbearia do João"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">URL do seu agendamento</label>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground text-sm">agendafacil.com.br/</span>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
                  className="flex-1 px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  placeholder="barbearia-joao"
                  required
                />
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3 neon-gradient text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Continuar
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4">
            {planos.map((plano) => (
              <button
                key={plano.id}
                type="button"
                onClick={() => setForm({ ...form, plano: plano.id })}
                className={`
                  relative w-full p-5 rounded-2xl border-2 text-left transition-all
                  ${form.plano === plano.id ? "border-purple-500 bg-purple-500/10" : "border-border hover:border-purple-500/50"}
                `}
              >
                {plano.popular && (
                  <span className="absolute -top-3 right-4 px-3 py-1 neon-gradient text-white text-xs font-semibold rounded-full">
                    Popular
                  </span>
                )}
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-lg text-foreground">{plano.nome}</h3>
                  <span className="text-2xl font-bold neon-gradient-text">{plano.preco}</span>
                </div>
                <ul className="space-y-2">
                  {plano.recursos.map((recurso) => (
                    <li key={recurso} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-purple-400" />
                      {recurso}
                    </li>
                  ))}
                </ul>
              </button>
            ))}
          </div>
          <button
            type="submit"
            className="w-full py-3 neon-gradient text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Criar Negócio
          </button>
        </form>
      )}

      {step === 3 && (
        <div className="text-center">
          <div className="w-20 h-20 rounded-full neon-gradient neon-glow flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-white" />
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 mb-6">
            <div className="w-16 h-16 rounded-xl neon-gradient flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-bold text-foreground">{form.nome}</h2>
            <p className="text-muted-foreground mt-1">agendafacil.com.br/{form.slug}</p>
          </div>
          <button
            onClick={onClose}
            className="w-full py-3 neon-gradient text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Começar a Usar
          </button>
        </div>
      )}
    </div>
  )
}
