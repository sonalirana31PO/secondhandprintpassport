import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Factory,
  ShoppingCart,
  Shield,
  Globe,
  FileCheck,
  Gauge,
  Mail,
  Lock,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import type { UserRole } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface LoginProps {
  onLogin: (role: UserRole, userId: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'seller' | 'buyer'>('buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate login delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Demo login - accept any credentials
    const userId = activeTab === 'seller' ? 'seller-001' : 'buyer-001';
    onLogin(activeTab, userId);
    setIsLoading(false);
    navigate('/dashboard');
  };

  const features = [
    {
      icon: FileCheck,
      title: 'Digital Machine Passport',
      description: 'Complete service history and documentation',
    },
    {
      icon: Gauge,
      title: 'Real-time Sensor Data',
      description: 'Operating hours, vibration, and temperature',
    },
    {
      icon: Shield,
      title: 'Verified Inspections',
      description: 'Third-party inspection reports and scores',
    },
    {
      icon: Globe,
      title: 'Germany to India',
      description: 'Seamless export with full transparency',
    },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Left Panel - Branding */}
      <div className="relative hidden w-1/2 flex-col justify-between bg-gradient-industrial p-12 lg:flex">
        {/* Background patterns */}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-10" />
        <div className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-blue-300/10 blur-2xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
            <Factory className="h-7 w-7 text-white" />
          </div>
          <div>
            <span className="text-2xl font-bold tracking-tight text-white">Germach</span>
            <p className="text-xs text-blue-200">Machine Passport Platform</p>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white">
              Trusted Second-Hand
              <br />
              <span className="text-blue-200">Print Machinery</span>
            </h1>
            <p className="max-w-md text-lg text-blue-100/80">
              Complete transparency for used printing equipment. Digital passports with full
              service history, real-time sensor data, and verified inspections.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-200 hover:bg-white/10"
              >
                <feature.icon className="mb-3 h-6 w-6 text-blue-200" />
                <h3 className="font-semibold text-white">{feature.title}</h3>
                <p className="mt-1 text-sm text-blue-200/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-sm text-blue-200/60">
          <span>Connecting German excellence with Indian enterprise</span>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
            Secure Platform
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex w-full flex-col justify-center bg-slate-50 px-8 lg:w-1/2 lg:px-16">
        <div className="mx-auto w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <Factory className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">Germach</span>
          </div>

          {/* Header */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Welcome back</h2>
            <p className="text-slate-500">Sign in to access the machine marketplace</p>
          </div>

          {/* Demo Banner */}
          <Alert className="border-blue-200 bg-blue-50">
            <AlertDescription className="text-sm text-blue-800">
              <strong>Demo Mode:</strong> Use any email and password to explore the platform.
            </AlertDescription>
          </Alert>

          {/* Tabs */}
          <Tabs
            value={activeTab}
            onValueChange={(v) => setActiveTab(v as 'seller' | 'buyer')}
            className="w-full"
          >
            <TabsList className="mb-6 grid w-full grid-cols-2">
              <TabsTrigger value="buyer" className="gap-2">
                <ShoppingCart className="h-4 w-4" />
                Buyer
              </TabsTrigger>
              <TabsTrigger value="seller" className="gap-2">
                <Factory className="h-4 w-4" />
                Seller
              </TabsTrigger>
            </TabsList>

            <TabsContent value="buyer" className="mt-0">
              <p className="mb-6 text-sm text-slate-500">
                Browse machines, view digital passports, and send inquiries to sellers.
              </p>
            </TabsContent>

            <TabsContent value="seller" className="mt-0">
              <p className="mb-6 text-sm text-slate-500">
                List your machines, manage inquiries, and track buyer interest.
              </p>
            </TabsContent>
          </Tabs>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700">
                Email address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder={activeTab === 'seller' ? 'seller@germach.de' : 'buyer@company.in'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-slate-700">
                  Password
                </Label>
                <button type="button" className="text-sm text-blue-600 hover:text-blue-700">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in as {activeTab === 'seller' ? 'Seller' : 'Buyer'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <button type="button" className="font-medium text-blue-600 hover:text-blue-700">
              Contact us to get started
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
