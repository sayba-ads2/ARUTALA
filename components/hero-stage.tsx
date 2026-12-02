import Aurora from "./bits/aurora";
import Threads from "./bits/threads";
import Particles from "./bits/particles";

/**
 * Panggung visual hero: aurora hangat + untaian garis + kunang-kunang,
 * semuanya di bawah lapisan konten. Menggantikan satu ilustrasi statis
 * dengan latar yang hidup tapi tetap tenang.
 */
export default function HeroStage() {
  return (
    <div className="hero-stage" aria-hidden="true">
      <Aurora />
      <Threads className="hero-stage__threads" amplitude={58} lines={26} />
      <Particles className="hero-stage__particles" />
      <span className="hero-stage__orb" />
      <span className="hero-stage__grid" />
      <span className="hero-stage__beam hero-stage__beam--a" />
      <span className="hero-stage__beam hero-stage__beam--b" />
      <span className="hero-stage__horizon" />
    </div>
  );
}
