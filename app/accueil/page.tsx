import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { StatCard } from "@/components/stat-card"
import { ArrowRight, Building2, Lightbulb, Heart, Users, TrendingUp, Shield } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-primary/20 to-secondary/20 z-10" />
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/8/8d/Pont_de_Tiassal%C3%A9.jpg"
          alt="Pont de Tiassalé"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 text-center text-background">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance animate-fade-in-up">
            Bienvenue sur le site officiel de
            <br />
            <span className="text-primary bg-background px-4 py-2 inline-block mt-2 rounded-lg">Assalé Tiemoko</span>
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-background/90 animate-fade-in-up animation-delay-200">
            Député-Maire de la commune de Tiassalé
          </p>
          <p className="text-lg text-background/80 mb-8 animate-fade-in-up animation-delay-400">
            Région de l'Agnéby-Tiassa, Côte d'Ivoire
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white shadow-lg">
              <Link href="/a-propos">
                Découvrir son parcours
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-background/10 border-background text-background hover:bg-background hover:text-foreground"
            >
              <Link href="/realisations">Ses réalisations</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-secondary text-white -mt-20 relative z-30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <StatCard
              number={20}
              suffix="+"
              label="Années d'engagement"
              icon={<TrendingUp className="h-10 w-10 text-white" />}
              delay={0}
            />
            <StatCard
              number={100}
              suffix="%"
              label="Bonne Gouvernance"
              icon={<Building2 className="h-10 w-10 text-white" />}
              delay={200}
            />
            <StatCard
              number={1}
              label="Lutte Anti-Corruption"
              icon={<Shield className="h-10 w-10 text-white" />}
              delay={400}
            />
            <StatCard
              number={83000}
              suffix="+"
              label="Habitants (2021)"
              icon={<Users className="h-10 w-10 text-white" />}
              delay={600}
            />
          </div>
        </div>
      </section>

      {/* Welcome Text */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <p className="text-lg md:text-xl leading-relaxed text-foreground/80">
              Ce portail est un espace de proximité et de transparence, dédié à la présentation des actions et des projets pour Tiassalé. Découvrez les réalisations, les ambitions pour l'avenir et l'actualité de notre commune, sous le leadership d'Assalé Tiemoko, une figure engagée pour la bonne gouvernance et le développement local.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
            Nos valeurs fondamentales
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in">
              <CardContent className="pt-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Transparence</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Une gouvernance claire et ouverte, où chaque citoyen a accès à l'information.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in animation-delay-200">
              <CardContent className="pt-8 text-center">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Développement</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Des projets concrets pour améliorer les infrastructures et la qualité de vie.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in animation-delay-400">
              <CardContent className="pt-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Intégrité</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Une lutte constante contre la corruption pour une gestion saine des biens publics.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Image Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl animate-slide-in-left">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Tiemoko_Antoine_Assal%C3%A9.jpg"
                alt="Assalé Tiemoko"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="animate-slide-in-right">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Un engagement pour Tiassalé</h2>
              <p className="text-lg leading-relaxed text-foreground/80 mb-6">
                Natif de Tiassalé, Assalé Tiemoko a dédié sa carrière de journaliste et d'homme politique à la défense des intérêts des citoyens et à la promotion d'une gouvernance exemplaire.
              </p>
              <p className="text-lg leading-relaxed text-foreground/80 mb-8">
                Son ambition est de faire de Tiassalé une commune modèle, où la transparence et le développement profitent à tous.
              </p>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white">
                <Link href="/a-propos">
                  En savoir plus
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in-up">Au service de la communauté</h2>
              <p className="text-lg leading-relaxed text-foreground/80 mb-6 animate-fade-in-up animation-delay-200">
                Le Député-Maire Assalé Tiemoko maintient un lien étroit avec les habitants de Tiassalé à travers des rencontres régulières, une gestion participative et un soutien actif aux initiatives locales qui renforcent le tissu social.
              </p>
              <div className="space-y-4 animate-fade-in-up animation-delay-400">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-foreground/80">Promotion de la bonne gouvernance et de la participation citoyenne.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-foreground/80">Développement des infrastructures locales (santé, éducation).</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-foreground/80">Défense des droits des citoyens et lutte contre les injustices.</p>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl order-1 lg:order-2 animate-slide-in-right">
              <Image
                src="https://www.jeuneafrique.com/medias/2023/04/12/jad20230412-assale-tiemoko-une.jpg"
                alt="Assalé Tiemoko avec la communauté"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in-up">Restons connectés</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90 animate-fade-in-up animation-delay-200">
            Suivez l'actualité de la Mairie de Tiassalé et découvrez nos projets en cours
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              <Link href="/actualites">Voir les actualités</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Link href="/contact">Nous contacter</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}