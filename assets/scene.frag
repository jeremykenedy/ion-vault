precision highp float;
varying vec2 uv;
uniform float time, aspect, intensity, palette, density;
uniform float profile, camera, reflection, metal, fog, lens, passageWidth, pattern, rails;
uniform sampler2D noiseTex;

vec3 accent() {
    return palette < .5 ? vec3(.14,.61,1.) :
           palette < 1.5 ? vec3(1.,.34,.06) : vec3(.61,.16,1.);
}

float traceHull(vec3 o, vec3 d, out vec3 normal) {
    if (profile > 1.5) {
        float a = max(.000001,dot(d.xy,d.xy));
        float b = dot(o.xy,d.xy);
        float c = dot(o.xy,o.xy)-9.*passageWidth*passageWidth;
        float t = (-b+sqrt(max(0.,b*b-a*c)))/max(.00001,a);
        normal=vec3(normalize(o.xy+d.xy*t),0.);
        return min(t,200.);
    }
    vec4 axes = vec4(d.xy,d.x+d.y,d.x-d.y);
    vec4 pos = vec4(o.xy,o.x+o.y,o.x-o.y);
    vec4 side = sign(axes);
    vec4 hit = (vec4(3.,3.,4.61034,4.61034)*passageWidth-side*pos)/max(abs(axes),vec4(.000001));
    if(profile>.5)hit.zw=vec2(10000.);
    float first = min(min(hit.x,hit.y),min(hit.z,hit.w));
    vec2 n = first==hit.x ? vec2(side.x,0.) : first==hit.y ? vec2(0.,side.y) :
             first==hit.z ? vec2(.707107)*side.z : vec2(.707107,-.707107)*side.w;
    normal = vec3(n,0.);
    return min(first,200.);
}

uniform sampler2D atlas;
vec3 hull(vec3 p, vec3 n, float dist) {
    float bay = 6./(1.+density*.45);
    vec2 q = vec2(profile>1.5 ? atan(p.y,p.x)*3.*passageWidth : dot(p.xy,vec2(-n.y,n.x)),p.z);
    vec2 st = vec2(.25+q.x/7.2+abs(n.x*n.y),q.y/(3.*bay));
    vec4 material = texture2D(atlas,st);
    float pool = pattern<.5 ? .24 : pattern<1.5 ? pow(.5+.5*cos(p.z*.54-time*.9),6.) : .12+.38*(.5+.5*sin(time*.7));
    vec3 lighting = vec3(.24,.27,.32)+accent()*(.24+pool*1.6);
    vec3 lamp = accent()*(material.g+1.9*pool*material.a)+vec3(2.72,2.94,3.2)*material.b;
    float steel = material.r;
    vec3 tint = metal<.5 ? vec3(.85,.9,1.) : metal<1.5 ? vec3(.18,.24,.33) : metal<2.5 ? vec3(1.,.53,.24) : vec3(1.3,1.35,1.4);
    lighting *= tint;
    float fade = exp(-fog*dist);
    return mix(.014*accent(),steel*lighting+lamp,fade);
}

void main() {
    vec2 s = (uv*2.-1.)*vec2(aspect,1.);
    vec2 sway = camera<.5 ? vec2(0.) : camera<1.5 ? vec2(.41*sin(time*.24),.24*cos(time*.19)) : vec2(.7*cos(time*.18),.7*sin(time*.18));
    vec3 ro = vec3(sway*passageWidth,time*2.35);
    vec3 rd = normalize(vec3(s,lens));
    float roll = camera<.5 ? 0. : (camera<1.5 ? .075 : .18)*sin(time*.17);
    rd.xy = mat2(cos(roll),-sin(roll),sin(roll),cos(roll))*rd.xy;
    vec3 n,rn;
    float t = traceHull(ro,rd,n);
    vec3 p = ro+rd*t;
    vec3 col = hull(p,n,t);
    if (reflection > .001) {
        vec3 bounce = reflect(rd,n);
        float rt = traceHull(p-n*.008,bounce,rn);
        float fresnel = reflection*(.28+1.08*pow(max(0.,1.-abs(dot(rd,n))),4.));
        col += fresnel*hull(p-n*.008+bounce*rt,rn,t+rt);
    }
    col += accent()*.004/(.022+dot(s,s));
    col *= 1.-.27*smoothstep(.22,1.84,length(s));
    gl_FragColor = vec4(pow(1.-exp(-intensity*col),vec3(.52)),1.);
}
