"use client"

import type React from "react"
import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  User,
  Building2,
  MapPin,
  Clock,
  Check,
  Camera,
  Instagram,
  Facebook,
  Globe,
} from "lucide-react"

interface EmpreendedorData {
  // Dados pessoais
  nomeCompleto: string
  email: string
  telefone: string
  cpf: string
  foto: string
  // Dados da empresa
  nomeEmpresa: string
  descricao: string
  cnpj: string
  categoria: string
  // Contato e localização
  whatsapp: string
  telefoneComercial: string
  endereco: string
  cidade: string
  estado: string
  cep: string
  // Redes sociais
  instagram: string
  facebook: string
  website: string
  // Horários
  horarioAbertura: string
  horarioFechamento: string
  diasFuncionamento: string[]
}

interface CadastroEmpreendedorProps {
  onComplete: (data: EmpreendedorData) => void
  onBack: () => void
}

const categorias = [
  "Barbearia",
  "Salão de Beleza",
  "Clínica Estética",
  "Spa",
  "Manicure/Pedicure",
  "Estúdio de Tatuagem",
  "Academia",
  "Personal Trainer",
  "Consultório Médico",
  "Consultório Odontológico",
  "Psicologia",
  "Fisioterapia",
  "Veterinária",
  "Outro",
]

const diasSemana = [
  { id: "dom", label: "Dom" },
  { id: "seg", label: "Seg" },
  { id: "ter", label: "Ter" },
  { id: "qua", label: "Qua" },
  { id: "qui", label: "Qui" },
  { id: "sex", label: "Sex" },
  { id: "sab", label: "Sáb" },
]

const estados = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
]

export function CadastroEmpreendedor({ onComplete, onBack }: CadastroEmpreendedorProps) {
  const [step, setStep] = useState(1)
  const totalSteps = 5
  const [form, setForm] = useState<EmpreendedorData>({
    nomeCompleto: "",
    email: "",
    telefone: "",
    cpf: "",
    foto: "",
    nomeEmpresa: "",
    descricao: "",
    cnpj: "",
    categoria: "",
    whatsapp: "",
    telefoneComercial: "",
    endereco: "",
    cidade: "",
    estado: "",
    cep: "",
    instagram: "",
    facebook: "",
    website: "",
    horarioAbertura: "09:00",
    horarioFechamento: "18:00",
    diasFuncionamento: ["seg", "ter", "qua", "qui", "sex"],
  })

  const updateForm = (field: keyof EmpreendedorData, value: string | string[]) => {
    setForm({ ...form, [field]: value })
  }

  const toggleDia = (dia: string) => {
    if (form.diasFuncionamento.includes(dia)) {
      updateForm(
        "diasFuncionamento",
        form.diasFuncionamento.filter((d) => d !== dia),
      )
    } else {
      updateForm("diasFuncionamento", [...form.diasFuncionamento, dia])
    }
  }

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
    }
    return value
  }

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")
  }

  const formatCNPJ = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5")
  }

  const formatCEP = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    return numbers.replace(/(\d{5})(\d{3})/, "$1-$2")
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return form.nomeCompleto && form.email && form.telefone
      case 2:
        return form.nomeEmpresa && form.categoria
      case 3:
        return form.endereco && form.cidade && form.estado
      case 4:
        return true // Redes sociais são opcionais
      case 5:
        return form.diasFuncionamento.length > 0
      default:
        return false
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < totalSteps) {
      setStep(step + 1)
    } else {
      onComplete(form)
    }
  }

  const stepTitles = [
    { icon: User, title: "Dados Pessoais", subtitle: "Suas informações básicas" },
    { icon: Building2, title: "Sobre a Empresa", subtitle: "Informações do seu negócio" },
    { icon: MapPin, title: "Localização", subtitle: "Onde você atende" },
    { icon: Globe, title: "Redes Sociais", subtitle: "Seus canais de contato" },
    { icon: Clock, title: "Horários", subtitle: "Quando você atende" },
  ]

  const currentStep = stepTitles[step - 1]
  const StepIcon = currentStep.icon

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={step === 1 ? onBack : () => setStep(step - 1)}
            className="p-2 hover:bg-muted rounded-xl transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl neon-gradient flex items-center justify-center">
                <StepIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">{currentStep.title}</h1>
                <p className="text-sm text-muted-foreground">{currentStep.subtitle}</p>
              </div>
            </div>
          </div>
          <span className="text-sm text-muted-foreground">
            {step}/{totalSteps}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all ${i < step ? "neon-gradient" : "bg-muted"}`}
            />
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Dados Pessoais */}
          {step === 1 && (
            <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
              {/* Foto */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-muted border-2 border-dashed border-border flex items-center justify-center overflow-hidden">
                    {form.foto ? (
                      <img src={form.foto || "/placeholder.svg"} alt="Foto" className="w-full h-full object-cover" />
                    ) : (
                      <Camera className="w-8 h-8 text-muted-foreground" />
                    )}
                  </div>
                  <button
                    type="button"
                    className="absolute bottom-0 right-0 w-8 h-8 neon-gradient rounded-full flex items-center justify-center"
                  >
                    <Camera className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Nome Completo *</label>
                <input
                  type="text"
                  value={form.nomeCompleto}
                  onChange={(e) => updateForm("nomeCompleto", e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  placeholder="Seu nome completo"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">E-mail *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateForm("email", e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  placeholder="seu@email.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Telefone *</label>
                  <input
                    type="tel"
                    value={form.telefone}
                    onChange={(e) => updateForm("telefone", formatPhone(e.target.value))}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="(11) 99999-9999"
                    maxLength={15}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">CPF</label>
                  <input
                    type="text"
                    value={form.cpf}
                    onChange={(e) => updateForm("cpf", formatCPF(e.target.value))}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="000.000.000-00"
                    maxLength={14}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Dados da Empresa */}
          {step === 2 && (
            <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Nome da Empresa *</label>
                <input
                  type="text"
                  value={form.nomeEmpresa}
                  onChange={(e) => updateForm("nomeEmpresa", e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  placeholder="Ex: Barbearia do João"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Categoria *</label>
                <select
                  value={form.categoria}
                  onChange={(e) => updateForm("categoria", e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  required
                >
                  <option value="">Selecione a categoria</option>
                  {categorias.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">CNPJ</label>
                <input
                  type="text"
                  value={form.cnpj}
                  onChange={(e) => updateForm("cnpj", formatCNPJ(e.target.value))}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  placeholder="00.000.000/0000-00"
                  maxLength={18}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Descrição do Negócio</label>
                <textarea
                  value={form.descricao}
                  onChange={(e) => updateForm("descricao", e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground resize-none"
                  placeholder="Conte um pouco sobre o seu negócio..."
                  rows={4}
                />
              </div>
            </div>
          )}

          {/* Step 3: Localização */}
          {step === 3 && (
            <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Endereço *</label>
                <input
                  type="text"
                  value={form.endereco}
                  onChange={(e) => updateForm("endereco", e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  placeholder="Rua, número, bairro"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Cidade *</label>
                  <input
                    type="text"
                    value={form.cidade}
                    onChange={(e) => updateForm("cidade", e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="São Paulo"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Estado *</label>
                  <select
                    value={form.estado}
                    onChange={(e) => updateForm("estado", e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    required
                  >
                    <option value="">UF</option>
                    {estados.map((uf) => (
                      <option key={uf} value={uf}>
                        {uf}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">CEP</label>
                <input
                  type="text"
                  value={form.cep}
                  onChange={(e) => updateForm("cep", formatCEP(e.target.value))}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  placeholder="00000-000"
                  maxLength={9}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">WhatsApp</label>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => updateForm("whatsapp", formatPhone(e.target.value))}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="(11) 99999-9999"
                    maxLength={15}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Telefone Comercial</label>
                  <input
                    type="tel"
                    value={form.telefoneComercial}
                    onChange={(e) => updateForm("telefoneComercial", formatPhone(e.target.value))}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="(11) 3333-3333"
                    maxLength={15}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Redes Sociais */}
          {step === 4 && (
            <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
              <p className="text-sm text-muted-foreground mb-4">
                Opcional: adicione suas redes sociais para que seus clientes possam te encontrar.
              </p>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  <div className="flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-pink-500" />
                    Instagram
                  </div>
                </label>
                <div className="flex items-center">
                  <span className="px-4 py-3 bg-muted border border-r-0 border-input rounded-l-xl text-muted-foreground text-sm">
                    @
                  </span>
                  <input
                    type="text"
                    value={form.instagram}
                    onChange={(e) => updateForm("instagram", e.target.value.replace("@", ""))}
                    className="flex-1 px-4 py-3 bg-background border border-input rounded-r-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="seu_usuario"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  <div className="flex items-center gap-2">
                    <Facebook className="w-4 h-4 text-blue-500" />
                    Facebook
                  </div>
                </label>
                <div className="flex items-center">
                  <span className="px-4 py-3 bg-muted border border-r-0 border-input rounded-l-xl text-muted-foreground text-sm">
                    facebook.com/
                  </span>
                  <input
                    type="text"
                    value={form.facebook}
                    onChange={(e) => updateForm("facebook", e.target.value)}
                    className="flex-1 px-4 py-3 bg-background border border-input rounded-r-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                    placeholder="suapagina"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-purple-500" />
                    Website
                  </div>
                </label>
                <input
                  type="url"
                  value={form.website}
                  onChange={(e) => updateForm("website", e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  placeholder="https://www.seusite.com.br"
                />
              </div>
            </div>
          )}

          {/* Step 5: Horários */}
          {step === 5 && (
            <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Dias de Funcionamento *</label>
                <div className="flex flex-wrap gap-2">
                  {diasSemana.map((dia) => (
                    <button
                      key={dia.id}
                      type="button"
                      onClick={() => toggleDia(dia.id)}
                      className={`
                        px-4 py-2 rounded-xl text-sm font-medium transition-all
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Horário de Abertura</label>
                  <input
                    type="time"
                    value={form.horarioAbertura}
                    onChange={(e) => updateForm("horarioAbertura", e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Horário de Fechamento</label>
                  <input
                    type="time"
                    value={form.horarioFechamento}
                    onChange={(e) => updateForm("horarioFechamento", e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-foreground"
                  />
                </div>
              </div>

              {/* Preview */}
              <div className="bg-muted/50 border border-border rounded-xl p-4">
                <h4 className="text-sm font-medium text-foreground mb-2">Resumo</h4>
                <p className="text-sm text-muted-foreground">
                  {form.diasFuncionamento.length > 0
                    ? `Funcionamento: ${diasSemana
                        .filter((d) => form.diasFuncionamento.includes(d.id))
                        .map((d) => d.label)
                        .join(", ")}`
                    : "Selecione os dias de funcionamento"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Horário: {form.horarioAbertura} às {form.horarioFechamento}
                </p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!canProceed()}
            className={`
              w-full mt-6 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all
              ${
                canProceed()
                  ? "neon-gradient text-white hover:opacity-90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }
            `}
          >
            {step < totalSteps ? (
              <>
                Continuar
                <ArrowRight className="w-5 h-5" />
              </>
            ) : (
              <>
                Finalizar Cadastro
                <Check className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
