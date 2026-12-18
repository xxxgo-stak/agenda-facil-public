"use client"

import type React from "react"
import { useState } from "react"
import { Building2, Clock, MessageSquare, Phone, Palette, Save, Trash2, CreditCard } from "lucide-react"
import { useTenant } from "@/contexts/tenant-context"

export function Configuracoes() {
  const { currentTenant, updateTenant, deleteTenant, tenants, setCurrentTenant } = useTenant()
  const [saved, setSaved] = useState(false)

  const [form, setForm] = useState({
    nome: currentTenant?.nome || "",
    slug: currentTenant?.slug || "",
    corPrimaria: currentTenant?.configuracoes.corPrimaria || "#8b5cf6",
    horarioAbertura: currentTenant?.configuracoes.horarioAbertura || "09:00",
    horarioFechamento: currentTenant?.configuracoes.horarioFechamento || "19:00",
    diasFuncionamento: currentTenant?.configuracoes.diasFuncionamento || [],
    mensagemConfirmacao: currentTenant?.configuracoes.mensagemConfirmacao || "",
    whatsapp: currentTenant?.configuracoes.whatsapp || "",
    endereco: currentTenant?.configuracoes.endereco || "",
  })

  if (!currentTenant) return null

  const dias = [
    { id: "seg", label: "Seg" },
    { id: "ter", label: "Ter" },
    { id: "qua", label: "Qua" },
    { id: "qui", label: "Qui" },
    { id: "sex", label: "Sex" },
    { id: "sab", label: "Sáb" },
    { id: "dom", label: "Dom" },
  ]

  const toggleDia = (dia: string) => {
    setForm({
      ...form,
      diasFuncionamento: form.diasFuncionamento.includes(dia)
        ? form.diasFuncionamento.filter((d) => d !== dia)
        : [...form.diasFuncionamento, dia],
    })
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    updateTenant(currentTenant.id, {
      nome: form.nome,
      slug: form.slug,
      configuracoes: {
        ...currentTenant.configuracoes,
        corPrimaria: form.corPrimaria,
        horarioAbertura: form.horarioAbertura,
        horarioFechamento: form.horarioFechamento,
        diasFuncionamento: form.diasFuncionamento,
        mensagemConfirmacao: form.mensagemConfirmacao,
        whatsapp: form.whatsapp,
        endereco: form.endereco,
      },
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleDelete = () => {
    if (confirm("Tem certeza que deseja excluir este negócio? Esta ação não pode ser desfeita.")) {
      deleteTenant(currentTenant.id)
    }
  }

  const planoInfo = {
    free: { nome: "Gratuito", preco: "R$ 0", cor: "bg-gray-500" },
    pro: { nome: "Profissional", preco: "R$ 49/mês", cor: "neon-gradient" },
    enterprise: { nome: "Empresarial", preco: "R$ 149/mês", cor: "bg-amber-500" },
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
        <p className="text-muted-foreground mt-1">Gerencie as configurações do seu negócio</p>
      </div>

      {/* Plano Atual */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <CreditCard className="w-5 h-5 text-purple-400" />
          <h2 className="font-semibold text-foreground">Plano Atual</h2>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1 rounded-full text-white text-sm font-medium ${planoInfo[currentTenant.plano].cor}`}
              >
                {planoInfo[currentTenant.plano].nome}
              </span>
              <span className="text-xl font-bold text-foreground">{planoInfo[currentTenant.plano].preco}</span>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-muted-foreground">Agendamentos usados</span>
                <span className="text-foreground">
                  {currentTenant.agendamentosUsados} / {currentTenant.limiteAgendamentos}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full neon-gradient rounded-full transition-all"
                  style={{
                    width: `${(currentTenant.agendamentosUsados / currentTenant.limiteAgendamentos) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
          <button className="px-4 py-2.5 neon-gradient text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
            Fazer Upgrade
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Informações do Negócio */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Building2 className="w-5 h-5 text-purple-400" />
            <h2 className="font-semibold text-foreground">Informações do Negócio</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nome do Negócio</label>
              <input
                type="text"
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Slug (URL)</label>
              <div className="flex items-center">
                <span className="text-muted-foreground text-sm mr-1">agendafacil.com.br/</span>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
                  className="flex-1 px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Aparência */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Palette className="w-5 h-5 text-purple-400" />
            <h2 className="font-semibold text-foreground">Aparência</h2>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Cor Principal</label>
            <div className="flex items-center gap-4">
              <input
                type="color"
                value={form.corPrimaria}
                onChange={(e) => setForm({ ...form, corPrimaria: e.target.value })}
                className="w-12 h-12 rounded-xl border-0 cursor-pointer"
              />
              <input
                type="text"
                value={form.corPrimaria}
                onChange={(e) => setForm({ ...form, corPrimaria: e.target.value })}
                className="w-32 px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground font-mono"
              />
            </div>
          </div>
        </div>

        {/* Horários */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-5 h-5 text-purple-400" />
            <h2 className="font-semibold text-foreground">Horários de Funcionamento</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Abertura</label>
              <input
                type="time"
                value={form.horarioAbertura}
                onChange={(e) => setForm({ ...form, horarioAbertura: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Fechamento</label>
              <input
                type="time"
                value={form.horarioFechamento}
                onChange={(e) => setForm({ ...form, horarioFechamento: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Dias de Funcionamento</label>
            <div className="flex flex-wrap gap-2">
              {dias.map((dia) => (
                <button
                  key={dia.id}
                  type="button"
                  onClick={() => toggleDia(dia.id)}
                  className={`
                    px-4 py-2 rounded-xl font-medium transition-all
                    ${
                      form.diasFuncionamento.includes(dia.id)
                        ? "neon-gradient text-white"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }
                  `}
                >
                  {dia.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Contato */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Phone className="w-5 h-5 text-purple-400" />
            <h2 className="font-semibold text-foreground">Contato e Localização</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">WhatsApp</label>
              <input
                type="tel"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                placeholder="(11) 99999-9999"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Endereço</label>
              <input
                type="text"
                value={form.endereco}
                onChange={(e) => setForm({ ...form, endereco: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                placeholder="Rua, número - Bairro"
              />
            </div>
          </div>
        </div>

        {/* Mensagens */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <MessageSquare className="w-5 h-5 text-purple-400" />
            <h2 className="font-semibold text-foreground">Mensagens Automáticas</h2>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Mensagem de Confirmação</label>
            <textarea
              value={form.mensagemConfirmacao}
              onChange={(e) => setForm({ ...form, mensagemConfirmacao: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground resize-none"
              placeholder="Mensagem enviada ao cliente após confirmação"
            />
          </div>
        </div>

        {/* Ações */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className={`
              flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all
              ${saved ? "bg-emerald-500 text-white" : "neon-gradient text-white hover:opacity-90"}
            `}
          >
            <Save className="w-5 h-5" />
            {saved ? "Salvo!" : "Salvar Configurações"}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="px-4 py-3 bg-red-500/10 text-red-400 rounded-xl font-medium hover:bg-red-500/20 transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 className="w-5 h-5" />
            Excluir Negócio
          </button>
        </div>
      </form>
    </div>
  )
}
