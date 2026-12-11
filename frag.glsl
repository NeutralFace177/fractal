#version 300 es

//
//COMPLEX NUMBER 'library' FROM https://github.com/Quinn-With-Two-Ns/GLSL-Complex-Numbers/blob/master/src/complex.glsl
//functions have been renamed for my convienece
//
precision highp float;

#define M_PI 3.141592653589793238462643383279502
// Define the imaginary unit, didn't use the standard i or j cause they areoften used in for loops
#define I vec2(0,1)

vec2 cconj(in vec2 z) {
    return vec2(z.x, -z.y);
}

vec2 cmul(in vec2 z, in vec2 w) {
    return vec2(z.x * w.x - z.y * w.y, z.y * w.x + z.x * w.y);
}

float cmag2(in vec2 z) {
    return dot(z,z);
}

float cmag(in vec2 z) {
    return sqrt(dot(z,z));
}

vec2 cdiv(in vec2 z, in vec2 w) {
    return cmul(z, cconj(w))/cmag2(w);
}

float carg(in vec2 z){
    float r = atan(z.y,z.x);
    return r;
}

vec2 cexp(in vec2 z){
    vec2 w = vec2( cos(z.y), sin(z.y));
    w *= exp(z.x);
    return w;
}

vec2 clog(in vec2 z){
    return vec2( log(cmag(z)), carg(z));
}

vec2 cpow(in vec2 z, float a) {
    return cexp(clog(z) * a );
}

vec2 csqrt(in vec2 z){
    return cpow(z, 0.5);
}
// Trig Functions
vec2 ccos(in vec2 z){
    vec2 w = cexp( cmul( z, I) ) + cexp( cmul( z, -1.0*I) );
    return 0.5 * w;
}

vec2 csin(in vec2 z){
    vec2 w = cexp( cmul( z, I) ) - cexp( cmul( z, -1.0*I) );
    return 0.5 * cmul( w, -1.0*I );
}

vec2 ctan(in vec2 z){
    vec2 a = csin(z);
    vec2 b = ccos(z);
    return cdiv(a,b);
}
// Inverse Trig
vec2 casin(in vec2 z){
    vec2 w = clog( cmul(I,z) + csqrt( vec2(1,0) - cpow(z,2.0)) );
    return cmul(-1.0*I,w);
}

vec2 cacos(in vec2 z){
    vec2 w = clog( z + csqrt( cpow(z,2.0) + vec2(1,0) ) );
    return cmul(-1.0*I,w);
}

vec2 catan(in vec2 z){
    vec2 w = clog( vec2(1,0) - cmul(z,I)) - clog( vec2(1,0) + cmul(z,I));
    return cmul(0.5*I,w);
}
// Hyperbolic Trig
vec2 ccosh(in vec2 z){
    vec2 w = cexp( z ) + cexp( -1.0*z );;
    return 0.5 * w;
}

vec2 csinh(in vec2 z){
    vec2 w = cexp( z ) - cexp( -1.0*z );
    return 0.5 * cmul( w, -1.0*I );
}

vec2 ctanh(in vec2 z){
    vec2 a = csinh(z);
    vec2 b = ccosh(z);
    return cdiv(a,b);
}

// Extra fun things
vec2 collatz_map(in vec2 z){
    return 0.25*( vec2(1,0) + 4.0*z - cmul( 1.0+2.0*z, ccos(M_PI*z)) );
}
// Simple Domain Colouring
vec3 cpx2hsv(in vec2 z){
    return vec3(carg(z)/(2.0*M_PI), 1.0, 1.0-exp(-1.0*cmag(z)));
}

float hue2rgb(float f1, float f2, float hue) {
    if (hue < 0.0)
        hue += 1.0;
    else if (hue > 1.0)
        hue -= 1.0;
    float res;
    if ((6.0 * hue) < 1.0)
        res = f1 + (f2 - f1) * 6.0 * hue;
    else if ((2.0 * hue) < 1.0)
        res = f2;
    else if ((3.0 * hue) < 2.0)
        res = f1 + (f2 - f1) * ((2.0 / 3.0) - hue) * 6.0;
    else
        res = f1;
    return res;
}

vec3 hsl2rgb(vec3 hsl) {
    vec3 rgb;
    
    if (hsl.y == 0.0) {
        rgb = vec3(hsl.z); // Luminance
    } else {
        float f2;
        
        if (hsl.z < 0.5)
            f2 = hsl.z * (1.0 + hsl.y);
        else
            f2 = hsl.z + hsl.y - hsl.y * hsl.z;
            
        float f1 = 2.0 * hsl.z - f2;
        
        rgb.r = hue2rgb(f1, f2, hsl.x + (1.0/3.0));
        rgb.g = hue2rgb(f1, f2, hsl.x);
        rgb.b = hue2rgb(f1, f2, hsl.x - (1.0/3.0));
    }   
    return rgb;
}
//
//END OF 'library'
//

//https://stackoverflow.com/questions/56725883/how-to-express-tetration-function-for-complex-numbers/56735614#56735614
vec2 cln(in vec2 a) {
    float ql = length(a);
    return vec2( log(ql), atan(a.y, a.x));
}

// complex power function a^b
vec2 cpow(in vec2 a, in vec2 b) {
    return cexp(cmul(cln(a), b));   
}

vec2 ctet(vec2 a,int b)     // a^^b
{
    vec2 G=vec2(1.0,0.0);
    for (;b>0;b--) G=cpow(a,G);
    return G;
}

//githib usr: hughsk
vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

//R for repeating
vec3 cpx2hsvR(in vec2 z){
    return vec3(carg(z)/(2.0*M_PI), 1.0, 1.0-exp(-1.0));
}

vec2 C_PI = vec2(M_PI,0.0);
struct DataStruct
{
    vec4 region;
    ivec2 viewport;
    vec2 juliaCoord;
};

///---END-HEADER---///

//xy, xy
layout(std140) uniform data {
    vec4 region;
    vec2 juliaCoord;
    float escapeR;
    float power;
    ivec2 viewport;
    int iterations;
    //mandelbrot, bs, celtic, buffalo, mandelbar, perp mbrot, perp bs, perp celtic
    int fractalType;
    //escape,domain,escape ext domain int
    int renderMode;
    bool julia;
};
out vec4 fragColor;

void main() {
    //normalized coordinates, 1,1 is bottom left, 0,0 top right 
    vec2 coords = (gl_FragCoord.xy / vec2(float(viewport.x),float(viewport.y)));
    vec2 z = (region.zw-region.xy)*coords + region.xy;
    vec2 c = julia ? juliaCoord : z;
    int escapeIter = 0;
    //int maxIter=int(64.0*sqrt(8.0)/abs(cmag(region.zw)+cmag(region.xy)));
    int maxIter = iterations;
    bool escapeFlag = false;
    for (int i = 0; i < maxIter && !escapeFlag; i++) {
        vec2 zP = cpow(z,power);
        vec2 perp = vec2(abs(z.x),-z.y);
        switch (fractalType) {
            case 0:
                z = zP + c;
                break;
            case 1:
                z = cpow(abs(z),power) + c;
                break;
            case 2:
                z = vec2(abs(zP.x),zP.y)+c;
                break;
            case 3:
                //z = cmul(abs(z),abs(z)) - abs(z) + c;
                z = vec2(abs(zP).x, abs(zP).y)+c;
                break;
            case 4:
                vec2 temp1 = vec2(z.x,-z.y);
                z = cpow(temp1, power) + c;
                break;
            case 5:
                z = cpow(perp,power) + c;
                break;
            case 6:
                vec2 perp1 = vec2(z.x,abs(z.y));
                z = cpow(perp1,power)+c;
                break;
            case 7:
                z = vec2(abs(cpow(perp,power).x),cpow(perp,power).y)+c;
                break;
            case 8:
                z = vec2(abs(zP.x),cpow(vec2(z.x,abs(z.y)),power).y)+c;
                break;
            case 9:
                vec2 temp2 = vec2(abs(zP+c).x,-(zP-c).y);
                z = cpow(temp2,power) + c;
                break;
            case 10:
                z = vec2(abs(zP.x),-zP.y)+c;
                break;
            case 11:
                z = cdiv(zP,cpow(c,power))+c;
                break;
            case 12:
                z = cpow(z+cmul(cpow(z,-1.),cpow(c,2.)),power);
                break;
            case 13:
                z = cpow(cconj(z+cmul(cpow(z,-1.),cpow(c,2.))),power);
                break;
            case 14:
                z = zP+z+c;
                break;
            case 15:
                vec2 g = cmul(cpow(z,-1.),cpow(c,2.))+c;
                z = zP-cpow(g,power)+c;
                break;
            case 16:
                z = z - cdiv(cpow(z,power)-vec2(1,0),cmul(vec2(power,0),cpow(z,power-1.)));
                break;
            default:
                z = zP+c;
                break;
        }
        if (cmag(z) > escapeR || isinf(z.x) || isinf(z.x) || isnan(z.x) || isnan(z.y)) {
            escapeIter = i;
            escapeFlag = true;
        }
    }
    float escape = float(escapeIter)-log2(log(cmag(z))/log(escapeR));
    float maxEscape = float(maxIter)-log2(log(cmag(z))/log(escapeR));
    fragColor = vec4(hsv2rgb(vec3(escape/45.0,1.0,1.0-pow(escape/float(maxEscape),16.0))),1.0);
    if (isnan(escape) || isinf(escape) || isnan(maxEscape) || isinf(maxEscape) || isinf(pow(escape/float(maxEscape),16.0))||isnan(pow(escape/float(maxEscape),16.0))) {
        if (renderMode==0) {
            fragColor = vec4(1.,0.,0.,1.);
        } else {
            fragColor = vec4(1.,1.,1.,1.);
        }
    }
    if (!escapeFlag) {
        if (renderMode == 1 || renderMode == 2) {
            fragColor = vec4(hsl2rgb(cpx2hsv(z)),1.0);
        } else {
            fragColor = vec4(0.,0.,0.,1.);
        }
    }
    if (isinf(z.x) || isinf(z.y)) {
        if (renderMode==1) {
            fragColor = vec4(1.,1.,1.,1.);
        } else {
            fragColor = vec4(1.,0.,0.,1.);
        }
    }
    if (renderMode == 1) {
        fragColor = vec4(hsl2rgb(cpx2hsv(z)),1.0);
    }
}