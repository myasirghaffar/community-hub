import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-sm">L</span>
            </div>
            <span className="font-display font-medium text-foreground">
              Logo
            </span>
          </Link>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-accent fill-accent" /> © {new Date().getFullYear()} {t("allRightsReserved")}
          </p>

          {/* Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/details"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("details")}
            </Link>
            <Link
              to="/auth"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("signIn")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
