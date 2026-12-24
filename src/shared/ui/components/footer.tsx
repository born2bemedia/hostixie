"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link as NavLink } from "@/i18n/navigation";

import { SocialNetworks } from "@/shared/ui/components/social-networks";
import { Divider } from "@/shared/ui/kit/divider";
import { Text } from "@/shared/ui/kit/text";

export const Footer = () => {
  const t = useTranslations("footer");

  return (
    <footer className="flex flex-col bg-[#FFF4E1]">
      <section className="container flex flex-col gap-[80px] py-[40px] pb-[60px]">
        <Divider />
        <section className="flex justify-between max-md:flex-col max-md:gap-[67px]">
          <nav className="flex gap-20 max-md:grid max-md:grid-cols-2 max-md:gap-[60px]">
            <NavColumn
              title={t("whatWeDo", { fallback: "What We Do" })}
              items={[
                {
                  label: t("webHosting", { fallback: "Web Hosting" }),
                  href: "/advertising-services",
                },
                {
                  label: t("webDevelopment", { fallback: "Web Development" }),
                  href: "/marketing-communications",
                },
              ]}
            />
            <NavColumn
              title="About"
              items={[
                {
                  label: t("companyOverview", { fallback: "Company Overview" }),
                  href: "/about-us",
                },
                {
                  label: t("careers", { fallback: "Careers" }),
                  href: "/careers",
                },
                {
                  label: t("contact", { fallback: "Contact" }),
                  href: "/contact",
                },
              ]}
            />
            <NavColumn
              title="Vision"
              items={[
                {
                  label: t("ourApproach", { fallback: "Our Approach" }),
                  href: "/our-approach",
                },
                {
                  label: t("clients", { fallback: "Clients" }),
                  href: "/clients",
                },
                { label: t("news", { fallback: "News" }), href: "/news" },
              ]}
            />
            <nav className="flex flex-col gap-2">
              <Text color="black" size="lg" weight={700}>
                {t("getInTouch", { fallback: "Get in Touch" })}
              </Text>
              <Text color="sand" weight={700} className="hover:opacity-80">
                {t("register", { fallback: "Registered address:" })} Bucharest
                District 3, <br/>Str. Mihai Bravu Nr. 255, Basement, <br/>Module S 029, 
                București, Romania
              </Text>
              <NavLink href="mailto:info@hostixie.com">
                <Text color="sand" weight={700} className="hover:opacity-80">
                  info@hostixie.com
                </Text>
              </NavLink>
            </nav>
          </nav>
          <div className="flex flex-col items-end max-md:flex-col-reverse max-md:items-center">
            <SocialNetworks />
            <Image
              className="rotate-90"
              src="/logo.webp"
              alt="logo"
              width={290}
              height={290}
              unoptimized
            />
          </div>
        </section>
        <section className="flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-10">
          <nav className="flex items-center gap-8 max-md:justify-between max-md:gap-4">
            <div className="flex gap-8 max-md:flex-col">
              <NavLink href="/terms-and-conditions">
                <Text size="xs" color="sand">
                  {t("termsAndConditions", {
                    fallback: "Terms and Conditions",
                  })}
                </Text>
              </NavLink>
              <NavLink href="/privacy-policy">
                <Text size="xs" color="sand">
                  {t("privacyPolicy", { fallback: "Privacy Policy" })}
                </Text>
              </NavLink>
            </div>
            <div className="flex gap-8 max-md:flex-col">
              <NavLink href="/cookie-policy">
                <Text size="xs" color="sand">
                  {t("cookiePolicy", { fallback: "Cookie Policy" })}
                </Text>
              </NavLink>
              <NavLink href="/refund-policy">
                <Text size="xs" color="sand">
                  {t("refundPolicy", { fallback: "Refund Policy" })}
                </Text>
              </NavLink>
            </div>
          </nav>
          <div className="flex flex-col items-end gap-1 max-md:items-start">
            <Text size="xs" color="sand">
              © {new Date().getFullYear()} Hostixa SRL.{" "}
              {t("allLegalRightsReserved", {
                fallback: "All Legal Rights Reserved",
              })}
            </Text>
            <Text size="xs" color="sand">
              {t("brandNote", {
                fallback:
                  "Hostixie is a brand of Hostixa SRL, a company registered in Romania.",
              })}
            </Text>
          </div>
        </section>
      </section>
      <section className="relative">
        <Image
          className="absolute top-0 left-0 h-[100px] w-full object-cover"
          src="/footer-b.svg"
          alt="footer-bottom-line"
          width={1440}
          height={100}
          unoptimized
        />
        <Image
          className="h-[400px] w-full object-cover"
          src="/footer.jpg"
          alt="footer"
          width={1920}
          height={1080}
          unoptimized
        />
      </section>
    </footer>
  );
};

const NavColumn = ({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) => (
  <nav className="flex flex-col gap-2">
    <Text color="black" size="lg" weight={700}>
      {title}
    </Text>
    {items.map((item) => (
      <NavLink key={item.href} href={item.href}>
        <Text color="sand" weight={700} className="hover:opacity-80">
          {item.label}
        </Text>
      </NavLink>
    ))}
  </nav>
);
