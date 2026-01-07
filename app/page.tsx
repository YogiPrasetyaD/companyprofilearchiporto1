
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="bg-background-light dark:bg-background-dark text-primary">
      {/* Hero Section */}
      <header className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          aria-label="Minimalist modern concrete interior with soft sunlight and shadows"
          style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAkV_Xg41lintIyUuAq3lBpsoVINwx6Sh3OIVRmS89CdzK-xB2D0fTqr18I_t9NaIYJOUu5YPNKg3MylscGG9Vjijqr2O4UQWHCJEpmjuFeSTGHeJ3eMjBLCDInlBwXHMpHfTdwFJrVwnYOtCdIMpTQqU8beVyBWImlT_zyZsxO5INYBlktvTe-pkPYH4EPXHowX0Y7rORPh2pZ55qShVHDD2wX1d8FzVa7iWpTmg9jMLq6xFiexg-jmcf-WEx351cm0xnWLOe22aha')" }}
        >
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-8 fade-in-up">
          <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.1]">
            Designing Spaces <br /> That <span className="font-semibold">Breathe</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed">
            Creating timeless environments through light, void, and material honesty.
          </p>
          <div className="pt-8">
            <Link href="/portfolio" className="group inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white bg-white/5 hover:bg-white text-white hover:text-primary backdrop-blur-sm transition-all duration-300 px-8 py-4 rounded text-sm font-medium uppercase tracking-widest">
              View Portfolio
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Portfolio Highlight Section */}
      <section id="portfolio" className="py-24 md:py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-2 block">Selected Works</span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">Recent Projects</h2>
          </div>
          <Link href="/portfolio" className="text-sm border-b border-primary/20 pb-1 hover:border-primary transition-colors">View All Projects</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-y-16">
          {/* Project 1 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-lg aspect-[4/5] mb-6 relative">
              <div className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105" aria-label="Modern nordic house exterior with snow and warm lighting" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdg3hM9kkK7Glm_VlQ9StwVwj7nWm5lpoQAxhXvPYe_q72Fd5ygyeG1ufkmvJFmWvB79oaJgyjJ1nV2u3VMveYdMS4-eX32Y8f2_BQ0jZC2x79g9EHvOC4_s0P5Okr5N1BaTuOn9NRHmuCPAeeABZecTLx0a2DTQhvtrgoxs2atPNYOgm8MbONtQ5MNFDdYBxCSCpK0dbuSpV7vBN9QzHUgau7LIKjD6eilSiwD3AV3FEmItdvvnAoY7CCf1KPZQ0h8t2QiEwNCUxn')" }}></div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-medium text-primary">The Nordic House</h3>
              <p className="text-sm text-gray-500 font-light">Residential — Oslo, Norway</p>
            </div>
          </div>
          {/* Project 2 */}
          <div className="group cursor-pointer lg:translate-y-16">
            <div className="overflow-hidden rounded-lg aspect-[4/5] mb-6 relative">
              <div className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105" aria-label="Clean minimalist public library interior with bookshelves" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDBBDqB-JqwrILKSITDpFouBE7Uu0DRIdh5zeLEujTBfGi90D8fUB2N3XA1hrg9nDa9Ln0rtmRP9ic6FD8ePK5R2qMrkFu9Y4tY_6W9I9Ks7BgEAyLlCG2bsfLFv7VEISbd-3OyusMbnbQ_j6blSviB6yn41Sfd-zzTELbEaeN7j9wjcff_0lyx4ujrbtLdjPzBXhEUlv_vnCA0VT_Vbjz2PdY9yiSNPMgRUGq3pg69n7K9Dx6qmjMjOHBGlEAfjqgZyaZeQYf9ahtm')" }}></div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-medium text-primary">Oslo Public Library</h3>
              <p className="text-sm text-gray-500 font-light">Public — Oslo, Norway</p>
            </div>
          </div>
          {/* Project 3 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-lg aspect-[4/5] mb-6 relative">
              <div className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105" aria-label="Wooden retreat cabin in a dense misty forest" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDSMJXS3HquL0k8G0uoimeoL9GEyb-fgTo23h5yRefvmzEepkbGfz2nuhHIdHrTzF6q6I3cRuFTMquYZQD-xOXvsp1aoQTBJRJXV2pkBeit2fU6LC0zF07ku2nCl0oqJKmitxLLs16QeKHZHIvd4aQ2EQfaQB_qNsAOX4_4iHD9ivFcHXbKOL3ixrO96VCgM0dPErmzPpWBkm9sUNaTEtYPfMwAVuMUze8PR6I8N1liJrk975XN_HZYB6N8Y5RTSMmv2C5vapjlaxSm')" }}></div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-medium text-primary">Forest Retreat</h3>
              <p className="text-sm text-gray-500 font-light">Hospitality — Kyoto, Japan</p>
            </div>
          </div>
          {/* Project 4 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-lg aspect-[4/5] mb-6 relative">
              <div className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105" aria-label="Minimalist concrete interior with large windows and light" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAPGVQylxrLduUm1KOdThiQmUhjibTQQIGWVNpdU7Wc41RqMPAcU_W4ah5SY3Hne939ASm5XLAi6Orlfbec3KVW0Vi4od2lin_MfypRcwtayLVwdcvu06sq4vlkUWJYbAq5k9JcEeCVzevcxYnJ9IZOHMMWMcnm1Nbrxw9Dc2UnmDZDH_A4XKeYwHJOKNR7fTeaV_M_GTC_Ws3WTvdZoLj0KRY40jIvU3tfHqgup9ddXZGsztMgDPItlzrdGM5W3IHW9VMIgzYFhGE_')" }}></div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-medium text-primary">Urban Loft</h3>
              <p className="text-sm text-gray-500 font-light">Residential — New York, USA</p>
            </div>
          </div>
          {/* Project 5 */}
          <div className="group cursor-pointer lg:translate-y-16">
            <div className="overflow-hidden rounded-lg aspect-[4/5] mb-6 relative">
              <div className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105" aria-label="Museum hallway with dramatic lighting and white walls" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCVrGpAND7GaDHZnF1AuWmzFcUEUOYDrBYbivcarC_FIfjrnTpzoW1_jTmb_pVQxQNLJraXyCIeY6EIBarHKd4o6PIi_pvzP3XEuVNu4pZQvTEMa9JElcJhFiDyZn5we7mvRcCzwQlm_pw80najyrqpZJ-8vRpTa2K5WGu-GhP_RgQ8_lgcoPjS7aXjKx4XZG4ar5RW7gB9IOsO4xXEL94CVLxGUOeC0sIHjtpm1oGIfDl6YBE9MSWftBbtpRbNKOwR0q9xhjb0ETlK')" }}></div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-medium text-primary">Modern Art Gallery</h3>
              <p className="text-sm text-gray-500 font-light">Cultural — Berlin, Germany</p>
            </div>
          </div>
          {/* Project 6 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-lg aspect-[4/5] mb-6 relative">
              <div className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105" aria-label="Sustainable eco-friendly villa with green roof" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCA9BP-jf-U0aG1q2Qtpiu8yEioYpu9CMZJeHa9p1GVEEQfhvp5VzLdA_ZIRf9Pn1S_ZsdLcchafxoD3YyKnH0fVP6UfRy1wj5MNw181eNpgkvioxELlk9_iPG6ocFTZenKEP6MKOJo1M7sdqNQ3cJsyL50aC0u1mebbUDc3XTmzgzrHzAecEgOoNVv-d08T4yfNH0IRjsCJbxNSVfzjnUu87zU9vltw6YPWtba-LYhZ_G5FOHYlPslUfwRI59ecNkAqHdXl2tnosum')" }}></div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-medium text-primary">Eco Villa</h3>
              <p className="text-sm text-gray-500 font-light">Residential — Bali, Indonesia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-neutral-gray/30">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="mb-16 text-center">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 block">Expertise</span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">What We Do</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <div className="group p-6 border-t border-gray-200 hover:border-gray-900 transition-colors duration-500">
              <div className="mb-6 text-gray-400 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-4xl font-light">architecture</span>
              </div>
              <h3 className="text-lg font-medium mb-3">Architecture</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">
                Comprehensive design services from conceptualization to construction documentation for residential and commercial.
              </p>
            </div>
            {/* Service 2 */}
            <div className="group p-6 border-t border-gray-200 hover:border-gray-900 transition-colors duration-500">
              <div className="mb-6 text-gray-400 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-4xl font-light">chair</span>
              </div>
              <h3 className="text-lg font-medium mb-3">Interior Design</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">
                Curating spaces that reflect identity through material selection, furniture, and lighting design.
              </p>
            </div>
            {/* Service 3 */}
            <div className="group p-6 border-t border-gray-200 hover:border-gray-900 transition-colors duration-500">
              <div className="mb-6 text-gray-400 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-4xl font-light">construction</span>
              </div>
              <h3 className="text-lg font-medium mb-3">Renovation</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">
                Breathing new life into existing structures while respecting their historical context and integrity.
              </p>
            </div>
            {/* Service 4 */}
            <div className="group p-6 border-t border-gray-200 hover:border-gray-900 transition-colors duration-500">
              <div className="mb-6 text-gray-400 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-4xl font-light">lightbulb</span>
              </div>
              <h3 className="text-lg font-medium mb-3">Concept</h3>
              <p className="text-sm text-gray-600 font-light leading-relaxed">
                Feasibility studies and spatial planning to explore the full potential of your site before building.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy / About Section */}
      <section id="about" className="py-24 md:py-40 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          <div className="lg:w-1/2 order-2 lg:order-1">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 block">Philosophy</span>
            <h2 className="text-3xl md:text-5xl font-light leading-tight mb-8">
              We believe architecture is not just building, but shaping light and void.
            </h2>
            <div className="space-y-6 text-gray-600 font-light leading-relaxed text-lg">
              <p>
                Our studio was founded on the principle that the spaces we inhabit shape who we are. We strip away the unnecessary to reveal the essential beauty of form and function.
              </p>
              <p>
                Every line drawn is a decision made with intention. We prioritize sustainable materials, natural light, and a seamless connection between the interior and the exterior world.
              </p>
            </div>
            <div className="mt-10">
              <Link href="/philosophy" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b border-primary pb-1 hover:text-gray-600 transition-colors">
                Read Our Story
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 order-1 lg:order-2">
            <div className="relative w-full aspect-[4/3] lg:aspect-square overflow-hidden rounded-lg">
              <div className="w-full h-full bg-cover bg-center" aria-label="Architects working in a bright minimalist studio with plans on table" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB4AaZYPe2I2cBvGPpeVKRHH852t7PDi08eeXCffhuprjrFKiOYoXPAGzynCz31VueuRZ-44DnPogs2Z1nwT5VS2Xytyprhp_C207-GytWkr-ZzlMszESxWFabZRzj25vVqka2E5yJj8g322pK5xFWm3VRPv8QZMasHuZaOYDsEugNkdepV7TV9fCehMQKQCzGj3ZWwL9Fea-rXOTkfLKVaw4BiLR26mHb71gOz4AZqXPxqt0NbWtBn1NDFEb4ZzHxgLrLZ_uN0xs0H')" }}>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statement Section */}
      <section className="py-32 bg-primary text-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <span className="material-symbols-outlined text-4xl mb-8 opacity-50">format_quote</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-light leading-tight tracking-tight">
            "We provide spaces that balance function, emotion, and form in equal measure."
          </h2>
        </div>
      </section>

      {/* Visual Feed (Instagram style) */}
      <section className="py-24 max-w-[1600px] mx-auto">
        <div className="px-6 md:px-12 mb-10 flex justify-between items-end">
          <h2 className="text-2xl font-light">Visual Journal</h2>
          <a href="#" className="text-sm text-gray-500 hover:text-primary transition-colors flex items-center gap-1">
            @archi.studio <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-1 md:gap-2 px-2 md:px-0">
          <div className="aspect-square bg-gray-100 bg-cover bg-center hover:opacity-90 transition-opacity cursor-pointer" aria-label="Close up of concrete texture" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBECgzrIVVD0PyfqghRf8eGo-m3WFajywkuRpQYSCl_DjyDbJGEDbHa-x5DgKinVz7B_iIDZ3ukNiovtKAFIaDedDYz4bwQ4YCS4nxUlhd4BSxCNldhs1Z_024nRZSQvgvzAJBX7UO90EKj-1xQbRYnd1IEBkebOZEZw0eKJJtEE069rf9Vli5dLpZ1afWWXO07mtqQFKW7hhUfdTNDWg6z6jiN72JOhprolAXUUm7p1NOmtGmHK5tw6C-1DhQZxWt2N6BJLf-TjXSG')" }}></div>
          <div className="aspect-square bg-gray-100 bg-cover bg-center hover:opacity-90 transition-opacity cursor-pointer" aria-label="Minimalist chair in empty room" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCiOr-hsxNLd2AT0ZSLma2BMCpVDhq0HYWBvanQVgFq9Xe5rVwwrCmZ8muNTIGHSt8nsICOxghecAh3byKJ0VwCneDgqz3IWcFSNW_BvNTjXPRoB-ziAvtYjSU_GlauEXOm8kwFrlR5gj2d03A3EzSmUt87RrnfTa8ErUFbpYTb2_7VUalGHxSXMK4FnHZkYdeFT_iG2N9iBWQVPiDM1f9g6Ri0lOVfwdE326HCSAyO_x-mVFBSQmiOKe5ji_0ECj51ritOptTY7Mb_')" }}></div>
          <div className="aspect-square bg-gray-100 bg-cover bg-center hover:opacity-90 transition-opacity cursor-pointer" aria-label="Shadows of leaves on white wall" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDgDP0SNdMa7BhexSQ33EWp6JSXiHRBKa4qibl2HXcggCSWz02EH6j7iPzT83jAE5_KboPCHbrXnF83Bo9h4bbB2hTcNjsznry1CCcaiA0aSotU946pGeZcfdOQjAfD8r4YIutBklaUYOR7GGl8VqjkI9YbqcaFl1dca-aOeFlZSudVsj7ZT9zVuKoPOG4IxBpPg0ZUITKYKJhOOAUTXcn2B2M1kPL8PEtV9Lb-W_OIAiUWuhn_70kZ7mgHLEdL5Yxw3dEnKEVoqrjq')" }}></div>
          <div className="aspect-square bg-gray-100 bg-cover bg-center hover:opacity-90 transition-opacity cursor-pointer" aria-label="Detail of wooden staircase" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCDFG1ljukI1A4J_Op8eFxZS6QwVlTh64kwn_zD6CbACx1qfMoBwbNXRzFa_1s3iMPGgGlv8CAtHvol3u8FGf2uJ2om4Q1q88H_74CjHAQfGxgJa5abX0vzuYumRgZc7-o_7wqNz-Pk5iY3_zl8W6b8FveeWPUjoXA6FiPEyHMFmmiGa6xMIkv5Bf65jlq69-JzZMNajoUkPnmh4AaTJogeBIEw15nSokokSvL7eQdVaOLUPZ4wxvT1mhY5KTmB-vxjhpU9yXXMFj3v')" }}></div>
          <div className="aspect-square bg-gray-100 bg-cover bg-center hover:opacity-90 transition-opacity cursor-pointer hidden lg:block" aria-label="Architectural sketch on paper" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCBCmy0BiZF2T2vyvl3OHbWg36Xg4EEyrxtXnX8LSZimrODOlGDR8OIKDFZIHIwUsyaGlcUYZdDYYTtrSFA-s1r9LvjBeHgpEEGtzaDcRuziQfCyWpeMB60BTRR5YYZMYCGgOvFRYYlVzxtTSJ9Prw-CFb0CK3dbRxAUr9hJH9ii8drvnjkhcIYcJ0xrm1FfJkq9ZuLbGxrP_2BOYxQirc_hs7hkQVFJCuZdQV4STKJBQaAdhKCL6wmDYWwC4dPGL69e0yP3pAWwPPL')" }}></div>
          <div className="aspect-square bg-gray-100 bg-cover bg-center hover:opacity-90 transition-opacity cursor-pointer hidden lg:block" aria-label="Bright window corner" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAFY6ugdHAvw-MCzA32onlBUra7jqvO5xSKzh_S2d1XDDn95pdsILqFWB_I0DkIQAkSH5qgpb-7EV77OUAL56fuqD8UKa_duCAsiPelt_WnfunXBdVcERo7njtA1_5KTs7RlZ66y7MsplgctatJhaXhQL2r53XUHK8t0LgK20gkU7wxbu1hy8Ur-P0SjxaviVnEaVc6lg6PwFZ4shBGOOJCanevUt2AclPt2mE4yL7AnXrv5uk7x37PtaEyYuhjVNnEa-U6eF6kKpSG')" }}></div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-neutral-gray/20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 block">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-light mb-8">Ready to start your project?</h2>
          <p className="text-lg text-gray-500 font-light mb-12 max-w-xl mx-auto">
            We are currently accepting new projects for 2024. Reach out to discuss how we can bring your vision to life.
          </p>
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center mb-12">
            <a href="mailto:hello@archi.studio" className="text-xl font-medium hover:text-gray-600 transition-colors">hello@archi.studio</a>
            <span className="hidden md:block w-px h-6 bg-gray-300"></span>
            <a href="tel:+15550000000" className="text-xl font-medium hover:text-gray-600 transition-colors">+1 (555) 000-0000</a>
          </div>
          <Link href="/contact" className="bg-primary text-white text-sm font-bold uppercase tracking-widest px-10 py-4 rounded hover:bg-opacity-90 transition-all hover:scale-105 shadow-xl shadow-gray-200">
            Start a Project
          </Link>
        </div>
      </section>
    </main>
  );
}
