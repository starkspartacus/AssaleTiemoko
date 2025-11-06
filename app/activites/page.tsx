import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MapPin, Clock, Users, ArrowRight } from "lucide-react"

export default function ActivitesPage() {
  const upcomingEvents = [
    {
      title: "Forum citoyen mensuel",
      date: "15 Novembre 2025",
      time: "14h00 - 17h00",
      location: "Salle des fêtes de la Mairie",
      participants: "Ouvert à tous",
      description:
        "Rencontre mensuelle avec les habitants pour discuter des projets en cours et recueillir vos suggestions.",
    },
    {
      title: "Journée de la propreté",
      date: "22 Novembre 2025",
      time: "08h00 - 12h00",
      location: "Quartiers du Plateau",
      participants: "Volontaires",
      description: "Action collective de nettoyage et d'embellissement de nos quartiers.",
    },
    {
      title: "Salon de l'entrepreneuriat jeune",
      date: "5 Décembre 2025",
      time: "09h00 - 18h00",
      location: "Centre culturel du Plateau",
      participants: "Jeunes entrepreneurs",
      description: "Rencontres, formations et opportunités de financement pour les jeunes porteurs de projets.",
    },
  ]

  const recentActivities = [
    {
      title: "Inauguration du nouveau marché moderne",
      date: "28 Octobre 2025",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/192215485_637964624262817_9034746039361613379_n-640x427-sWzZ4aQizMFJwcRxqTT3HDnSunnM9E.jpg",
      description: "Ouverture officielle du marché rénové avec 150 étals modernes et équipements de pointe.",
    },
    {
      title: "Distribution de kits scolaires",
      date: "15 Octobre 2025",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%282%29-sVBf2pos6RtJ61S5O8LJu8dNkEK229.jpeg",
      description: "Plus de 500 élèves ont reçu des fournitures scolaires complètes pour la rentrée.",
    },
    {
      title: "Lancement du programme de formation professionnelle",
      date: "1 Octobre 2025",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/sm_1727619488.774523-59w8VkRUbv4aGVdVxGcFMgCL0Ryhtl.jpg",
      description: "Formation gratuite en informatique, couture et mécanique pour 200 jeunes.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden mt-16 bg-gradient-to-br from-primary via-primary/90 to-secondary">
        <div className="relative z-20 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">Activités & Agenda</h1>
          <p className="text-xl md:text-2xl animate-fade-in-up animation-delay-200">
            Suivez nos événements et participez à la vie de la commune
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in-up">
            Événements à venir
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <Card
                key={index}
                className="border-2 border-primary/20 hover:border-primary transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-scale-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-primary">{event.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4 text-primary" />
                    <span>{event.participants}</span>
                  </div>
                  <p className="text-sm leading-relaxed pt-2">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Activities */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Activités récentes</h2>
          <div className="space-y-12 max-w-5xl mx-auto">
            {recentActivities.map((activity, index) => (
              <Card
                key={index}
                className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  <div className="relative h-[300px]">
                    <Image
                      src={activity.image || "/placeholder.svg"}
                      alt={activity.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-sm text-primary mb-3">
                      <Calendar className="h-4 w-4" />
                      <span className="font-medium">{activity.date}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-4">{activity.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{activity.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Participez à nos événements</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Rejoignez-nous pour construire ensemble l'avenir du Plateau
          </p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            <Link href="/contact">
              Nous contacter
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
