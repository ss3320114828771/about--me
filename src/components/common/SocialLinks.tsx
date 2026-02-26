'use client';

const socialLinks = [
  { name: 'Facebook', icon: '📘', url: 'https://facebook.com/hafizsajidsyed', color: 'from-blue-600 to-blue-400' },
  { name: 'WhatsApp', icon: '📱', url: 'https://wa.me/923084591993', color: 'from-green-600 to-green-400' },
  { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/hafizsajidsyed', color: 'from-blue-400 to-cyan-400' },
  { name: 'LinkedIn', icon: '🔗', url: 'https://linkedin.com/in/hafizsajidsyed', color: 'from-blue-700 to-blue-500' },
  { name: 'GitHub', icon: '💻', url: 'https://github.com/hafizsajidsyed', color: 'from-gray-800 to-gray-600' },
  { name: 'Vercel', icon: '▲', url: 'https://vercel.com/hafizsajidsyed', color: 'from-black to-gray-700' },
];

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative"
        >
          <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${social.color} flex items-center justify-center hover:scale-110 transition-all duration-300 rgb-border`}>
            <span className="text-white text-xl">{social.icon}</span>
          </div>
          <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-white bg-black/50 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {social.name}
          </span>
        </a>
      ))}
    </div>
  );
}