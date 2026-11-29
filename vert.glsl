#version 300 es

in vec3 pos;

//for whatever reason, vertices didn't bind properly
//anyways i only need this screen covering so yeah, works perfly fine
void main() {
    vec2 positions[4] = vec2[](
        vec2(-1.0, -1.0),
        vec2( 1.0, -1.0),
        vec2(-1.0,  1.0),
        vec2( 1.0,  1.0)
    );

    gl_Position = vec4(positions[gl_VertexID], 0.0, 1.0);
    //gl_Position = vec4(pos,1.0);
}