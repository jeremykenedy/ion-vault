precision highp float;
varying vec2 uv;
uniform float time, aspect, intensity, palette, density;
uniform sampler2D noiseTex;

vec3 accent() {
    return palette < .5 ? vec3(.14,.61,1.) :
           palette < 1.5 ? vec3(1.,.34,.06) : vec3(.61,.16,1.);
}

float traceHull(vec3 o, vec3 d, out vec3 normal) {
    vec4 axes = vec4(d.xy,d.x+d.y,d.x-d.y);
    vec4 pos = vec4(o.xy,o.x+o.y,o.x-o.y);
    vec4 side = sign(axes);
    vec4 hit = (vec4(3.,3.,4.61034,4.61034)-side*pos)/max(abs(axes),vec4(.000001));
    float first = min(min(hit.x,hit.y),min(hit.z,hit.w));
    vec2 n = first==hit.x ? vec2(side.x,0.) : first==hit.y ? vec2(0.,side.y) :
             first==hit.z ? vec2(.707107)*side.z : vec2(.707107,-.707107)*side.w;
    normal = vec3(n,0.);
    return min(first,200.);
}

uniform sampler2D atlas;
vec3 hull(vec3 p, vec3 n, float dist) {
    float bay = 6./(1.+density*.45);
    vec2 q = vec2(dot(p.xy,vec2(-n.y,n.x)),p.z);
    vec2 st = vec2(.25+q.x/7.2+abs(n.x*n.y),q.y/(3.*bay));
    vec4 material = texture2D(atlas,st);
    float pool = pow(.5+.5*cos(p.z*.54-time*.4),6.);
    vec3 lighting = vec3(.24,.27,.32)+accent()*(.24+pool*1.6);
    vec3 lamp = accent()*(material.g+1.9*pool*material.a)+vec3(2.72,2.94,3.2)*material.b;
    float steel = material.r;
    float fade = exp(-.034*dist);
    return mix(.014*accent(),steel*lighting+lamp,fade);
}

void main() {
    vec2 s = (uv*2.-1.)*vec2(aspect,1.);
    vec3 ro = vec3(.41*sin(time*.24),.24*cos(time*.19),time*2.35);
    vec3 rd = normalize(vec3(s,1.39));
    float roll = .075*sin(time*.17);
    rd.xy = mat2(cos(roll),-sin(roll),sin(roll),cos(roll))*rd.xy;
    vec3 n,rn;
    float t = traceHull(ro,rd,n);
    vec3 p = ro+rd*t;
    vec3 bounce = reflect(rd,n);
    float rt = traceHull(p-n*.008,bounce,rn);
    float fresnel = .14+.54*pow(max(0.,1.-abs(dot(rd,n))),4.);
    vec3 col = hull(p,n,t)+fresnel*hull(p-n*.008+bounce*rt,rn,t+rt);
    col += accent()*.004/(.022+dot(s,s));
    col *= 1.-.27*smoothstep(.22,1.84,length(s));
    gl_FragColor = vec4(pow(1.-exp(-intensity*col),vec3(.52)),1.);
}
