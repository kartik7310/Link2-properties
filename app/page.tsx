"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, ShieldCheck, ShoppingBag, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field"
import { cn } from "@/lib/utils"

export default function RootLoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState<"buyer" | "seller" | "admin">("buyer")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      if (role === "buyer") {
        router.push("/home")
      } else if (role === "seller") {
        router.push("/seller-dashboard")
      } else if (role === "admin") {
        router.push("/admin-dashboard")
      }
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-background">
      <div className="w-full max-w-md space-y-8 bg-card p-10 rounded-3xl shadow-2xl border border-border animate-slideUp">
        <div className="text-center space-y-3">
          <div className="flex justify-center mb-6">
             {/* Simple Logo Placeholder */}
             <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg">
                <ShieldCheck size={28} />
             </div>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">Welcome</h1>
          <p className="text-muted-foreground text-lg">Sign in to your premium account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider text-center mb-2">Select your role</div>
            <FieldGroup className="flex flex-row gap-2">
              <button
                type="button"
                onClick={() => setRole("buyer")}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 gap-2",
                  role === "buyer" 
                    ? "bg-primary/5 text-primary border-primary shadow-inner scale-105" 
                    : "bg-background border-border hover:border-primary/30"
                )}
              >
                <ShoppingBag size={22} className={role === "buyer" ? "text-primary" : "text-muted-foreground"} />
                <span className="text-sm font-bold">Buyer</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("seller")}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 gap-2",
                  role === "seller" 
                    ? "bg-primary/5 text-primary border-primary shadow-inner scale-105" 
                    : "bg-background border-border hover:border-primary/30"
                )}
              >
                <Store size={22} className={role === "seller" ? "text-primary" : "text-muted-foreground"} />
                <span className="text-sm font-bold">Seller</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("admin")}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 gap-2",
                  role === "admin" 
                    ? "bg-primary/5 text-primary border-primary shadow-inner scale-105" 
                    : "bg-background border-border hover:border-primary/30"
                )}
              >
                <ShieldCheck size={22} className={role === "admin" ? "text-primary" : "text-muted-foreground"} />
                <span className="text-sm font-bold">Admin</span>
              </button>
            </FieldGroup>

            <Field>
              <FieldLabel className="text-sm font-bold ml-1">Email address</FieldLabel>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <Mail size={20} />
                </div>
                <Input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="pl-12 h-14 rounded-xl bg-background border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 text-base"
                  required
                />
              </div>
            </Field>

            <Field>
              <FieldLabel className="text-sm font-bold ml-1">Password</FieldLabel>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <Lock size={20} />
                </div>
                <Input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className="pl-12 h-14 rounded-xl bg-background border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 text-base"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </Field>
          </div>

          <div className="flex items-center justify-between px-1">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 rounded-md border-border text-primary focus:ring-primary" />
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">Remember me</span>
            </label>
            <Link href="#" className="text-sm font-bold text-primary hover:underline underline-offset-4">
              Forgot?
            </Link>
          </div>

          <Button 
            type="submit" 
            className="w-full h-14 text-lg font-bold rounded-xl transition-all duration-300 transform active:scale-[0.97] shadow-lg shadow-primary/20"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Continue"}
          </Button>

          <div className="text-center pt-2">
            <span className="text-muted-foreground font-medium">New here? </span>
            <Link href="/signup" className="font-bold text-primary hover:underline underline-offset-4">
              Create an account
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
