"use client"

import { useState } from "react"
import { Building2, Check, ChevronDown, Plus, Settings, LogOut } from "lucide-react"
import { useTenant } from "@/contexts/tenant-context"

interface TenantSelectorProps {
  onOpenSettings: () => void
  onOpenNewTenant: () => void
}

export function TenantSelector({ onOpenSettings, onOpenNewTenant }: TenantSelectorProps) {
  const { usuario, tenants, currentTenant, setCurrentTenant, logout } = useTenant()
  const [isOpen, setIsOpen] = useState(false)

  if (!currentTenant || !usuario) return null

  const userTenants = tenants.filter((t) => usuario.tenants.includes(t.id))

  const planoColors: Record<string, string> = {
    free: "bg-gray-500/20 text-gray-400",
    pro: "bg-purple-500/20 text-purple-400",
    enterprise: "bg-amber-500/20 text-amber-400",
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 w-full p-3 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
      >
        <div className="w-10 h-10 rounded-xl neon-gradient flex items-center justify-center">
          <Building2 className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 text-left">
          <p className="font-semibold text-foreground text-sm truncate">{currentTenant.nome}</p>
          <p className="text-xs text-muted-foreground capitalize">{currentTenant.plano}</p>
        </div>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden">
            <div className="p-2 border-b border-border">
              <p className="text-xs text-muted-foreground px-2 py-1">Seus Negócios</p>
            </div>
            <div className="max-h-64 overflow-y-auto p-2">
              {userTenants.map((tenant) => (
                <button
                  key={tenant.id}
                  onClick={() => {
                    setCurrentTenant(tenant)
                    setIsOpen(false)
                  }}
                  className={`
                    w-full flex items-center gap-3 p-3 rounded-lg transition-colors
                    ${currentTenant.id === tenant.id ? "bg-purple-500/10" : "hover:bg-muted"}
                  `}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: tenant.configuracoes.corPrimaria + "30" }}
                  >
                    <Building2 className="w-4 h-4" style={{ color: tenant.configuracoes.corPrimaria }} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-foreground text-sm">{tenant.nome}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${planoColors[tenant.plano]}`}>
                      {tenant.plano}
                    </span>
                  </div>
                  {currentTenant.id === tenant.id && <Check className="w-4 h-4 text-purple-400" />}
                </button>
              ))}
            </div>
            <div className="p-2 border-t border-border space-y-1">
              <button
                onClick={() => {
                  setIsOpen(false)
                  onOpenNewTenant()
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-purple-400"
              >
                <Plus className="w-4 h-4" />
                <span className="text-sm font-medium">Criar Novo Negócio</span>
              </button>
              <button
                onClick={() => {
                  setIsOpen(false)
                  onOpenSettings()
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-foreground"
              >
                <Settings className="w-4 h-4" />
                <span className="text-sm font-medium">Configurações</span>
              </button>
              <button
                onClick={() => {
                  setIsOpen(false)
                  logout()
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-red-400"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Sair</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
