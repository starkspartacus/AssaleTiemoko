import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight, Newspaper } from "lucide-react"

export default function ActualitesPage() {
  const news = [
    {
      title: "Lancement du programme 'Plateau Numérique 2025'",
      date: "5 Novembre 2025",
      category: "Innovation",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/sm_1727619488.774523-59w8VkRUbv4aGVdVxGcFMgCL0Ryhtl.jpg",
      excerpt:
        "La Mairie du Plateau lance un ambitieux programme de digitalisation des services municipaux pour faciliter les démarches des citoyens.",
      featured: true,
    },
    {
      title: "Inauguration du nouveau complexe sportif",
      date: "28 Octobre 2025",
      category: "Infrastructure",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/192215485_637964624262817_9034746039361613379_n-640x427-sWzZ4aQizMFJwcRxqTT3HDnSunnM9E.jpg",
      excerpt:
        "Un complexe sportif ultramoderne de 5000 places ouvre ses portes dans le quartier Nord, offrant des installations de classe mondiale.",
    },
    {
      title: "500 jeunes formés aux métiers du numérique",
      date: "20 Octobre 2025",
      category: "Éducation",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%282%29-sVBf2pos6RtJ61S5O8LJu8dNkEK229.jpeg",
      excerpt:
        "Le programme de formation professionnelle de la Mairie célèbre la graduation de sa première promotion en développement web et design.",
    },
    {
      title: "Nouveau partenariat avec des universités internationales",
      date: "15 Octobre 2025",
      category: "Éducation",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jacquesgabrielehouo_1691588893_176-O0jle23RiwAZdBMhRKekoze6F9csEB.jpg",
      excerpt:
        "Des accords de coopération signés avec trois universités européennes pour des programmes d'échange et de bourses d'études.",
    },
    {
      title: "Opération 'Plateau Propre' : un succès collectif",
      date: "8 Octobre 2025",
      category: "Environnement",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jad20210929-ass-ci-jacquesehouo-cQ934DzSWasXzZpAlxOkOsCiLsCWfx.avif",
      excerpt:
        "Plus de 2000 volontaires ont participé à la grande journée de nettoyage et d'embellissement de la commune.",
    },
    {
      title: "Lancement du fonds d'aide aux entrepreneurs",
      date: "1 Octobre 2025",
      category: "Économie",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/sm_1727619488.774523-59w8VkRUbv4aGVdVxGcFMgCL0Ryhtl.jpg",
      excerpt:
        "Un fonds de 500 millions FCFA est mis à disposition des jeunes entrepreneurs pour financer leurs projets innovants.",
    },
  ]

  const featuredNews = news.find((n) => n.featured)
  const regularNews = news.filter((n) => !n.featured)

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden mt-16 bg-gradient-to-br from-primary via-primary/90 to-secondary">
        <div className="relative z-20 container mx-auto px-4 text-center text-white">
          <div className="flex justify-center mb-6 animate-scale-in">
            <Newspaper className="h-20 w-20" />
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up animation-delay-200">
            Actualités & Médias
          </h1>
          <p className="text-xl md:text-2xl animate-fade-in-up animation-delay-400">
            Suivez l'actualité de la Mairie et les dernières nouvelles du Plateau
          </p>
        </div>
      </section>

      {/* Featured News */}
      {featuredNews && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 animate-fade-in-up">À la une</h2>
            <Card className="overflow-hidden border-none shadow-2xl hover:shadow-3xl transition-all duration-300 max-w-6xl mx-auto animate-scale-in">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative h-[400px] lg:h-[500px]">
                  <Image
                    src={featuredNews.image || "/placeholder.svg"}
                    alt={featuredNews.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-white">{featuredNews.category}</Badge>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{featuredNews.date}</span>
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6">{featuredNews.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8">{featuredNews.excerpt}</p>
                  <Button className="bg-primary hover:bg-primary/90 text-white w-fit">
                    Lire la suite
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* News Grid */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">Dernières actualités</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {regularNews.map((article, index) => (
              <Card
                key={index}
                className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-[250px]">
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-secondary text-white">{article.category}</Badge>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold leading-tight">{article.title}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-4">{article.excerpt}</p>
                  <Button variant="link" className="text-primary p-0 h-auto font-medium">
                    Lire la suite
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto border-2 border-primary/20 shadow-xl">
            <CardContent className="p-12 text-center">
              <h2 className="font-serif text-3xl font-bold mb-4">Restez informé</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Inscrivez-vous à notre newsletter pour recevoir les dernières actualités du Plateau
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-1 px-4 py-3 rounded-lg border border-input bg-background"
                />
                <Button className="bg-primary hover:bg-primary/90 text-white">S'inscrire</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Suivez-nous sur les réseaux sociaux</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Restez connecté avec la Mairie du Plateau pour ne rien manquer de nos actualités
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Facebook
            </Button>
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Twitter
            </Button>
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Instagram
            </Button>
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              LinkedIn
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
