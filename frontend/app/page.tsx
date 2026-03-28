'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Shield, Bell, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-muted" />
          <div className="h-4 w-32 rounded bg-muted" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">DisasterAlert</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-red-600">
              <AlertTriangle className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Stay Safe with Real-Time Disaster Alerts
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Get instant notifications about earthquakes, floods, wildfires, and other natural disasters in your area. 
            Be prepared, stay informed, stay safe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="gap-2 w-full sm:w-auto">
                Create Free Account
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Everything You Need to Stay Safe
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-500/10 mb-4">
                <Bell className="h-6 w-6 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Real-Time Alerts
              </h3>
              <p className="text-muted-foreground">
                Receive instant notifications about disasters in your area via email, SMS, or push notifications.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10 mb-4">
                <MapPin className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Location-Based
              </h3>
              <p className="text-muted-foreground">
                Automatic location detection ensures you only receive relevant alerts for your area.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10 mb-4">
                <Shield className="h-6 w-6 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Safety Instructions
              </h3>
              <p className="text-muted-foreground">
                Get detailed safety guidelines and instructions for each type of disaster alert.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Stay Protected?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of users who trust DisasterAlert to keep them informed and safe.
          </p>
          <Link href="/signup">
            <Button size="lg" className="gap-2">
              Get Started for Free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <span className="font-semibold text-foreground">DisasterAlert</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Keeping you safe, one alert at a time.
          </p>
        </div>
      </footer>
    </div>
  );
}
