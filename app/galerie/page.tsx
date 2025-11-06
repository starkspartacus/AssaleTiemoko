
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Camera } from "lucide-react"

export default function GaleriePage() {
  const galleries = [
    {
      title: "Assalé Tiemoko en Action",
      images: [
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Tiemoko_Antoine_Assal%C3%A9.jpg",
          alt: "Assalé Tiemoko, portrait officiel",
        },
        {
          src: "https://www.jeuneafrique.com/medias/2023/04/12/jad20230412-assale-tiemoko-une.jpg",
          alt: "Assalé Tiemoko en meeting",
        },
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Tiemoko_Antoine_Assal%C3%A9.jpg",
          alt: "Assalé Tiemoko sur le terrain",
        },
      ],
    },
    {
      title: "Tiassalé et son Patrimoine",
      images: [
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Pont_de_Tiassal%C3%A9.jpg",
          alt: "Le pont historique de Tiassalé",
        },
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Pont_de_Tiassal%C3%A9.jpg",
          alt: "Paysage de Tiassalé vu du pont",
        },
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Pont_de_Tiassal%C3%A9.jpg",
          alt: "Vue du fleuve Bandama",
        },
      ],
    },
    {
      title: "Projets et Développement",
      images: [
        {
          src: "https://www.jeuneafrique.com/medias/2023/04/12/jad20230412-assale-tiemoko-une.jpg",
          alt: "Projet d'infrastructure à Tiassalé",
        },
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Tiemoko_Antoine_Assal%C3%A9.jpg",
          alt: "Rencontre avec les entrepreneurs locaux",
        },
        {
          src: "https://www.jeuneafrique.com/medias/2023/04/12/jad20230412-assale-tiemoko-une.jpg",
          alt: "Visite d'un site de développement",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden mt-16 bg-gradient-to-br from-secondary via-secondary/90 to-primary">
        <div className="relative z-20 container mx-auto px-4 text-center text-white">
          <div className="flex justify-center mb-6 animate-scale-in">
            <Camera className="h-20 w-20" />
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up animation-delay-200">
            Galerie Photos
          </h1>
          <p className="text-xl md:text-2xl animate-fade-in-up animation-delay-400">
            Découvrez en images Assalé Tiemoko et la vie à Tiassalé
          </p>
        </div>
      </section>

      {/* Gallery Sections */}
      {galleries.map((gallery, galleryIndex) => (
        <section key={galleryIndex} className={`py-20 ${galleryIndex % 2 === 0 ? "bg-background" : "bg-muted"}`}>
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 animate-fade-in-up">{gallery.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {gallery.images.map((image, imageIndex) => (
                <Card
                  key={imageIndex}
                  className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-scale-in"
                  style={{ animationDelay: `${imageIndex * 100}ms` }}
                >
                  <div className="relative h-[350px] group cursor-pointer">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <p className="text-white p-6 font-medium">{image.alt}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Partagez vos photos</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Vous avez participé à un événement à Tiassalé ? Partagez vos photos avec nous !
          </p>
          <p className="text-lg opacity-90">
            Utilisez le hashtag <span className="font-bold">#TiassaleEnsemble</span> sur les réseaux sociaux
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
