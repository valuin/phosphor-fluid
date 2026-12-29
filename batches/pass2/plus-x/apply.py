# A plus never turns through an x, nor an x through a plus: the mark swells (and an x leans a little) instead.
import re
R='src/scores/'
NEW={
'communication':{'phone-plus':'0 tilt 8 @128,128 0-66 ; 1,2 pop 36 @176,80 8-76 ; pour up on 1','phone-x':'0,1 tilt 14 @176,80 0-60 ; 0,1 pop 30 @176,80 8-76 ; 2 jab 0,14 20-84 ; pour down on 3'},
'media':{'camera-plus':'0,1 pop 38 @128,136 0-75 ; all slide 0,-6 10-84 ; pour out @128,136 on 1'},
'security':{'shield-plus':'all jab 0,-14 0-66 ; 0,1 pop 36 @128,128 8-76 ; pour up on 1'},
'system':{'battery-plus':'0,1 pop 36 @116,128 2-68 ; all slide -7,0 28-82 ; pour right 12-58','battery-plus-vertical':'2,3 pop 36 @128,140 2-68 ; all slide 0,7 28-82 ; pour up 12-58',
 'bluetooth-x':'3,4 tilt 14 0-60 ; 3,4 pop 32 6-74 ; 0,1,2,5 jab -8,0 26-84 ; pour right 10-50','cell-signal-x':'0,1 tilt 14 0-60 ; 0,1 pop 44 6-74 ; line 6/5/4/2/3 dip 24 @bottom 16-86 ; pour right 10-50',
 'cloud-x':'1,2 tilt 14 0-60 ; 1,2 pop 30 6-74 ; 0 slide -6,0 24-84','cloud-x@bold':'1,2 tilt 14 0-60 ; 1,2 pop 30 6-74 ; 0 slide -6,0 24-84',
 'network-x':'6,7 tilt 14 0-60 ; 6,7 pop 38 6-74 ; 0/1 pop 14 22-86 ; pour down 10-52','wifi-x':'0,1 tilt 14 0-60 ; 0,1 pop 42 6-74 ; line 2/3/5/4 blink 55 10-86 ; pour out @128,204 10-54'},
'time':{'calendar-plus':'1,2 slide 0,-12 0-40 ; 4,5 pop 42 @128,152 10-78 ; all slide 0,6 34-88 ; pour down on 1'},
'office':{'file-cpp':'0 jab 0,12 0-54 ; 3,4/5,6 pop 34 12-88 ; pour right 8-58','file-cpp@bold':'0 jab 0,12 0-54 ; 3,4/5,6 pop 34 12-88'}}
before=[];after=[]
for f,m in NEW.items():
    s=open(R+f+'.txt').read()
    for k,v in m.items():
        s,n=re.subn('(?m)^'+re.escape(k)+':.*$',lambda x:(before.append(x[0]),f'{k}: {v}')[1],s); assert n==1,k; after.append(f'{k}: {v}')
    open(R+f+'.txt','w').write(s)
open('batches/pass2/plus-x/before.txt','w').write('\n'.join(before)+'\n'); open('batches/pass2/plus-x/after.txt','w').write('\n'.join(after)+'\n')
