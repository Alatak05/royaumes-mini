// Netteté de l'image. Elle part au maximum utile (2,25 : au-delà, l'œil ne voit presque rien mais la puce graphique chauffe) et ne baisse que si cela rend vraiment le jeu plus fluide :
// un téléphone bridé à 30 images par seconde (économie d'énergie) garde donc une image nette.
export class Pace {
  constructor(dpr = 1) { this.max = Math.min(dpr, 2.25); this.min = Math.min(dpr, 1.25); this.pr = this.max; this.ft = 16.7; this.last = [16.7, 16.7]; this.calm(); this.slow = this.fast = 0; this.trial = null; this.hold = 0; this.wait = 20; this.lock = 90; }
  // Nouvelle partie : on a de nouveau droit à un essai.
  renew() { this.wait = 20; this.raised = false; this.fast = 0; this.calm(4); }
  // Après un chargement ou un changement de taille, les premières images sont lentes : on ne juge pas.
  calm(t = 3) { this.rest = Math.max(this.rest || 0, t); }
  // Renvoie true quand la netteté a changé.
  step(dt) {
    if (this.rest > 0) { this.rest -= dt; this.ft = 16.7; return false; }
    // Médiane des 3 dernières images : un à-coup isolé ne compte pas.
    const ms = Math.min(dt * 1000, 100), [a, b] = this.last; this.last = [b, ms]; const mid = Math.max(Math.min(a, b), Math.min(Math.max(a, b), ms));
    this.ft += (mid - this.ft) * Math.min(1, dt * 2); this.hold -= dt;
    if (this.trial) { // Une baisse est à l'essai : a-t-elle servi ?
      if ((this.trial.t -= dt) > 0) return false; const { pr, ft } = this.trial, useless = this.ft > ft * .9;
      if (useless && this.pr > this.min) { this.pr = this.min; this.trial = { pr, ft, t: 2 }; return true; } // une petite baisse peut ne rien changer : on essaie le minimum
      this.trial = null; this.slow = this.fast = 0; if (!useless) return false;
      this.hold = this.lock; this.lock *= 3; this.pr = pr; return true;
    }
    if (this.ft > 21) { this.slow += dt; this.fast = 0; } else if (this.ft < 18.5) { this.fast += dt; this.slow = 0; } else this.slow = this.fast = 0;
    if (this.slow > 1.5 && this.hold <= 0 && this.pr > this.min) { this.trial = { pr: this.pr, ft: this.ft, t: 2.5 }; this.pr = Math.max(this.min, this.pr * .75); this.slow = 0; if (this.raised) this.wait = Infinity; /* remonter n'a pas tenu : on n'essaie plus de la partie */ this.raised = false; return true; }
    if (this.fast > this.wait && this.pr < this.max) { this.pr = Math.min(this.max, this.pr * 1.2); this.fast = 0; this.raised = true; return true; }
    return false;
  }
}
