import { Heart, Lightbulb, Leaf, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const values = [
  {
    icon: Heart,
    title: "Crafted with Love",
    description:
      "Every piece in our collection is carefully selected for its timeless design and quality craftsmanship.",
  },
  {
    icon: Lightbulb,
    title: "Thoughtful Design",
    description:
      "We believe great design should be accessible, functional, and inspire joy in everyday living.",
  },
  {
    icon: Leaf,
    title: "Sustainable Choice",
    description:
      "Our commitment to sustainability means choosing materials and partners who share our values.",
  },
  {
    icon: Sparkles,
    title: "Curated Selection",
    description:
      "From vintage classics to modern interpretations, we handpick items that capture the mid-century spirit.",
  },
];

const team = [
  {
    name: "Elena Rodriguez",
    role: "Founder & Creative Director",
    bio: "With 15 years in interior design, Elena brings her passion for mid-century aesthetics to every collection.",
  },
  {
    name: "Marcus Chen",
    role: "Head of Curation",
    bio: "Marcus scours the globe for unique pieces that balance form, function, and timeless appeal.",
  },
  {
    name: "Sophie Laurent",
    role: "Sustainability Lead",
    bio: "Sophie ensures our practices honor both beautiful design and our responsibility to the planet.",
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f2ebe3]">
      {/* Hero Section */}
      <section className="w-full px-6 md:px-12 lg:px-20 pt-16 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <div className="inline-block mb-4">
                <span
                  className="px-4 py-2 rounded-full bg-[#c67a3c]/10 text-[#c67a3c]"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                  }}
                >
                  SINCE 2018
                </span>
              </div>
              <h1
                className="text-[#2c2418] mb-6"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(38px, 5vw, 64px)",
                  fontWeight: 500,
                  fontStyle: "italic",
                  lineHeight: 1.1,
                }}
              >
                Bringing Mid-Century Magic to Modern Homes
              </h1>
              <p
                className="text-[#8a7d6b] mb-6"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: 1.7,
                }}
              >
                We're more than just a home decor shop. We're storytellers, curators, and
                enthusiasts of the timeless mid-century modern aesthetic that defined an era and
                continues to inspire today.
              </p>
              <p
                className="text-[#8a7d6b]"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: 1.7,
                }}
              >
                Our journey began with a simple belief: that great design transcends trends, and
                the clean lines, organic forms, and warm materials of the 1950s and 60s deserve a
                place in contemporary living.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#c67a3c] rounded-full opacity-20" />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#2c2418] rounded-full opacity-10" />
              <div className="relative rounded-3xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1718524767499-78ce54e0e188?w=800&q=80"
                  alt="Mid-century modern interior"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="w-full px-6 md:px-12 lg:px-20 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-16 border border-[#2c241810]">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="rounded-2xl overflow-hidden mb-6">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1760939858984-5dc76f0ea34a?w=600&q=80"
                    alt="Craftmanship"
                    className="w-full h-[320px] object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1747633130999-dbf3527b0639?w=600&q=80"
                    alt="Design workspace"
                    className="w-full h-[240px] object-cover"
                  />
                </div>
              </div>
              <div className="order-1 md:order-2">
                <h2
                  className="text-[#2c2418] mb-6"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(32px, 4vw, 48px)",
                    fontWeight: 500,
                    fontStyle: "italic",
                    lineHeight: 1.2,
                  }}
                >
                  Our Story
                </h2>
                <p
                  className="text-[#8a7d6b] mb-5"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "15px",
                    fontWeight: 400,
                    lineHeight: 1.7,
                  }}
                >
                  It all started in a small vintage shop in Portland, where our founder Elena
                  discovered a perfectly preserved Eames lounge chair. That moment sparked a
                  passion that would become our mission.
                </p>
                <p
                  className="text-[#8a7d6b] mb-5"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "15px",
                    fontWeight: 400,
                    lineHeight: 1.7,
                  }}
                >
                  We realized that while everyone appreciates beautiful design, finding authentic
                  mid-century pieces that fit modern budgets and lifestyles was nearly impossible.
                  So we set out to bridge that gap.
                </p>
                <p
                  className="text-[#8a7d6b]"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "15px",
                    fontWeight: 400,
                    lineHeight: 1.7,
                  }}
                >
                  Today, we collaborate with artisans and designers who share our love for
                  thoughtful design, creating pieces that honor mid-century principles while
                  meeting contemporary needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="w-full px-6 md:px-12 lg:px-20 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-[#2c2418] mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 500,
                fontStyle: "italic",
                lineHeight: 1.2,
              }}
            >
              What We Believe
            </h2>
            <p
              className="text-[#8a7d6b] max-w-2xl mx-auto"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                fontWeight: 400,
                lineHeight: 1.7,
              }}
            >
              Our values guide every decision we make, from the products we select to the
              relationships we build.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-8 border border-[#2c241810] hover:border-[#c67a3c] transition-all hover:shadow-lg group"
                >
                  <div className="w-14 h-14 rounded-full bg-[#c67a3c]/10 flex items-center justify-center mb-5 group-hover:bg-[#c67a3c] transition-colors">
                    <Icon size={24} className="text-[#c67a3c] group-hover:text-white transition-colors" />
                  </div>
                  <h3
                    className="text-[#2c2418] mb-3"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "20px",
                      fontWeight: 500,
                    }}
                  >
                    {value.title}
                  </h3>
                  <p
                    className="text-[#8a7d6b]"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "14px",
                      fontWeight: 400,
                      lineHeight: 1.6,
                    }}
                  >
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full px-6 md:px-12 lg:px-20 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-[#2c2418] mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 500,
                fontStyle: "italic",
                lineHeight: 1.2,
              }}
            >
              Meet the Team
            </h2>
            <p
              className="text-[#8a7d6b] max-w-2xl mx-auto"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                fontWeight: 400,
                lineHeight: 1.7,
              }}
            >
              The passionate people behind our curated collection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden border border-[#2c241810] hover:border-[#c67a3c] transition-all hover:shadow-lg"
              >
                <div className="h-64 bg-gradient-to-br from-[#c67a3c]/20 via-[#e8ddd1] to-[#2c2418]/10 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-[#c67a3c] flex items-center justify-center">
                    <span
                      className="text-white"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "48px",
                        fontWeight: 500,
                      }}
                    >
                      {member.name.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3
                    className="text-[#2c2418] mb-1"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "22px",
                      fontWeight: 500,
                    }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-[#c67a3c] mb-3"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      fontWeight: 500,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {member.role.toUpperCase()}
                  </p>
                  <p
                    className="text-[#8a7d6b]"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "14px",
                      fontWeight: 400,
                      lineHeight: 1.6,
                    }}
                  >
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Banner */}
      <section className="w-full px-6 md:px-12 lg:px-20 pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden h-[400px] md:h-[500px]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1762098066355-86f196a4f598?w=1400&q=80"
              alt="Our collection"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2c2418]/80 via-[#2c2418]/30 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center text-center px-6">
              <div className="max-w-3xl">
                <h2
                  className="text-white mb-6"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(32px, 5vw, 56px)",
                    fontWeight: 500,
                    fontStyle: "italic",
                    lineHeight: 1.2,
                  }}
                >
                  Design is not just what it looks like.
                  <br />
                  Design is how it works.
                </h2>
                <p
                  className="text-white/90"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    fontStyle: "italic",
                  }}
                >
                  — Steve Jobs
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-6 md:px-12 lg:px-20 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-gradient-to-br from-[#c67a3c] to-[#b86f35] rounded-3xl overflow-hidden p-10 md:p-16">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#2c2418] rounded-full opacity-5 transform translate-x-48 -translate-y-48" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full opacity-10 transform -translate-x-32 translate-y-32" />
            <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-white rounded-full opacity-5 transform -translate-x-1/2 -translate-y-1/2" />
            
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h2
                className="text-white mb-6"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(32px, 5vw, 52px)",
                  fontWeight: 500,
                  fontStyle: "italic",
                  lineHeight: 1.2,
                }}
              >
                Ready to Transform Your Space?
              </h2>
              <p
                className="text-white/95 mb-10"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: 1.7,
                }}
              >
                Explore our carefully curated collection of mid-century modern pieces designed to
                bring warmth, style, and timeless elegance to your home.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  className="bg-[#2c2418] text-[#f2ebe3] px-8 py-3 rounded-full hover:bg-[#3d3426] transition-colors"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "0.15em",
                  }}
                >
                  SHOP COLLECTION
                </button>
                <button
                  className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-3 rounded-full hover:bg-white/20 transition-colors"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "0.15em",
                  }}
                >
                  CONTACT US
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
