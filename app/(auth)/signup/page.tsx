"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, User, ShieldCheck, ShoppingBag, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field"
import { cn } from "@/lib/utils"

export default function SignupPage() {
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
    <div className="min-h-[calc(100vh-68px)] flex items-center justify-center px-4 py-12 bg-background/50">
      <div className="w-full max-w-md space-y-8 bg-card p-8 rounded-2xl shadow-xl border border-border animate-slideUp">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
          <p className="text-muted-foreground">Join our premium real estate community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {/* Role Selection */}
            <FieldGroup className="flex flex-row gap-2">
              <button
                type="button"
                onClick={() => setRole("buyer")}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all gap-2",
                  role === "buyer" 
                    ? "bg-primary text-primary-foreground border-primary shadow-md" 
                    : "bg-background border-border hover:border-primary/50"
                )}
              >
                <ShoppingBag size={20} />
                <span className="text-xs font-medium">Buyer</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("seller")}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all gap-2",
                  role === "seller" 
                    ? "bg-primary text-primary-foreground border-primary shadow-md" 
                    : "bg-background border-border hover:border-primary/50"
                )}
              >
                <Store size={20} />
                <span className="text-xs font-medium">Seller</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("admin")}
                className={cn(
                  "flex-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all gap-2",
                  role === "admin" 
                    ? "bg-primary text-primary-foreground border-primary shadow-md" 
                    : "bg-background border-border hover:border-primary/50"
                )}
              >
                <ShieldCheck size={20} />
                <span className="text-xs font-medium">Admin</span>
              </button>
            </FieldGroup>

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
