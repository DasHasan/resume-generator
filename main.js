const TARGET_PX = 350;
const QUALITY = 0.92;

async function compressImageBitmap(imgElement) {
  const bitmap = await createImageBitmap(imgElement, {
    resizeWidth: TARGET_PX,
    resizeHeight: TARGET_PX,
    resizeQuality: 'high',
  });

  const canvas = document.createElement('canvas');
  canvas.width = TARGET_PX;
  canvas.height = TARGET_PX;

  canvas.getContext('2d').drawImage(bitmap, 0, 0);
  bitmap.close();

  imgElement.src = canvas.toDataURL('image/jpeg', QUALITY);
}

const photo = document.querySelector('.photo');

if (photo.complete) {
  compressImageBitmap(photo);
} else {
  photo.addEventListener('load', () => compressImageBitmap(photo));
}
