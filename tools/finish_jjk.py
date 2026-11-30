#!/usr/bin/env python3
"""Mux and validate the 96 s Paper Moon Black Flash master."""
import json, os, subprocess, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=os.path.join(ROOT,'qa/jjkrender'); FPS=60; EXPECT=5760
A=os.path.join(D,'a.h264'); W=os.path.join(D,'film.wav'); OUT=os.path.join(D,'paper-moon-black-flash.mp4')
def sh(x): return subprocess.run(x,capture_output=True,text=True)
def frames(f):
 r=sh(['ffprobe','-v','error','-select_streams','v:0','-count_frames','-show_entries','stream=nb_read_frames','-of','csv=p=0',f])
 try:return int(r.stdout.strip().split(',')[0])
 except:return -1
if not os.path.exists(A) or not os.path.exists(W): sys.exit('missing a.h264 or film.wav')
n=frames(A);print('frames',n,'expected',EXPECT)
if n!=EXPECT: sys.exit('frame count mismatch')
r=sh(['ffmpeg','-y','-r','60','-i',A,'-i',W,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',OUT])
if r.returncode: print(r.stderr[-1600:]);sys.exit(1)
p=sh(['ffprobe','-v','error','-show_entries','format=duration,size','-show_entries','stream=codec_type,codec_name,width,height,r_frame_rate','-of','json',OUT]);print(p.stdout.strip())
ln=sh(['ffmpeg','-i',OUT,'-af','loudnorm=I=-14:TP=-1:LRA=11:print_format=json','-f','null','-'])
s=ln.stderr;j=s[s.rfind('{'):s.rfind('}')+1]
try: print('loudness',json.loads(j))
except: print('loudness parse failed')
print('MASTER',OUT)
