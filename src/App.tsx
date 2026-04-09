import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { supabase } from './lib/supabase';
import { Session } from '@supabase/supabase-js';
import Auth from './components/Auth';
import ErrorBoundary from './components/ErrorBoundary';
import LandingPage from './components/LandingPage';
import Home from './components/Home';

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    // 1. Listen for messages from popups
    const handleMessage = async (event: MessageEvent) => {
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS' && event.data?.session) {
        const { session } = event.data;
        // Set session in current window
        await supabase.auth.setSession({
          access_token: session.access_token,
          refresh_token: session.refresh_token
        });
        setSession(session);
      }
    };
    window.addEventListener('message', handleMessage);

    // 2. Listen for auth state changes (handles initial session as well)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setAuthLoading(false);
      if (!session) {
        setShowAuth(false); // Reset to landing page on logout
      }
      // ONLY if we are in the popup, send message to opener and close
      if (session && window.opener && window.name === 'oauth_popup') {
        window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', session }, '*');
        window.close();
      }
    });

    return () => {
      subscription.unsubscribe();
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
      </div>
    );
  }

  return (
    <ErrorBoundary>
      {!session ? (
        showAuth ? (
          <Auth onBack={() => setShowAuth(false)} />
        ) : (
          <LandingPage onLaunch={() => setShowAuth(true)} onSignIn={() => setShowAuth(true)} />
        )
      ) : (
        <Home session={session} />
      )}
    </ErrorBoundary>
  );
}
