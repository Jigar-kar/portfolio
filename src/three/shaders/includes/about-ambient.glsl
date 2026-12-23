uniform float uAmbientStrength;

#define AMBIENT_COLOR vec3(0.002,0.027,0.016)

vec3 applyAmbient(vec3 color) {
    return color + AMBIENT_COLOR * uAmbientStrength;
}