import { Component, ElementRef, Renderer2, inject, AfterViewInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements AfterViewInit, OnDestroy {

  private router = inject(Router);
  private el = inject(ElementRef<HTMLElement>);
  private renderer = inject(Renderer2);

  // Efeito scroll navbar + parallax
  onScroll = () => {
    const nav = this.el.nativeElement.querySelector('.navbar');
    if (nav) {
      window.scrollY > 10
        ? this.renderer.addClass(nav, 'scrolled')
        : this.renderer.removeClass(nav, 'scrolled');
    }

    const hero = this.el.nativeElement.querySelector('.hero-parallax') as HTMLElement | null;
    if (hero) {
      const y = window.scrollY * 0.25;
      hero.style.transform = `translateY(${y}px) scale(1.02)`;
    }
  };

  ngAfterViewInit() {
    const sections = Array.from(
      this.el.nativeElement.querySelectorAll('.funnel')
    ) as HTMLElement[];

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const sec = entry.target as HTMLElement;

        if (entry.isIntersecting) {
          // entrou no ecrã → aparece
          sec.classList.add('in-view');
          sec.classList.remove('fade-away');

          const prev = sec.previousElementSibling as HTMLElement | null;
          if (prev && prev.tagName === 'SECTION')
            prev.classList.add('fade-away');

        } else {
          // saiu do ecrã → volta ao normal
          sec.classList.remove('in-view');

          const prev = sec.previousElementSibling as HTMLElement | null;
          if (prev && prev.tagName === 'SECTION')
            prev.classList.remove('fade-away');
        }
      });
    }, {
      threshold: 0.65,
      rootMargin: '-10% 0px -10% 0px'
    });

    sections.forEach((s) => io.observe(s));

    this.onScroll();
    window.addEventListener('scroll', this.onScroll, { passive: true });
  }

  ngOnDestroy() {
    window.removeEventListener('scroll', this.onScroll);
  }

  goLogin() {
    this.router.navigate(['/login']);
  }

  goRegister() {
    this.router.navigate(['/register']);
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
