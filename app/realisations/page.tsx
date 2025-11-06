
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/stat-card"
import { CheckCircle2, ArrowRight, Building2, Users, Lightbulb, TrendingUp, Shield } from "lucide-react"

export default function RealisationsPage() {
  const realisations = [
    {
      title: "Bonne gouvernance et transparence",
      description: "Instauration d'une gestion transparente des affaires publiques, reconnue au niveau national.",
      icon: <Shield className="h-6 w-6" />,
    },
    {
      title: "Développement des infrastructures",
      description: "Initiation de plusieurs projets dans les secteurs de l'éducation et de la santé pour le bien-être des habitants.",
      icon: <Building2 className="h-6 w-6" />,
    },
    {
      title: "Défense des droits des citoyens",
      description: "Actions notables à l'Assemblée Nationale, comme la lutte contre la hausse des tarifs de téléphonie mobile.",
      icon: <Users className="h-6 w-6" />,
    },
    {
      title: "Participation citoyenne accrue",
      description: "Mise en place de mécanismes pour impliquer les citoyens dans la gestion de la commune.",
      icon: <Lightbulb className="h-6 w-6" />,
    },
    {
      title: "Lutte active contre la corruption",
      description: "Un engagement de longue date, du journalisme à la mairie, pour une gestion saine des fonds publics.",
      icon: <TrendingUp className="h-6 w-6" />,
    },
    {
      title: "Soutien aux initiatives locales",
      description: "Financement et accompagnement des projets portés par les associations et les jeunes de Tiassalé.",
      icon: <Users className="h-6 w-6" />,
    },
  ]

  const projets = [
    {
      title: "Gouvernance & Transparence",
      description: "Renforcer la transparence budgétaire et la participation citoyenne.",
      status: "Priorité",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/a/a2/Tiemoko_Antoine_Assal%C3%A9.jpg",
    },
    {
      title: "Infrastructures & Services Sociaux",
      description: "Améliorer l'accès à l'éducation, à la santé et à l'eau potable pour tous.",
      status: "Priorité",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/8/8d/Pont_de_Tiassal%C3%A9.jpg",
    },
    {
      title: "Développement Économique Local",
      description: "Soutenir l'agriculture, l'entrepreneuriat des jeunes et attirer les investissements.",
      status: "Priorité",
      image:
        "https://www.jeuneafrique.com/medias/2023/04/12/jad20230412-assale-tiemoko-une.jpg",
    },
    {
      title: "Défense des Intérêts de Tiassalé",
      description: "Porter la voix de la commune au niveau national pour un développement équitable.",
      status: "Priorité",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/a/a2/Tiemoko_Antoine_Assal%C3%A9.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/90 to-primary z-10" />
        <Image
          src="https://www.jeuneafrique.com/medias/2023/04/12/jad20230412-assale-tiemoko-une.jpg"
          alt="Réalisations pour Tiassalé"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">Réalisations & Projets</h1>
          <p className="text-xl md:text-2xl animate-fade-in-up animation-delay-200">
            Les actions concrètes pour transformer Tiassalé
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-lg p-1">
              <div className="bg-background rounded-lg p-6 h-full">
                <StatCard
                  number={10}
                  suffix="+"
                  label="Projets Lancés"
                  icon={<CheckCircle2 className="h-10 w-10 text-white" />}
                  delay={0}
                />
              </div>
            </div>
            <div className="bg-gradient-to-br from-secondary to-primary rounded-lg p-1">
              <div className="bg-background rounded-lg p-6 h-full">
                <StatCard
                  number={100}
                  suffix="%"
                  label="Transparence"
                  icon={<TrendingUp className="h-10 w-10 text-white" />}
                  delay={200}
                />
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary to-secondary rounded-lg p-1">
              <div className="bg-background rounded-lg p-6 h-full">
                <StatCard
                  number={1}
                  label="Développement Local"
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
                  icon={<Building2 className="h-10 w-10 text-white" />}
                  delay={600}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Realisations Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-4 animate-fade-in-up">
              Réalisations accomplies
            </h2>
            <p className="text-center text-lg text-foreground/70 mb-12 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
              Depuis son élection, Assalé Tiemoko a initié plusieurs actions marquantes pour améliorer la gouvernance et la qualité de vie des habitants de Tiassalé.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {realisations.map((realisation, index) => (
                <Card
                  key={index}
                  className="border-none shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
                      <div className="text-primary">{realisation.icon}</div>
                    </div>
                    <CardTitle className="text-xl">{realisation.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/70 leading-relaxed">{realisation.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-4">Axes de Développement</h2>
            <p className="text-center text-lg text-foreground/70 mb-12 max-w-3xl mx-auto">
              Des initiatives ambitieuses pour faire de Tiassalé une commune modèle.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projets.map((projet, index) => (
                <Card
                  key={index}
                  className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="relative h-[250px]">
                    <Image
                      src={projet.image || "/placeholder.svg"}
                      alt={projet.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className={`absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-semibold bg-primary text-white`}
                    >
                      {projet.status}
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl">{projet.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/70 leading-relaxed text-lg">{projet.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Découvrez ses ambitions</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">Explorez la vision pour l'avenir de Tiassalé</p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            <Link href="/ambitions">
              Voir les ambitions
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
