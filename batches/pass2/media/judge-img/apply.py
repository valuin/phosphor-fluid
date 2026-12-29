import sys
def ap(f, new):
    L=open(f).read().split('\n'); seen=set()
    for i,l in enumerate(L):
        k=l.split(':')[0]
        if k in new: L[i]=f'{k}: {new[k]}'; seen.add(k)
    assert seen==set(new), set(new)-seen
    open(f,'w').write('\n'.join(L))
S='src/scores/'
def P(t): return dict(x.split(': ',1) for x in t.strip().split('\n'))
ap(S+'media.txt',P("""
cassette-tape: all slide 0,12 0-36 ; line 4,5 flow 1 12-92 ; 3 pop -16 16-90 ; 2 pop 16 16-90 ; pour down on 1
copyleft: line 1 flow 1 0-86 ; fill 1 draw 4-84 ; pour out @128,128 0-36
copyright: line 1 flow 1 0-86 ; fill 1 draw 4-84 ; pour out @128,128 0-36
faders-horizontal: line 4 slide -32,0 0-74 ; line 1 pinch 29 @40,80 0-74 ; line 0 pinch -100 @216,80 0-74 ; line 5 slide 32,0 16-90 ; line 3 pinch -67 @40,176 16-90 ; line 2 pinch 33 @216,176 16-90 ; fill 1,4 pinch 20 @40,80 0-74 ; fill 0 pinch -72 @216,80 0-74 ; fill 3,5 pinch -34 @40,176 16-90 ; fill 2 pinch 19 @216,176 16-90 ; pour right on 1
film-strip: all slide -16,0 0-48 ; all slide -20,0 42-90 ; line 1 slide -14,0 0-48 ; pour left through on 2
image: line 2,3 flow 1 0-84 ; all slide 0,-8 0-66 ; 1 slide 0,-14 10-85 ; 1 pop 36 15-80 ; pour out @156,100 on 4
image-square: line 2 flow 1 0-84 ; all slide 0,-8 0-66 ; 1 slide 0,-12 10-82 ; 1 pop 34 15-80 ; pour out @96,96 on 4
music-notes-plus: 3 pop 30 @80,196 0-50 ; 2 pop 34 @208,164 22-74 ; 0,1 pop 32 @200,48 36-88 ; pour right on 2
newspaper-clipping: all slide 0,-8 0-60 ; 3 pop 20 @88,128 0-52 ; 1/2 draw 12-88 ; pour right on 2
panorama: all slide -10,0 0-80 ; 1 slide -56,-12 0-88 ; 1 pop 30 10-80 ; pour left on 2
piano-keys: 4 dip -38 @92,40 0-40 ; 3 dip -38 @164,40 24-64 ; 4 dip -38 @92,40 50-90 ; pour down on 2
piano-keys@bold: 3,4 dip -26 @128,40 0-46 ; 3,4 dip -26 @128,40 44-90
playlist: 0/1/2 slide 16,0 0-72 ; 3,4 slide 0,-18 15-68 ; 3,4 swing 16 @176,192 20-92 ; pour right on 1
queue: 0/1/2 slide 0,-18 0-70 ; 3 pop 26 @208,160 26-84 ; pour up on 2
skip-back: line 1 slide 20,0 0-34 ; all jab -20,0 18-86 ; pour left through on 2
skip-back-circle: line 1 slide 14,0 0-34 ; 1,2 jab -14,0 18-86 ; pour left through on 2
skip-forward: line 1 slide -20,0 0-34 ; all jab 20,0 18-86 ; pour right through on 2
skip-forward-circle: line 1 slide -14,0 0-34 ; 1,2 jab 14,0 18-86 ; pour right through on 2
speaker-none: 0,1 jab 8,0 0-60 ; pour right on 1
speaker-simple-none: 0 jab 8,0 0-60 ; pour right on 1
waveform: 0/3 dip -80 0-60 ; 1/2/4 dip 78 3-86 ; 0/3 dip -70 42-92 ; pour right on 1
waveform-slash: 0,2,3,4,5,6,7 dip 60 @128,128 0-82 ; 1 pop 11 @128,128 20-75 ; pour right on 1
"""))
ap(S+'time.txt',P("""
calendar-blank: 1,2 slide 0,-10 0-40 ; all swing 8 @128,40 14-92 ; pour down on 1
calendar-check: 1,2 slide 0,-12 0-45 ; line 4 flow 1 10-88 ; fill 4 draw 10-85 ; 0,3 squash 5 @128,216 40-90 ; pour down on 1
calendar-dots: 1,2 slide 0,-10 0-40 ; 4/5/6/7/8 pop 50 10-92 ; 0,3 squash 5 @128,216 45-92 ; pour down on 1
calendar-minus: 1,2 slide 0,-10 0-40 ; 4 pinch 60 @left 10-78 ; 0,3 squash 5 @128,216 45-92 ; pour down on 1
calendar-plus: 1,2 slide 0,-12 0-40 ; 4,5 turn 90 @128,152 10-82 ; 4,5 pop 30 @128,152 10-75 ; pour down on 1
clock-afternoon: 1 turn 360 @128,128 0-90 ; pour sweep @128,128 on 1
clock-countdown: 4/3/2 blink 100 0-88 ; 4/3/2 pop -58 0-88 ; 1 turn -360 @128,128 0-88 ; pour unsweep @128,128 on 3
clock-countdown@bold: 2/3 blink 100 0-88 ; 2/3 pop -58 0-88 ; 1 turn -360 @128,128 0-88
hourglass-medium: all tilt -8 @128,128 0-46 ; 2 stretch 0,24 @top 8-74 ; 3 slide 0,14 14-82 ; 3 pinch 30 @128,88 14-82 ; pour down wet on 3
hourglass-simple-medium: all tilt -8 @128,128 0-46 ; 2 stretch 0,24 @top 8-74 ; 3 slide 0,14 14-82 ; 3 pinch 34 @128,80 14-82 ; pour down wet on 3
"""))
