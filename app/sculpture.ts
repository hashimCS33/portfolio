// Each row of points follows one filament around a closed trefoil.
const vertex = `
  attribute vec4 samplePoint;
  uniform vec2 angles;
  uniform vec2 size;
  uniform float time;
  varying vec3 color;

  mat2 rotation(float angle) {
    float c = cos(angle), s = sin(angle);
    return mat2(c, s, -s, c);
  }

  vec3 curve(float t) {
    return vec3(sin(t) + 2.0 * sin(2.0*t),
                cos(t) - 2.0 * cos(2.0*t),
                -1.18 * sin(3.0*t));
  }

  vec3 orient(vec3 p) {
    p.yz = rotation(angles.y + 0.13) * p.yz;
    p.xz = rotation(angles.x + 0.12) * p.xz;
    p.xy = rotation(-0.56) * p.xy;
    return p;
  }

  void main() {
    float t = samplePoint.x + time * 0.045;
    float a = samplePoint.y;
    float noise = samplePoint.z;
    float haze = samplePoint.w;

    vec3 center = curve(t);
    vec3 tangent = normalize(curve(t + 0.001) - center);
    vec3 side = normalize(cross(tangent, vec3(0., 0., 1.)));
    vec3 up = cross(side, tangent);
    float twist = a + t * 1.0 + sin(3.0*t + time*0.26)*0.65 + 0.11*time;
    float ripple = 0.14*sin(3.0*a + 6.0*t + time*0.45) + 0.04*cos(3.0*a - 4.0*t);
    float radius = 0.81 + ripple + haze * 0.72;
    vec3 normal = orient(cos(twist)*side + sin(twist)*up);
    vec3 point = orient(center) + radius * normal;

    float depth = clamp(0.5 + point.z * 0.22, 0.0, 1.0);
    float rim = pow(1.0-abs(normal.z), 2.0);
    float beam = pow(0.5+0.5*cos(10.0*a + sin(t*4.0)), 6.0);
    float lit = clamp(0.52 + 0.48*dot(normal, vec3(-0.4,0.8,0.45)),0.0,1.0);
    float light = 0.14 + 0.48*lit + 0.38*rim + 0.9*beam;
    vec3 pigment = mix(vec3(0.015,0.34,0.46), vec3(0.22,1.0,0.60), lit);
    pigment = mix(pigment, vec3(0.78,1.0,0.94), 0.28*rim + beam*0.25);
    color = pigment * light * (0.04 + depth*depth*2.35) * (0.65 + noise*0.64);
    color *= (1.0 - 0.55 * step(0.002,haze));
    float scale = size.x/640.0;
    vec2 xy = (point.xy + vec2(-0.18, 0.08)) * (1.0 + point.z*0.05);
    gl_Position = vec4(xy * vec2(0.211, 0.193*size.x/size.y), 0.0, 1.0);
    gl_PointSize = max(1.0, scale * (0.86 + 0.66*noise + 0.88*depth + beam*0.4));
  }
`;

const fragment = `
  precision mediump float;
  varying vec3 color;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    float weight = 1.0 - smoothstep(0.12,0.5,r);
    gl_FragColor = vec4(color * weight, 1.0);
  }
`;

function filaments() {
  const rows = 90;
  const columns = 1330;
  const data = new Float32Array(rows * columns * 4);
  let seed = 365;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  let index = 0;
  for (let row = 0; row < rows; row++) {
    const offset = random();
    for (let column = 0; column < columns; column++) {
      const stray = random() < 0.14;
      const jitter = stray ? random() * 3 : 0.08;
      data[index++] = (column + offset + jitter * random()) * 2 * Math.PI / columns;
      data[index++] = (row + jitter * random()) * 2 * Math.PI / rows;
      data[index++] = random();
      data[index++] = stray ? random() ** 3 : 0;
    }
  }
  return data;
}

export function mountSculpture(canvas: HTMLCanvasElement, paused: boolean) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const data = filaments();
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, "samplePoint");
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "size");
  const angles = gl.getUniformLocation(program, "angles");
  const time = gl.getUniformLocation(program, "time");
  gl.clearColor(8 / 255, 10 / 255, 11 / 255, 1);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);

  let x = 0, y = 0, targetX = 0, targetY = 0;
  let frame = 0, seconds = 0, last = 0;
  let visible = false;
  let ready = false;
  const draw = (now: number) => {
    frame = 0;
    if (!visible) return;
    const delta = Math.min(60, now - last);
    if (delta > 30 || paused) {
      last = now;
      if (!paused) seconds += delta / 1000;
      const response = paused ? 1 : 0.22;
      x += (targetX - x) * response;
      y += (targetY - y) * response;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(angles, x + 0.1 * Math.sin(seconds * 0.25), y + 0.09 * Math.sin(seconds * 0.36));
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.POINTS, 0, data.length / 4);
      if (!ready) {
        canvas.style.opacity = "1";
        ready = true;
      }
    }
    if (!paused || Math.abs(x-targetX) + Math.abs(y-targetY) > 0.0005) schedule();
  };
  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  const resize = new ResizeObserver(() => {
    const ratio = Math.min(2, Math.max(1.5, devicePixelRatio));
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    schedule();
  });
  const viewer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  resize.observe(canvas);
  viewer.observe(canvas);
  return {
    rotate(dx: number, dy: number) {
      targetX += dx;
      targetY += dy;
      schedule();
    },
    pause(value: boolean) {
      paused = value;
      schedule();
    },
    dispose() {
      resize.disconnect();
      viewer.disconnect();
      cancelAnimationFrame(frame);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
