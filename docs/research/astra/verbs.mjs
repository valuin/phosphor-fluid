// An editor supplies *intent* once per family. Longest hyphen-boundary
// prefix wins. A new root is a build error. No timing or SVG indices here.
export const vocabulary = `
ring bell
still bell-slash bell-simple-slash bell-z bell-simple-z wifi-slash wifi-x
lid trash
emit wifi
tick metronome
sweep clock timer watch gauge speedometer
unlock keyhole lock
blink eye eyes
beat asclepius brain ear head-circuit heart heartbeat pulse stethoscope first-aid
aim elevator arrow caret trend navigation-arrow download upload export eject backspace key-return sign-in sign-out skip rewind fast-forward play escalator sort align hand-swipe
turn biohazard disco-ball tire yarn arrow-clockwise arrow-counter-clockwise arrows-clockwise arrows-counter-clockwise gear spinner fan pinwheel windmill film-reel disc vinyl-record steering-wheel aperture hurricane recycle repeat tornado spiral screwdriver nut wrench pipe-wrench yin-yang compass compass-rose globe planet radioactive atom flower-lotus
spread intersection link magnet perspective subtract union unite arrows corners split resize exclude intersect shapes shuffle swap brackets code link-break link-simple-break plugs
fold books calendar film-script flip folders shirt-folded slideshow sticker book notebook notepad note newspaper article folder envelope wallet map-trifold identification cardholder cards file files book-open
scan checkerboard film-strip notches playlist queue scroll strategy address-book barcode qr-code scan fingerprint list rows columns table kanban layout grid sidebar tabs selection matrix gradient exam paragraph subtitles text-align newspaper-clipping clipboard prescription receipt invoice chart-line chart-scatter ruler
type at binary gender textbox text terminal letter number currency hash copyright copyleft trademark function math pi sigma radical tilde percent four-k standard-definition high-definition three-d closed-captioning gif password translate keyboard numpad calculator
balance scales equals approximate-equals not-equals divide plus-minus greater less member not-member subset superset not-subset not-superset infinity equalizer faders sliders
stamp bandaids crown graduation-cap peace trophy check checks seal certificate stamp prohibit x minus plus cross ticket medal shield police-car clipboard-text
flash exclamation-mark info lamp question traffic-signal warning camera flashlight lightning lightbulb headlights sun sparkle shooting-star lighthouse confetti fire-extinguisher siren notification star
focus binoculars magnifying-glass crosshair gps target microscope detective eyeglasses sunglasses goggles security-camera webcam projector-screen video-camera frame-corners bounding-box crop image images panorama vignette virtual-reality
charge hard-drives battery cell-signal thermometer hourglass chart ranking charging-station plug gas-pump funnel hard-drive database memory sim-card cpu graphics-card solar
broadcast dna dots voicemail broadcast airplay bluetooth cell-tower contactless-payment megaphone rss radio screencast speaker network share flow-arrow git graph tree-structure tree-view usb circuitry
speak chat chats quotes microphone music headphones headset waveform wave piano-keys guitar cassette-tape
buzz bomb alarm call-bell vibrate phone device-mobile device-tablet game-controller joystick engine bug
press cursor mouse toggle hand-tap hand-pointing thumbs dot power play-pause pause stop record option command control eject-simple paperclip puzzle-piece lego floppy-disk
float hair-dryer air-traffic-control balloon ghost cloud parachute flying-saucer drone butterfly feather bird moon rainbow snowflake wind alien
launch airplane rocket paper-plane meteor airplane-takeoff
roll log pill bicycle bus car truck ambulance bulldozer train tram trolley subway cable-car taxi tractor fire-truck scooter van jeep moped motorcycle baby-carriage wheelchair shopping-cart suitcase-rolling
bounce basketball baseball football soccer-ball volleyball tennis-ball golf bowling-ball boules beach-ball ping-pong dice racquet
sail boat sailboat fish shrimp waves swimming-pool island lifebuoy
drop avocado cherries pepper tooth acorn anchor drop egg map-pin push-pin needle shovel shower package shipping-container
hang bone bookmark bookmarks dress hoodie pants sock t-shirt towel bag briefcase handbag coat-hanger backpack basket suitcase shopping-bag tote belt lamp-pendant tag key medal-military signpost flag
nod beanie chef-hat cowboy-hat finn-the-human hard-hat visor user users person student baby mask smiley robot cat dog horse rabbit cow skull face-mask person-simple-circle
stride boot sneaker high-heel footprints paw-print person-simple-run person-simple-walk person-simple-hike person-simple-bike hand hands handshake
strike film-slate axe hammer gavel sword knife fork-knife scissors boxing-glove barbell broom magic-wand cricket hockey ping crane
pour pipe coffee beer brandy cheers champagne martini wine bowl flask jar pint-glass tea-bag tip-jar bathtub cooking-pot test-tube paint-bucket gas-can toilet spray-bottle syringe eyedropper
rise bread cigarette hamburger ice-cream popcorn popsicle plant tree flower potted-plant leaf clover carrot grains cactus campfire fire flame cake steam mountains
draw placeholder rug traffic-sign pencil pen signature scribble paint-brush paint-roller eraser highlighter marker-circle line bezier-curve vector path lasso compass-tool chalkboard blueprint
build armchair bed chair couch desk fallout-shelter lectern picnic-table seat stool court-basketball bank barn bridge building buildings castle church city factory farm garage hospital house mosque nuclear-plant office-chair park storefront synagogue warehouse wall tent tipi ladder stairs steps road traffic-cone barricade
open archive box door dresser gift mailbox app-window browser browsers laptop desktop computer-tower monitor devices device-rotate picture-in-picture presentation printer television video vault lockers treasure-chest toolbox umbrella seatbelt tray oven washing-machine
deal cheese cookie onigiri orange pizza coin coins money cash-register credit-card piggy-bank poker-chip club spade diamonds diamond stack copy swatches palette
orbit empty virus circle circles square squares triangle rectangle polygon octagon pentagon hexagon cube sphere cylinder asterisk angle pentagram parallelogram
`
const roots=new Map()
for(const row of vocabulary.trim().split('\n')){
  const [verb,...words]=row.split(/ +/)
  for(const w of words){
    if(roots.has(w))throw Error('duplicate '+w)
    roots.set(w,verb)
  }
}
export function intent(n){
  if(/-logo(-simple)?$/.test(n))return 'mark'
  for(let s=n;s;s=s.split('-').slice(0,-1).join('-'))if(roots.has(s))return roots.get(s)
  throw Error('unassigned '+n)
}
export function audit(names){
  const unused=[...roots.keys()].filter(w=>!names.some(n=>n===w||n.startsWith(w+'-')))
  const missing=names.filter(n=>{try{intent(n)}catch{return true}})
  console.log({unused:unused.join(' '),missing:missing.join(' ')})
}
