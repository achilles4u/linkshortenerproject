import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import {
  Link as LinkIcon,
  BarChart3,
  Zap,
  Shield,
  Share2,
  Copy,
} from "lucide-react";
import { SignInButton } from "@/components/auth/sign-in-button";
import { SignUpButton } from "@/components/auth/sign-up-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function Home() {
  const { userId } = auth();

  if (userId) {
    redirect("/dashboard");
  }

  const features = [
    {
      icon: LinkIcon,
      title: "Create Short Links",
      description: "Transform long URLs into concise, shareable links in just one click",
    },
    {
      icon: BarChart3,
      title: "Track Analytics",
      description: "Monitor click counts, geolocation, device info, and referrer sources",
    },
    {
      icon: Copy,
      title: "Custom Aliases",
      description: "Create memorable custom URLs or use auto-generated short codes",
    },
    {
      icon: Share2,
      title: "Easy Sharing",
      description: "Copy and share your shortened links across social media and beyond",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Your links are protected and always available when you need them",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Instant link creation and redirection with minimal latency",
    },
  ];

  const useCases = [
    {
      title: "Social Media Marketing",
      description: "Share trackable links on Twitter, LinkedIn, Facebook and Instagram",
    },
    {
      title: "Email Campaigns",
      description: "Monitor engagement with clean, professional-looking URLs",
    },
    {
      title: "QR Codes",
      description: "Generate QR codes for your shortened links for offline marketing",
    },
    {
      title: "Team Collaboration",
      description: "Manage and share links with your entire team from one dashboard",
    },
  ];

  return (
    <div className="flex flex-col flex-1 w-full">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 px-4 md:px-8 bg-gradient-to-br from-zinc-50 via-white to-zinc-50 dark:from-black dark:via-zinc-950 dark:to-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col place-items-center text-center space-y-8">
            {/* Badge */}
            <Badge variant="secondary" className="w-fit">
              🚀 Link Shortening Made Simple
            </Badge>

            {/* Headline */}
            <div className="space-y-6 max-w-3xl">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-black dark:text-white">
                Shorten Your Links, <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Track Everything</span>
              </h1>
              <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl mx-auto">
                Create short, memorable links in seconds. Monitor analytics in real-time and manage all your URLs from one powerful dashboard.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <SignUpButton />
              <SignInButton />
            </div>

            {/* Trust Indicators */}
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              ✓ Free to use • ✓ No credit card required • ✓ Instant setup
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 md:py-32 px-4 md:px-8 bg-white dark:bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Everything you need to create, manage, and track shortened links
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                  <CardHeader>
                    <div className="mb-4 p-3 w-fit rounded-lg bg-blue-100 dark:bg-blue-950">
                      <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle className="text-black dark:text-white">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-zinc-600 dark:text-zinc-400">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="w-full py-20 md:py-32 px-4 md:px-8 bg-zinc-50 dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">
              Perfect For
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Trusted by marketers, teams, and professionals worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:shadow-lg dark:hover:shadow-lg/20 transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                    {useCase.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">{useCase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 md:py-32 px-4 md:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-blue-100 mb-12 max-w-2xl mx-auto">
            Join thousands of users who are simplifying their link management and improving their analytics tracking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SignUpButton />
            <SignInButton />
          </div>
        </div>
      </section>
    </div>
  );
}
