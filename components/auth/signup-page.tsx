"use client"

import { useState } from "react"
import { Eye, EyeOff, Calendar, ArrowLeft, ArrowRight, Check, Building2, User, Phone, MapPin } from "lucide-react"

interface SignupPageProps {
  onSignup: (data: SignupData) => void
  onGoToLogin: () => void
  onBackToLanding: () => void
}

export interface SignupData {
  // Dados pessoais
  nome: string
  email: string
  telefone: string
  cpf: string
  senha: string
  // Dados da empresa
  nomeEmpresa: string
  categoria: string
  cnpj: string
  descricao: string
  // Endereço
  cep: string
  endereco: string
  numero: string
  complemento: string
  bairro: string
  cidade: string
  estado: string
  // Contato
  whatsapp: string
  instagram: string
  website: string
}

const categorias = [
  "Barbearia",
  "Salão de Beleza",
  "Clínica de Estética",
  "Studio de Tatuagem",
  "Manicure/Pedicure",
  "Spa",
  "Consultório Médico",
  "Consultório Odontológico",
  "Personal Trainer",
  "Outro",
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

export function SignupPage({ onSignup, onGoToLogin, onBackToLanding }: SignupPageProps) {
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [formData, setFormData] = useState<SignupData>({
    nome: "",
    email: "",
    telefone: "",
    cpf: "",
    senha: "",
    nomeEmpresa: "",
    categoria: "",
    cnpj: "",
    descricao: "",
    cep: "",
    endereco: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
    whatsapp: "",
    instagram: "",
    website: "",
  })

  const updateField = (field: keyof SignupData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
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
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")
    }
    return value
  }

  const formatCNPJ = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 14) {
      return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5")
    }
    return value
  }

  const formatCEP = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 8) {
      return numbers.replace(/(\d{5})(\d{3})/, "$1-$2")
    }
    return value
  }

  const validateStep = (stepNumber: number): boolean => {
    const newErrors: Record<string, string> = {}

    if (stepNumber === 1) {
      if (!formData.nome) newErrors.nome = "Nome é obrigatório"
      if (!formData.email) newErrors.email = "Email é obrigatório"
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email inválido"
      if (!formData.telefone) newErrors.telefone = "Telefone é obrigatório"
      if (!formData.senha) newErrors.senha = "Senha é obrigatória"
      else if (formData.senha.length < 6) newErrors.senha = "Senha deve ter no mínimo 6 caracteres"
    }

    if (stepNumber === 2) {
      if (!formData.nomeEmpresa) newErrors.nomeEmpresa = "Nome da empresa é obrigatório"
      if (!formData.categoria) newErrors.categoria = "Categoria é obrigatória"
    }

    if (stepNumber === 3) {
      if (!formData.cidade) newErrors.cidade = "Cidade é obrigatória"
      if (!formData.estado) newErrors.estado = "Estado é obrigatório"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const handleSubmit = async () => {
    if (!validateStep(step)) return

    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    onSignup(formData)
    setLoading(false)
  }

  const steps = [
    { number: 1, title: "Dados Pessoais", icon: User },
    { number: 2, title: "Sua Empresa", icon: Building2 },
    { number: 3, title: "Endereço", icon: MapPin },
    { number: 4, title: "Contato", icon: Phone },
  ]

  return (
    <div className="min-h-screen bg-background flex">
      {/* Lado esquerdo - Steps e Branding */}
      <div className="hidden lg:flex lg:w-2/5 relative overflow-hidden">
        <div className="absolute inset-0 neon-gradient opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-transparent to-background" />

        <div className="relative z-10 flex flex-col justify-between w-full p-12">
          <div>
            <button
              onClick={onBackToLanding}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar ao site
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl neon-gradient flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-foreground">Agenda Fácil</span>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">
              Crie sua conta e comece a gerenciar seus agendamentos
            </h2>

            <div className="space-y-4">
              {steps.map((s) => (
                <div
                  key={s.number}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                    step === s.number
                      ? "bg-purple-500/20 border border-purple-500/50"
                      : step > s.number
                        ? "bg-green-500/10 border border-green-500/30"
                        : "bg-card/30 border border-border"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      step === s.number ? "neon-gradient" : step > s.number ? "bg-green-500" : "bg-muted"
                    }`}
                  >
                    {step > s.number ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <s.icon className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div>
                    <p className={`font-medium ${step >= s.number ? "text-foreground" : "text-muted-foreground"}`}>
                      {s.title}
                    </p>
                    <p className="text-sm text-muted-foreground">Etapa {s.number} de 4</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Ao criar uma conta, você concorda com nossos{" "}
            <button className="text-purple-400 hover:underline">Termos de Uso</button> e{" "}
            <button className="text-purple-400 hover:underline">Política de Privacidade</button>.
          </p>
        </div>
      </div>

      {/* Lado direito - Formulário */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-lg">
          {/* Header mobile */}
          <div className="lg:hidden mb-6">
            <button
              onClick={onBackToLanding}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar ao site
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl neon-gradient flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">Agenda Fácil</span>
            </div>

            {/* Progress mobile */}
            <div className="flex gap-2 mb-4">
              {steps.map((s) => (
                <div
                  key={s.number}
                  className={`flex-1 h-2 rounded-full transition-all ${
                    step >= s.number ? "neon-gradient" : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Etapa {step} de 4: {steps[step - 1].title}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">{steps[step - 1].title}</h2>
            <p className="text-muted-foreground">
              {step === 1 && "Preencha seus dados pessoais para criar sua conta"}
              {step === 2 && "Conte-nos sobre o seu negócio"}
              {step === 3 && "Onde sua empresa está localizada?"}
              {step === 4 && "Como seus clientes podem entrar em contato?"}
            </p>
          </div>

          {/* Step 1 - Dados Pessoais */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Nome completo *</label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => updateField("nome", e.target.value)}
                  placeholder="Seu nome completo"
                  className={`w-full p-3 rounded-xl bg-card border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all ${errors.nome ? "border-red-500" : "border-border"}`}
                />
                {errors.nome && <p className="text-sm text-red-400">{errors.nome}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="seu@email.com"
                  className={`w-full p-3 rounded-xl bg-card border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all ${errors.email ? "border-red-500" : "border-border"}`}
                />
                {errors.email && <p className="text-sm text-red-400">{errors.email}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Telefone *</label>
                  <input
                    type="tel"
                    value={formData.telefone}
                    onChange={(e) => updateField("telefone", formatPhone(e.target.value))}
                    placeholder="(11) 99999-0000"
                    maxLength={15}
                    className={`w-full p-3 rounded-xl bg-card border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all ${errors.telefone ? "border-red-500" : "border-border"}`}
                  />
                  {errors.telefone && <p className="text-sm text-red-400">{errors.telefone}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">CPF</label>
                  <input
                    type="text"
                    value={formData.cpf}
                    onChange={(e) => updateField("cpf", formatCPF(e.target.value))}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Senha *</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.senha}
                    onChange={(e) => updateField("senha", e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className={`w-full p-3 pr-12 rounded-xl bg-card border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all ${errors.senha ? "border-red-500" : "border-border"}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.senha && <p className="text-sm text-red-400">{errors.senha}</p>}
              </div>
            </div>
          )}

          {/* Step 2 - Dados da Empresa */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Nome da empresa *</label>
                <input
                  type="text"
                  value={formData.nomeEmpresa}
                  onChange={(e) => updateField("nomeEmpresa", e.target.value)}
                  placeholder="Nome do seu negócio"
                  className={`w-full p-3 rounded-xl bg-card border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all ${errors.nomeEmpresa ? "border-red-500" : "border-border"}`}
                />
                {errors.nomeEmpresa && <p className="text-sm text-red-400">{errors.nomeEmpresa}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Categoria *</label>
                <select
                  value={formData.categoria}
                  onChange={(e) => updateField("categoria", e.target.value)}
                  className={`w-full p-3 rounded-xl bg-card border text-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all ${errors.categoria ? "border-red-500" : "border-border"}`}
                >
                  <option value="">Selecione uma categoria</option>
                  {categorias.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.categoria && <p className="text-sm text-red-400">{errors.categoria}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">CNPJ</label>
                <input
                  type="text"
                  value={formData.cnpj}
                  onChange={(e) => updateField("cnpj", formatCNPJ(e.target.value))}
                  placeholder="00.000.000/0000-00"
                  maxLength={18}
                  className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Descrição do negócio</label>
                <textarea
                  value={formData.descricao}
                  onChange={(e) => updateField("descricao", e.target.value)}
                  placeholder="Conte um pouco sobre o seu negócio, serviços oferecidos, diferenciais..."
                  rows={4}
                  className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 3 - Endereço */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1 space-y-2">
                  <label className="text-sm font-medium text-foreground">CEP</label>
                  <input
                    type="text"
                    value={formData.cep}
                    onChange={(e) => updateField("cep", formatCEP(e.target.value))}
                    placeholder="00000-000"
                    maxLength={9}
                    className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  />
                </div>

                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-medium text-foreground">Endereço</label>
                  <input
                    type="text"
                    value={formData.endereco}
                    onChange={(e) => updateField("endereco", e.target.value)}
                    placeholder="Rua, Avenida..."
                    className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Número</label>
                  <input
                    type="text"
                    value={formData.numero}
                    onChange={(e) => updateField("numero", e.target.value)}
                    placeholder="123"
                    className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  />
                </div>

                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-medium text-foreground">Complemento</label>
                  <input
                    type="text"
                    value={formData.complemento}
                    onChange={(e) => updateField("complemento", e.target.value)}
                    placeholder="Sala, Bloco..."
                    className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Bairro</label>
                <input
                  type="text"
                  value={formData.bairro}
                  onChange={(e) => updateField("bairro", e.target.value)}
                  placeholder="Nome do bairro"
                  className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-medium text-foreground">Cidade *</label>
                  <input
                    type="text"
                    value={formData.cidade}
                    onChange={(e) => updateField("cidade", e.target.value)}
                    placeholder="Sua cidade"
                    className={`w-full p-3 rounded-xl bg-card border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all ${errors.cidade ? "border-red-500" : "border-border"}`}
                  />
                  {errors.cidade && <p className="text-sm text-red-400">{errors.cidade}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Estado *</label>
                  <select
                    value={formData.estado}
                    onChange={(e) => updateField("estado", e.target.value)}
                    className={`w-full p-3 rounded-xl bg-card border text-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all ${errors.estado ? "border-red-500" : "border-border"}`}
                  >
                    <option value="">UF</option>
                    {estados.map((uf) => (
                      <option key={uf} value={uf}>
                        {uf}
                      </option>
                    ))}
                  </select>
                  {errors.estado && <p className="text-sm text-red-400">{errors.estado}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Step 4 - Contato */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">WhatsApp</label>
                <input
                  type="tel"
                  value={formData.whatsapp}
                  onChange={(e) => updateField("whatsapp", formatPhone(e.target.value))}
                  placeholder="(11) 99999-0000"
                  maxLength={15}
                  className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
                <p className="text-xs text-muted-foreground">Número para contato com clientes</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Instagram</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">@</span>
                  <input
                    type="text"
                    value={formData.instagram}
                    onChange={(e) => updateField("instagram", e.target.value.replace("@", ""))}
                    placeholder="seunegocio"
                    className="w-full p-3 pl-8 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Website</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => updateField("website", e.target.value)}
                  placeholder="https://seunegocio.com.br"
                  className="w-full p-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              </div>

              <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 mt-6">
                <h3 className="font-semibold text-foreground mb-2">Quase lá!</h3>
                <p className="text-sm text-muted-foreground">
                  Ao clicar em "Criar conta", você terá acesso imediato ao painel de controle para configurar seus
                  serviços e começar a receber agendamentos.
                </p>
              </div>
            </div>
          )}

          {/* Navegação */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex-1 p-3 rounded-xl border border-border bg-card text-foreground font-medium hover:bg-muted/50 transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </button>
            )}

            {step < 4 ? (
              <button
                onClick={handleNext}
                className="flex-1 p-3 rounded-xl neon-gradient text-white font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                Continuar
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 p-3 rounded-xl neon-gradient text-white font-semibold hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Criando conta...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    Criar conta
                  </>
                )}
              </button>
            )}
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Já tem uma conta?{" "}
            <button
              onClick={onGoToLogin}
              className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
            >
              Entrar
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
