import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { StatCard } from "@/components/stat-card"
import { GraduationCap, Award, Target, Heart, Users, TrendingUp, Briefcase, Shield } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary z-10" />
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Tiemoko_Antoine_Assal%C3%A9.jpg"
          alt="Assalé Tiemoko"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">À propos</h1>
          <p className="text-xl md:text-2xl animate-fade-in-up animation-delay-200">
            Découvrez le parcours et l'engagement d'Assalé Tiemoko
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-lg p-1">
              <div className="bg-background rounded-lg p-6 h-full">
                <StatCard
                  number={20}
                  suffix="+"                  
                  label="Années d'expérience"
                  icon={<TrendingUp className="h-10 w-10 text-white" />}
                  delay={0}
                />
              </div>
            </div>
            <div className="bg-gradient-to-br from-secondary to-primary rounded-lg p-1">
              <div className="bg-background rounded-lg p-6 h-full">
                <StatCard
                  number={1}
                  label="Maire de Tiassalé"
                  icon={<Briefcase className="h-10 w-10 text-white" />}
                  delay={200}
                />
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary to-secondary rounded-lg p-1">
              <div className="bg-background rounded-lg p-6 h-full">
                <StatCard
                  number={83000}
                  suffix="+"
                  label="Habitants (2021)"
                  icon={<Users className="h-10 w-10 text-white" />}
                  delay={400}
                />
              </div>
            </div>
            <div className="bg-gradient-to-br from-secondary to-primary rounded-lg p-1">
              <div className="bg-background rounded-lg p-6 h-full">
                <StatCard
                  number={100}
                  suffix="%"
                  label="Engagement"
                  icon={<Heart className="h-10 w-10 text-white" />}
                  delay={600}
                />
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in-up">
            <p className="text-xl md:text-2xl leading-relaxed text-foreground/80 font-light">
              Assalé Tiemoko est le Député-Maire de Tiassalé. Journaliste de renom et homme politique engagé, son action repose sur des valeurs de 
              <span className="font-semibold text-primary"> transparence</span>, 
              <span className="font-semibold text-secondary"> d'intégrité</span> et
              <span className="font-semibold text-primary"> de développement</span> pour sa commune natale.
            </p>
          </div>

          {/* Profile Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl animate-slide-in-left">
              <Image
                src="https://www.jeuneafrique.com/medias/2023/04/12/jad20230412-assale-tiemoko-une.jpg"
                alt="Assalé Tiemoko"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="animate-slide-in-right">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Biographie</h2>
              <div className="space-y-4 text-lg leading-relaxed text-foreground/80">
                <p>
                  Né le 30 décembre 1975 à Tiassalé, Assalé Tiemoko Antoine est un juriste de formation, titulaire d'une maîtrise en sciences juridiques de l'université de Cocody.
                </p>
                <p>
                  Il débute une carrière de journaliste d'investigation et fonde en 2011 l'hebdomadaire "L'Éléphant Déchaîné", devenu une référence dans la lutte contre la corruption. Son engagement lui vaut une reconnaissance nationale.
                </p>
                <p className="font-semibold text-foreground">
                  Élu maire de Tiassalé en 2018, puis député en 2021, il se consacre au développement de sa commune avec une politique axée sur la bonne gouvernance et la participation citoyenne.
                </p>
              </div>
            </div>
          </div>

          {/* Values Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in">
              <CardContent className="pt-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-6">
                  <Heart className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-3">Transparence</h3>
                <p className="text-foreground/70 leading-relaxed">
                  Une gouvernance ouverte et responsable. Chaque décision est prise pour le bien de la communauté dans la plus grande clarté.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in animation-delay-200">
              <CardContent className="pt-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary/20 to-secondary/10 flex items-center justify-center mb-6">
                  <Target className="h-10 w-10 text-secondary" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-3">Développement</h3>
                <p className="text-foreground/70 leading-relaxed">
                  L'amélioration des infrastructures et des services (éducation, santé) pour le bien-être de tous les habitants de Tiassalé.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in animation-delay-400">
              <CardContent className="pt-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-6">
                  <Shield className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-3">Intégrité</h3>
                <p className="text-foreground/70 leading-relaxed">
                  Un engagement sans faille contre la corruption et pour une gestion saine et rigoureuse des affaires publiques.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education & Experience */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
              Formation et expérience
            </h2>

            <div className="space-y-8">
              <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in-left">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-2xl mb-3">Formation académique</h3>
                      <p className="text-foreground/70 leading-relaxed text-lg">
                        Titulaire d'une maîtrise en sciences juridiques, administratives et politiques de l'université de Cocody, sa formation lui offre une base solide pour la gestion des affaires publiques.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in-right">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary/20 to-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Award className="h-8 w-8 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-2xl mb-3">Expérience professionnelle</h3>
                      <p className="text-foreground/70 leading-relaxed text-lg">
                        Journaliste d'investigation reconnu et fondateur de "L'Éléphant déchaîné", il met son expérience au service de la transparence. Élu Maire en 2018 et Député en 2021, il est un acteur politique de premier plan.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Découvrez ses réalisations</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Explorez les projets et initiatives qui transforment Tiassalé.
          </p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            <Link href="/realisations">Voir les réalisations</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}