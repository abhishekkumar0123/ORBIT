import Link from "next/link";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer bg-neutral-slate py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* About ORBIT */}
          <div className="col-span-1 md:col-span-2">
            <h4 className="font-semibold mb-4">ORBIT</h4>
            <p className="text-neutral-muted text-sm">
              A digital space where creative professionals showcase work, discover inspiration,
              and collaborate on projects.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h5 className="font-medium mb-3">Platform</h5>
            <ul className="space-y-2 text-sm text-neutral-muted">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-primary transition-colors">Explore</Link>
              </li>
              <li>
                <Link href="/creators" className="hover:text-primary transition-colors">Creators</Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-primary transition-colors">Collections</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h5 className="font-medium mb-3">Resources</h5>
            <ul className="space-y-2 text-sm text-neutral-muted">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">About</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
              </li>
              <li>
                <span className="hover:text-primary transition-colors">Terms</span>
              </li>
              <li>
                <span className="hover:text-primary transition-colors">Privacy</span>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h5 className="font-medium mb-3">Connect</h5>
            <ul className="space-y-2 text-sm text-neutral-muted">
              <li>
                <span className="hover:text-primary transition-colors">Discord</span>
              </li>
              <li>
                <span className="hover:text-primary transition-colors">Twitter</span>
              </li>
              <li>
                <span className="hover:text-primary transition-colors">Instagram</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-border text-center text-xs text-neutral-muted">
          <p>2026 ORBIT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}