import json, pathlib, subprocess, concurrent.futures
p=pathlib.Path(__file__).resolve().parent; d=p/'audio';d.mkdir(exist_ok=True)
subprocess.run(['node',str(p/'build-audio.js'),str(p/'phrases-temp.json')],check=True,cwd=p)
phrases=json.loads((p/'phrases-temp.json').read_text()); (p/'phrases-temp.json').unlink()
def render(it):
 i,t=it; f=d/f'{i:04}.mp3';
 wav=subprocess.check_output(['espeak','-v','fr-be','-s','145','-p','48','--stdout',t.replace('’',"'")])
 subprocess.run(['lame','--silent','-m','m','-b','32','-',str(f)],input=wav,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
 return t,'audio/'+f.name
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool: mapping=dict(pool.map(render,enumerate(phrases)))
(p/'audio.js').write_text('window.MathAudio='+json.dumps(mapping,ensure_ascii=False,separators=(',',':'))+';\n')
print('Audio:',len(mapping),'phrases')
