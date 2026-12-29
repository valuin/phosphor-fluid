# Puts the changes into a fresh copy of the player: python3 tools/build-player.py. Every change to src/player.js is listed here, so it can be moved to a newer player.
s=open('base/player.js').read()
def sub(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
sub('let uid = 0;',"let uid = 0; export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;"); sub("    cancelAnimationFrame(this.raf); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return this.rest();","    if (this.swap) return mode !== 'play' || this.soft || this.become(this.icon); cancelAnimationFrame(this.raf); if (calm()) return this.rest();")
sub("rest() { cancelAnimationFrame(this.raf); this.back = false; this.stage = null; this.held = false;","rest() { this.destroy(); this.back = this.swap = this.loop = this.held = false;")
# These were written out twice, here and in react/stage.js.
sub("const NS = ",'export const NS = '); sub('const SHAPE = ','export const SHAPE = '); sub('const clamp = ','export const clamp = ')
# Any other weight is an outline, so React can pass the weight as it is.
sub('LOOKS = { outline: 0, duotone','LOOKS = { duotone')
sub('this.look = LOOKS[look]; this.level','this.look = LOOKS[look] || 0; this.level'); sub('if (look !== undefined) this.look = LOOKS[look];','if (look !== undefined) this.look = LOOKS[look] || 0;')
# Waiting: rounds follow each other for as long as wait is on. A turn that fills its round goes at one speed; the leftover that carries every interruption then also starts it, joins the rounds and lets it settle.
sub("(clock || CLOCK[m])(clamp(","this.loop && m === 'turn' && b - a > .8 ? p : (clock || CLOCK[m])(clamp(")
sub("this.mode = mode; const now3","this.mode = mode; this.loop = this.wait; const now3")
sub("const start = this.values(0); this.left = now.map(([x, v], i) => [x - start[i], v]);","const start = this.values(0), next = this.values(h); this.left = now.map(([x, v], i) => [x - start[i], v - (next[i] - start[i]) * 1000 / h]);")
sub("else if (mode !== 'hold') this.rest(); };","else if (this.loop) this.run(this.wait ? 'play' : 'drop'); else if (mode !== 'hold') this.rest(); };")
sub("""  /** Finger down: wind up and wait. */""","""  /** Go round until told to stop; the round under way is finished first. */
  busy(on) { this.wait = on; if (on && !this.loop) this.run('play', this.soft = false); }
  /** Finger down: wind up and wait. */""")
s=s[:s.rindex('}\n')]+open('src/become.js.txt').read().rstrip('\n')+'\n}\n'
open('src/player.js','w').write(s)
