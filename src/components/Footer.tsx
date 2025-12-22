import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border/20 bg-muted/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-xs">B</span>
            </div>
            <span className="font-display font-medium text-sm text-foreground">
              BookHub
            </span>
          </Link>

          {/* Copyright */}
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-3.5 w-3.5 text-accent fill-accent" /> © {new Date().getFullYear()}
          </p>

          {/* Links */}
          <div className="flex items-center gap-5">
            <Link
              to="/details"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("details")}
            </Link>
            <Link
              to="/auth"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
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
