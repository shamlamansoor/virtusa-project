import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { getAuthErrorMessage, signup } from "../firebase";

function Signup({ user }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fontLink = document.createElement("link");
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Manrope:wght@200..800&display=swap";
    fontLink.rel = "stylesheet";

    const iconLink = document.createElement("link");
    iconLink.href =
      "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap";
    iconLink.rel = "stylesheet";

    document.head.appendChild(fontLink);
    document.head.appendChild(iconLink);

    return () => {
      document.head.removeChild(fontLink);
      document.head.removeChild(iconLink);
    };
  }, []);

  if (user?.emailVerified) {
    return <Navigate to="/home" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setSubmitting(true);
      await signup(email.trim(), password);
      setSuccess("Account created! Please check your email to verify before logging in.");
      setFullName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (authError) {
      setError(getAuthErrorMessage(authError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-surface text-on-surface antialiased overflow-hidden min-h-screen">
      <style>
        {`
          .font-serif { font-family: 'Newsreader', serif; }
          .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
          }
          .editorial-gradient {
            background: linear-gradient(15deg, #79542e 0%, #956c44 100%);
          }
        `}
      </style>

      <main className="flex min-h-screen">
        {/* Editorial Image Side */}
        <section className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-surface-container-highest">
          <img
            alt="High-end fashion photography"
            className="absolute inset-0 w-full h-full object-cover grayscale-[20%] sepia-[10%] opacity-90"
            data-alt="Elegant high-end fashion editorial shot of beige textured fabrics and a sophisticated woman in a bronze silk dress, soft warm morning lighting"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6gRuqJTnLlvRKPmi3PAVviF8u6pTA3u3hs4d6ZyK6enoJzSPJ_Z-_BMQljmFycaqywDkn5b2HSY1rFmGi04rhvv_ZtvXrild4FTbuBKJqWXRX5xF9kURdhWqzJVUa5mJXsGAtir9ipQZyGf7mjHYg4WQqF2dMvEYFI-1Jr-WLY4yJBsUkWwZ0tWt_h3VdtecVJ0Wmm_gMvhvlAwX58b5BlY8SEQbnYFb9It1NdBpC3Ci3tyXeZbGwo3mItj40wWKpm7z8UJOZj0s"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-background/40 to-transparent"></div>
          <div className="relative z-10 mt-auto p-16 w-full">
            <h2 className="font-serif italic text-white leading-tight tracking-tighter mb-4 text-5xl">
              StyleSense SL
            </h2>
            <p className="font-label text-white/80 uppercase tracking-[0.2em] text-[12px]">
              The Digital Curator  Est. 2024
            </p>
          </div>
        </section>

        {/* Form Side */}
        <section className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 md:px-12 lg:px-24 bg-surface relative">
          {/* Back to Home */}
          <Link
            className="absolute top-12 left-12 group flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors"
            to="/"
          >

          
          </Link>

          <div className="w-full max-w-[340px]">
            <header className="mb-12 text-left">
              <h1 className="font-serif italic text-4xl text-primary mb-2 leading-tight tracking-tight">
                Join the Movement
              </h1>
              <p className="text-on-surface-variant font-body leading-relaxed opacity-80 max-w-[320px]">
                Become part of an intentional community dedicated to the art of curated fashion discovery.
              </p>
            </header>

            <form className="space-y-8" onSubmit={handleSubmit}>
              {/* Name Field */}
              <div className="relative group">
                <label
                  className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant block mb-1"
                  htmlFor="full_name"
                >
                  Full Name
                </label>
                <input
                  className="w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 focus:ring-0 focus:border-primary transition-all duration-300 placeholder:text-outline-variant/50 text-on-surface"
                  id="full_name"
                  name="full_name"
                  placeholder="ELARA VANCE"
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  required
                />
              </div>

              {/* Email Field */}
              <div className="relative group">
                <label
                  className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant block mb-1"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  className="w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 focus:ring-0 focus:border-primary transition-all duration-300 placeholder:text-outline-variant/50 text-on-surface"
                  id="email"
                  name="email"
                  placeholder="curator@stylesense.sl"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>

              {/* Password Field */}
              <div className="relative group">
                <label
                  className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant block mb-1"
                  htmlFor="password"
                >
                  Password
                </label>
                <input
                  className="w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 focus:ring-0 focus:border-primary transition-all duration-300 placeholder:text-outline-variant/50 text-on-surface"
                  id="password"
                  name="password"
                  placeholder=""
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>

              {/* Confirm Password Field */}
              <div className="relative group">
                <label
                  className="font-label text-[10px] uppercase tracking-[0.1em] text-on-surface-variant block mb-1"
                  htmlFor="confirm_password"
                >
                  Confirm Password
                </label>
                <input
                  className="w-full bg-transparent border-0 border-b border-outline-variant/30 py-3 focus:ring-0 focus:border-primary transition-all duration-300 placeholder:text-outline-variant/50 text-on-surface"
                  id="confirm_password"
                  name="confirm_password"
                  placeholder=""
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </div>

              {error && <p className="text-sm text-red-600 font-body">{error}</p>}
              {success && <p className="text-sm text-green-700 font-body">{success}</p>}

              <div className="pt-4">
                <button
                  className="w-full editorial-gradient text-white font-label uppercase tracking-[0.2em] text-[12px] py-5 rounded-full shadow-[0_20px_40px_rgba(121,84,46,0.15)] hover:opacity-90 active:scale-[0.98] transition-all duration-300 disabled:opacity-60"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Signing Up..." : "Sign Up"}
                </button>
              </div>
            </form>

            <footer className="mt-12 text-center">
              <p className="text-on-surface-variant text-sm font-body">
                Already have an account?
                <Link
                  className="text-primary font-bold ml-1 relative inline-block after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                  to="/login"
                >
                  Log In
                </Link>
              </p>
            </footer>
          </div>

          {/* Footer Meta */}
          <div className="absolute bottom-8 w-full px-12 flex justify-center lg:justify-start">
            <p className="font-label uppercase tracking-[0.1em] text-[9px] text-outline-variant/60">
               2024 StyleSense SL. Curated with Intention.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Signup;
