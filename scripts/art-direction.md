# Portfolio artwork

The 41 original PNGs live in `Portfolio-Images/`. The full-screen viewer uses the complete, full-resolution WebP copies in `public/projects/`. Those two sets are independent of the artwork below.

## Product images

Run `node scripts/prepare-art.mjs` from the repository root to rebuild the ten detail crops from the original PNGs. The script writes only to `public/art/`. The layouts in `app/components/product-art.tsx` and `app/styles/art.css` compose the images at each screen size. Fooda uses the original screen proportions with the device edge drawn in CSS.

The workflow examples in `app/components/project/workflow-visual.tsx` link each detail to its full screenshot in the gallery. If a screenshot changes, check the crop coordinates against the new capture before regenerating the cutouts.

## Homepage illustration

`public/art/system-stack.webp` is a decorative illustration generated with the built-in ImageGen tool. It represents software layers. It contains no application UI. The original transparent render was resized to 1080 pixels wide and exported as WebP at quality 90 with Sharp. The guide lines and labels are separate SVG and HTML elements in `app/components/stack-illustration.tsx`.

### Generation prompt

```text
Use case: stylized-concept. A single premium photoreal industrial design object for an engineering portfolio hero, isolated on TRANSPARENT background, square framing. Stunning, beautifully minimalist exploded 3D render of a software stack represented by EXACTLY THREE separated floating square hardware plates of the same footprint, aligned perfectly vertically, hovering one above another with generous visible air gaps. Large in frame but entire object visible, no crop. True isometric three-quarter orthographic view from above, front corner toward camera, about 26 degrees elevation. The overall silhouette is about equally tall as it is wide. 
Top plate: a thick flawless frost-white satin aluminum keycap-like slab with smoothly machined soft rounded corners and a slim polished bright chrome chamfer catching light. On its upper face, centered, a large, very simple chunky solid BLACK inset programming symbol </> (two black angular brackets and a bold forward slash, aligned in the plane of the plate, legible). No other writing. Small meticulous industrial details in the side, tiny screw or two, subtle tooling marks. 
Middle plate: striking saturated international orange / vermilion anodized aluminum cube-like ribbed heat sink, a closely spaced series of vertical precisely parallel fine fins all around sides catching light, vibrant safety orange top with delicate milled fine concentric square channels, expressive orange reflected light on adjacent plates. Slightly thicker than top plate. 
Bottom plate: black graphite machined dark charcoal solid square server slab, rounded bevelled corners, layered dark brushed gunmetal edges, subtle parallel inset lines along the sides, black inset ventilation slots, a row of 3 tiny amber LED indicators. Dark matte top plate surface with very subtle engraved circuit paths. 
All three perfectly level, no rotation relative to each other, enough distance between them to see each surface. High-end Swiss art direction, Braun meets boutique computer hardware, premium octane render, studio product macro photography, realistic fine material textures, soft bright daylight from upper left, beautiful contrast between illuminated and shaded sides, realistic ambient occlusion. Transparent everywhere except the floating plates. No wires or connectors between layers, no background, NO drop shadow on ground, no floor, NO text or numbers or diagram lines, no annotations, no extra objects.
```
