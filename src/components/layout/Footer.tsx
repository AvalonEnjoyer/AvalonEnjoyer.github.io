import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { ExternalLink } from '../ui/ExternalLink';
export function Footer() {
  return (
    <footer className="shell footer">
      <a className="wordmark" href={import.meta.env.BASE_URL}>
        ap<span>.</span>
      </a>
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <ExternalLink href={profile.github}>
        Built with curiosity <ArrowUpRight size={14} />
      </ExternalLink>
    </footer>
  );
}
