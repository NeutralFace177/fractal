#version 300 es

//
//COMPLEX NUMBER 'library' FROM https://github.com/Quinn-With-Two-Ns/GLSL-Complex-Numbers/blob/master/src/complex.glsl
//functions have been renamed for my convienece, edits have been commented
//
precision highp float;

#define M_PI 3.141592653589793238462643383279502
// Define the imaginary unit, didn't use the standard i or j cause they are often used in for loops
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

//modified from original to deal with dot(z,z)=inf or nan
float cmag(in vec2 z) {
    float tmp = dot(z,z);
    if (isinf(tmp)) {
        tmp = pow(10.,38.);
    } else if (isnan(tmp)) {
        tmp = 0.;
    }
    return sqrt(tmp);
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

//renamed so cpow can represent a smarter power func that preserves accuracy for int powers
vec2 cpowExp(in vec2 z, float a) {
    return cexp(clog(z) * a );
}

///"smart" cpow
vec2 cpowInt(vec2 z, int p) {
    vec2 zOut = z;
    for (int i = 0; i<32&&i<p-1;i++) {
        zOut=cmul(zOut,z);
    }
    return zOut;
}
vec2 cpowInt(vec2 z, float pF) {
    int p = int(pF);
    vec2 zOut = z;
    for (int i = 0; i<32&&i<p-1;i++) {
        zOut=cmul(zOut,z);
    }
    return zOut;
}
vec2 cpow(in vec2 z, float p) {
    if (p == floor(p) && p > 0. && p <32.) {
        return cpowInt(z,int(p));
    } else  {
        return cpowExp(z,p);
    }
}
///

vec2 csqrt(in vec2 z){
    return cpow(z, 0.5);
}
// Trig Functions
vec2 ccos(in vec2 z){
    vec2 w = cexp( cmul( z, I) ) + cexp( cmul( z, -1.0*I) );
    return 0.5 * w;
}

vec2 csin(in vec2 z) {
    vec2 w = cexp( cmul( z, I) ) - cexp( cmul( z, -1.0*I) );
    if(isnan(w.x)||isnan(w.y)) {
        return vec2(0.,0.);
    }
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

vec2 casinh(vec2 z) {
    return cln(z+csqrt(cmul(z,z)+vec2(1.,0)));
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
//real part absolute val 
vec2 rabs(in vec2 a) {
    return vec2(abs(a.x),a.y);
}
//imaginary part absolute value
vec2 iabs(in vec2 a) {
    return vec2(a.x,abs(a.y));
}

float logBase(float x,float b) {
    return log(x)/log(b);
}
float ln(float a) {
    return logBase(a,2.718281828459045235360287471352);
}
float asinhBase(float x, float base) {
    return ln(x+sqrt(x*x+1.))/ln(base);
}

//--PLECCATIVE LIBRARY--//
struct plecc {
    //sign "real": {+,-,|}  plohn: {+,η,μ,-,-η,-μ,|η,|μ}
    int sign;
    float r;//magnitude
};
struct plecc2 {
    plecc x;
    plecc y;
};
//combination
plecc padd(in plecc a, in plecc b) {
    if (a.sign == b.sign) {
        return plecc(a.sign,a.r+b.r);
    } else {
        if (a.r > b.r) {
            return plecc(a.sign, a.r-b.r);
        } else {
            return plecc(b.sign, b.r-a.r);
        }
    }
}
//separation
plecc psub(plecc a, in plecc b) {
    return plecc(0,0.);
}
//fusion
plecc pmul(in plecc a, in plecc b) {
    return plecc((a.sign+b.sign)%3,a.r*b.r);
}
//diffusion
plecc pdiv(in plecc a, in plecc b) {
    return plecc((a.sign-b.sign)%3,a.r/b.r);
}

plecc2 padd(in plecc2 a, in plecc2 b) {
    return plecc2(padd(a.x,b.x),padd(a.y,b.y));
}
plecc2 psub(in plecc2 a, in plecc2 b) {
    return plecc2(psub(a.x,b.x),psub(a.y,b.y));
}
plecc2 pmul(in plecc2 a, in plecc2 b) {
    return plecc2(pmul(a.x,b.x),pmul(a.y,b.y));
}

//--END OF PLECCATIVES--//

vec2 C_PI = vec2(M_PI,0.0);

struct DataStruct
{
    vec4 region;
    ivec2 viewport;
    vec2 juliaCoord;
};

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


vec2 mandelFunction(vec2 z, vec2 c, int index, out float functionPower) {
    vec2 zP = cpow(z,power);
    vec2 perp = cconj(rabs(z));
    vec2 zOut;
    functionPower=power;
    switch (index) {
        case 0:
            zOut = zP + c;
            break;
        case 1:
            zOut = cpow(abs(z),power) + c;
            break;
        case 2:
            zOut = rabs(zP)+c;
            break;
        case 3:
            //z = cmul(abs(z),abs(z)) - abs(z) + c;
            zOut = abs(zP)+c;
            break;
        case 4:
            //vec2 temp1 = vec2(z.x,-z.y);
            //z = cpow(temp1, power) + c;
            zOut = cpow(cconj(z),power) + c;
            break;
        case 5:
            zOut = cpow(perp,power) + c;
            break;
        case 6:
            //vec2 perp1 = vec2(z.x,abs(z.y));
            zOut = cpow(iabs(z),power)+c;
            break;
        case 7:
            //z = vec2(abs(cpow(perp,power).x),cpow(perp,power).y)+c;
            zOut = rabs(cpow(perp,power))+c;
            break;
        case 8:
            //z = vec2(abs(zP.x),cpow(vec2(z.x,abs(z.y)),power).y)+c;
            zOut = vec2(abs(zP.x),cpow(iabs(z),power).y)+c;
            break;
        case 9:
            vec2 temp2 = vec2(abs(zP+c).x,-(zP-c).y);
            zOut = cpow(temp2,power) + c;
            functionPower = 2.*power;
            break;
        case 10:
            zOut = rabs(cconj(zP))+c;
            break;
        case 11:
            zOut = cdiv(zP,cpow(c,power))+c;
            break;
        case 12:
            zOut = cpow(z+cmul(cpow(z,-1.),cpow(c,2.)),power);
            break;
        case 13:
            zOut = cpow(cconj(z+cmul(cpow(z,-1.),cpow(c,2.))),power);
            break;
        case 14:
            zOut = zP+z+c;
            break;
        case 15:
            vec2 g = cmul(cpow(z,-1.),cpow(c,2.))+c;
            zOut = zP-cpow(g,power)+c;
            break;
        case 16:
            zOut = z - cdiv(cpow(z,power)-vec2(1,0),cmul(vec2(power,0),cpow(z,power-1.)));
            break;
        case 17:
            zOut = cpow(cpow(abs(z),power)+cconj(c),power)+cconj(c);
            functionPower = power*power;
            break;
        default:
            zOut = cpow(iabs(zP)+c,power)+c;
            functionPower = power*power;
            break;
    }
    return zOut;
}
///---END-HEADER---///

void main() {
    //normalized coordinates, 1,1 is bottom left, 0,0 top right 
    vec2 coords = (gl_FragCoord.xy / vec2(float(viewport.x),float(viewport.y)));
    vec2 z = (region.zw-region.xy)*coords + region.xy;
    vec2 c = julia ? juliaCoord : z;
    int escapeIter = 0;
    //int maxIter=int(64.0*sqrt(8.0)/abs(cmag(region.zw)+cmag(region.xy)));
    int maxIter = iterations;
    bool escapeFlag = false;
    float functionPower = power;
    for (int i = 0; i < maxIter && !escapeFlag; i++) {
        if (!customFunction) {
            z = mandelFunction(z,c,fractalType,functionPower);
        } else {
            z = mandelFunction(z,c,functionPower);
        }
        if (cmag(z) > escapeR || isinf(z.x) || isinf(z.x) || isnan(z.x) || isnan(z.y)) {
            escapeIter = i;
            escapeFlag = true;
        }
    }
    float escape = float(escapeIter)-logBase(log(cmag(z)<1.?1.001:cmag(z))/log(escapeR),functionPower);
    float maxEscape = float(maxIter)-logBase(log(cmag(z)<1.?1.001:cmag(z))/log(escapeR),functionPower);
    float escapeRatio = pow(escape/maxEscape,16.);
    if (isnan(escapeRatio)) {escapeRatio = 0.;}
    fragColor = vec4(hsv2rgb(vec3(escape/45.0,1.0,1.0-escapeRatio)),1.0);
    if (isnan(escape) || isinf(escape) || isnan(maxEscape) || isinf(maxEscape) || isinf(pow(escape/float(maxEscape),16.0))) {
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
           //fragColor = vec4(1.,0.,0.,1.);
        }
    }
    if (renderMode == 1) {
        fragColor = vec4(hsl2rgb(cpx2hsv(z)),1.0);
    } else if (renderMode == 3) {
        fragColor = vec4(hsl2rgb(cpx2hsvR(z)),1.0);
    }
    if (isinf(z.x) || isinf(z.y)/* || isnan(pow(escape/float(maxEscape),16.0))*/) {
       //  fragColor = vec4(1.,0.,1.,1.);
    }
    if (isinf(escapeRatio)) {
        fragColor = vec4(0.,1.,1.,1.);
    }
}