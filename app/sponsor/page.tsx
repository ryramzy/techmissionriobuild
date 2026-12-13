import { Metadata } from "next"
import Link from "next/link"
import { Code2, Users, Sparkles, BookOpen, Heart, ShieldCheck } from "lucide-react"
import { useTranslations } from "next-intl"

export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Sponsor a Cohort | TechMission Rio",
  description:
    "Churches and companies can sponsor a full cohort of 12 TechMission Rio students with monthly mentorship, training, laptops, demo day, and impact updates.",
}

export default function SponsorPage() {
  const t = useTranslations("Sponsor")

  const included = [
    { icon: <Users className="w-6 h-6 text-green-400" />, title: t("includedMentorshipTitle"), desc: t("includedMentorshipDesc") },
    { icon: <Code2 className="w-6 h-6 text-blue-400" />, title: t("includedTrainingTitle"), desc: t("includedTrainingDesc") },
    { icon: <BookOpen className="w-6 h-6 text-indigo-400" />, title: t("includedLaptopsTitle"), desc: t("includedLaptopsDesc") },
    { icon: <Sparkles className="w-6 h-6 text-yellow-400" />, title: t("includedDemoTitle"), desc: t("includedDemoDesc") },
    { icon: <Heart className="w-6 h-6 text-pink-400" />, title: t("includedUpdatesTitle"), desc: t("includedUpdatesDesc") },
    { icon: <ShieldCheck className="w-6 h-6 text-teal-400" />, title: t("includedCommunityTitle"), desc: t("includedCommunityDesc") },
  ]

  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden">
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-b from-blue-900/10 via-green-900/5 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 py-16 relative z-10 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full py-1.5 px-3 mb-2">
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold text-blue-400 tracking-wider uppercase">{t("tag")}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
            {t("title1")}<br />
            <span className="bg-gradient-to-r from-green-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">{t("title2")}</span>
          </h1>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto">{t("subtitle")}</p>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xl mx-auto">{t("whatIsCohort")}</p>
        </div>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-center">{t("includedTitle")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {included.map((item) => (
              <div key={item.title} className="p-[1px] rounded-3xl bg-gradient-to-br from-green-500/60 to-blue-500/60">
                <div className="h-full bg-black rounded-[23px] p-6 space-y-3">
                  {item.icon}
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-center">{t("pricingTitle")}</h2>
          <p className="text-gray-400 text-sm text-center max-w-2xl mx-auto">{t("pricingNote")}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-[1px] rounded-3xl bg-gradient-to-br from-green-500 to-blue-500 shadow-xl">
              <div className="h-full bg-black rounded-[23px] p-8 space-y-4 flex flex-col">
                <span className="text-xs font-bold text-green-400 uppercase tracking-widest">{t("monthlyBadge")}</span>
                <h3 className="text-xl font-bold">{t("monthlyTitle")}</h3>
                <p className="text-4xl font-black">$1,200<span className="text-base font-semibold text-gray-400">{t("perMonth")}</span></p>
                <p className="text-gray-300 text-sm leading-relaxed flex-1">{t("monthlyDesc")}</p>
                <Link href="/donate" className="block text-center bg-tmr-gradient hover:shadow-lg hover:shadow-tmr-green/25 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300">
                  {t("monthlyCta")}
                </Link>
              </div>
            </div>
            <div className="p-[1px] rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-xl">
              <div className="h-full bg-black rounded-[23px] p-8 space-y-4 flex flex-col">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">{t("foundingBadge")}</span>
                <h3 className="text-xl font-bold">{t("foundingTitle")}</h3>
                <p className="text-4xl font-black">$6,000<span className="text-base font-semibold text-gray-400">{t("oneTime")}</span></p>
                <p className="text-gray-300 text-sm leading-relaxed flex-1">{t("foundingDesc")}</p>
                <a href="mailto:info@techmissionrio.org?subject=Founding%20Cohort%20Sponsorship" className="block text-center border border-blue-500/50 hover:bg-blue-500/10 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300">
                  {t("foundingCta")}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold">{t("talkTitle")}</h2>
          <p className="text-gray-300 text-sm leading-relaxed">{t("talkDesc")}</p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a href="mailto:info@techmissionrio.org?subject=Cohort%20Sponsorship" className="bg-tmr-gradient hover:shadow-lg hover:shadow-tmr-green/25 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300">
              {t("talkCta")}
            </a>
            <Link href="/contact" className="border border-gray-700 hover:bg-white/5 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300">
              {t("contactCta")}
            </Link>
          </div>
          <p className="text-xs text-gray-500 pt-4">{t("taxNote")}</p>
        </section>
      </div>
    </div>
  )
}
