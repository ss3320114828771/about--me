import Link from 'next/link';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="py-12 bg-black/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold rgb-text mb-4">Hafiz Sajid Syed</h3>
            <p className="text-white/70">
              Agentic AI Expert & Web Developer
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase()}`} className="text-white/70 hover:text-white">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-white/70">📞 0308-4591993</li>
              <li className="text-white/70">✉️ sajidsyedhafizsajidsyed@gmail.com</li>
              <li className="text-white/70">🌍 Worldwide</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Follow Me</h4>
            <SocialLinks />
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/20 text-center">
          <p className="text-white/70">
            © {new Date().getFullYear()} Hafiz Sajid Syed
          </p>
        </div>
      </div>
    </footer>
  );
}