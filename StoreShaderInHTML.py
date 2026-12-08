from bs4 import BeautifulSoup

html = open("src/index.html", "r+")
vert = open("vert.glsl", "r").read()
frag = open("frag.glsl", "r").read()
frag1 = open("frag1.glsl", "r").read()

a = frag.split("///---END-HEADER---///")
fragHeader = a[0]
fragShader = a[1]
frag1Shader = frag1.split("///---END-HEADER---///")[1]

soup = BeautifulSoup(html.read(),"html.parser")
soup.find(id="fragHeader")['data-shader'] = fragHeader
soup.find(id="fragShader")['data-shader'] = fragShader
soup.find(id="frag1Shader")['data-shader'] = frag1Shader
soup.find(id="vertShader")['data-shader'] = vert
html.seek(0)
html.truncate()
html.write(soup.prettify())
