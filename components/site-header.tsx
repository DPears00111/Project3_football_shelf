"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function SiteHeader() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUserEmail(data.user?.email ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setUserEmail(session?.user.email ?? null));
    return () => listener.subscription.unsubscribe();
  }, []);

  async function signOut() {
    await createClient().auth.signOut();
    setUserEmail(null);
    window.location.assign("/");
  }

  return (
    <>
      <div className="announcement">A little football. A lot of feeling. &nbsp;•&nbsp; Free delivery on orders over R1,000</div>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="The Football Shelf home">
          <img src="/assets/logo.png" alt="The Football Shelf" />
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/collections/men">Men</Link><Link href="/collections/women">Women</Link><Link href="/collections/kids">Kids</Link>
          <Link href="/about">Our story</Link>
        </nav>
        <div className="header-actions">
          <Link className="account-link" href={userEmail ? "/account" : "/login"} aria-label={userEmail ? `Account: ${userEmail}` : "Sign in"}>
            <span className="action-icon">♙</span><span className="action-label">{userEmail ? "Account" : "Sign in"}</span>
          </Link>
          {userEmail && <button className="signout-button" onClick={signOut}>Sign out</button>}
          <Link className="bag-link" href="/cart" aria-label="Shopping bag"><span className="action-icon">♧</span><span className="action-label">Bag</span></Link>
        </div>
      </header>
      <div className="mobile-nav"><Link href="/collections/men">Men</Link><Link href="/collections/women">Women</Link><Link href="/collections/kids">Kids</Link><Link href="/about">Our story</Link></div>
    </>
  );
}
