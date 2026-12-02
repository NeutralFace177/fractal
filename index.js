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
    if (arguments.length==0) {
        this.x = 0;
        this.y = 0;
    } else if (arguments.length==1) {
        this.x = a.x;
        this.y = a.y;
    } else {
        this.x = a;
        this.y = b;
    }
  }
  add(a,b) {
    if (arguments.length == 1) {
        return new vec2(this.x+a.x,this.y+a.y);
    }
    return new vec2(this.x+a,this.y+b);
  }
  addSelf(a,b) {
    if (arguments.length == 1) {
        this.x += a.x;
        this.y += a.y;
        return this;    
    }
    this.x += a;
    this.y += b;
    return this;
  }
  sub(a,b) {
    if (arguments.length == 1) {
        return new vec2(this.x-a.x,this.y-a.y);
    }
    return new vec2(this.x-a, this.y-b);
  }
  subSelf(a,b) {
    if (arguments.length == 1) {
        this.x -= a.x;
        this.y -= a.y;
        return this;
    } 
    this.x -= a;
    this.y -= b;
    return this;
  }
  mult(a,b) {
    if (arguments.length == 1) {
        return new vec2(this.x*a.x,this.y*a.y);
    }
    return new vec2(this.x*a,this.y*b);
  }
  multSelf(a,b) {
    if (arguments.length == 1) {
        this.x*=a.x;
        this.y*=a.y;
        return this;
    }
    this.x*=a;
    this.y*=b;
    return this;
  }
  div(a,b) {
    if (arguments.length == 1) {
        return new vec2(this.x/a.x, this.y/a.y);
    }
    return new vec2(this.x/a,this.y/b);
  }
  divSelf(a,b) {
    if (arguments.length == 1) {
        this.x /= a.x;
        this.y /= a.y;
        return this;
    }
    this.x /= a;
    this.y /= b;
    return this;
  }
  //component wise
  abs() {
    return new vec2(Math.abs(this.x),Math.abs(this.y));
  }
  absSelf() {
    this.x = Math.abs(this.x);
    this.y = Math.abs(this.y);
    return this;  
  }
  norm() {
    return Math.sqrt(this.x**2+this.y**2);
  }
  addC(c) {
    return new vec2(this.x+c, this.y+c);
  }
  addCSelf(c) {
    this.x += c;
    this.y += c;
    return this;
  }
  divC(c) {
    return new vec2(this.x/c,this.y/c);
  }
  divCSelf(c) {
    this.x /= c;
    this.y /= c;
    return this;
  }
  pow(c) {
    return new vec2(this.x**c,this.y**c);
  }
  powSelf(c) {
    this.x **= c;
    this.y **= c;
    return this;
  }
  multC(c) {
    return new vec2(this.x*c,this.y*c);
  }
  multCSelf(c) {
    this.x *= c;
    this.y *= c;
    return this;
  }
  set(a,b) {
    if (arguments.length==1) {
        this.x = a.x;
        this.y = a.y;
    } else {
        this.x = a;
        this.y = b;
    }
    return this;
  }
}

class vec3 {
  constructor(a,b,c) {
    if (arguments.length==0) {
        this.x = 0;
        this.y = 0;
        this.z = 0;
        this.xy = new vec2();
        this.yz = new vec2();
    } else if (arguments.length==1) {
        this.x = a.x;
        this.y = a.y;
        this.z = a.z;
        this.xy = new vec2().set(a.xy);
        this.yz = new vec2().set(a.yz);
    } else {
        this.x = a;
        this.y = b;
        this.z = c;
        this.xy = new vec2(a,b);
        this.yz = new vec2(b,c);
    }
  }
  add(b) {
    return new vec3(this.x+b.x,this.y+b.y,this.z+b.z);
  }
  sub(b) {
    return new vec3(this.x-b.x,this.y-b.y,this.z-b.z);
  }
  //component wise, not dot or cross
  mult(b) {
    return new vec3(this.x*b.x,this.y*b.y,this.z*b.z);
  }
  div(b) {
    return new vec3(this.x/b.x, this.y/b.y, this.z/b.z);
  }
  //component wise
  abs() {
    return new vec3(Math.abs(this.x),Math.abs(this.y),Math.abs(this.z));
  }
  norm() {
    return Math.sqrt(this.x**2+this.y**2+this.z**2);
  }
  addC(c) {
    return new vec3(this.x+c, this.y+c,this.z+c);
  }
  divC(b) {
    return new vec3(this.x/b,this.y/b,this.z/b);
  }
  pow(a) {
    return new vec3(this.x**a,this.y**a,this.z**a);
  }
  multC(c) {
    return new vec3(this.x*c,this.y*c,this.z*c);
  }
  set(a) {
    this.x = a.x;
    this.y = a.y;
    this.z = a.z;
    return this;
  }
}

class vec4 {
  constructor(a,b,c,d) {
    if (arguments.length == 0) {
        this.x = 0;
        this.y = 0;
        this.z = 0;
        this.xy = new vec2();
        this.xyz = new vec3();
        this.zw = new vec2();
    } else if (arguments.length == 1) {
        this.x = a.x;
        this.y = a.y;
        this.z = a.z;
        this.w = a.w;
        this.xy = new vec2().set(a.xy);
        this.xyz = new vec3().set(a.xyz);
        this.zw = new vec2().set(a.zw);
    } else {
        this.x = a;
        this.y = b;
        this.z = c;
        this.w = d;
        this.xy = new vec2(a,b);
        this.xyz = new vec3(a,b,c);
        this.zw = new vec2(c,d);
    }
  }
  add(b) {
    return new vec4(this.x+b.x,this.y+b.y,this.z+b.z, this.w+b.w);
  }
  addSelf(a) {
    this.x+=a.x;
    this.y+=a.y;
    this.z+=a.z;
    this.w+=a.w;
    return this;
  }
  sub(b) {
    return new vec4(this.x-b.x,this.y-b.y,this.z-b.z, this.w-b.w);
  }
  subSelf(a) {
    this.x-=a.x;
    this.y-=a.y;
    this.z-=a.z;
    this.w-=a.w;
    return this;
  }
  //component wise, not dot or cross
  mult(b) {
    return new vec4(this.x*b.x,this.y*b.y,this.z*b.z, this.w*b.w);
  }
  multSelf(a) {
    this.x*=a.x;
    this.y*=a.y;
    this.z*=a.z;
    this.w*=a.w;
    return this;
  }
  div(b) {
    return new vec4(this.x/b.x, this.y/b.y, this.z/b.z, this.w/b.w);
  }
  divSelf(a) {
    this.x/=a.x;
    this.y/=a.y;
    this.z/=a.z;
    this.w/=a.w;
    return this;
  }
  //component wise
  abs() {
    return new vec4(Math.abs(this.x),Math.abs(this.y),Math.abs(this.z),Math.abs(this.w));
  }
  absSelf() {
    this.x = Math.abs(this.x);
    this.y = Math.abs(this.y);
    this.z = Math.abs(this.z);
    this.w = Math.abs(this.w);
    return this;
  }
  norm() {
    return Math.sqrt(this.x**2+this.y**2+this.z**2+this.w**2);
  }
  addC(c) {
    return new vec4(this.x+c, this.y+c,this.z+c,this.w+c);
  }
  addCSelf(c) {
    this.x+=c;
    this.y+=c;
    this.z+=c;
    this.w+=c;
    return this;
  }
  subC(c) {
    return new vec4(this.x-c,this.y-c,this.z-c,this.w-c);
  }
  subCSelf(c) {
    this.x-=c;
    this.y-=c;
    this.z-=c;
    this.w-=c;
  }
  divC(b) {
    return new vec4(this.x/b,this.y/b,this.z/b,this.w/b);
  }
  divCSelf(c) {
    this.x/=c;
    this.y/=c;
    this.z/=c;
    this.w/=c;
    return this;
  }
  //component wise
  pow(a) {
    return new vec4(this.x**a,this.y**a,this.z**a,this.w**a);
  }
  powSelf(c) {
    this.x**=c;
    this.y**=c;
    this.z**=c;
    this.w**=c;
    return this;
  }
  multC(c) {
    return new vec4(this.x*c,this.y*c,this.z*c,this.w*c);
  }
  multCSelf(c) {
    this.x*=c;
    this.y*=c;
    this.z*=c;
    this.w*=c;
    return this;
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
const vert1Source = await loadTextFile("../vert1.glsl");
const frag1Source = await loadTextFile("../frag1.glsl");

var vertices = [
    0.5, 0.5, 0.0,
    -0.5, 0.5, 0.0,
    -0.5, -0.5, 0.0,
    0.5, -0.5, 0.0
];


var canvas;
var gl;
var vertShader;
var fragShader;
var vert1Shader;
var frag1Shader;
var program;
var program1;
var posAttrLocation; 
var posBuffer;

var uniformLoc;
//xy, xy
var region = new vec4(-2.0,-2.0,2.0,2.0);

var nRegionP1 = new vec2(0,0);
var tempMousePos;

var mouseDown = false;

main();

function regionSelectKeepAspectRatio(p1, p2, np1, np2, keepCenter) {
  if (keepCenter) {
    var a = p2.x-p1.x;
    var b = p1.y-p2.y;
    np1.set(p1);
    np2.set(p2);
    var canvasAspectRatio = canvas.width/canvas.height;
    if (Math.abs(a/b) < canvasAspectRatio) {
      np1.subSelf(new vec2(b*canvasAspectRatio-a,0).multC(0.5));
      np2.addSelf(new vec2(b*canvasAspectRatio-a,0).multC(0.5));
    } else {
      np1.addSelf(new vec2(0,a*(1/canvasAspectRatio)-b).multC(0.5));
      np2.subSelf(new vec2(0,a*(1/canvasAspectRatio)-b).multC(0.5));
    } 
  } else {
    var a = p1.x-p2.x;
    var b = p2.y-p1.y;
    np1.set(p1);
    np2.set(p2);
    var canvasAspectRatio = canvas.width/canvas.height;
    console.log(a*(1/canvasAspectRatio)-b);
    if (Math.abs(a/b) < canvasAspectRatio) {
      //tempP1.addSelf(new vec2(b*canvasAspectRatio-a,0).multC(0.5));
      np2.subSelf(new vec2(b*canvasAspectRatio-a,0));
    } else {
      //tempP1.subSelf(new vec2(0,a*(1/canvasAspectRatio)-b).multC(0.5));
      np2.addSelf(new vec2(0,a*(1/canvasAspectRatio)-b));
    } 
  }
}

function main() {

    canvas = document.getElementById("mainCanvas");
    gl = canvas.getContext('webgl2');
    if (gl === null) {
        alert(
          "browser doesn't support webgl2",
        );
        return;
    }
    function getMousePos(canvas, evt) {
        var rect = canvas.getBoundingClientRect();
        return {
            x: evt.clientX - rect.left,
            y: evt.clientY - rect.top
        };
    }
    canvas.addEventListener('mousemove', function(evt) {
      if (mouseDown) {
        var mousePos = getMousePos(canvas, evt);
        var nMousePos = new vec2(mousePos.x/canvas.width,(canvas.height - mousePos.y)/canvas.height);
        var tempP1 = new vec2();
        var tempP2 = new vec2();
        regionSelectKeepAspectRatio(tempMousePos,nMousePos,tempP1,tempP2,true);
        vertices[0] = tempP1.x*2-1;
        vertices[1] = tempP1.y*2-1;
        vertices[3] = tempP1.x*2-1;
        vertices[4] = tempP2.y*2-1;
        vertices[6] = tempP2.x*2-1;
        vertices[7] = tempP2.y*2-1;
        vertices[9] = tempP2.x*2-1;
        vertices[10] = tempP1.y*2-1;
        update();
      }
    },false);
    canvas.addEventListener('mousedown', function(evt) {
        var mousePos = getMousePos(canvas, evt);
        var nMousePos = new vec2(mousePos.x/canvas.width,(canvas.height - mousePos.y)/canvas.height);
        nRegionP1 = (region.zw.sub(region.xy)).mult(nMousePos).add(region.xy);
        tempMousePos = nMousePos;
        console.log('Mouse position: ' + nRegionP1.x + ',' + nRegionP1.y);
        mouseDown = true;
    }, false);
    canvas.addEventListener('mouseup', function(evt) {
      mouseDown = false;
        var mousePos = getMousePos(canvas, evt);
        var nMousePos = new vec2(mousePos.x/canvas.width,(canvas.height - mousePos.y)/canvas.height);
        var nRegionP2 = (region.zw.sub(region.xy)).mult(nMousePos).add(region.xy);
        var tempP1 = new vec2();
        var tempP2 = new vec2();
        regionSelectKeepAspectRatio(nRegionP1,nRegionP2, tempP1, tempP2, true);
        var tempRegion = new vec4(tempP1.x,tempP2.y,tempP2.x,tempP1.y);
        region.set(tempRegion);
        vertices = [1,1,1,1,1,1,1,1,1];
        console.log(region);
        console.log('Mouse position: ' + nRegionP2.x + ',' + nRegionP2.y);
        update();
    },false);
    vertShader = createShader(gl, gl.VERTEX_SHADER, vertSource);
    fragShader = createShader(gl, gl.FRAGMENT_SHADER, fragSource);
    program = createProgram(gl, vertShader, fragShader);
    vert1Shader = createShader(gl, gl.VERTEX_SHADER, vert1Source);
    frag1Shader = createShader(gl, gl.FRAGMENT_SHADER, frag1Source);
    program1 = createProgram(gl, vert1Shader, frag1Shader);
    gl.useProgram(program1);
    
    posAttrLocation = gl.getAttribLocation(program1, "pos"); 
    posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    gl.useProgram(program);
    uniformLoc = gl.getUniformLocation(program, "region");
    gl.uniform4f(uniformLoc,region.x,region.y,region.z,region.w);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    //redner loop (will be cut elsewhere later)
    gl.viewport(0,0, gl.canvas.width, gl.canvas.height);

    gl.clearColor(0.0,0.0,0.0,1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.vertexAttribPointer(posAttrLocation, 3, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
}

function update() {
    gl.useProgram(program);
    gl.uniform4f(uniformLoc,region.x,region.y,region.z,region.w);
    gl.viewport(0,0, gl.canvas.width, gl.canvas.height);

    gl.clearColor(0.0,0.0,0.0,1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    gl.useProgram(program1);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(posAttrLocation);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.vertexAttribPointer(posAttrLocation, 3, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_FAN,0,4);
    
};