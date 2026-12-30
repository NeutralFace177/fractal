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
  static ONE() {
    return new vec2(1,1);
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
    } else if (arguments.length == 2) {
      this.x = a.x;
      this.y = a.y;
      this.z = b.x;
      this.w = b.y;
      this.xy = new vec2().set(a);
      this.xyz = new vec3(a.x,a.y,b.x);
      this.zw = new vec2().set(b);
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

var vertices = [
    0.0, 0.0, 0.0,
    -0.0, 0.0, 0.0,
    -0.0, -0.0, 0.0,
    0.0, -0.0, 0.0
];

const vertSource = document.getElementById("vertShader").dataset.shader;
const fragHeader = document.getElementById("fragHeader").dataset.shader;
const fragSource = document.getElementById("fragShader").dataset.shader;
const frag1Source = document.getElementById("frag1Shader").dataset.shader;

var canvas;
var gl;
var juliaCanvas;
var gl2;
var juliaToggle;
var juliaMode;
var vertShader;
var fragShader;
var vert1Shader;
var frag1Shader;
var program;
var program1;
var posAttrLocation; 
var posBuffer;
var noCustomGLSL = "bool customFunction = false;\nvec2 mandelFunction(vec2 z, vec2 c, out float functionPower) {return z;}";
var customGLSL = "bool customFunction = true;\nvec2 mandelFunction(vec2 z, vec2 c, out float functionPower) {return cpow(z,2.)+c;}";

var uniformBuffer;
var juliaUniformBuffer;
var programJulia;

var programCustom;
var programJuliaCustom;

//xy, xy
var region = new vec4(-2.0,-2.0,2.0,2.0);
var zoom;
var position;
var nRegionP1 = new vec2(0,0);
var tempMousePos;
var fractalType = 0;
var mouseDown = false;
var fractalSelector;
var juliaCoord = new vec2(-1,-0.5);
var power = 2.;
var iters = 512;
var colSelect = 0;

var functionListDisplayed = false;
main();
 
function DataStruct(region,viewport,juliaCoord,iterations,escapeR,fractalType) {
  this.region = region;
  this.viewport = viewport;
  this.juliaCoord = juliaCoord;
  this.iterations = iterations;
  this.escapeR = escapeR;
  this.fractalType = fractalType;
  return this;
}

function regionToZoomPos(region) {
  var pos = new vec2((region.x+region.z)/2.0,(region.y+region.w)/2.0)
  return {"pos" : pos
    , "zoom" : (2.0*Math.SQRT2)/Math.sqrt((pos.x-region.x)**2.0+(pos.y-region.y)**2.0)};
}

function zoomPosToRegion(zoom, pos)  {
  return new vec4();
}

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

function setupProgram(gl, vert, frag) {
  var vertS = createShader(gl, gl.VERTEX_SHADER, vert);
  var fragS = createShader(gl, gl.FRAGMENT_SHADER, frag);
  return createProgram(gl, vertS, fragS);
}

function main() {
    canvas = document.getElementById("mainCanvas");
    juliaCanvas = document.getElementById("juliaCanvas");
    juliaToggle = document.getElementById("juliaToggle");
    fractalSelector = document.getElementById("fractalSelector");
    var customFunctionDiv = document.getElementById("codeInput");
    gl = canvas.getContext('webgl2');
    gl2 = juliaCanvas.getContext('webgl2');
    var htmlBody = document.getElementById('body');
    if (gl === null) {
        alert(
          "browser doesn't support webgl2",
        );
        return;
    }
    canvas.addEventListener('wheel', function (evt) {
      var midpoint = region.xy.add(region.zw).divC(2);
      //console.log(evt.deltaMode);
      var zoom = evt.deltaY;
      if (evt.deltaMode == 0) {
        zoom /= 1666.666667;
      } else if  (evt.deltaMode == 1) {
        zoom /= 100.;
      }
      var mousePos = getMousePos(canvas, evt);
      var nMousePos = new vec2(mousePos.x/canvas.clientWidth,(canvas.clientHeight - mousePos.y)/canvas.clientHeight);
      var mouseCoord = (region.zw.sub(region.xy)).mult(nMousePos).add(region.xy);

      var dist1 = region.xy.sub(midpoint);
      var dist2 = region.zw.sub(midpoint);

      var zoomCoeff1 = vec2.ONE().sub(mouseCoord.sub(midpoint).div(dist1));
      var zoomCoeff2 = vec2.ONE().sub(mouseCoord.sub(midpoint).div(dist2));

      //console.log("d1:" + dist1.x + ", " + dist1.y + "\nd2:" + dist2.x + ", " + dist2.y +
      //"\nc1:" + zoomCoeff1.x + ", " + zoomCoeff1.y + "\nc2:" + zoomCoeff2.x + ", " + zoomCoeff2.y + "\nzoom:" + zoom);

      region.set(new vec4(midpoint.add(dist1.mult(vec2.ONE().add(zoomCoeff1.multC(zoom))))
      ,midpoint.add(dist2.mult(vec2.ONE().add(zoomCoeff2.multC(zoom))))));

      var poszoom = regionToZoomPos(region);

      document.getElementById("positionting").innerHTML = "\tPos: " + poszoom.pos.x.toFixed(7) + " + " + poszoom.pos.y.toFixed(7) + "i" + " Zoom:" + poszoom.zoom.toExponential(3);

      updateGL1();
    });
    function getMousePos(canvas, evt) {
        var rect = canvas.getBoundingClientRect();
        return {
            x: evt.clientX - rect.left,
            y: evt.clientY - rect.top
        };
    }
    canvas.addEventListener('mousemove', function(evt) {
      var mousePos = getMousePos(canvas, evt);
      var nMousePos = new vec2(mousePos.x/canvas.clientWidth,(canvas.clientHeight - mousePos.y)/canvas.clientHeight);
      //console.log(nMousePos);
      var mouseCoords = (region.zw.sub(region.xy)).mult(nMousePos).add(region.xy);
      document.getElementById("coordting").innerHTML = "\tZ: " + mouseCoords.x.toFixed(7) + " + " + mouseCoords.y.toFixed(7) + "i" + " C:" + juliaCoord.x.toFixed(3) + " + " + juliaCoord.y.toFixed(3) + "i";
      if (mouseDown) {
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
        updateGL1();
      }
      if (evt.altKey) {
        juliaCoord = (region.zw.sub(region.xy)).mult(nMousePos).add(region.xy);
        updateGL2();
      }
    },false);
    document.getElementById('powerInput').addEventListener('change', function() {
      power = document.getElementById('powerInput').value;
      updateGL1();
      updateGL2();
    });
    document.getElementById('iterationInput').addEventListener('change', function() {
      iters = document.getElementById('iterationInput').value;
      updateGL1();
      updateGL2();
    });
    document.getElementById('colorSelect').addEventListener('change', function() {
      colSelect = document.getElementById('colorSelect').value;
      updateGL1();
      updateGL2();
    });
    document.getElementById("functionList").style = "display:none;";
    document.getElementById('collapseFunctionButton').addEventListener('click', function(e) {
      var btn = e.currentTarget;
      if (functionListDisplayed) {
        document.getElementById("functionList").style = "display:none;";
        functionListDisplayed = false;
        btn.querySelector(".collapseBtnImg").style = "transform: rotate(-90deg);";
      } else {
        document.getElementById("functionList").style = "display:auto;";
        functionListDisplayed = true;
        btn.querySelector(".collapseBtnImg").style = "transform: rotate(0deg);";
      }
    });
    juliaCanvas.addEventListener('mousemove', function(evt) {
      if (evt.altKey && juliaMode) {
        var mousePos = getMousePos(juliaCanvas, evt);
        var nMousePos = new vec2(mousePos.x/juliaCanvas.clientWidth,(juliaCanvas.clientHeight - mousePos.y)/juliaCanvas.clientHeight);
        juliaCoord = new vec2(4*nMousePos.x-2,4*nMousePos.y-2);
        updateGL1();
      }
    });
    canvas.addEventListener('mouseenter',function(evt) {
      htmlBody.style = "overflow:hidden";
    });
    canvas.addEventListener('mouseleave', function(evt) {
      htmlBody.style = "";
    });
    canvas.addEventListener('mousedown', function(evt) {
        var mousePos = getMousePos(canvas, evt);
        var nMousePos = new vec2(mousePos.x/canvas.clientWidth,(canvas.clientHeight - mousePos.y)/canvas.clientHeight);
        nRegionP1 = (region.zw.sub(region.xy)).mult(nMousePos).add(region.xy);
        tempMousePos = nMousePos;
        //console.log('Mouse position: ' + nRegionP1.x + ',' + nRegionP1.y);
        mouseDown = true;
    }, false);
    canvas.addEventListener('mouseup', function(evt) {
      mouseDown = false;
        var mousePos = getMousePos(canvas, evt);
        var nMousePos = new vec2(mousePos.x/canvas.clientWidth,(canvas.clientHeight - mousePos.y)/canvas.clientHeight);
        var nRegionP2 = (region.zw.sub(region.xy)).mult(nMousePos).add(region.xy);
        if (nRegionP1.x == nRegionP2.x && nRegionP1.y == nRegionP2.y) {
          return;
        }
        var tempP1 = new vec2();
        var tempP2 = new vec2();
        regionSelectKeepAspectRatio(nRegionP1,nRegionP2, tempP1, tempP2, true);
        var tempRegion = new vec4(tempP1.x,tempP2.y,tempP2.x,tempP1.y);
        region.set(tempRegion);
        vertices = [1,1,1,1,1,1,1,1,1];
        //console.log(region);
        //console.log('Mouse position: ' + nRegionP2.x + ',' + nRegionP2.y);
        updateGL1();
    },false);
    
    var compileCustomFuncShader = function(){
      customGLSL = "bool customFunction=true;\nvec2 mandelFunction(vec2 z, vec2 c, out float functionPower) {vec2 zn = vec2(0,0);" + document.getElementById("formulaInput").value+";return zn;}";
      programCustom = setupProgram(gl,vertSource,fragHeader+customGLSL+fragSource);
      programJuliaCustom = setupProgram(gl2,vertSource,fragHeader+customGLSL+fragSource);
      updateGL1();
      updateGL2();
    };
    fractalSelector.addEventListener("change",function(evt) {
      fractalType = fractalSelector.value;
      if (fractalType==-1) {
        customFunctionDiv.style = "display:block;"
      } else {
        customFunctionDiv.style="display:none;";
      }
      compileCustomFuncShader();
    });
    juliaToggle.addEventListener("change", function(evt) {
      juliaMode = juliaToggle.checked;
      updateGL1();
      updateGL2();
    });
    document.getElementById("compileCustomFormula").addEventListener("click",compileCustomFuncShader);
    
    //zoom highlight
    vert1Shader = createShader(gl, gl.VERTEX_SHADER, document.getElementById("selectVertShader").dataset.shader);
    frag1Shader = createShader(gl, gl.FRAGMENT_SHADER, document.getElementById("selectFragShader").dataset.shader);
    program1 = createProgram(gl, vert1Shader, frag1Shader);
    gl.useProgram(program1);
    posAttrLocation = gl.getAttribLocation(program1, "pos");
    posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    
    //normal and julia canvas
    program = setupProgram(gl, vertSource, fragHeader+noCustomGLSL+fragSource);
    programJulia = setupProgram(gl2, vertSource, fragHeader+noCustomGLSL+fragSource);

    uniformBuffer = setupBuffer(gl, program, uniformBuffer, false);
    juliaUniformBuffer = setupBuffer(gl2,programJulia,juliaUniformBuffer,true);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    //redner loop (will be cut elsewhere later)
    gl.viewport(0,0, gl.canvas.width, gl.canvas.height);

    gl.clearColor(0.0,0.0,0.0,1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.vertexAttribPointer(posAttrLocation, 3, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);

    gl2.viewport(0,0,gl2.canvas.width,gl2.canvas.height);
    gl2.clearColor(0,0,0,1);
    gl2.clear(gl2.COLOR_BUFFER_BIT);
    gl2.drawArrays(gl2.TRIANGLE_STRIP,0,4);
}

function setupBuffer(gl, program, buffer, julia) {
    gl.useProgram(program);
    var uniformLocation = gl.getUniformBlockIndex(program,"data");
    gl.uniformBlockBinding(program, uniformLocation, 0);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.UNIFORM_BUFFER,buffer);
    gl.bufferData(gl.UNIFORM_BUFFER, 4*8+4*5+4, gl.DYNAMIC_DRAW);
    gl.bindBufferRange(gl.UNIFORM_BUFFER, 0, buffer, 0, 4*8+4*5+4);
    updateBuffer(gl,buffer,julia);
    return buffer;
}

function updateBuffer(gl, buffer, julia) {
  //gl.useProgram(program);

  gl.bindBuffer(gl.UNIFORM_BUFFER,buffer);
  gl.bufferSubData(gl.UNIFORM_BUFFER, 0, new Float32Array([julia?-2:region.x,julia?-2:region.y,julia?2:region.z,julia?2:region.w,juliaCoord.x,juliaCoord.y,20000.0,power]));
  gl.bufferSubData(gl.UNIFORM_BUFFER, 4*8, new Int32Array([gl.canvas.width,gl.canvas.height,iters,fractalType,colSelect,julia^juliaMode]));
  gl.bindBuffer(gl.UNIFORM_BUFFER,null);
}

function updateGL1() {
  //console.log("upd");
  if (fractalType == -1) {
    gl.useProgram(programCustom);
  } else {
    gl.useProgram(program);
  }
    updateBuffer(gl,uniformBuffer,false);
    //gl.viewport(0,0, gl.canvas.width, gl.canvas.height);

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
function updateGL2() {
  if (fractalType == -1) {
    gl2.useProgram(programJuliaCustom);
  } else {
    gl2.useProgram(programJulia);
  }
    gl2.clearColor(0,0,0,1);
    gl2.clear(gl2.COLOR_BUFFER_BIT);
    updateBuffer(gl2,juliaUniformBuffer,true);

    gl2.drawArrays(gl2.TRIANGLE_STRIP,0,4);
};