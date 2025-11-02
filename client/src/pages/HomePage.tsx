import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Palette, BookOpen, Users } from "lucide-react";
import dashboardImage from "@assets/IMG_1456_1762042711442.png";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-secondary to-primary">
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
          <h1 className="font-serif font-bold text-5xl md:text-6xl lg:text-7xl text-white mb-6 tracking-tight" data-testid="text-hero-title">
            Just Two Creatives Looking to Make Your Dreams Come True
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Professional publishing services and stunning artwork for indie authors. From book formatting to character art, we bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="default" className="text-lg px-8 backdrop-blur-sm" asChild data-testid="button-view-services">
              <Link href="/services">
                View Our Services
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20" asChild data-testid="button-see-portfolio">
              <Link href="/portfolio">
                See Our Work
              </Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif font-bold text-4xl md:text-5xl mb-4" data-testid="text-why-choose">
              Why Choose ApexVerse?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We understand the author's journey because we've lived it. Let us handle the details while you focus on your craft.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-elevate transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Palette className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-serif text-2xl">Professional Artwork</CardTitle>
                <CardDescription>
                  Mark's years of experience bring your characters and stories to life with stunning illustrations and book covers.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-md bg-secondary/10 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="font-serif text-2xl">Publishing Expertise</CardTitle>
                <CardDescription>
                  Birdie navigates the self-publishing maze for you, from formatting to distribution, newsletters to social media.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-md bg-accent/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="font-serif text-2xl">Author-First Approach</CardTitle>
                <CardDescription>
                  No project is too big or too small. We're here for debut indie authors and seasoned writers alike.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif font-bold text-4xl md:text-5xl mb-6">
                Choose Your Perfect Package
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Whether you need à la carte services, a complete launch kit, or full-service support, we have flexible options designed for every stage of your author journey.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">À La Carte Services</h3>
                    <p className="text-muted-foreground">Pick exactly what you need, from book formatting to social media management.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Launch Kits</h3>
                    <p className="text-muted-foreground">Comprehensive packages perfect for debut authors getting their first book out.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Full Service Contract</h3>
                    <p className="text-muted-foreground">Everything handled for you. Focus entirely on writing your next masterpiece.</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <Link href="/pricing">
                  <Button size="lg" variant="default" data-testid="button-view-pricing">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src={dashboardImage}
                alt="ApexVerse Services Dashboard"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif font-bold text-4xl md:text-5xl mb-6">
            Ready to Bring Your Story to Life?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Let's work together to make your publishing dreams a reality. Fill out our interest form and we'll get back to you within 48 hours.
          </p>
          <Link href="/interest-form">
            <Button size="lg" variant="default" className="text-lg px-10" data-testid="button-start-project">
              Start Your Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
