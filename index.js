function createShader(gl, type, source) {
  var shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  var success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
  if (success) {
    return shader;
  }
 
  console.log(gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
}
function createProgram(gl, vertexShader, fragmentShader) {
  var program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  var success = gl.getProgramParameter(program, gl.LINK_STATUS);
  if (success) {
    return program;
  }
 
  console.log(gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
}

function loadTextFile(path){
    return new Promise((resolve, reject) => {
        fetch(path)
        .then(response => response.text(), reject)
        .then(data => resolve(data), reject);
    });
}

class vec2 {
  constructor(a,b) {
    this.x = a;
    this.y = b;
  }
  add(b) {
    return new vec2(this.x+b.x,this.y+b.y);
  }
  sub(b) {
    return new vec2(this.x-b.x,this.y-b.y);
  }
  mult(b) {
    return new vec2(this.x*b.x,this.y*b.y)
  }
  div(b) {
    return new vec2(this.x/b.x, this.y/b.y);
  }
  //component wise
  abs() {
    return new vec2(Math.abs(this.x),Math.abs(this.y));
  }
  norm() {
    return Math.sqrt(this.x**2+this.y**2);
  }
  addC(c) {
    return new vec2(this.x+c, this.y+c);
  }
  divC(b) {
    return new vec2(this.x/b,this.y/b);
  }
  pow(a) {
    return new vec2(this.x**a,this.y**a);
  }
  multC(c) {
    return new vec2(this.x*c,this.y*c);
  }
  set(a) {
    this.x = a.x;
    this.y = a.y;
  }
}

class vec3 {
  constructor(a,b,c) {
    this.x = a;
    this.y = b;
    this.z = c;
  }
  add(b) {
    return new vec2(this.x+b.x,this.y+b.y,this.z+b.z);
  }
  sub(b) {
    return new vec2(this.x-b.x,this.y-b.y,this.z-b.z);
  }
  //component wise, not dot or cross
  mult(b) {
    return new vec2(this.x*b.x,this.y*b.y,this.z*b.z);
  }
  div(b) {
    return new vec2(this.x/b.x, this.y/b.y, this.z/b.z);
  }
  //component wise
  abs() {
    return new vec2(Math.abs(this.x),Math.abs(this.y),Math.abs(this.z));
  }
  norm() {
    return Math.sqrt(this.x**2+this.y**2+this.z**2);
  }
  addC(c) {
    return new vec2(this.x+c, this.y+c,this.z+c);
  }
  divC(b) {
    return new vec2(this.x/b,this.y/b,this.z/b);
  }
  pow(a) {
    return new vec2(this.x**a,this.y**a,this.z**a);
  }
  multC(c) {
    return new vec2(this.x*c,this.y*c,this.z*c);
  }
  set(a) {
    this.x = a.x;
    this.y = a.y;
    this.z = a.z;
  }
}

class vec4 {
  constructor(a,b,c,d) {
    this.x = a;
    this.y = b;
    this.z = c;
    this.w = d;
    this.xy = new vec2(a,b);
    this.xyz = new vec3(a,b,c);
    this.zw = new vec2(c,d);
  }
  add(b) {
    return new vec2(this.x+b.x,this.y+b.y,this.z+b.z, this.w+b.w);
  }
  sub(b) {
    return new vec2(this.x-b.x,this.y-b.y,this.z-b.z, this.w-b.w);
  }
  //component wise, not dot or cross
  mult(b) {
    return new vec2(this.x*b.x,this.y*b.y,this.z*b.z, this.w*b.w);
  }
  div(b) {
    return new vec2(this.x/b.x, this.y/b.y, this.z/b.z, this.w/b.w);
  }
  //component wise
  abs() {
    return new vec2(Math.abs(this.x),Math.abs(this.y),Math.abs(this.z),Math.abs(this.w));
  }
  norm() {
    return Math.sqrt(this.x**2+this.y**2+this.z**2+this.w**2);
  }
  addC(c) {
    return new vec2(this.x+c, this.y+c,this.z+c,this.w+c);
  }
  divC(b) {
    return new vec2(this.x/b,this.y/b,this.z/b,this.w/b);
  }
  //component wise
  pow(a) {
    return new vec2(this.x**a,this.y**a,this.z**a,this.w**a);
  }
  multC(c) {
    return new vec2(this.x*c,this.y*c,this.z*c,this.w*c);
  }
  set(a) {
    this.x = a.x;
    this.y = a.y;
    this.z = a.z;
    this.w = a.w;
    this.xy = new vec2(a.x,a.y);
    this.xyz = new vec3(a.x,a.y,a.z);
    this.zw = new vec2(a.z,a.w);
    return this;
  }
}

const vertSource = await loadTextFile("../vert.glsl");
const fragSource = await loadTextFile("../frag.glsl");

var vertices = [
    1.0, 1.0, 0.0,
    -1.0, 1.0, 0.0,
    -1.0, -1.0, 0.0,
    1.0, -1.0, 0.0
];


var canvas;
var gl;
var vertShader;
var fragShader;
var program;
var posAttrLocation; 
var posBuffer;

var uniformLoc;
//xy, xy
var region = new vec4(-2.0,-2.0,2.0,2.0);

var nRegionTemp = new vec2(0,0);

main();
function main() {

    canvas = document.getElementById("mainCanvas");
    gl = canvas.getContext('webgl2');

    function getMousePos(canvas, evt) {
        var rect = canvas.getBoundingClientRect();
        return {
            x: evt.clientX - rect.left,
            y: evt.clientY - rect.top
        };
    }
    canvas.addEventListener('mousedown', function(evt) {
        var mousePos = getMousePos(canvas, evt);
        var nMousePos = new vec2(mousePos.x/canvas.width,(canvas.height - mousePos.y)/canvas.height);
        var nRegion = (region.zw.sub(region.xy)).mult(nMousePos).add(region.xy);
        nRegionTemp.x  = nRegion.x;
        nRegionTemp.y = nRegion.y;
        console.log('Mouse position: ' + nRegion.x + ',' + nRegion.y);
    }, false);
    canvas.addEventListener('mouseup', function(evt) {
        var mousePos = getMousePos(canvas, evt);
        var nMousePos = new vec2(mousePos.x/canvas.width,(canvas.height - mousePos.y)/canvas.height);
        var nRegion = (region.zw.sub(region.xy)).mult(nMousePos).add(region.xy);
        region.set(new vec4(nRegionTemp.x,nRegionTemp.y,nRegion.x,nRegion.y));
        console.log(region.set(new vec4(nRegionTemp.x,nRegionTemp.y,nRegion.x,nRegion.y)));
        console.log('Mouse position: ' + region.z + ',' + region.w);
        update();
    },false);
    if (gl === null) {
        alert(
          "browser doesn't support webgl2",
        );
        return;
    }
    vertShader = createShader(gl, gl.VERTEX_SHADER, vertSource);
    fragShader = createShader(gl, gl.FRAGMENT_SHADER, fragSource);
    program = createProgram(gl, vertShader, fragShader);
    gl.useProgram(program);
    
    posAttrLocation = gl.getAttribLocation(program, "pos"); 
    posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    uniformLoc = gl.getUniformLocation(program, "region");
    gl.uniform4f(uniformLoc,region.x,region.y,region.z,region.w);


    //redner loop (will be cut elsewhere later)
    gl.viewport(0,0, gl.canvas.width, gl.canvas.height);

    gl.clearColor(0.0,0.0,0.0,1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.enableVertexAttribArray(posAttrLocation);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.vertexAttribPointer(posAttrLocation, 3, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
}

function update() {
    gl.uniform4f(uniformLoc,region.x,region.y,region.z,region.w);
    gl.viewport(0,0, gl.canvas.width, gl.canvas.height);

    gl.clearColor(0.0,0.0,0.0,1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(program);
    gl.enableVertexAttribArray(posAttrLocation);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.vertexAttribPointer(posAttrLocation, 3, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    
};