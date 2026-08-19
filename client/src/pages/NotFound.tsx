/** SOSANYA STYLE REMINDER — Never leave a visitor at a dead end. */
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Layout } from "@/components/SiteChrome";

export default function NotFound() {
  return <Layout><section className="not-found"><p className="eyebrow eyebrow--purple">Wrong turn</p><h1>This room is not furnished yet.</h1><p>Let’s take you somewhere useful.</p><Link className="button button--primary" href="/">Back to Sosanya <ArrowRight size={18} /></Link></section></Layout>;
}
