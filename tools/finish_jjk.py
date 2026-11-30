#!/usr/bin/env python3
"""Mux, master and validate the 96 s Paper Moon Black Flash master."""
import json, os, re, subprocess, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D=os.path.join(ROOT,'qa/jjkrender'); FPS=60; EXPECT=5760
A=os.path.join(D,'a.h264'); W=os.path.join(D,'film.wav'); MW=os.path.join(D,'film-mastered.wav'); OUT=os.path.join(D,'paper-moon-black-flash.mp4')
def sh(x): return subprocess.run(x,capture_output=True,text=True)
def frames(f):
 r=sh(['ffprobe','-v','error','-select_streams','v:0','-count_frames','-show_entries','stream=nb_read_frames','-of','csv=p=0',f])
 try:return int(r.stdout.strip().split(',')[0])
 except:return -1
def loudness(path,args='print_format=json'):
 r=sh(['ffmpeg','-hide_banner','-i',path,'-af','loudnorm='+args,'-f','null','-'])
 s=r.stderr;m=re.search(r'\{\s*"input_i".*?\}',s,re.S)
 return json.loads(m.group(0)) if m else None
if not os.path.exists(A) or not os.path.exists(W): sys.exit('missing a.h264 or film.wav')
n=frames(A);print('frames',n,'expected',EXPECT)
if n!=EXPECT: sys.exit('frame count mismatch')
z=loudness(W,'I=-16:TP=-2.0:LRA=11:print_format=json')
if not z: sys.exit('loudness measurement failed')
af=f"loudnorm=I=-16:TP=-2.0:LRA=11:measured_I={z['input_i']}:measured_TP={z['input_tp']}:measured_LRA={z['input_lra']}:measured_thresh={z['input_thresh']}:offset={z['target_offset']}:linear=true"
r=sh(['ffmpeg','-y','-i',W,'-af',af,'-ar','48000','-c:a','pcm_f32le',MW])
if r.returncode: print(r.stderr[-1600:]);sys.exit(1)
r=sh(['ffmpeg','-y','-r','60','-i',A,'-i',MW,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',OUT])
if r.returncode: print(r.stderr[-1600:]);sys.exit(1)
p=sh(['ffprobe','-v','error','-show_entries','format=duration,size','-show_entries','stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate','-of','json',OUT]);print(p.stdout.strip())
print('loudness',loudness(OUT))
print('MASTER',OUT)
