import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  return (
    <footer className="bg-card border-t mt-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-serif text-xl mb-4">Urban Edge</h3>
            <p className="text-sm text-muted-foreground">
              Contemporary fashion for the modern aesthetic. Curated collections designed for discerning style.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4">Shop</h4>
            <div className="space-y-2">
              <Link href="/shop">
                <a className="text-sm text-muted-foreground hover:text-foreground block" data-testid="link-new-arrivals">
                  New Arrivals
                </a>
              </Link>
              <Link href="/shop">
                <a className="text-sm text-muted-foreground hover:text-foreground block" data-testid="link-essentials">
                  Essentials
                </a>
              </Link>
              <Link href="/shop">
                <a className="text-sm text-muted-foreground hover:text-foreground block" data-testid="link-outerwear">
                  Outerwear
                </a>
              </Link>
              <Link href="/shop">
                <a className="text-sm text-muted-foreground hover:text-foreground block" data-testid="link-sale">
                  Sale
                </a>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">Customer Service</h4>
            <div className="space-y-2">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground block" data-testid="link-contact">
                Contact Us
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground block" data-testid="link-shipping">
                Shipping & Returns
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground block" data-testid="link-size-guide">
                Size Guide
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground block" data-testid="link-faq">
                FAQ
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe for exclusive offers and updates
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10"
                data-testid="input-newsletter-email"
              />
              <Button onClick={handleSubscribe} className="h-10 px-6" data-testid="button-subscribe">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 Urban Edge. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" data-testid="button-instagram">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-facebook">
              <Facebook className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-twitter">
              <Twitter className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground" data-testid="link-privacy">Privacy Policy</a>
            <a href="#" className="hover:text-foreground" data-testid="link-terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
