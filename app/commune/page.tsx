import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/stat-card"
import {
  MapPin,
  Users,
  Building2,
  GraduationCap,
  Hospital,
  ShoppingBag,
  Landmark,
  TrendingUp,
  ArrowRight,
  Leaf
} from "lucide-react"

export default function CommunePage() {
  const stats = [
    { number: 83648, label: "Habitants (2021)", icon: <Users className="h-10 w-10 text-white" /> },
    { number: 120, suffix: " km", label: "d'Abidjan", icon: <MapPin className="h-10 w-10 text-white" /> },
    { number: 20, suffix: "+", label: "Villages", icon: <Building2 className="h-10 w-10 text-white" /> },
    { number: 1, label: "Fleuve Bandama", icon: <TrendingUp className="h-10 w-10 text-white" /> },
  ]

  const services = [
    {
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      title: "Éducation",
      description: "Des écoles primaires et secondaires pour la formation de la jeunesse de Tiassalé.",
    },
    {
      icon: <Hospital className="h-10 w-10 text-secondary" />,
      title: "Santé",
      description: "Des centres de santé pour garantir le bien-être de la population.",
    },
    {
      icon: <Leaf className="h-10 w-10 text-primary" />,
      title: "Agriculture",
      description: "Pôle agricole majeur (cacao, café, banane) et grenier de la Côte d'Ivoire.",
    },
    {
      icon: <Landmark className="h-10 w-10 text-secondary" />,
      title: "Culture",
      description: "Riche patrimoine culturel des peuples Baoulé et Abbey.",
    },
  ]

  const quartiers = [
    {
      name: "Centre Administratif",
      description: "Cœur de la ville abritant les services de la mairie et les bureaux principaux.",
    },
    {
      name: "Zones Résidentielles",
      description: "Quartiers d'habitation offrant un cadre de vie paisible pour les familles.",
    },
    {
      name: "Pôles Agricoles",
      description: "Vastes étendues dédiées aux cultures vivrières et industrielles qui font la richesse de la région.",
    },
    {
      name: "Bords du Bandama",
      description: "Espaces de vie et de commerce animés par la présence du fleuve.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/90 to-primary z-10" />
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/8/8d/Pont_de_Tiassal%C3%A9.jpg"
          alt="Le pont de Tiassalé"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">La Commune de Tiassalé</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
            Un carrefour historique et un pôle économique en plein essor au cœur de la Côte d'Ivoire
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Tiassalé en chiffres</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gradient-to-br from-primary to-secondary rounded-lg p-1">
                <div className="bg-background rounded-lg p-6 h-full">
                  <StatCard {...stat} delay={index * 200} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
              Présentation de la commune
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-foreground/80">
              <p className="animate-fade-in-up">
                Tiassalé, chef-lieu de la région de l'Agnéby-Tiassa, est une ville carrefour, stratégiquement située à 120km au nord d'Abidjan. Traversée par le fleuve Bandama, elle est un pôle économique et agricole de premier plan.
              </p>
              <p className="animate-fade-in-up animation-delay-200">
                L'économie repose sur une agriculture riche et diversifiée (banane, manioc, café, cacao) qui en fait l'un des greniers de la Côte d'Ivoire. L'industrie se développe également, notamment dans la transformation du bois et des fruits.
              </p>
              <p className="animate-fade-in-up animation-delay-400">
                Cosmopolite et accueillante, Tiassalé est une terre de cohabitation des peuples Baoulé et Abbey, offrant une grande richesse culturelle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Services et Atouts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="pt-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mx-auto mb-6">
                    {service.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quartiers */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Découvrir Tiassalé</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {quartiers.map((quartier, index) => (
              <Card
                key={index}
                className="border-l-4 border-l-primary hover:border-l-secondary transition-all duration-300 shadow-lg hover:shadow-xl animate-slide-in-left"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <CardTitle className="font-serif text-xl flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {quartier.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{quartier.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Histoire et patrimoine</h2>
            <div className="space-y-6 text-lg leading-relaxed text-foreground/80">
              <p>
                L'histoire de Tiassalé est riche, marquée par la période coloniale où elle devint un poste administratif et un centre de commerce majeur dès 1893. Le pont emblématique de la ville, construit en 1934, enjambe le fleuve Bandama et demeure un symbole de son histoire.
              </p>
              <p>
                Le parc archéologique d'Ahouakro, à proximité, est un autre trésor patrimonial, témoignant d'une histoire encore plus ancienne. La ville est aussi un lieu de tourisme avec la possibilité d'observer des hippopotames sur le fleuve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Découvrez les projets pour Tiassalé</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">Ensemble, construisons l'avenir de notre commune</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              <Link href="/ambitions">
                Notre vision
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              <Link href="/realisations">Nos réalisations</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}