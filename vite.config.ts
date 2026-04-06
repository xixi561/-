import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navigation: [
      { name: '领军人物', href: '#players' },
      { name: '近期热点', href: '#news' },
      { name: '精进技艺', href: '#tutorial' },
    ],
    resources: [
      { name: '台球规则', href: '#' },
      { name: '赛事日历', href: '#' },
      { name: '选手排名', href: '#' },
      { name: '视频教学', href: '#' },
    ],
    about: [
      { name: '关于我们', href: '#' },
      { name: '联系方式', href: '#' },
      { name: '隐私政策', href: '#' },
      { name: '使用条款', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', name: 'Facebook' },
    { icon: <Twitter className="w-5 h-5" />, href: '#', name: 'Twitter' },
    { icon: <Instagram className="w-5 h-5" />, href: '#', name: 'Instagram' },
    { icon: <Youtube className="w-5 h-5" />, href: '#', name: 'Youtube' },
  ];

  return (
    <footer className="relative bg-[#081c15] border-t border-[#1b4332]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto section-padding py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-bold gradient-text mb-4">台球世界</h3>
            <p className="text-[#74c69d] text-sm leading-relaxed mb-6">
              探索斯诺克与中式台球的魅力，领略顶尖选手的风采，掌握精进技艺的秘诀。
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-[#74c69d] hover:bg-[#2d6a4f] hover:text-[#d8f3dc] transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[#d8f3dc] font-semibold mb-4">快速导航</h4>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-[#74c69d] hover:text-[#d8f3dc] transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-[#d8f3dc] font-semibold mb-4">资源中心</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-[#74c69d] hover:text-[#d8f3dc] transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#d8f3dc] font-semibold mb-4">联系我们</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-[#74c69d] text-sm">
                <MapPin className="w-5 h-5 text-[#52b788] flex-shrink-0 mt-0.5" />
                <span>中国北京市朝阳区台球大厦</span>
              </li>
              <li className="flex items-center gap-3 text-[#74c69d] text-sm">
                <Phone className="w-5 h-5 text-[#52b788] flex-shrink-0" />
                <span>+86 10 8888 8888</span>
              </li>
              <li className="flex items-center gap-3 text-[#74c69d] text-sm">
                <Mail className="w-5 h-5 text-[#52b788] flex-shrink-0" />
                <span>contact@billiardsworld.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1b4332]">
        <div className="max-w-7xl mx-auto section-padding py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[#74c69d] text-sm">
              &copy; {currentYear} 台球世界. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.about.slice(2).map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-[#74c69d] hover:text-[#d8f3dc] transition-colors text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
