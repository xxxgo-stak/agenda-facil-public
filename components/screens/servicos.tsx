"use client"

import type React from "react"

import { useState } from "react"
import { Plus, Edit2, Trash2, Clock, X } from "lucide-react"
import type { Servico } from "../agenda-facil"

interface ServicosProps {
  servicos: Servico[]
  onAdd: (servico: Omit<Servico, "id">) => void
  onUpdate: (id: string, servico: Omit<Servico, "id">) => void
  onDelete: (id: string) => void
}

export function Servicos({ servicos, onAdd, onUpdate, onDelete }: ServicosProps) {
  const [showModal, setShowModal] = useState(false)
  const [editingServico, setEditingServico] = useState<Servico | null>(null)
  const [form, setForm] = useState({ nome: "", preco: "", duracao: "" })

  const openAddModal = () => {
    setForm({ nome: "", preco: "", duracao: "" })
    setEditingServico(null)
    setShowModal(true)
  }

  const openEditModal = (servico: Servico) => {
    setForm({
      nome: servico.nome,
      preco: servico.preco.toString(),
      duracao: servico.duracao.toString(),
    })
    setEditingServico(servico)
    setShowModal(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const data = {
      nome: form.nome,
      preco: Number.parseFloat(form.preco),
      duracao: Number.parseInt(form.duracao),
    }
    if (editingServico) {
      onUpdate(editingServico.id, data)
    } else {
      onAdd(data)
    }
    setShowModal(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Serviços</h1>
          <p className="text-muted-foreground mt-1">Gerencie seus serviços oferecidos</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2.5 neon-gradient text-white rounded-xl font-medium hover:opacity-90 transition-opacity neon-glow"
        >
          <Plus className="w-5 h-5" />
          Novo Serviço
        </button>
      </div>

      {/* Lista de Serviços */}
      <div className="grid gap-4">
        {servicos.map((servico) => (
          <div
            key={servico.id}
            className="bg-card border border-border rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <h3 className="font-semibold text-lg text-foreground">{servico.nome}</h3>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {servico.duracao} minutos
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold neon-gradient-text">R$ {servico.preco.toFixed(2)}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEditModal(servico)}
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(servico.id)}
                  className="p-2 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                {editingServico ? "Editar Serviço" : "Novo Serviço"}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-muted rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Nome do Serviço</label>
                <input
                  type="text"
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  placeholder="Ex: Corte Masculino"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Preço (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={form.preco}
                    onChange={(e) => setForm({ ...form, preco: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="35.00"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Duração (min)</label>
                  <input
                    type="number"
                    value={form.duracao}
                    onChange={(e) => setForm({ ...form, duracao: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="30"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 bg-muted text-foreground rounded-xl font-medium hover:bg-muted/80 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 neon-gradient text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                >
                  {editingServico ? "Salvar" : "Adicionar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
