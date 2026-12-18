"use client"

import { useState } from "react"
import { Calendar, Clock, Users, BarChart3, Smartphone, Shield, Star, Check, ArrowRight, Menu, X } from "lucide-react"

interface LandingPageProps {
  onNavigateToLogin: () => void
}

export default function LandingPage({ onNavigateToLogin }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const features = [
    {
      icon: Calendar,
      title: "Agenda Inteligente",
      description: "Organize seus agendamentos de forma visual e intuitiva. Veja o dia, semana ou mês em segundos.",
    },
    {
      icon: Smartphone,
      title: "Link de Agendamento",
      description: "Compartilhe seu link personalizado e deixe seus clientes agendarem 24h por dia.",
    },
    {
      icon: Users,
      title: "Multi-Negócios",
      description: "Gerencie múltiplos estabelecimentos em uma única conta. Perfeito para empreendedores.",
    },
    {
      icon: BarChart3,
      title: "Relatórios Completos",
      description: "Acompanhe faturamento, serviços mais procurados e horários de pico.",
    },
    {
      icon: Clock,
      title: "Lembretes Automáticos",
      description: "Reduza faltas com lembretes via WhatsApp e SMS para seus clientes.",
    },
    {
      icon: Shield,
      title: "Dados Seguros",
      description: "Seus dados e dos seus clientes protegidos com criptografia de ponta.",
    },
  ]

  const testimonials = [
    {
      name: "Carlos Silva",
      business: "Barbearia do Carlos",
      text: "Reduzi minhas faltas em 70% depois que comecei a usar o Agenda Fácil. Meus clientes adoram poder agendar pelo celular!",
      rating: 5,
    },
    {
      name: "Ana Paula",
      business: "Studio Ana Nails",
      text: "Antes eu perdia horas organizando agenda no papel. Agora tenho tudo no celular e consigo atender mais clientes.",
      rating: 5,
    },
    {
      name: "Roberto Mendes",
      business: "Clínica Estética RM",
      text: "O sistema multi-negócios foi perfeito para gerenciar minhas 3 unidades. Recomendo demais!",
      rating: 5,
    },
  ]

  const plan = {
    name: "Plano Completo",
    price: "R$ 70",
    period: "/mês",
    features: [
      "Profissionais ilimitados",
      "Agendamentos ilimitados",
      "Multi-negócios",
      "Lembretes WhatsApp e SMS",
      "Relatórios completos",
      "Link de agendamento personalizado",
      "API de integração",
      "Suporte prioritário 24/7",
    ],
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl neon-gradient flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">Agenda Fácil</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#recursos" className="text-muted-foreground hover:text-foreground transition-colors">
                Recursos
              </a>
              <a href="#depoimentos" className="text-muted-foreground hover:text-foreground transition-colors">
                Depoimentos
              </a>
              <a href="#plano" className="text-muted-foreground hover:text-foreground transition-colors">
                Plano
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={onNavigateToLogin}
                className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                Entrar
              </button>
              <button
                onClick={onNavigateToLogin}
                className="px-6 py-2 rounded-xl neon-gradient neon-glow text-white font-medium hover:opacity-90 transition-opacity"
              >
                Começar Agora
              </button>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-b border-border">
            <div className="px-4 py-4 space-y-4">
              <a href="#recursos" className="block text-muted-foreground hover:text-foreground">
                Recursos
              </a>
              <a href="#depoimentos" className="block text-muted-foreground hover:text-foreground">
                Depoimentos
              </a>
              <a href="#plano" className="block text-muted-foreground hover:text-foreground">
                Plano
              </a>
              <hr className="border-border" />
              <button
                onClick={onNavigateToLogin}
                className="block w-full text-left text-muted-foreground hover:text-foreground"
              >
                Entrar
              </button>
              <button
                onClick={onNavigateToLogin}
                className="w-full px-6 py-2 rounded-xl neon-gradient text-white font-medium"
              >
                Começar Agora
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border mb-6">
              <span className="w-2 h-2 rounded-full neon-gradient animate-pulse" />
              <span className="text-sm text-muted-foreground">Mais de 5.000 negócios já usam</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
              Simplifique seus <span className="neon-gradient-text">agendamentos</span> e foque no que importa
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              A plataforma completa para profissionais de beleza, saúde e serviços gerenciarem seus agendamentos,
              clientes e negócio.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onNavigateToLogin}
                className="w-full sm:w-auto px-8 py-4 rounded-xl neon-gradient neon-glow text-white font-semibold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Começar Grátis
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="#recursos"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-card border border-border text-foreground font-semibold text-lg hover:bg-secondary transition-colors text-center"
              >
                Ver Recursos
              </a>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">Teste grátis por 14 dias. Cancele quando quiser.</p>
          </div>

          {/* Hero Image/Mockup */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 neon-gradient opacity-20 blur-3xl rounded-3xl" />
            <div className="relative bg-card border border-border rounded-2xl p-4 shadow-2xl">
              <div className="aspect-video bg-secondary rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Preview do Dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Tudo que você precisa em <span className="neon-gradient-text">um só lugar</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Recursos pensados para facilitar o dia a dia do seu negócio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-card border border-border rounded-2xl hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl neon-gradient flex items-center justify-center mb-4 group-hover:neon-glow transition-shadow">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "5.000+", label: "Negócios ativos" },
              { value: "150.000+", label: "Agendamentos/mês" },
              { value: "98%", label: "Satisfação" },
              { value: "70%", label: "Menos faltas" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold neon-gradient-text mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              O que nossos <span className="neon-gradient-text">clientes dizem</span>
            </h2>
            <p className="text-muted-foreground text-lg">Histórias reais de quem transformou seu negócio</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-6 bg-card border border-border rounded-2xl">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-foreground mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.business}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="plano" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Um único plano, <span className="neon-gradient-text">tudo incluso</span>
            </h2>
            <p className="text-muted-foreground text-lg">Sem surpresas. Todas as funcionalidades por um preço justo.</p>
          </div>

          <div className="max-w-lg mx-auto">
            <div className="p-8 rounded-2xl border bg-card border-primary neon-glow">
              <div className="text-center mb-6">
                <span className="px-3 py-1 text-xs font-medium rounded-full neon-gradient text-white">
                  Acesso Completo
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-center mb-2">{plan.name}</h3>
              <div className="text-center mb-8">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full neon-gradient flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={onNavigateToLogin}
                className="w-full py-4 rounded-xl neon-gradient text-white font-semibold text-lg hover:opacity-90 transition-opacity"
              >
                Começar Agora
              </button>
              <p className="text-center text-sm text-muted-foreground mt-4">14 dias grátis. Cancele quando quiser.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-8 sm:p-12 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 neon-gradient opacity-90" />
            <div className="relative text-center text-white">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Pronto para transformar seu negócio?</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Junte-se a milhares de profissionais que já simplificaram seus agendamentos
              </p>
              <button
                onClick={onNavigateToLogin}
                className="px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors"
              >
                Criar Minha Conta
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl neon-gradient flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">Agenda Fácil</span>
              </div>
              <p className="text-muted-foreground text-sm">
                A plataforma completa para gerenciar seu negócio de serviços.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#recursos" className="hover:text-foreground">
                    Recursos
                  </a>
                </li>
                <li>
                  <a href="#plano" className="hover:text-foreground">
                    Plano
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Integrações
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Contato
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground">
                    Termos de Uso
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Privacidade
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Agenda Fácil. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
