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
const vertSource = await loadTextFile("../vert.glsl");
const fragSource = await loadTextFile("../frag.glsl");
main();

var vertices = [
    1.0, 1.0, 0.0,
    -1.0, 1.0, 0.0,
    -1.0, -1.0, 0.0,
    1.0, -1.0, 0.0
];


function main() {

    const canvas = document.getElementById("mainCanvas");
    const gl = canvas.getContext('webgl2');

    if (gl === null) {
        alert(
          "browser doesn't support webgl2",
        );
        return;
    }
    var vertShader = createShader(gl, gl.VERTEX_SHADER, vertSource);
    var fragShader = createShader(gl, gl.FRAGMENT_SHADER, fragSource);
    var program = createProgram(gl, vertShader, fragShader);

    var posAttrLocation = gl.getAttribLocation(program, "pos"); 
    var posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);


    //redner loop (will be cut elsewhere later)
    gl.viewport(0,0, gl.canvas.width, gl.canvas.height);

    gl.clearColor(0.0,0.0,0.0,1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(program);
    gl.enableVertexAttribArray(posAttrLocation);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.vertexAttribPointer(posAttrLocation, 3, gl.FLOAT, false, 0, 0);
    /*
console.log("Buffer:", posBuffer);
console.log("Current program:", gl.getParameter(gl.CURRENT_PROGRAM));
console.log("Bound buffer:", gl.getParameter(gl.ARRAY_BUFFER_BINDING));
console.log("Attribute enabled:", gl.getVertexAttrib(posAttrLocation, gl.VERTEX_ATTRIB_ARRAY_ENABLED));
console.log("Attribute size:", gl.getVertexAttrib(posAttrLocation, gl.VERTEX_ATTRIB_ARRAY_SIZE));
console.log("Viewport:", gl.getParameter(gl.VIEWPORT));
*/
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
/*
console.log("WebGL version:", gl.getParameter(gl.VERSION));
console.log("Program linked:", gl.getProgramParameter(program, gl.LINK_STATUS));
console.log("Attribute location:", posAttrLocation);
console.log("GL error:", gl.getError());
console.log("Canvas dimensions:", canvas.width, canvas.height);
*/
}