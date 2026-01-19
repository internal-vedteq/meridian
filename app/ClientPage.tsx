"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Menu, X, Anchor, Phone, MapPin, Clock } from "lucide-react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TestimonialsColumn } from "@/components/ui/testimonials-columns"
import { HeroSlideshow } from "@/components/ui/hero-slideshow"
import { ResponsiveVideo } from "@/components/ui/responsive-video"

const testimonials = [
  {
    text: "Our anniversary voyage aboard Elysium was nothing short of extraordinary. The attention to detail, from the champagne service to the gourmet lunch at Colwell Bay, exceeded every expectation.",
    image: "/placeholder.svg?height=40&width=40",
    name: "Victoria & Alexander Hart",
    location: "Hampshire, UK",
  },
  {
    text: "Meridian Yachts delivered an impeccable corporate experience. Our international investors were thoroughly impressed by the seamless service and breathtaking coastal journey.",
    image: "/placeholder.svg?height=40&width=40",
    name: "Sebastian Ashworth",
    location: "Executive Charter",
  },
  {
    text: "The Needles sunset cruise was absolutely mesmerizing. Captain Laurent's knowledge of the coastline made every moment educational and magical. A truly refined experience.",
    image: "/placeholder.svg?height=40&width=40",
    name: "Isabella Montgomery",
    location: "Southampton, UK",
  },
  {
    text: "From the moment we stepped aboard Elysium, we knew this would be unforgettable. The hidden coves, the pristine service, the exquisite catering - perfection personified.",
    image: "/placeholder.svg?height=40&width=40",
    name: "Charlotte & William Pemberton",
    location: "Solent Voyage",
  },
  {
    text: "Celebrating my 50th aboard such a magnificent vessel was a dream realized. The crew anticipated our every need, and the Jurassic coastline views were simply incomparable.",
    image: "/placeholder.svg?height=40&width=40",
    name: "Margaret Sinclair-Hughes",
    location: "Lymington, Hampshire",
  },
  {
    text: "Our team retreat with Meridian Yachts set a new standard for corporate hospitality. The bespoke itinerary and world-class amenities left everyone thoroughly impressed.",
    image: "/placeholder.svg?height=40&width=40",
    name: "Jonathan Blackwell",
    location: "Corporate Event",
  },
  {
    text: "The wildlife encounter near The Needles was extraordinary - dolphins alongside the yacht as the sun set. Captain and crew made it an educational and luxurious adventure.",
    image: "/placeholder.svg?height=40&width=40",
    name: "Eleanor & Charles Whitmore",
    location: "Nature Expedition",
  },
  {
    text: "The champagne reception followed by dinner at the yacht club was the pinnacle of sophistication. Meridian Yachts understands true luxury hospitality.",
    image: "/placeholder.svg?height=40&width=40",
    name: "Arabella Thornton",
    location: "Cowes, Isle of Wight",
  },
  {
    text: "Our engagement celebration aboard Elysium was pure magic. Watching the sunset over the Solent with impeccable service and stunning cuisine - an experience we shall treasure forever.",
    image: "/placeholder.svg?height=40&width=40",
    name: "Olivia & Henry Ashford",
    location: "Private Celebration",
  },
]

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

const features = [
  { label: "68ft Princess V68 Motor Yacht", icon: Anchor },
  { label: "Up to 12 Guests", icon: null },
  { label: "Full Day Voyages 9am-7pm", icon: Clock },
  { label: "Award-Winning Crew", icon: null },
]

export default function ClientPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
    e.preventDefault()
    const section = document.getElementById(sectionId)
    if (section) {
      const header = document.querySelector("header")
      const headerHeight = header ? header.offsetHeight : 0
      const sectionPosition = section.getBoundingClientRect().top
      const offsetPosition = sectionPosition + window.pageYOffset - headerHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
    setIsMenuOpen(false)
  }

  function submitToWhatsApp() {
    const name = (document.getElementById("name") as HTMLInputElement)?.value || ""
    const email = (document.getElementById("email") as HTMLInputElement)?.value || ""
    const phone = (document.getElementById("phone") as HTMLInputElement)?.value || ""
    const date = (document.getElementById("date") as HTMLInputElement)?.value || ""
    const selectedPackage = (document.getElementById("package") as HTMLSelectElement)?.value || ""
    const requests = (document.getElementById("requests") as HTMLTextAreaElement)?.value || ""

    const message = `*New Meridian Yachts Enquiry*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*Preferred Date:* ${date}%0A*Experience:* ${selectedPackage}%0A*Special Requests:* ${requests}`
    const whatsappURL = `https://api.whatsapp.com/send?phone=442380847500&text=${message}`

    window.open(whatsappURL, "_blank")
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Premium Header */}
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-700 ease-luxury ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border/50 py-3"
            : "bg-transparent py-5 md:py-6"
        }`}
      >
        <div className="container flex items-center justify-between px-6 md:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Meridian Yachts - Luxury Yacht Charters">
            <div className="relative h-10 w-10 md:h-12 md:w-12">
              <Image
                src="/images/meridian-logo.png"
                alt="Meridian Yachts Logo"
                fill
                priority
                sizes="(max-width: 768px) 40px, 48px"
                className="object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <span
                className={`text-lg md:text-xl font-serif font-medium tracking-wide transition-colors duration-500 ${isScrolled ? "text-foreground" : "text-white"}`}
              >
                Meridian Yachts
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-10" aria-label="Main Navigation">
            {["About", "Packages", "Destinations", "Testimonials", "Contact"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-sans font-normal tracking-widest uppercase animated-underline transition-colors duration-300 ${
                  isScrolled ? "text-foreground hover:text-gold" : "text-white/90 hover:text-white"
                }`}
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => scrollToSection(e, item.toLowerCase())}
              >
                {item}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button
              className={`hidden md:flex items-center gap-2 text-sm tracking-widest uppercase transition-all duration-500 ${
                isScrolled
                  ? "luxury-button text-gold border-gold/60 hover:border-gold bg-transparent"
                  : "bg-transparent border border-white/40 text-white hover:bg-white/10 hover:border-white/60"
              }`}
              variant="outline"
              asChild
            >
              <a href="tel:+442380847500">
                <Phone className="h-4 w-4" />
                <span className="hidden xl:inline">Call Now</span>
              </a>
            </Button>
            <button
              className={`lg:hidden p-2 transition-colors duration-300 ${isScrolled ? "text-foreground" : "text-white"}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-lg border-b border-border"
            >
              <nav className="container flex flex-col gap-1 px-6 py-6" aria-label="Mobile Navigation">
                {["About", "Packages", "Destinations", "Testimonials", "Contact"].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={`#${item.toLowerCase()}`}
                      className="block text-sm uppercase tracking-widest text-foreground hover:text-gold transition-colors duration-300 py-3 border-b border-border/30"
                      onClick={(e: React.MouseEvent<HTMLAnchorElement>) => scrollToSection(e, item.toLowerCase())}
                    >
                      {item}
                    </Link>
                  </motion.div>
                ))}
                <Button className="mt-4 bg-gold hover:bg-gold-dark text-navy font-medium tracking-wider" asChild>
                  <a href="tel:+442380847500">Call Now</a>
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden" aria-labelledby="hero-heading">
          <HeroSlideshow />
          <div className="absolute inset-0 hero-overlay" />

          <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              <span className="inline-block text-gold text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-sans font-light">
                Private Yacht Experiences
              </span>
              <h1
                id="hero-heading"
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal leading-[1.1] tracking-tight"
              >
                Sail Beyond the
                <br />
                <span className="italic text-gold">Ordinary</span>
              </h1>
              <div className="mt-8 h-px w-24 bg-gold/60 mx-auto" />
              <p className="mt-8 max-w-xl mx-auto text-base md:text-lg font-sans font-light text-white/85 leading-relaxed tracking-wide">
                Discover the stunning Solent waters aboard Elysium, our 68ft Princess V68 motor yacht. From Southampton
                to the Isle of Wight, experience unparalleled luxury.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 flex flex-col sm:flex-row gap-4"
            >
              <Button
                className="luxury-button text-white border-white/40 hover:border-white/70 hover:bg-white/5 px-8 py-6 text-sm tracking-widest bg-transparent"
                variant="outline"
                asChild
              >
                <Link
                  href="#packages"
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) => scrollToSection(e, "packages")}
                >
                  Explore Packages
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                className="bg-gold hover:bg-gold-light text-navy px-8 py-6 text-sm tracking-widest font-medium"
                asChild
              >
                <Link
                  href="#contact"
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) => scrollToSection(e, "contact")}
                >
                  Book Your Charter
                </Link>
              </Button>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
              <div className="flex flex-col items-center gap-2 text-white/60">
                <span className="text-xs tracking-widest uppercase font-sans">Scroll</span>
                <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 md:py-32 luxury-gradient-subtle" aria-labelledby="about-heading">
          <div className="container px-6 md:px-8">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <span className="text-gold text-sm tracking-[0.2em] uppercase font-sans font-light">
                    About Elysium
                  </span>
                  <h2
                    id="about-heading"
                    className="mt-4 text-3xl md:text-4xl lg:text-5xl font-serif font-normal tracking-tight leading-[1.15]"
                  >
                    Where Elegance Meets
                    <br />
                    <span className="italic">the Open Sea</span>
                  </h2>
                  <div className="mt-6 h-px w-20 bg-gold/60" />
                </div>

                <p className="text-muted-foreground font-sans font-light leading-relaxed text-base md:text-lg">
                  Elysium is a magnificent 68-foot Princess V68 motor yacht, meticulously designed to deliver an
                  extraordinary experience on the waters of the Solent and beyond. With an unwavering commitment to
                  excellence and refined hospitality, we offer the perfect synthesis of performance, comfort, and style.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-4">
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span className="font-sans font-light text-sm md:text-base tracking-wide">{feature.label}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-6">
                  <Button
                    className="luxury-button text-gold border-gold/60 hover:border-gold bg-transparent px-8 py-6 text-sm tracking-widest"
                    variant="outline"
                    asChild
                  >
                    <Link
                      href="#contact"
                      onClick={(e: React.MouseEvent<HTMLAnchorElement>) => scrollToSection(e, "contact")}
                    >
                      Enquire Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative overflow-hidden">
                  <ResponsiveVideo
                    src="https://www.dropbox.com/scl/fi/vxtngoljgqdpap6uwzy33/WhatsApp-Video-2025-04-05-at-12.12.02.mp4?rlkey=toqb0wazdvomlzfx7x7xlmnm8&st=x1upeqpw&dl=1"
                    poster="/images/hero/image4.jpg"
                    className="shadow-luxury"
                  />
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-gold/20 -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Packages Section */}
        <section id="packages" className="luxury-gradient py-24 md:py-32 text-white" aria-labelledby="packages-heading">
          <div className="container px-6 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl text-center"
            >
              <span className="text-gold text-sm tracking-[0.2em] uppercase font-sans font-light">
                Charter Experiences
              </span>
              <h2
                id="packages-heading"
                className="mt-4 text-3xl md:text-4xl lg:text-5xl font-serif font-normal tracking-tight leading-[1.15]"
              >
                Tailored to
                <span className="italic"> Perfection</span>
              </h2>
              <div className="mt-6 h-px w-20 bg-gold/60 mx-auto" />
              <p className="mt-8 text-white/70 font-sans font-light leading-relaxed text-base md:text-lg max-w-xl mx-auto">
                Choose from our curated selection of day yacht charter packages, each designed to deliver an
                exceptional experience on the South Coast.
              </p>
            </motion.div>

            <div className="mt-16">
              <Tabs defaultValue="iow" className="w-full">
                <TabsList className="mx-auto flex w-full max-w-2xl bg-transparent border border-white/20 p-1.5 gap-1">
                  <TabsTrigger
                    value="iow"
                    className="flex-1 data-[state=active]:bg-gold data-[state=active]:text-navy text-white/80 text-xs md:text-sm tracking-wider uppercase py-3 transition-all duration-300"
                  >
                    Isle of Wight
                  </TabsTrigger>
                  <TabsTrigger
                    value="local"
                    className="flex-1 data-[state=active]:bg-gold data-[state=active]:text-navy text-white/80 text-xs md:text-sm tracking-wider uppercase py-3 transition-all duration-300"
                  >
                    Local Waters
                  </TabsTrigger>
                  <TabsTrigger
                    value="lalupa"
                    className="flex-1 data-[state=active]:bg-gold data-[state=active]:text-navy text-white/80 text-xs md:text-sm tracking-wider uppercase py-3 transition-all duration-300"
                  >
                    Harbour Dining
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="iow" className="mt-12">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[350px] md:h-[450px] overflow-hidden image-reveal">
                      <Image
                        src="/images/sunset.png"
                        alt="Elysium yacht cruising to the Isle of Wight at sunset"
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-6">
                      <h3 className="text-2xl md:text-3xl font-serif font-normal tracking-tight">
                        Isle of Wight Culinary Voyage
                      </h3>
                      <p className="text-white/70 font-sans font-light leading-relaxed">
                        Our signature charter experience. Cruise from Southampton across the Solent to the Isle of Wight
                        for an exquisite lunch at the exclusive Colwell Bay Restaurant. Enjoy champagne and canapes
                        aboard as you traverse the stunning coastline.
                      </p>
                      <ul className="space-y-3 pt-2">
                        {[
                          "Full day voyage (9am-7pm)",
                          "Champagne and gourmet canapes",
                          "Exclusive restaurant reservations",
                          "Award-winning captain and crew",
                        ].map((item, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                            <span className="font-sans font-light text-white/80">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-4 border-t border-white/10">
                        <p className="text-gold font-serif text-xl italic">Bespoke Pricing Available</p>
                        <p className="text-white/50 text-sm font-sans mt-1">
                          Contact us for a personalised quote
                        </p>
                      </div>
                      <Button
                        className="luxury-button text-gold border-gold/60 hover:border-gold bg-transparent px-8 py-6 text-sm tracking-widest mt-4"
                        variant="outline"
                        asChild
                      >
                        <Link
                          href="#contact"
                          onClick={(e: React.MouseEvent<HTMLAnchorElement>) => scrollToSection(e, "contact")}
                        >
                          Book This Package
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="local" className="mt-12">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[350px] md:h-[450px] overflow-hidden image-reveal">
                      <Image
                        src="/images/weekend.png"
                        alt="Elysium yacht cruising the Solent waters"
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-6">
                      <h3 className="text-2xl md:text-3xl font-serif font-normal tracking-tight">
                        Solent Discovery Voyage
                      </h3>
                      <p className="text-white/70 font-sans font-light leading-relaxed">
                        Explore the magnificent Solent waters, from Southampton Water to The Needles, Hurst Castle, and
                        the picturesque harbours of Lymington and Beaulieu. Savour a gourmet lunch aboard while taking
                        in the breathtaking maritime scenery.
                      </p>
                      <ul className="space-y-3 pt-2">
                        {[
                          "Full day voyage (9am-7pm)",
                          "Gourmet lunch with wine pairing",
                          "Premium refreshments throughout",
                          "Award-winning captain and crew",
                        ].map((item, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                            <span className="font-sans font-light text-white/80">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-4 border-t border-white/10">
                        <p className="text-gold font-serif text-xl italic">Bespoke Pricing Available</p>
                        <p className="text-white/50 text-sm font-sans mt-1">
                          Contact us for a personalised quote
                        </p>
                      </div>
                      <Button
                        className="luxury-button text-gold border-gold/60 hover:border-gold bg-transparent px-8 py-6 text-sm tracking-widest mt-4"
                        variant="outline"
                        asChild
                      >
                        <Link
                          href="#contact"
                          onClick={(e: React.MouseEvent<HTMLAnchorElement>) => scrollToSection(e, "contact")}
                        >
                          Book This Package
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="lalupa" className="mt-12">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[350px] md:h-[450px] overflow-hidden image-reveal">
                      <Image
                        src="/images/corporate.png"
                        alt="Harbour side fine dining experience"
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-6">
                      <h3 className="text-2xl md:text-3xl font-serif font-normal tracking-tight">
                        Harbour Dining Experience
                      </h3>
                      <p className="text-white/70 font-sans font-light leading-relaxed">
                        Conclude your maritime journey with an exceptional dining experience at The Anchorage, an
                        acclaimed waterfront restaurant in Ocean Village. Step directly from Elysium to savour world-class cuisine.
                      </p>
                      <ul className="space-y-3 pt-2">
                        {[
                          "Day voyage plus evening dining",
                          "Priority restaurant reservations",
                          "Seamless yacht-to-table transition",
                          "Sommelier-curated wine selection",
                        ].map((item, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                            <span className="font-sans font-light text-white/80">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-4 border-t border-white/10">
                        <p className="text-gold font-serif text-xl italic">Tailored to Your Requirements</p>
                        <p className="text-white/50 text-sm font-sans mt-1">
                          Contact us to discuss your perfect experience
                        </p>
                      </div>
                      <Button
                        className="luxury-button text-gold border-gold/60 hover:border-gold bg-transparent px-8 py-6 text-sm tracking-widest mt-4"
                        variant="outline"
                        asChild
                      >
                        <Link
                          href="#contact"
                          onClick={(e: React.MouseEvent<HTMLAnchorElement>) => scrollToSection(e, "contact")}
                        >
                          Book This Package
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* Destinations Section */}
        <section id="destinations" className="py-24 md:py-32" aria-labelledby="destinations-heading">
          <div className="container px-6 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl text-center"
            >
              <span className="text-gold text-sm tracking-[0.2em] uppercase font-sans font-light">
                Explore the Solent
              </span>
              <h2
                id="destinations-heading"
                className="mt-4 text-3xl md:text-4xl lg:text-5xl font-serif font-normal tracking-tight leading-[1.15]"
              >
                Breathtaking
                <span className="italic"> Destinations</span>
              </h2>
              <div className="mt-6 h-px w-20 bg-gold/60 mx-auto" />
              <p className="mt-8 text-muted-foreground font-sans font-light leading-relaxed text-base md:text-lg max-w-xl mx-auto">
                Experience the most prestigious maritime destinations along the Solent, from Southampton Water to the
                Isle of Wight and the iconic Needles.
              </p>
            </motion.div>

            <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "The Needles",
                  description: "Iconic chalk stacks rising from the sea, offering dramatic vistas and unforgettable photographs.",
                  image: "/images/the-needles.jpg",
                },
                {
                  title: "Cowes & East Cowes",
                  description: "The sailing capital of the world, steeped in maritime heritage and royal connections.",
                  image: "/images/cowes-harbour.jpg",
                },
                {
                  title: "Beaulieu River",
                  description: "Navigate through pristine natural beauty to historic Buckler's Hard and beyond.",
                  image: "/images/beaulieu-river.jpg",
                },
              ].map((destination, index) => (
                <motion.div
                  key={destination.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className={`group relative overflow-hidden premium-card ${index === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
                >
                  <div className="relative h-[320px] md:h-[380px] overflow-hidden image-reveal">
                    <Image
                      src={destination.image || "/placeholder.svg"}
                      alt={destination.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent opacity-80" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-xl md:text-2xl font-serif text-white tracking-tight">{destination.title}</h3>
                    <p className="mt-3 text-white/70 font-sans font-light text-sm leading-relaxed">
                      {destination.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          id="testimonials"
          className="py-24 md:py-32 bg-ivory relative overflow-hidden"
          aria-labelledby="testimonials-heading"
        >
          <div className="container px-6 md:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl text-center"
            >
              <span className="inline-block text-gold text-sm tracking-[0.2em] uppercase font-sans font-light border border-gold/30 px-4 py-1.5">
                Testimonials
              </span>
              <h2
                id="testimonials-heading"
                className="mt-6 text-3xl md:text-4xl lg:text-5xl font-serif font-normal tracking-tight leading-[1.15]"
              >
                Guest
                <span className="italic"> Experiences</span>
              </h2>
              <p className="mt-6 text-muted-foreground font-sans font-light leading-relaxed text-base md:text-lg max-w-xl mx-auto">
                Discover how Meridian Yachts has created unforgettable memories for discerning guests exploring the
                stunning Solent waters.
              </p>
            </motion.div>

            <div className="flex justify-center gap-6 mt-12 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] max-h-[700px] overflow-hidden">
              <TestimonialsColumn testimonials={firstColumn} duration={18} />
              <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={22} />
              <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={20} />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="luxury-gradient py-24 md:py-32 text-white" aria-labelledby="contact-heading">
          <div className="container px-6 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl text-center"
            >
              <span className="text-gold text-sm tracking-[0.2em] uppercase font-sans font-light">Get in Touch</span>
              <h2
                id="contact-heading"
                className="mt-4 text-3xl md:text-4xl lg:text-5xl font-serif font-normal tracking-tight leading-[1.15]"
              >
                Begin Your
                <span className="italic"> Journey</span>
              </h2>
              <div className="mt-6 h-px w-20 bg-gold/60 mx-auto" />
              <p className="mt-8 text-white/70 font-sans font-light leading-relaxed text-base md:text-lg max-w-xl mx-auto">
                Contact us today to discuss your bespoke yacht charter requirements and let us create an unforgettable
                experience.
              </p>
            </motion.div>

            <div className="mt-16 grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="space-y-10"
              >
                <div>
                  <h3 className="text-2xl font-serif font-normal mb-8">Contact Details</h3>
                  <div className="space-y-6">
                    <a
                      href="tel:+442380847500"
                      className="flex items-start gap-4 group hover:text-gold transition-colors duration-300"
                    >
                      <Phone className="h-5 w-5 text-gold mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-sans font-medium text-white group-hover:text-gold transition-colors">
                          Reservations
                        </p>
                        <p className="text-white/70 font-sans font-light">023 8084 7500</p>
                      </div>
                    </a>
                    <a
                      href="tel:+447891234567"
                      className="flex items-start gap-4 group hover:text-gold transition-colors duration-300"
                    >
                      <Phone className="h-5 w-5 text-gold mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-sans font-medium text-white group-hover:text-gold transition-colors">
                          Concierge
                        </p>
                        <p className="text-white/70 font-sans font-light">07891 234 567</p>
                      </div>
                    </a>
                    <div className="flex items-start gap-4">
                      <MapPin className="h-5 w-5 text-gold mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-sans font-medium text-white">Marina Location</p>
                        <p className="text-white/70 font-sans font-light">
                          Ocean Village Marina
                          <br />
                          Southampton SO14 3QT
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="h-5 w-5 text-gold mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-sans font-medium text-white">Operating Hours</p>
                        <p className="text-white/70 font-sans font-light">
                          Voyages: 9:00 AM - 7:00 PM
                          <br />
                          Concierge: 8:00 AM - 9:00 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div>
                  <h3 className="text-xl font-serif font-normal mb-4">Find Us</h3>
                  <div className="relative h-[250px] overflow-hidden border border-white/10">
                    <iframe
                      src="https://www.openstreetmap.org/export/embed.html?bbox=-1.4050%2C50.8920%2C-1.3950%2C50.9020&layer=mapnik&marker=50.8970%2C-1.4000"
                      width="100%"
                      height="100%"
                      style={{
                        border: 0,
                        filter: "sepia(15%) hue-rotate(180deg) saturate(70%) contrast(95%)",
                      }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Ocean Village Marina Location"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
              >
                <Card className="border-white/10 bg-white/5 backdrop-blur-sm">
                  <CardContent className="p-8 md:p-10">
                    <h3 className="text-xl font-serif text-white mb-8">Charter Enquiry</h3>
                    <form
                      className="space-y-6"
                      onSubmit={(e) => {
                        e.preventDefault()
                        submitToWhatsApp()
                      }}
                    >
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-sans font-medium text-white/80 mb-2">
                            Full Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            className="luxury-input w-full text-white"
                            placeholder="Your name"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-sans font-medium text-white/80 mb-2">
                            Phone
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            className="luxury-input w-full text-white"
                            placeholder="Your phone"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-sans font-medium text-white/80 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          className="luxury-input w-full text-white"
                          placeholder="Your email"
                          required
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="date" className="block text-sm font-sans font-medium text-white/80 mb-2">
                            Preferred Date
                          </label>
                          <input type="date" id="date" className="luxury-input w-full text-white" />
                        </div>
                        <div>
                          <label htmlFor="package" className="block text-sm font-sans font-medium text-white/80 mb-2">
                            Package Interest
                          </label>
                          <select id="package" className="luxury-select w-full text-white">
                            <option value="Isle of Wight Culinary Voyage">Isle of Wight Culinary Voyage</option>
                            <option value="Solent Discovery Voyage">Solent Discovery Voyage</option>
                            <option value="Harbour Dining Experience">Harbour Dining Experience</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="requests" className="block text-sm font-sans font-medium text-white/80 mb-2">
                          Additional Requests
                        </label>
                        <textarea
                          id="requests"
                          className="luxury-textarea min-h-[120px] w-full text-white"
                          placeholder="Tell us about your requirements..."
                        />
                      </div>
                      <Button className="w-full bg-gold hover:bg-gold-light text-navy py-6 text-sm tracking-widest font-medium">
                        Submit Enquiry
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-16 border-t border-border bg-cream">
        <div className="container px-6 md:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="relative h-14 w-14 mb-4">
              <Image
                src="/images/meridian-logo.png"
                alt="Meridian Yachts Logo"
                fill
                loading="lazy"
                sizes="56px"
                className="object-contain"
              />
            </div>
            <span className="text-xl font-serif font-medium tracking-wide">Meridian Yachts</span>
            <div className="mt-6 h-px w-16 bg-gold/40" />
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
              <a
                href="tel:+442380847500"
                className="text-muted-foreground hover:text-gold transition-colors duration-300 text-sm font-sans"
              >
                Reservations: 023 8084 7500
              </a>
              <a
                href="tel:+447891234567"
                className="text-muted-foreground hover:text-gold transition-colors duration-300 text-sm font-sans"
              >
                Concierge: 07891 234 567
              </a>
            </div>
            <p className="mt-6 text-muted-foreground text-sm font-sans font-light">
              Private Yacht Experiences from Southampton
            </p>
            <p className="mt-2 text-muted-foreground/60 text-xs font-sans">
              &copy; {new Date().getFullYear()} Meridian Yachts. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
