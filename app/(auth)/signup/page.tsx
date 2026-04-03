"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, User, ShieldCheck, ShoppingBag, Store, Hammer, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/AuthContext"

export default function SignupPage() {
  const { signup } = useAuth()
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState<"BUYER" | "SELLER" | "BUILDER" | "BROKER">("BUYER")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      await signup({ name, email, password, role })
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-68px)] flex items-center justify-center px-4 py-12 bg-background/50">
      <div className="w-full max-w-md space-y-8 bg-card p-8 rounded-2xl shadow-xl border border-border animate-slideUp">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
          <p className="text-muted-foreground">Join our premium real estate community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-xl animate-shake">
                {error}
              </div>
            )}

            {/* Role Selection */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setRole("BUYER")}
                className={cn(
                  "flex flex-col items-center justify-center p-3 rounded-xl border transition-all gap-2",
                  role === "BUYER" 
                    ? "bg-primary text-primary-foreground border-primary shadow-md" 
                    : "bg-background border-border hover:border-primary/50"
                )}
              >
                <ShoppingBag size={20} />
                <span className="text-xs font-medium">Buyer</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("SELLER")}
                className={cn(
                  "flex flex-col items-center justify-center p-3 rounded-xl border transition-all gap-2",
                  role === "SELLER" 
                    ? "bg-primary text-primary-foreground border-primary shadow-md" 
                    : "bg-background border-border hover:border-primary/50"
                )}
              >
                <Store size={20} />
                <span className="text-xs font-medium">Seller</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("BUILDER")}
                className={cn(
                  "flex flex-col items-center justify-center p-3 rounded-xl border transition-all gap-2",
                  role === "BUILDER" 
                    ? "bg-primary text-primary-foreground border-primary shadow-md" 
                    : "bg-background border-border hover:border-primary/50"
                )}
              >
                <Hammer size={20} />
                <span className="text-xs font-medium">Builder</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("BROKER")}
                className={cn(
                  "flex flex-col items-center justify-center p-3 rounded-xl border transition-all gap-2",
                  role === "BROKER" 
                    ? "bg-primary text-primary-foreground border-primary shadow-md" 
                    : "bg-background border-border hover:border-primary/50"
                )}
              >
                <Briefcase size={20} />
                <span className="text-xs font-medium">Broker</span>
              </button>
            </div>

            <Field>
              <FieldLabel>Full Name</FieldLabel>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <User size={18} />
                </div>
                <Input 
                  placeholder="John Doe" 
                  className="pl-10 h-12 bg-background/50 border-border focus:border-primary transition-all duration-300"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </Field>

            <Field>
              <FieldLabel>Email address</FieldLabel>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <Mail size={18} />
                </div>
                <Input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="pl-10 h-12 bg-background/50 border-border focus:border-primary transition-all duration-300"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </Field>

            <Field>
              <FieldLabel>Password</FieldLabel>
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                  <Lock size={18} />
                </div>
                <Input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className="pl-10 h-12 bg-background/50 border-border focus:border-primary transition-all duration-300"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </Field>
          </div>

          <Button 
            type="submit" 
            className="w-full h-12 text-base font-semibold transition-all duration-300 transform active:scale-[0.98]"
            disabled={isLoading}
          >
            {isLoading ? "Creating account..." : "Sign up"}
          </Button>

          <div className="text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link href="/login" className="font-semibold text-primary hover:underline underline-offset-4">
              Log in
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
