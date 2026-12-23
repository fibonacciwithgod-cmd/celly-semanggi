import json, urllib.request, time, sys, pathlib
HOST="http://127.0.0.1:8188"
def post(path,data):
    req=urllib.request.Request(HOST+path,data=json.dumps(data).encode(),headers={"Content-Type":"application/json"})
    return json.load(urllib.request.urlopen(req,timeout=60))
def get(path):
    return json.load(urllib.request.urlopen(HOST+path,timeout=60))
def workflow(image,prompt,negative,seed,length,prefix,width=384,height=672,steps=16):
    return {"prompt":{
    "1":{"class_type":"UNETLoader","inputs":{"unet_name":"wan2.1_vace_1.3B_preview_fp16.safetensors","weight_dtype":"fp8_e4m3fn"}},
    "2":{"class_type":"CLIPLoader","inputs":{"clip_name":"umt5_xxl_fp8_e4m3fn_scaled.safetensors","type":"wan"}},
    "3":{"class_type":"VAELoader","inputs":{"vae_name":"wan_2.1_vae.safetensors"}},
    "4":{"class_type":"CLIPTextEncode","inputs":{"clip":["2",0],"text":prompt}},
    "5":{"class_type":"CLIPTextEncode","inputs":{"clip":["2",0],"text":negative}},
    "6":{"class_type":"LoadImage","inputs":{"image":image}},
    "7":{"class_type":"WanVaceToVideo","inputs":{"positive":["4",0],"negative":["5",0],"vae":["3",0],"width":width,"height":height,"length":length,"batch_size":1,"strength":1.0,"reference_image":["6",0]}},
    "8":{"class_type":"ModelSamplingSD3","inputs":{"model":["1",0],"shift":8.0}},
    "9":{"class_type":"KSampler","inputs":{"model":["8",0],"seed":seed,"steps":steps,"cfg":6.0,"sampler_name":"euler","scheduler":"simple","positive":["7",0],"negative":["7",1],"latent_image":["7",2],"denoise":1.0}},
    "10":{"class_type":"VAEDecode","inputs":{"samples":["9",0],"vae":["3",0]}},
    "11":{"class_type":"SaveAnimatedWEBP","inputs":{"images":["10",0],"filename_prefix":prefix,"fps":16.0,"lossless":False,"quality":90,"method":"default"}}
    }}
def run(image,prompt,negative,seed,length,prefix):
    res=post("/prompt",workflow(image,prompt,negative,seed,length,prefix))
    pid=res["prompt_id"]; print("prompt_id",pid,flush=True); t=time.time()
    while True:
        h=get("/history/"+pid)
        if pid in h:
            print("done sec",round(time.time()-t,1)); print(json.dumps(h[pid].get("outputs",{}))[:2000])
            st=h[pid].get("status",{}); print("status",st)
            return h[pid]
        if time.time()-t>3600: raise TimeoutError(pid)
        print("waiting",round(time.time()-t),"s",flush=True); time.sleep(20)
