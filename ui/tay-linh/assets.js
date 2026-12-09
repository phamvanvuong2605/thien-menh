// Chỉ tải tranh đã có trong repo. Không tải gì từ ngoài mạng.
const FILES={
  tayLink:null,
  tayLinh:'/assets/art/tay-linh.webp',
  village:'/assets/art/khoi-nguyen.webp',
  valley:'/assets/valley.webp',
  guard:'/assets/art/guard.webp',
  stele:'/assets/cinematic/stele.webp'
};
delete FILES.tayLink;

function load(src) {
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.decoding='async';
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(new Error('Không tải được '+src));
    img.src=src;
  });
}
export async function loadImages() {
  const entries=await Promise.all(Object.entries(FILES).map(async([key,src])=>[key,await load(src)]));
  return Object.fromEntries(entries);
}
export const ART_FILES=Object.values(FILES);
