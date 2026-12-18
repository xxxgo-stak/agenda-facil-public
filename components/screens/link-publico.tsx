"use client"

import { useState } from "react"
import { Copy, Check, ExternalLink, QrCode, Share2, Eye } from "lucide-react"
import { useTenant } from "@/contexts/tenant-context"

interface LinkPublicoProps {
  onPreviewClientBooking?: (slug: string) => void
}

export function LinkPublico({ onPreviewClientBooking }: LinkPublicoProps) {
  const { currentTenant } = useTenant()
  const [copied, setCopied] = useState(false)

  const slug = currentTenant?.slug || "seu-negocio"
  const link = `https://agendafacil.com.br/${slug}`

  const handleCopy = () => {
    navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Link Público</h1>
        <p className="text-muted-foreground mt-1">Compartilhe seu link de agendamento com seus clientes</p>
      </div>

      {/* Link Card */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <label className="block text-sm font-medium text-foreground mb-3">Seu link de agendamento</label>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="flex-1 px-4 py-3 bg-muted rounded-xl text-foreground font-mono text-sm truncate">{link}</div>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className={`
                flex-1 sm:flex-none px-4 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all
                ${copied ? "bg-emerald-500 text-white" : "neon-gradient text-white hover:opacity-90"}
              `}
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              {copied ? "Copiado!" : "Copiar"}
            </button>
            {onPreviewClientBooking && (
              <button
                onClick={() => onPreviewClientBooking(slug)}
                className="flex-1 sm:flex-none px-4 py-3 rounded-xl font-medium flex items-center justify-center gap-2 bg-card border border-border text-foreground hover:bg-muted transition-colors"
              >
                <Eye className="w-5 h-5" />
                Visualizar
              </button>
            )}
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Compartilhe este link com seus clientes para que eles possam agendar horários diretamente.
        </p>
      </div>

      {/* QR Code Card */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="font-semibold text-foreground mb-4">QR Code</h2>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-48 h-48 bg-white rounded-2xl p-4 flex items-center justify-center border border-border">
            <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center">
              <QrCode className="w-24 h-24 text-foreground" />
            </div>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-muted-foreground mb-4">
              Seus clientes podem escanear este QR Code para acessar diretamente sua página de agendamento.
            </p>
            <button className="px-4 py-2.5 bg-muted text-foreground rounded-xl font-medium hover:bg-muted/80 transition-colors">
              Baixar QR Code
            </button>
          </div>
        </div>
      </div>

      {/* Share Options */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="font-semibold text-foreground mb-4">Compartilhar</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button className="flex flex-col items-center gap-2 p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-foreground">WhatsApp</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-foreground">Facebook</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors">
            <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-foreground">Instagram</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors">
            <div className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center">
              <ExternalLink className="w-5 h-5 text-background" />
            </div>
            <span className="text-sm text-foreground">Abrir Link</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5">
          <p className="text-3xl font-bold text-foreground">1,234</p>
          <p className="text-sm text-muted-foreground mt-1">Visitas este mês</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5">
          <p className="text-3xl font-bold text-foreground">89%</p>
          <p className="text-sm text-muted-foreground mt-1">Taxa de conversão</p>
        </div>
      </div>
    </div>
  )
}
