import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="w-full bg-primary text-primary-foreground border-t border-white/15 font-footer">
    <div className="site-gutter py-12 md:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="mb-4">
            <Link to="/" className="inline-flex items-center justify-center rounded-2xl bg-white p-3 shadow-sm">
              <img src="/footer_logo.svg" alt="RSverse — Learn · Intern · Certify" className="h-24 w-auto object-contain" />
            </Link>
          </div>
          <p className="text-sm leading-5 font-normal text-primary-foreground/80 max-w-sm">
            Structured CS and IT internships built around real project submissions, practical deadlines, and verified credentials.
          </p>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-footer text-base leading-6 font-bold mb-4 text-white">Categories</h4>
          <ul className="space-y-2.5">
            {[
              { label: "Software & Web Engineering", path: "/internships?category=web-software" },
              { label: "Mobile & Game Development", path: "/internships?category=mobile" },
              { label: "Data Science & AI / ML", path: "/internships?category=data-ai" },
              { label: "Cloud, DevOps & Linux", path: "/internships?category=cloud-devops" },
              { label: "Cybersecurity & Networking", path: "/internships?category=cybersecurity" },
              { label: "Databases, Core CS & UI/UX", path: "/internships?category=core-emerging" },
            ].map((item) => (
              <li key={item.path} className="text-sm leading-5 font-normal">
                <Link
                  to={item.path}
                  className="text-sm leading-5 font-normal text-primary-foreground/75 hover:text-white transition-colors duration-150"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-footer text-base leading-6 font-bold mb-4 text-white">Company</h4>
          <ul className="space-y-2.5">
            {[
              { label: "Internships", path: "/internships" },
              { label: "Projects", path: "/projects" },
              { label: "Verify Certificate", path: "/verify-certificate" },
              { label: "Resources", path: "/resources" },
              { label: "Blog", path: "/blog" },
              { label: "About Us", path: "/about" },
            ].map((item) => (
              <li key={item.path} className="text-sm leading-5 font-normal">
                <Link
                  to={item.path}
                  className="text-sm leading-5 font-normal text-primary-foreground/75 hover:text-white transition-colors duration-150"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-footer text-base leading-6 font-bold mb-4 text-white">Contact Us</h4>
          <ul className="space-y-2.5">
            <li className="text-sm leading-5 font-normal">
              <a
                href="mailto:service@rsverse.in"
                className="inline-flex items-center gap-2 text-sm leading-5 font-normal text-primary-foreground/75 hover:text-white transition-colors duration-150"
              >
                <Mail size={16} className="shrink-0" /> service@rsverse.in
              </a>
            </li>
            <li className="flex items-center gap-2 text-sm leading-5 font-normal text-primary-foreground/75">
              <MapPin size={16} className="shrink-0" /> India
            </li>
            <li className="text-sm leading-5 font-normal pt-1">
              <Link
                to="/contact"
                className="text-sm leading-5 font-normal text-primary-foreground/75 hover:text-white transition-colors duration-150"
              >
                Send an inquiry
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm leading-5 font-normal text-primary-foreground/65">
        <p className="text-sm leading-5 font-normal">© {new Date().getFullYear()} RSverse. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-6">
          <Link to="/certifications" className="text-sm leading-5 font-normal hover:text-white transition-colors duration-150">
            Certifications
          </Link>
          <Link to="/history" className="text-sm leading-5 font-normal hover:text-white transition-colors duration-150">
            History
          </Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
