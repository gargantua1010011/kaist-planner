import zipfile,re,sys,json
import xml.etree.ElementTree as ET
ns={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
def read(path):
    z=zipfile.ZipFile(path)
    ss=[]
    if 'xl/sharedStrings.xml' in z.namelist():
        for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si',ns):
            ss.append(''.join(t.text or '' for t in si.iter('{%s}t'%ns['m'])))
    sh=sorted(n for n in z.namelist() if n.startswith('xl/worksheets/sheet'))[0]
    rows=[]
    for r in ET.fromstring(z.read(sh)).iter('{%s}row'%ns['m']):
        d={}
        for c in r.findall('m:c',ns):
            col=re.match(r'[A-Z]+',c.get('r')).group(); v=c.find('m:v',ns)
            t=c.get('t')
            if t=='s' and v is not None: val=ss[int(v.text)]
            elif t=='inlineStr': val=''.join(x.text or '' for x in c.iter('{%s}t'%ns['m']))
            else: val=v.text if v is not None else ''
            d[col]=val
        rows.append(d)
    return rows
if __name__=='__main__':
    rows=read(sys.argv[1]); print(len(rows)); 
    for r in rows[:3]: print(r)
