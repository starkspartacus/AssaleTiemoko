import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Users, GraduationCap, Leaf, Shield, ArrowRight, Target, TrendingUp } from "lucide-react"

export default function AmbitionsPage() {
  const visions = [
    {
      icon: <Shield className="h-12 w-12 text-primary" />,
      title: "Société de Confiance",
      description:
        "Instaurer une société basée sur l'éducation, le mérite et la lutte acharnée contre la corruption.",
    },
    {
      icon: <TrendingUp className="h-12 w-12 text-secondary" />,
      title: "Alternative Politique",
      description:
        "Incarner le renouvellement de la classe politique ivoirienne avec le mouvement 'Aujourd'hui et Demain, la Côte d'Ivoire' (ADCI).",
    },
    {
      icon: <Users className="h-12 w-12 text-primary" />,
      title: "Démocratie Locale Forte",
      description:
        "Renforcer la décentralisation et encourager l'émergence de nouveaux leaders locaux pour un développement participatif.",
    },
    {
      icon: <GraduationCap className="h-12 w-12 text-secondary" />,
      title: "Jeunesse et Éducation",
      description:
        "Mettre la jeunesse au cœur des politiques publiques à travers l'éducation, la formation et l'emploi.",
    },
    {
      icon: <Building2 className="h-12 w-12 text-primary" />,
      title: "Développement Économique",
      description:
        "Stimuler l'économie locale de Tiassalé en soutenant l'agriculture et l'entrepreneuriat.",
    },
    {
      icon: <Leaf className="h-12 w-12 text-secondary" />,
      title: "Cadre de Vie Amélioré",
      description:
        "Poursuivre le développement des infrastructures de base (santé, éducation) pour le bien-être de tous.",
    },
  ]

  const priorities = [
    {
      number: "01",
      title: "Tiassalé, commune modèle",
      description:
        "Faire de Tiassalé une référence en matière de bonne gouvernance, de transparence et de développement local en Côte d'Ivoire.",
    },
    {
      number: "02",
      title: "Une Côte d'Ivoire juste",
      description:
        "Porter une vision nationale pour une Côte d'Ivoire où le mérite et l'intégrité sont les moteurs de la société.",
    },
    {
      number: "03",
      title: "La jeunesse comme priorité",
      description:
        "Investir dans la jeunesse pour garantir un avenir prospère et stable pour la nation, en commençant par notre commune.",
    },
    {
      number: "04",
      title: "Le changement dans la paix",
      description:
        "Proposer une rupture et un changement générationnel pour le pays, basés sur des principes démocratiques et pacifiques.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary z-10" />
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/8/8d/Pont_de_Tiassal%C3%A9.jpg"
          alt="Vision pour Tiassalé"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 text-center text-white">
          <div className="flex justify-center mb-6 animate-scale-in">
            <Target className="h-20 w-20" />
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up animation-delay-200">
            Ambitions & Vision
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto animate-fade-in-up animation-delay-400">
            Construire une société de confiance pour Tiassalé et pour la Côte d'Ivoire
          </p>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">Notre Vision</h2>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/80 mb-6">
              L'ambition d'Assalé Tiemoko est de faire de Tiassalé un modèle de gouvernance et de développement. Cette vision locale est le socle d'une ambition nationale : proposer une alternative politique pour la Côte d'Ivoire, incarnée par son mouvement ADCI et sa candidature à l'élection présidentielle de 2025.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/80">
              Il s'agit de bâtir une nation basée sur le mérite, l'éducation et l'intégrité, en rupture avec les anciens systèmes, pour un changement générationnel dans la paix.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Cards */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Nos axes stratégiques</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {visions.map((vision, index) => (
              <Card
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-8">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-6">
                    {vision.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-4">{vision.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{vision.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Priorities */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Nos priorités</h2>
          <div className="space-y-8 max-w-4xl mx-auto">
            {priorities.map((priority, index) => (
              <Card
                key={index}
                className="border-l-4 border-l-primary shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in-left"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="text-6xl font-bold text-primary/20 font-serif">{priority.number}</div>
                    <div className="flex-1">
                      <h3 className="font-serif text-2xl font-bold mb-3">{priority.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-lg">{priority.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl text-primary mb-6">"</div>
            <blockquote className="font-serif text-2xl md:text-3xl font-medium mb-8 text-balance">
              Notre ambition est de bâtir une société de confiance, basée sur le mérite et la lutte contre la corruption, en commençant par notre commune, Tiassalé.
            </blockquote>
            <p className="text-xl font-medium text-primary">Assalé Tiemoko</p>
            <p className="text-muted-foreground">Député-Maire de Tiassalé</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Ensemble, réalisons cette vision</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Votre participation est essentielle pour construire le Tiassalé de demain
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              <Link href="/realisations">
                Voir nos réalisations
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Link href="/contact">Nous rejoindre</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}