# HD photos -> img/p/{name}-1200.jpg and -2400.jpg ; videos -> video/{name}.mp4 (12 s loop, no audio) + poster
import os, subprocess, glob
from PIL import Image, ImageOps
R='/home/claude/aangan/'; os.makedirs(R+'public/img/p',exist_ok=True); os.makedirs(R+'public/video',exist_ok=True)
for f in sorted(glob.glob(R+'raw/photos/*.jpg')):
    n=os.path.basename(f)[:-4]; im=ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    for w in (1200,2400):
        s=min(1,w/im.width); (im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS) if s<1 else im).save(f'{R}public/img/p/{n}-{w}.jpg',quality=82 if w==2400 else 80,optimize=True,progressive=True)
    print('photo',n,im.size)
for f in sorted(glob.glob(R+'raw/video/*.mp4')):
    n=os.path.basename(f)[:-4]; out=f'{R}public/video/{n}.mp4'
    probe=subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split(',')
    w,h=int(probe[0]),int(probe[1]); scale='scale=1920:-2' if w>=h else 'scale=-2:1920'
    subprocess.run(['ffmpeg','-y','-v','error','-ss','1','-t','12','-i',f,'-vf',scale+',fps=30','-an','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',out],check=True)
    subprocess.run(['ffmpeg','-y','-v','error','-ss','0.5','-i',out,'-frames:v','1','-q:v','3',f'{R}public/video/{n}.jpg'],check=True)
    print('video',n,w,h,round(os.path.getsize(out)/1e6,1),'MB')
