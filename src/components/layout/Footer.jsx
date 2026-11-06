import { Link } from 'react-router-dom';
import Reveal from '../ui/Reveal';
import { images } from '../../assets/images';
import { footerActions, footerColumns, routes } from '../../data/site';

function FooterLink({ children, className = '' }) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className={`group relative inline-block text-sm text-brand-100/80 transition-colors duration-300 hover:text-white ${className}`}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent-400 transition-all duration-300 ease-out-expo group-hover:w-full" />
      </span>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-gradient-to-b from-brand-800 to-brand-950 text-white">
      {/* decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-accent-500/10 blur-3xl"
      />
      <div className="h-1 bg-gradient-to-r from-accent-500 via-accent-400 to-brand-400" />

      <div className="page-container relative py-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 text-center md:grid-cols-2 lg:grid-cols-6 lg:items-start">
            {/* logo */}
            <div className="flex items-center justify-center md:col-span-2 lg:col-span-1 lg:justify-start">
              <Link
                to={routes.home}
                aria-label="Vastco – home"
                className="block w-36 rounded-2xl bg-white p-3 shadow-float transition-transform duration-300 hover:scale-105"
              >
                <img src={images.logo} alt="Vastco" className="h-auto w-full" />
              </Link>
            </div>

            {/* link columns */}
            {footerColumns.map(({ title, links }) => (
              <nav key={title} aria-label={title} className="flex flex-col gap-4">
                <h4 className="text-lg font-medium text-white">{title}</h4>
                <ul className="flex flex-col items-center gap-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <FooterLink>{link}</FooterLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* action buttons */}
            <div className="md:col-span-2 lg:col-span-1">
              <ul className="mx-auto flex max-w-xs flex-col gap-3 lg:max-w-none">
                {footerActions.map((label) => (
                  <li key={label}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="block rounded-xl bg-white px-3 py-3 text-sm font-medium text-brand-800 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-500 hover:text-white hover:shadow-float"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
