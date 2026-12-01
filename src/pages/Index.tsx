import { useState } from "react";
import { useMutation } from "convex/react";
import { convexEnabled } from "@/lib/config";
import { api } from "@/convex/_generated/api.js";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart, Star, Phone, Mail, MapPin, ChevronDown,
  ChevronDown as AccordionIcon,
  Send, Calendar, MessageSquare,
  CheckCircle, Palette, Users, Sparkles, Menu, X,
} from "lucide-react";
import GalleryLightbox from "./_components/GalleryLightbox.tsx";

// ─── CONSTANTS ─────────────────────────────────────────────────────────────────

const WHATSAPP_NUMBER = "27823118867";
const EMAIL = "info@theaevents.co.za";
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_ENQUIRY = `${WHATSAPP_BASE}?text=Hello%20Thea!%20I%27d%20like%20to%20enquire%20about%20your%20event%20planning%20services.`;

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1608009232260-9b527a5bb9bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxfHxTb3V0aCUyMEFmcmljYW4lMjB3ZWRkaW5nJTIwZWxlZ2FudCUyMGZsb3dlcnMlMjBkZWNvcmF0aW9ufGVufDB8fHx8MTc3Nzg3OTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080";

const SERVICES = [
  {
    title: "Wedding Celebrations",
    subtitle: "Your perfect day, perfectly planned",
    description:
      "From intimate garden ceremonies to grand receptions — we handle every detail. Venue sourcing, floral design, catering coordination, décor, photography liaisons, entertainment & day-of management. You relax; we orchestrate.",
    extras: ["Venue & vendor sourcing", "Floral & décor design", "Catering coordination", "Full day-of management"],
    image:
      "https://images.unsplash.com/photo-1683435844312-ac5324de7572?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw1fHxlbGVnYW50JTIwd2VkZGluZyUyMHZlbnVlJTIwdGFibGUlMjBzZXR0aW5nJTIwZmxvd2VycyUyMGNhbmRsZXN8ZW58MHx8fHwxNzc3ODc5NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Tombstone Unveilings",
    subtitle: "Honouring lives with dignity & grace",
    description:
      "A meaningful ceremony deserves thoughtful coordination. We organise dignified, spiritually sensitive unveilings — from programme design and catering to floral tributes and venue setup — so your family can grieve and celebrate in peace.",
    extras: ["Programme & order of service", "Floral tributes", "Catering & refreshments", "Tent & seating arrangement"],
    image:
      "https://images.unsplash.com/photo-1720206810963-9b0e8b5731ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw2fHx0b21ic3RvbmUlMjB1bnZlaWxpbmclMjBjZXJlbW9ueSUyMGZsb3dlcnMlMjBTb3V0aCUyMEFmcmljYXxlbnwwfHx8fDE3Nzc4Nzk3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Birthday Celebrations",
    subtitle: "Milestones worth celebrating",
    description:
      "Whether it's a sweet 16, a fabulous 21st, or a milestone 50th — we design vibrant, personalised parties that reflect your unique personality. Themes, décor, cakes, entertainment and every little detail taken care of.",
    extras: ["Custom theme & décor", "Cake & catering", "Entertainment booking", "Guest experience design"],
    image:
      "https://images.unsplash.com/photo-1755704282977-340323fa52df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw0fHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBkZWNvcmF0aW9uJTIwYmFsbG9vbnMlMjBlbGVnYW50fGVufDB8fHx8MTc3Nzg3OTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Kitchen Tea & Bridal Showers",
    subtitle: "Celebrate the bride-to-be",
    description:
      "A beautiful, intimate gathering for the woman of the hour. We create dreamy floral setups, curate menus, organise games and gifting stations — everything for a shower that feels as special as she deserves.",
    extras: ["Floral & table décor", "Personalised favours", "Games & activities", "Catering & sweet tables"],
    image:
      "https://images.unsplash.com/photo-1430025460695-1ff7b3c13074?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw1fHxraXRjaGVuJTIwdGVhJTIwYnJpZGFsJTIwc2hvd2VyJTIwZWxlZ2FudCUyMGZsb3dlcnN8ZW58MHx8fHwxNzc4MzIzNDk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Baby Showers & Gender Reveals",
    subtitle: "Welcoming new life in style",
    description:
      "Celebrate new beginnings with a thoughtfully designed baby shower or gender reveal. From pastel balloon walls to dramatic reveal moments — we create memories that last a lifetime for the whole family.",
    extras: ["Balloon & floral installations", "Gender reveal setup", "Sweet & snack tables", "Photo-worthy backdrops"],
    image:
      "https://images.unsplash.com/photo-1560128382-af550cccf1aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw3fHxiYWJ5JTIwc2hvd2VyJTIwZ2VuZGVyJTIwcmV2ZWFsJTIwcGFydHklMjBkZWNvciUyMHBhc3RlbHxlbnwwfHx8fDE3NzgzMjM0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Matric Farewells & Formals",
    subtitle: "The night you've always imagined",
    description:
      "Your matric farewell is a once-in-a-lifetime experience. We help schools and families plan spectacular, safe, and stylish formals — from venue dressing and red-carpet entrances to entertainment and keepsake photography.",
    extras: ["Venue theming & red carpet", "Entertainment & DJ", "Group photography coordination", "Safety & logistics"],
    image:
      "https://images.unsplash.com/photo-1569247539558-7d13389c0eed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxfHxtYXRyaWMlMjBmYXJld2VsbCUyMHByb20lMjBlbGVnYW50JTIwU291dGglMjBBZnJpY2F8ZW58MHx8fHwxNzc4MzIzNDk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Corporate Events & Galas",
    subtitle: "Impress clients, inspire teams",
    description:
      "Year-end functions, awards galas, product launches, exhibitions or team-building events — we elevate your brand through immaculate event production. Professional, seamless and always on-brand.",
    extras: ["Branded décor & signage", "Gala dinner setup", "Corporate gifting", "Exhibition & product launches"],
    image:
      "https://images.unsplash.com/photo-1768508950719-4d76978fdf44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMGdhbGElMjBkaW5uZXIlMjBlbGVnYW50fGVufDB8fHx8MTc3ODMyMzQ5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const GALLERY = [
  { url: "https://images.unsplash.com/photo-1608009140243-081d0afe4b0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw0fHxTb3V0aCUyMEFmcmljYW4lMjB3ZWRkaW5nJTIwZWxlZ2FudCUyMGZsb3dlcnMlMjBkZWNvcmF0aW9ufGVufDB8fHx8MTc3Nzg3OTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080", label: "Wedding Ceremony", category: "Wedding" },
  { url: "https://images.unsplash.com/photo-1627933972145-434aa4d07616?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwzfHxTb3V0aCUyMEFmcmljYW4lMjB3ZWRkaW5nJTIwZWxlZ2FudCUyMGZsb3dlcnMlMjBkZWNvcmF0aW9ufGVufDB8fHx8MTc3Nzg3OTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080", label: "Floral Decor", category: "Decor" },
  { url: "https://images.unsplash.com/photo-1604668915840-580c30026e5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw5fHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjBkZWNvcmF0aW9uJTIwYmFsbG9vbnMlMjBlbGVnYW50fGVufDB8fHx8MTc3Nzg3OTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080", label: "Birthday Party", category: "Birthday" },
  { url: "https://images.unsplash.com/photo-1627933971851-91c6f13e43d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxMHx8U291dGglMjBBZnJpY2FuJTIwd2VkZGluZyUyMGVsZWdhbnQlMjBmbG93ZXJzJTIwZGVjb3JhdGlvbnxlbnwwfHx8fDE3Nzc4Nzk3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Flower Arrangements", category: "Decor" },
  { url: "https://images.unsplash.com/photo-1683435844368-81a8d4c42b3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw4fHxlbGVnYW50JTIwd2VkZGluZyUyMHZlbnVlJTIwdGFibGUlMjBzZXR0aW5nJTIwZmxvd2VycyUyMGNhbmRsZXN8ZW58MHx8fHwxNzc3ODc5NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080", label: "Reception Setup", category: "Wedding" },
  { url: "https://images.unsplash.com/photo-1620464225966-8482645f2db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw5fHxTb3V0aCUyMEFmcmljYW4lMjB3ZWRkaW5nJTIwZWxlZ2FudCUyMGZsb3dlcnMlMjBkZWNvcmF0aW9ufGVufDB8fHx8MTc3Nzg3OTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080", label: "Traditional Wedding", category: "Wedding" },
  { url: "https://images.unsplash.com/photo-1768508950719-4d76978fdf44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBldmVudCUyMGdhbGElMjBkaW5uZXIlMjBlbGVnYW50fGVufDB8fHx8MTc3ODMyMzQ5N3ww&ixlib=rb-4.1.0&q=80&w=1080", label: "Gala Dinner", category: "Corporate" },
  { url: "https://images.unsplash.com/photo-1430025460695-1ff7b3c13074?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw1fHxraXRjaGVuJTIwdGVhJTIwYnJpZGFsJTIwc2hvd2VyJTIwZWxlZ2FudCUyMGZsb3dlcnN8ZW58MHx8fHwxNzc4MzIzNDk0fDA&ixlib=rb-4.1.0&q=80&w=1080", label: "Bridal Shower", category: "Showers" },
  { url: "https://images.unsplash.com/photo-1560128382-af550cccf1aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw3fHxiYWJ5JTIwc2hvd2VyJTIwZ2VuZGVyJTIwcmV2ZWFsJTIwcGFydHklMjBkZWNvciUyMHBhc3RlbHxlbnwwfHx8fDE3NzgzMjM0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Baby Shower", category: "Showers" },
  { url: "https://images.unsplash.com/photo-1683435844312-ac5324de7572?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw1fHxlbGVnYW50JTIwd2VkZGluZyUyMHZlbnVlJTIwdGFibGUlMjBzZXR0aW5nJTIwZmxvd2VycyUyMGNhbmRsZXN8ZW58MHx8fHwxNzc3ODc5NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080", label: "Table Setting", category: "Decor" },
  { url: "https://images.unsplash.com/photo-1569247539558-7d13389c0eed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxfHxtYXRyaWMlMjBmYXJld2VsbCUyMHByb20lMjBlbGVnYW50JTIwU291dGglMjBBZnJpY2F8ZW58MHx8fHwxNzc4MzIzNDk1fDA&ixlib=rb-4.1.0&q=80&w=1080", label: "Matric Farewell", category: "Formals" },
  { url: "https://images.unsplash.com/photo-1608009232260-9b527a5bb9bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxfHxTb3V0aCUyMEFmcmljYW4lMjB3ZWRkaW5nJTIwZWxlZ2FudCUyMGZsb3dlcnMlMjBkZWNvcmF0aW9ufGVufDB8fHx8MTc3Nzg3OTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080", label: "Elegant Entrance", category: "Wedding" },
  { url: "https://images.unsplash.com/photo-1614626446886-c119885157b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw3fHxTb3V0aCUyMEFmcmljYW4lMjB3ZWRkaW5nJTIwZGVjb3IlMjBlbGVnYW50fGVufDB8fHx8MTc3ODMyOTQzNnww&ixlib=rb-4.1.0&q=80&w=1080", label: "First Dance", category: "Wedding" },
  { url: "https://images.unsplash.com/photo-1754996615146-285cfbd9259e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2VyZW1vbnklMjBmbG93ZXJzJTIwY2FuZGxlc3xlbnwwfHx8fDE3NzgzMjk0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Candlelit Table", category: "Decor" },
  { url: "https://images.unsplash.com/photo-1767986012148-ea4f3d0bd97c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwyfHx3ZWRkaW5nJTIwY2VyZW1vbnklMjBmbG93ZXJzJTIwY2FuZGxlc3xlbnwwfHx8fDE3NzgzMjk0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Ceremony Setup", category: "Wedding" },
  { url: "https://images.unsplash.com/photo-1762621175799-5fc1e336e84a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwzfHx3ZWRkaW5nJTIwY2VyZW1vbnklMjBmbG93ZXJzJTIwY2FuZGxlc3xlbnwwfHx8fDE3NzgzMjk0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Floral Pillars", category: "Decor" },
  { url: "https://images.unsplash.com/photo-1770391691214-ce36ef11bbc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw0fHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjB0YWJsZSUyMHNldHVwJTIwZWxlZ2FudHxlbnwwfHx8fDE3NzgzMjk0Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Gold Table Accents", category: "Birthday" },
  { url: "https://images.unsplash.com/photo-1774660811700-e769cd867910?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwzfHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb24lMjB0YWJsZSUyMHNldHVwJTIwZWxlZ2FudHxlbnwwfHx8fDE3NzgzMjk0Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Elegant Table Setting", category: "Decor" },
  { url: "https://images.unsplash.com/photo-1769230385341-4256f318a013?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw0fHx3ZWRkaW5nJTIwY2VyZW1vbnklMjBmbG93ZXJzJTIwY2FuZGxlc3xlbnwwfHx8fDE3NzgzMjk0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080", label: "Floral Walkway", category: "Wedding" },
  { url: "https://images.unsplash.com/photo-1648329933601-01d1875f0b7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxfHxTb3V0aCUyMEFmcmljYW4lMjB3ZWRkaW5nJTIwY291cGxlJTIwcG9ydHJhaXQlMjBlbGVnYW50fGVufDB8fHx8MTc3ODMzNTkxOXww&ixlib=rb-4.1.0&q=80&w=1080", label: "Wedding Portrait", category: "Wedding" },
];

const GALLERY_CATEGORIES = ["All", "Wedding", "Birthday", "Decor", "Showers", "Corporate", "Formals"];

const TESTIMONIALS = [
  { name: "Johan Botha", event: "Wife's 60th Birthday", text: "I would like to thank Thea for the excellent service and guidance she provided while helping with my wife's 60th birthday bash. I highly recommend her.", stars: 5 },
  { name: "Angela Strydom", event: "Son's 2nd Birthday Party", text: "Thank you so much for your help with my son's 2-year-old birthday party. From the very beginning through to the day of the party, everything was nothing short of outstanding. She organized the party at the school as well as an additional afternoon party for friends who could not attend the main celebration. Nothing was ever too much trouble.", stars: 5 },
  { name: "Michelle Engelbrecht", event: "Daughter's Wedding", text: "Thank you from the bottom of our hearts for your incredible patience, care, and guidance throughout the planning of our daughter's wedding. From the very start, you truly listened, worked comfortably within our budget, and made us feel as though we were your only clients. Your dedication, warmth, and willingness to go the extra mile in every detail did not go unnoticed. Job exceptionally well done — we can wholeheartedly recommend you.", stars: 5 },
  { name: "Ennet Ipaleng Family", event: "Funeral & Tombstone Unveiling", text: "Thank you, Thea, for your gentle support, kindness, and guidance during the arrangements for my mother's funeral, the time of mourning that followed, and later the tombstone unveiling. Your compassion, warmth, and sincere sympathy brought great comfort to me and my siblings during a very difficult period. Your support will always hold a special place in our hearts, and we will remember it with deep gratitude.", stars: 5 },
];

const PROCESS_STEPS = [
  { icon: <MessageSquare className="w-6 h-6" />, title: "Initial Consultation", desc: "We start with a warm conversation — in person, over the phone, or on WhatsApp. You share your vision, budget, and date. We listen carefully and begin to understand what makes your event uniquely yours." },
  { icon: <Palette className="w-6 h-6" />, title: "Vision & Design", desc: "We develop a personalised concept board — colours, themes, floral styles, décor inspirations. Every element is curated to reflect your personality and the emotion you want your guests to feel." },
  { icon: <Users className="w-6 h-6" />, title: "Vendor Coordination", desc: "We tap into our trusted network of florists, caterers, photographers, DJs, and venues across South Africa. Every supplier is vetted for quality and reliability, so you never have to worry." },
  { icon: <CheckCircle className="w-6 h-6" />, title: "Day-of Perfection", desc: "On the big day, we arrive early and stay until the last candle is packed away. You are present for every magical moment — we handle every logistical detail behind the scenes." },
  { icon: <Sparkles className="w-6 h-6" />, title: "Memories Forever", desc: "The event ends — the memories don't. We follow up to ensure everything exceeded your expectations and love hearing how your guests are still talking about it weeks later." },
];

const FAQ_CATEGORIES = ["All", "Booking", "Services", "Logistics", "Pricing"] as const;
type FaqCategory = typeof FAQ_CATEGORIES[number];

const FAQS: { q: string; a: string; category: FaqCategory }[] = [
  { q: "How far in advance should I book?", a: "For weddings, we recommend booking at least 6–12 months in advance. For smaller events like birthdays or baby showers, 4–8 weeks is usually sufficient. The earlier you book, the more venue and supplier options we have available for you.", category: "Booking" },
  { q: "Do you travel outside Johannesburg?", a: "Absolutely! We are based in Johannesburg but regularly plan events across South Africa — Pretoria, Cape Town, Durban, and beyond. Travel costs may apply for events outside Gauteng.", category: "Logistics" },
  { q: "What is included in a full planning package?", a: "Full planning includes: initial consultation, concept & mood board, complete vendor sourcing and management, timeline creation, day-of coordination, and post-event follow-up. We handle everything from start to finish.", category: "Services" },
  { q: "Can I choose only specific services?", a: "Yes! We offer partial planning and day-of coordination packages for those who prefer to handle some details themselves but want professional support for the most important aspects.", category: "Services" },
  { q: "Do you provide décor items or only coordinate?", a: "We offer both. We have a selection of décor items available for hire, and we also work with trusted décor suppliers and florists to source exactly what your vision requires.", category: "Services" },
  { q: "How does payment work?", a: "A booking deposit secures your date. The balance is paid in agreed installments leading up to your event. We'll discuss all payment details during your consultation.", category: "Pricing" },
  { q: "What areas do you serve?", a: "We primarily serve Johannesburg, Pretoria, Ekurhuleni, and surrounding Gauteng areas. We can travel nationally for larger events — just ask!", category: "Logistics" },
  { q: "Can you help with tombstone unveiling ceremonies?", a: "Yes — tombstone unveilings are one of our core services. We understand the cultural sensitivity required and handle every aspect with dignity: programme design, catering, tent & seating arrangement, and floral tributes.", category: "Services" },
  { q: "What if I have a limited budget?", a: "We work with a wide range of budgets. Our Essentials package starts from R3 500, and we're always happy to help you maximise every rand. Contact us and we'll find a solution that works for you — no event is too small.", category: "Pricing" },
  { q: "Do you work with specific caterers or vendors?", a: "We have a trusted network of vetted caterers, florists, photographers, DJs, and venues built over 10+ years. We can work with your preferred suppliers too, or recommend the very best in our network.", category: "Logistics" },
  { q: "How does the initial consultation work?", a: "We start with a warm, no-obligation conversation — in person in Johannesburg, over the phone, or via WhatsApp. We'll talk through your vision, budget, guest count, and event date. There's no pressure and no fee for this first chat.", category: "Booking" },
  { q: "Will Thea personally be at my event?", a: "Yes! Thea is personally involved in every event from planning to execution. For larger events, she is supported by her carefully trained team of coordinators — but you'll always have direct access to Thea throughout the process.", category: "Services" },
  { q: "How are vendors and suppliers paid?", a: "Vendors are paid directly by you (the client) according to their individual payment terms. As your event planner, we coordinate and manage all vendor relationships, ensure their invoices are correct, and keep you informed of all payment deadlines — so you're never caught off guard. We do not hold or process vendor payments on your behalf.", category: "Pricing" },
];

// ─── EVENT TYPE OPTIONS ─────────────────────────────────────────────────────────
const EVENT_TYPES = [
  "Wedding", "Tombstone Unveiling", "Birthday Party", "Kitchen Tea / Bridal Shower",
  "Baby Shower / Gender Reveal", "Matric Farewell / Formal", "Corporate Event / Gala", "Other",
];

// ─── QUOTE FORM STATE ───────────────────────────────────────────────────────────
type QuoteForm = {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  budget: string;
  message: string;
};

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────────
export default function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [showAllGallery, setShowAllGallery] = useState(false);
  const GALLERY_INITIAL_COUNT = 8;
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [faqCategory, setFaqCategory] = useState<FaqCategory>("All");
  // convexEnabled is fixed at build time, so this hook call is stable across renders.
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const submitQuote = convexEnabled ? useMutation(api.quotes.submit) : null;
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState<QuoteForm>({
    name: "", phone: "", email: "", eventType: "", eventDate: "", guestCount: "", budget: "", message: "",
  });

  const filteredGallery = galleryFilter === "All"
    ? GALLERY
    : GALLERY.filter((g) => g.category === galleryFilter);

  const visibleGallery = showAllGallery ? filteredGallery : filteredGallery.slice(0, GALLERY_INITIAL_COUNT);

  const openLightbox = (globalIndex: number) => setLightboxIndex(globalIndex);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((i) => (i === null ? 0 : (i - 1 + filteredGallery.length) % filteredGallery.length));
  const nextImage = () => setLightboxIndex((i) => (i === null ? 0 : (i + 1) % filteredGallery.length));

  const handleQuoteChange = (field: keyof QuoteForm, value: string) => {
    setQuoteForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello Thea! I'd like to request a quotation.\n\n` +
      `Name: ${quoteForm.name}\n` +
      `Phone: ${quoteForm.phone}\n` +
      `Email: ${quoteForm.email}\n` +
      `Event Type: ${quoteForm.eventType}\n` +
      `Event Date: ${quoteForm.eventDate}\n` +
      `Guest Count: ${quoteForm.guestCount}\n` +
      `Budget: ${quoteForm.budget}\n` +
      `Additional Info: ${quoteForm.message}`
    );
    // Open WhatsApp straight away, inside the click, so phones don't block it as a pop-up.
    window.open(`${WHATSAPP_BASE}?text=${msg}`, "_blank");
    // Also save to the database when one is configured — never blocks the WhatsApp step.
    if (submitQuote) {
      submitQuote({
        name: quoteForm.name,
        phone: quoteForm.phone,
        email: quoteForm.email || undefined,
        eventType: quoteForm.eventType,
        eventDate: quoteForm.eventDate || undefined,
        guestCount: quoteForm.guestCount || undefined,
        budget: quoteForm.budget || undefined,
        message: quoteForm.message || undefined,
      }).catch(() => {});
    }
    setQuoteSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" style={{ fontFamily: "'Cormorant Garamond', serif" }}>

      {/* ── NAVIGATION ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileMenuOpen((v) => !v)} className="md:hidden text-foreground cursor-pointer" aria-label="Toggle menu">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <a href="#" onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); window.location.hash = ""; }} className="flex flex-col leading-none cursor-pointer">
              <span className="text-2xl font-light tracking-widest text-primary italic">Events</span>
              <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground" style={{ fontFamily: "'Lato', sans-serif" }}>by Thea</span>
            </a>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif", fontSize: "11px" }}>
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Services</a>
            <a href="#gallery" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Gallery</a>
            <a href="#traditional-attire" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Attire</a>
            <a href="#process" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Process</a>
            <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">FAQ</a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Contact</a>
            <a href="#quote" className="bg-primary text-primary-foreground px-4 py-2 text-xs tracking-widest uppercase hover:opacity-90 transition-opacity cursor-pointer">Get a Quote</a>
          </div>
          <a href={WHATSAPP_ENQUIRY} target="_blank" rel="noopener noreferrer" className="md:hidden bg-[#25D366] text-white px-4 py-2 text-xs tracking-widest uppercase hover:bg-[#1da851] transition-colors cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
            WhatsApp
          </a>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-border bg-background"
            >
              <div className="flex flex-col px-6 py-4 gap-4" style={{ fontFamily: "'Lato', sans-serif" }}>
                {[
                  { label: "About", href: "#about" },
                  { label: "Services", href: "#services" },
                  { label: "Gallery", href: "#gallery" },
                  { label: "Traditional Attire", href: "#traditional-attire" },
                  { label: "Process", href: "#process" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Contact", href: "#contact" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#quote"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-primary text-primary-foreground px-4 py-3 text-xs tracking-widest uppercase text-center hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Get a Quote
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="Wedding celebration" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-transparent to-foreground/50" />
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: "easeOut" }} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.3 }} className="text-white/80 text-xs uppercase mb-6 tracking-[0.4em]" style={{ fontFamily: "'Lato', sans-serif" }}>
            South Africa's Premier Event Planner
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5 }} className="text-white text-6xl md:text-8xl font-light italic mb-4 leading-none">
            Events
          </motion.h1>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.7 }} className="text-white/90 text-3xl md:text-5xl font-light tracking-[0.2em] uppercase mb-8" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
            by Thea
          </motion.h2>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 1 }} className="w-24 h-[1px] bg-white/60 mx-auto mb-8" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }} className="text-white/80 text-xl md:text-2xl font-light italic mb-12 text-balance">
            Weddings · Tombstone Unveilings · Birthday Celebrations · and More
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#quote" className="bg-primary text-primary-foreground px-10 py-4 text-sm tracking-widest uppercase hover:opacity-90 transition-all cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
              Request a Quote
            </a>
            <a href={WHATSAPP_ENQUIRY} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-10 py-4 text-sm tracking-widest uppercase hover:bg-[#1da851] transition-all cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
              Chat on WhatsApp
            </a>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60">
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </motion.div>
      </section>

      {/* ── INTRO BANNER ── */}
      <section className="bg-primary text-primary-foreground py-6 px-6">
        <p className="text-center tracking-[0.3em] uppercase italic" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px" }}>
          "Creating unforgettable moments for life's most precious occasions"
        </p>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative overflow-hidden">
                <img
                  src="/images/thea-portrait.jpg" onError={(e) => { e.currentTarget.style.display = "none"; }}
                  alt="Thea — Event Planner"
                  className="w-full object-cover"
                  style={{ maxHeight: "650px", objectPosition: "top" }}
                />
                <div className="absolute -bottom-4 -right-4 w-full h-full border border-primary pointer-events-none" style={{ zIndex: -1 }} />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="absolute -bottom-6 left-6 bg-primary text-primary-foreground px-8 py-5 shadow-lg"
              >
                <p className="text-3xl font-light italic">5+</p>
                <p className="text-xs tracking-[0.3em] uppercase mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>Years of Experience</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
              className="pt-8 lg:pt-0"
            >
              <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>The Woman Behind The Magic</p>
              <h2 className="text-5xl md:text-6xl font-light italic text-foreground mb-4">Meet Thea</h2>
              <div className="w-16 h-[1px] bg-primary mb-8" />

              <div className="space-y-5 text-muted-foreground leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300, fontSize: "15px" }}>
                <p>
                  Hello, I'm <span className="text-foreground font-normal italic">Thea</span> — a passionate event planner based in Johannesburg with over 5 years of experience turning life's most significant moments into memories that last forever.
                </p>
                <p>
                  My journey began with a single vision: that every person, regardless of budget or background, deserves an event that feels extraordinary. From intimate backyard unveilings to elegant wedding receptions, I approach every occasion with the same heart, dedication, and meticulous attention to detail.
                </p>
                <p>
                  I believe that behind every event is a deeply personal story — a family, a love, a milestone worth honouring. My role is not just to organise; it is to <span className="text-foreground italic">listen, understand, and bring your unique vision to life</span> with grace and artistry.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-border">
                {[
                  { number: "10+", label: "Events Planned" },
                  { number: "100%", label: "Client Satisfaction" },
                  { number: "3", label: "Provinces Served" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl font-light italic text-primary">{stat.number}</p>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a href={WHATSAPP_ENQUIRY} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#1da851] transition-all cursor-pointer text-center" style={{ fontFamily: "'Lato', sans-serif" }}>
                  Chat with Thea
                </a>
                <a href="#quote" className="border border-primary text-primary px-8 py-4 text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer text-center" style={{ fontFamily: "'Lato', sans-serif" }}>
                  Request a Quote
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>What We Offer</p>
            <h2 className="text-5xl md:text-6xl font-light italic text-foreground mb-4">Our Services</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div key={service.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.1 }} className="group overflow-hidden border border-border">
                <div className="relative h-56 overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                </div>
                <div className="bg-card p-6">
                  <h3 className="text-2xl font-light italic text-foreground mb-1">{service.title}</h3>
                  <p className="text-xs tracking-widest uppercase text-primary mb-3" style={{ fontFamily: "'Lato', sans-serif" }}>{service.subtitle}</p>
                  <p className="text-muted-foreground leading-relaxed text-sm mb-4" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>{service.description}</p>
                  <ul className="space-y-1 mb-4">
                    {service.extras.map((e) => (
                      <li key={e} className="flex items-center gap-2 text-xs text-muted-foreground" style={{ fontFamily: "'Lato', sans-serif" }}>
                        <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                        {e}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-4">
                    <a href={WHATSAPP_ENQUIRY} target="_blank" rel="noopener noreferrer" className="inline-block text-xs tracking-widest uppercase text-primary border-b border-primary pb-[1px] hover:text-foreground hover:border-foreground transition-colors cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                      WhatsApp
                    </a>
                    <span className="text-border text-xs">|</span>
                    <a href={`mailto:${EMAIL}?subject=Enquiry: ${service.title}`} className="inline-block text-xs tracking-widest uppercase text-primary border-b border-primary pb-[1px] hover:text-foreground hover:border-foreground transition-colors cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                      Email
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-24 px-6 bg-secondary/40">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-12">
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>Our Work</p>
            <h2 className="text-5xl md:text-6xl font-light italic text-foreground mb-4">Gallery</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto mb-8" />
            {/* Filter tabs */}
            <div className="flex flex-wrap justify-center gap-2">
              {GALLERY_CATEGORIES.map((cat) => (
                <button key={cat} onClick={() => { setGalleryFilter(cat); setShowAllGallery(false); }} className={`px-4 py-2 text-xs tracking-widest uppercase transition-all cursor-pointer ${galleryFilter === cat ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-primary hover:text-foreground"}`} style={{ fontFamily: "'Lato', sans-serif" }}>
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {visibleGallery.map((img, i) => (
              <motion.div key={`${img.url}-${i}`} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: i * 0.05 }} onClick={() => openLightbox(i)} className="relative group overflow-hidden aspect-square cursor-pointer">
                <img src={img.url} alt={img.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-all duration-300 flex flex-col items-center justify-center gap-2">
                  <span className="text-white text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-2" style={{ fontFamily: "'Lato', sans-serif" }}>{img.label}</span>
                  <span className="text-white/70 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ fontFamily: "'Lato', sans-serif" }}>Click to expand</span>
                </div>
              </motion.div>
            ))}
          </div>
          {filteredGallery.length > GALLERY_INITIAL_COUNT && (
            <div className="text-center mt-10">
              <button
                onClick={() => setShowAllGallery((v) => !v)}
                className="border border-primary text-primary px-10 py-3 text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                {showAllGallery ? `Show Less` : `View All ${filteredGallery.length} Photos`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── LIGHTBOX ── */}
      <GalleryLightbox
        images={filteredGallery}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />

      {/* ── PROCESS ── */}
      <section id="process" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>How It Works</p>
            <h2 className="text-5xl md:text-6xl font-light italic text-foreground mb-4">The Journey</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
              From the first conversation to the final petal — every step is handled with care, creativity, and an unwavering attention to detail.
            </p>
          </motion.div>

          {/* Desktop: horizontal timeline */}
          <div className="hidden md:block">
            {/* Connector line */}
            <div className="relative mb-0">
              <div className="absolute top-8 left-[10%] right-[10%] h-[1px] bg-border" />
              <div className="grid grid-cols-5 gap-4">
                {PROCESS_STEPS.map((step, i) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.12 }}
                    className="flex flex-col items-center text-center"
                  >
                    {/* Step number + icon */}
                    <div className="relative z-10 w-16 h-16 border border-primary flex items-center justify-center text-primary bg-background mb-5">
                      {step.icon}
                    </div>
                    <span className="text-xs tracking-widest uppercase text-primary mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>Step {i + 1}</span>
                    <h3 className="text-xl font-light italic text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="md:hidden relative">
            <div className="absolute left-8 top-8 bottom-8 w-[1px] bg-border" />
            <div className="space-y-10">
              {PROCESS_STEPS.map((step, i) => (
                <motion.div key={step.title} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-16 h-16 border border-primary flex items-center justify-center text-primary bg-background z-10">
                    {step.icon}
                  </div>
                  <div className="pt-2">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs tracking-widest uppercase text-primary" style={{ fontFamily: "'Lato', sans-serif" }}>Step {i + 1}</span>
                    </div>
                    <h3 className="text-2xl font-light italic text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Process CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground text-sm mb-6 italic" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
              Ready to begin your journey? The first step is simply saying hello.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#quote" className="bg-primary text-primary-foreground px-10 py-4 text-xs tracking-widest uppercase hover:opacity-90 transition-all cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                Start with a Quote
              </a>
              <a href={WHATSAPP_ENQUIRY} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-10 py-4 text-xs tracking-widest uppercase hover:bg-[#1da851] transition-all cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="py-24 px-6 bg-secondary/40">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>Kind Words</p>
            <h2 className="text-5xl md:text-6xl font-light italic text-foreground mb-4">Testimonials</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.12 }} className="bg-card border border-border p-8">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star key={si} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-foreground italic text-lg leading-relaxed mb-6">{`"${t.text}"`}</p>
                <div className="border-t border-border pt-4">
                  <p className="font-medium text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>{t.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE REQUEST FORM ── */}
      <section id="quote" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-12">
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>Let's Start Planning</p>
            <h2 className="text-5xl md:text-6xl font-light italic text-foreground mb-4">Request a Quotation</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto mb-6" />
            <p className="text-muted-foreground leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
              Fill in the details below and we'll respond via WhatsApp within 24 hours with a personalised quote.
            </p>
          </motion.div>

          {quoteSubmitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center bg-card border border-border p-12">
              <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-3xl font-light italic mb-3">Thank You!</h3>
              <p className="text-muted-foreground mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>Your quotation request has been sent via WhatsApp. Thea will be in touch shortly!</p>
              <button onClick={() => setQuoteSubmitted(false)} className="text-xs tracking-widest uppercase text-primary border-b border-primary cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                Submit Another Request
              </button>
            </motion.div>
          ) : (
            <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} onSubmit={handleQuoteSubmit} className="bg-card border border-border p-8 md:p-12 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>Full Name *</label>
                  <input required value={quoteForm.name} onChange={(e) => handleQuoteChange("name", e.target.value)} placeholder="Your name" className="w-full border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" style={{ fontFamily: "'Lato', sans-serif" }} />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>Phone Number *</label>
                  <input required value={quoteForm.phone} onChange={(e) => handleQuoteChange("phone", e.target.value)} placeholder="+27 000 000 0000" className="w-full border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" style={{ fontFamily: "'Lato', sans-serif" }} />
                </div>
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>Email Address</label>
                <input type="email" value={quoteForm.email} onChange={(e) => handleQuoteChange("email", e.target.value)} placeholder="your@email.com" className="w-full border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" style={{ fontFamily: "'Lato', sans-serif" }} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>Event Type *</label>
                  <select required value={quoteForm.eventType} onChange={(e) => handleQuoteChange("eventType", e.target.value)} className="w-full border border-border bg-background px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                    <option value="">Select event type</option>
                    {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>Event Date</label>
                  <input type="date" value={quoteForm.eventDate} onChange={(e) => handleQuoteChange("eventDate", e.target.value)} className="w-full border border-border bg-background px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors" style={{ fontFamily: "'Lato', sans-serif" }} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>Estimated Guest Count</label>
                  <input value={quoteForm.guestCount} onChange={(e) => handleQuoteChange("guestCount", e.target.value)} placeholder="e.g. 50–100 guests" className="w-full border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" style={{ fontFamily: "'Lato', sans-serif" }} />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>Budget Range</label>
                  <select value={quoteForm.budget} onChange={(e) => handleQuoteChange("budget", e.target.value)} className="w-full border border-border bg-background px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                    <option value="">Select budget range</option>
                    <option>Under R5,000</option>
                    <option>R5,000 – R15,000</option>
                    <option>R15,000 – R30,000</option>
                    <option>R30,000 – R60,000</option>
                    <option>R60,000+</option>
                    <option>Discuss with Thea</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'Lato', sans-serif" }}>Tell Us About Your Vision</label>
                <textarea value={quoteForm.message} onChange={(e) => handleQuoteChange("message", e.target.value)} rows={4} placeholder="Describe your dream event — themes, colours, must-haves, special requests..." className="w-full border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none" style={{ fontFamily: "'Lato', sans-serif" }} />
              </div>
              <button type="submit" className="w-full bg-primary text-primary-foreground py-4 text-sm tracking-widest uppercase hover:opacity-90 transition-opacity cursor-pointer flex items-center justify-center gap-2" style={{ fontFamily: "'Lato', sans-serif" }}>
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </button>
              <p className="text-center text-xs text-muted-foreground" style={{ fontFamily: "'Lato', sans-serif" }}>
                Your details will be sent directly to Thea via WhatsApp. We respond within 24 hours.
              </p>
            </motion.form>
          )}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 px-6 bg-secondary/40">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-10">
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>Questions & Answers</p>
            <h2 className="text-5xl md:text-6xl font-light italic text-foreground mb-4">FAQ</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto mb-8" />
            {/* Category filter */}
            <div className="flex flex-wrap justify-center gap-2">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setFaqCategory(cat); setOpenFaq(null); }}
                  className={`px-4 py-2 text-xs tracking-widest uppercase transition-all cursor-pointer ${faqCategory === cat ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-primary hover:text-foreground"}`}
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
          <div className="space-y-3">
            {FAQS.filter((f) => faqCategory === "All" || f.category === faqCategory).map((faq, i) => (
              <motion.div key={`${faqCategory}-${i}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="border border-border bg-card overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer hover:bg-secondary/30 transition-colors">
                  <span className="text-lg font-light italic text-foreground pr-4">{faq.q}</span>
                  <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0 text-primary">
                    <AccordionIcon className="w-5 h-5" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                      <p className="px-6 pb-6 text-muted-foreground leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Still have a question? CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-12 bg-card border border-border px-8 py-8 text-center"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3" style={{ fontFamily: "'Lato', sans-serif" }}>Still Have Questions?</p>
            <h4 className="text-2xl font-light italic text-foreground mb-3">Ask Thea Directly</h4>
            <p className="text-muted-foreground text-sm mb-6" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
              Can't find what you're looking for? Send Thea a message on WhatsApp — she typically replies within a few hours.
            </p>
            <a
              href={`${WHATSAPP_BASE}?text=Hello%20Thea!%20I%20have%20a%20question%20about%20your%20event%20planning%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#1da851] transition-all cursor-pointer"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Ask on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── TRADITIONAL ATTIRE ── */}
      <section id="traditional-attire" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>Custom Made For You</p>
            <h2 className="text-5xl md:text-6xl font-light italic text-foreground mb-4">Traditional Attire</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
              Complete your look with custom-made traditional outfits for couples, families, and bridal parties. Fittings available in Roodepoort.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="overflow-hidden border border-border"
            >
              <img
                src="/images/traditional-attire.jpg" onError={(e) => { e.currentTarget.style.display = "none"; }}
                alt="Traditional attire — His and Hers matching set"
                className="w-full object-cover"
                style={{ maxHeight: "600px" }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <h3 className="text-3xl font-light italic text-foreground mb-4">Made-to-Order Traditional Wear</h3>
              <div className="w-12 h-[1px] bg-primary mb-6" />

              <div className="space-y-4 text-muted-foreground leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                <p>Whether you need matching his-and-hers outfits for a wedding, a stunning makoti dress, or elegant family attire for a traditional ceremony — we create custom pieces tailored to your style and body.</p>
                <p>Each piece is handcrafted using quality African print fabrics, with options for beading, embroidery, and custom embellishments.</p>
              </div>

              <div className="mt-8 space-y-3">
                {[
                  "Fittings in Roodepoort, Johannesburg",
                  "Pricing depends on garment style & fabric choice",
                  "Payment terms discussed after enquiry",
                  "Couples, bridal parties & family sets available",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>{item}</p>
                  </div>
                ))}
              </div>

              <a
                href={`${WHATSAPP_BASE}?text=${encodeURIComponent("Hello Thea! I'd like to enquire about ordering traditional attire. Please share more details on styles, pricing, and fitting appointments in Roodepoort.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-4 text-xs tracking-widest uppercase hover:bg-[#1da851] transition-all cursor-pointer"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Make an Enquiry
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1667998709520-13cf5012e6c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHwxMHx8ZWxlZ2FudCUyMHdlZGRpbmclMjB2ZW51ZSUyMHRhYmxlJTIwc2V0dGluZyUyMGZsb3dlcnMlMjBjYW5kbGVzfGVufDB8fHx8MTc3Nzg3OTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080" alt="Elegant setting" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative z-10 text-center max-w-2xl mx-auto">
          <Heart className="w-8 h-8 text-primary-foreground/60 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-light italic text-primary-foreground mb-4">Ready to Start Planning?</h2>
          <p className="text-primary-foreground/80 mb-8 text-lg font-light" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
            Contact Thea today for a free consultation. Let's bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#quote" className="inline-block bg-background text-foreground px-10 py-4 text-sm tracking-widest uppercase hover:bg-background/90 transition-all cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
              Request a Quote
            </a>
            <a href={WHATSAPP_ENQUIRY} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#25D366] text-white px-10 py-4 text-sm tracking-widest uppercase hover:bg-[#1da851] transition-all cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 px-6 bg-secondary/40">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>Get In Touch</p>
            <h2 className="text-5xl md:text-6xl font-light italic text-foreground mb-4">Contact Us</h2>
            <div className="w-16 h-[1px] bg-primary mx-auto" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { icon: <Phone className="w-6 h-6" />, label: "WhatsApp / Call", value: "+27 82 311 8867", href: WHATSAPP_ENQUIRY },
              { icon: <Mail className="w-6 h-6" />, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
              { icon: <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>, label: "Instagram", value: "@eventsbytheaig", href: "https://www.instagram.com/eventsbytheaig" },
              { icon: <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>, label: "Facebook", value: "Events by Thea", href: "https://web.facebook.com/people/EventsbyThea/61590421477475/" },
            ].map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} className="flex flex-col items-center gap-4 bg-card border border-border p-8">
                <div className="text-primary">{item.icon}</div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground" style={{ fontFamily: "'Lato', sans-serif" }}>{item.label}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors cursor-pointer text-base italic text-center">
                  {item.value}
                </a>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.4 }} className="mt-8 bg-card border border-border p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-muted-foreground">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
              <span style={{ fontFamily: "'Lato', sans-serif" }}>Based in Johannesburg · Serving all of South Africa</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Calendar className="w-5 h-5 text-primary flex-shrink-0" />
              <span style={{ fontFamily: "'Lato', sans-serif" }}>Available 7 days a week · Flexible consultations</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-foreground text-background py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            <div className="flex flex-col items-center md:items-start">
              <span className="text-3xl font-light italic">Events by Thea</span>
              <span className="text-xs tracking-widest uppercase text-background/60 mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>
                Weddings · Unveilings · Birthdays · and More
              </span>
            </div>
            <div className="flex gap-6">
              <a href="https://www.instagram.com/eventsbytheaig" target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background transition-colors cursor-pointer">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://web.facebook.com/people/EventsbyThea/61590421477475/" target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background transition-colors cursor-pointer">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href={WHATSAPP_ENQUIRY} target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background transition-colors cursor-pointer">
                <Phone className="w-5 h-5" />
              </a>
              <a href={`mailto:${EMAIL}`} className="text-background/60 hover:text-background transition-colors cursor-pointer">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/50 text-xs" style={{ fontFamily: "'Lato', sans-serif" }}>
              &copy; {new Date().getFullYear()} Events by Thea. South Africa. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-background/40" style={{ fontFamily: "'Lato', sans-serif" }}>
              <a href={`mailto:${EMAIL}`} className="hover:text-background/70 transition-colors cursor-pointer">{EMAIL}</a>
              <span>+27 82 311 8867</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ── FLOATING WHATSAPP ── */}
      <motion.a
        href={WHATSAPP_ENQUIRY}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </motion.a>
    </div>
  );
}
