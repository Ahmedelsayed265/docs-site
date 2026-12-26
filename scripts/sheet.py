from PIL import Image
import os,sys
d=os.environ["TEMP"]+"/rewaq-qa/cap/docs-"
def sheet(ns,out,w,cols):
    im=[Image.open(d+n+".jpg") for n in ns]; im=[i.resize((w,int(i.height*w/i.width))) for i in im]; h=max(i.height for i in im)
    s=Image.new("RGB",(cols*(w+8),-(-len(im)//cols)*(h+8)),"red")
    for k,i in enumerate(im): s.paste(i,((k%cols)*(w+8),(k//cols)*(h+8)))
    s.save(d+out+".jpg")
out,w,cols,*ns=sys.argv[1:]; sheet(ns,out,int(w),int(cols))
