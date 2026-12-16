import type { ReactNode } from "react";
import { ArrowUp, Rss } from "lucide-react";
import SiteHeader from "@/components/home/SiteHeader";
import { blogFeedPath } from "@/lib/blog";
import { emailAddress } from "@/lib/site";
import styles from "./blog.module.css";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.journal} id="topo">
      <div className={styles.wrap}>
        <div className="df-blog-nav">
          <div className={styles.masthead}>
            <SiteHeader blog />
          </div>
        </div>
        {children}
        <footer className={styles.footer}>
          <a href="/">Dev no Flow</a>
          <a href={"mailto:" + emailAddress}>{emailAddress}</a>
          <a href={blogFeedPath}>
            <Rss size={15} aria-hidden="true" /> RSS
          </a>
          <a href="#topo">
            Voltar ao topo <ArrowUp size={16} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </div>
  );
}
