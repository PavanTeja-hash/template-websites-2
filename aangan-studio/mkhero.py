# hero reel: 4 s clips, high quality. Landscape 1920x1080 for wide screens, portrait 1080x1920 for phones.
import subprocess, os, sys
R='/home/claude/aangan/'; os.makedirs(R+'public/video/h',exist_ok=True)
def cut(src, name, start, portrait, crop=None):
    f=R+'raw/video/'+src+'.mp4'
    if not os.path.exists(f): print('missing',src); return
    vf=(crop+',' if crop else '')+('scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920' if portrait else 'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080')+',fps=30'
    out=f'{R}public/video/h/{name}.mp4'
    subprocess.run(['ffmpeg','-y','-v','error','-ss',str(start),'-t','4.2','-i',f,'-vf',vf,'-an','-c:v','libx264','-preset','slow','-crf','19','-profile:v','high','-pix_fmt','yuv420p','-movflags','+faststart',out],check=True)
    subprocess.run(['ffmpeg','-y','-v','error','-ss','0.1','-i',out,'-frames:v','1','-q:v','2',f'{R}public/video/h/{name}.jpg'],check=True)
    print(name, round(os.path.getsize(out)/1e6,2),'MB')
# landscape reel
cut('v-pool','l1',2,False); cut('v-salon','l2',1,False); cut('v-dining','l3',1,False); cut('v-lounge','l4',2,False)
# portrait reel (phones)
cut('v-living','p1',1,True); cut('v-stone','p2',1,True); cut('v-bedroom','p3',1,True); cut('v-pool','p4',2,True,'crop=ih*9/16:ih')
