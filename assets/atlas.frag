precision highp float;
varying vec2 uv;
uniform float time, aspect, intensity, palette, density;
uniform float rails;
uniform sampler2D noiseTex;

vec3 accent() {
    return palette < .5 ? vec3(.14,.61,1.) :
           palette < 1.5 ? vec3(1.,.34,.06) : vec3(.61,.16,1.);
}

void main() {
    float bay = 6./(1.+density*.45);
    vec2 q = vec2((fract(uv.x*2.)-.5)*3.6,uv.y*bay*3.);
    vec2 cell = q*vec2(1.32,1./bay);
    vec2 edge = abs(fract(cell)-.5);
    float seam = max(smoothstep(.47,.49,edge.x), smoothstep(.473,.49,edge.y));
    float brushing = texture2D(noiseTex,q*vec2(.015,.47)).r;
    float panel = texture2D(noiseTex,(floor(cell)+.5)/256.).r;
    float steel = (.08+panel*.1+brushing*.018)*(1.-.88*seam);
    float collar = smoothstep(.425,.436,edge.y);
    steel *= 1.-.78*collar;
    steel += .27*exp(-190.*abs(edge.y-.432));
    vec2 screw = (edge-vec2(.42,.39))*vec2(1.,4.);
    steel *= .18+.82*smoothstep(.024,.044,length(screw));
    float x = abs(q.x);
    float rail=abs(x-.9);
    if(rails>1.5)rail=min(abs(x-.52),abs(x-1.25));
    if(rails>2.5)rail=min(rail,abs(x-.89));
    float gate = 1.-smoothstep(.32,.34,edge.y);
    float stripe = exp(-rail*10.);
    float led = gate*(1.-smoothstep(.025,.047,rail));
    float base = (.22+.69*gate)*stripe + .61*exp(-abs(edge.y-.451)*180.)*smoothstep(.18,.48,x);
    gl_FragColor = vec4(steel,base,led,stripe);
}
